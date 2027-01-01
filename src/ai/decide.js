import { initiative, reservedGoal, roleOrders } from './orders.js';
import { tryDetour } from '../battle/progress.js';
import { rescue } from './rescue.js';
import { includesCell, waypoint } from '../battle/route.js';
import { autoSkill } from '../battle/signature.js';
import { autoAvailable } from '../battle/lessons.js';
import { attackTargets, forecastAttack, forecastTactic, tacticTargets } from '../battle/combat.js';
import { reachable, travelCosts } from '../battle/movement.js';
import { canAct } from '../battle/actions.js';
import { extent, movement } from '../battle/discipline.js';
import { distance, getUnit, inBattle, terrainAt } from '../battle/state.js';

// 부대의 행동을 정한다. 적의 차례와 자동 전투에 함께 쓴다. 자동 전투는 더 단순하게 싸운다(rash). 상태를 바꾸지 않고 무작위도 쓰지 않아 같은 상황에서는 늘 같은 행동을 한다.

const WEIGHT = {
  retreat: 400, // 상대를 퇴각시킬 때 더하는 점수
  leader: 1.4, // 승패가 걸린 상대를 칠 때 곱하는 값
  counter: 0.6, // 반격으로 잃는 병력을 빼는 비율
  cover: 100, // 방어에 좋은 지형을 고르는 정도
  heal: 0.8,
  confuse: 0.25,
  danger: 0.5, // 퇴각하면 지는 장수가 다음 차례에 받을 피해를 꺼리는 정도
  fatal: 700, // 다음 차례에 쓰러질 만큼 위험한 자리에서 빼는 점수. 함께 싸울 아군이 있을 때만 따진다
  errand: 120, // 맡은 일이 있는 부대가 이동 비용 1만큼 가까워질 때의 점수
};

// 자동 전투의 싸움법. 눈앞에서 피해를 가장 많이 줄 상대만 보고 반격, 지형, 위험을 따지지 않는다.
// 직접 조작하는 쪽이 유리하도록 일부러 단순하게 둔다.
const RASH = { ...WEIGHT, retreat: 0, leader: 1, counter: 0, cover: 0, danger: 0, fatal: 0 };

// 병력의 이만큼을 잃는 것까지는 견딜 만하다고 본다.
const SAFE = 0.8;

// 길을 막은 적이 있는 칸은 돌아가는 편이 낫다고 본다.
const FOE_COST = 4;

const foesOf = (state, unit) => state.units.filter((one) => inBattle(one) && one.side !== unit.side);

// 퇴각하면 승패가 갈리는 유닛인가
const isLeader = (state, unit) =>
  [...state.win, ...state.lose].some((one) => (one.type === 'defeat' && one.unit === unit.id)
    || (one.type === 'defeatAll' && one.units.includes(unit.id)));

// 퇴각하면 그 진영이 지는 유닛이거나 구한 사람을 태운 유닛인가
const isPrecious = (state, unit) => state.lose.some((one) => one.type === 'defeat' && one.unit === unit.id)
  || state.pickups.some((one) => one.taken && one.by === unit.id);

// 싸움보다 먼저 가야 할 칸. 없으면 빈 배열
function errandCells(state, unit) {
  if (state.route?.unit === unit.id && waypoint(state.route)) return waypoint(state.route).cells.map(([x,y]) => ({x,y}));
  const rescue = state.pickups.filter((one) => one.by === unit.id && !one.taken);
  if (rescue.length) return rescue.map(({ x, y }) => ({ x, y }));
  // 구한 사람을 태운 부대도 탈출하는 칸으로 달아난다.
  const carrying = state.pickups.some((one) => one.taken && one.by === unit.id);
  return state.win.filter((one) => one.type === 'reach' && (carrying || one.unit === unit.id))
    .flatMap(({ cells }) => cells.map(([x, y]) => ({ x, y })));
}

// 지금 자리에 있으면 다음 차례에 받을 수 있는 피해를 점수로 바꾼 것
function dangerHere(state, unit, weight) {
  const damage = foesOf(state, unit)
    .filter((foe) => !foe.confused && distance(foe, unit) <= movement(foe) + extent(foe))
    .reduce((sum, foe) => sum + forecastAttack(state, foe.id, unit.id).damage, 0);
  const helped = state.units.some((one) => one !== unit && one.side === unit.side && inBattle(one));
  return damage * weight.danger + (helped && damage > unit.troops * SAFE ? weight.fatal : 0);
}

function damageScore(state, target, damage, weight) {
  const score = damage + (damage >= target.troops ? weight.retreat : 0);
  return isLeader(state, target) ? score * weight.leader : score;
}

function tacticScore(state, id, name, target, weight, orders) {
  const { change } = forecastTactic(state, id, name, target.id);
  if (orders) return orders.support(name,target,change);
  if (name === 'fire') return damageScore(state, target, -change, weight);
  if (name === 'heal') return change * weight.heal;
  return target.troops * weight.confuse;
}

function optionsHere(state, id, weight, home, orders) {
  const attacks = attackTargets(state, id).map((target) => {
    const { damage, counter, extra } = forecastAttack(state, id, target.id, home);
    return {
      action: { type: 'attack', target: target.id },
      score: orders ? orders.attack(target,damage,counter) : damageScore(state, target, damage, weight) - counter * weight.counter
        + extra.reduce((sum, hit) => sum + damageScore(state, getUnit(state, hit.id), hit.damage, weight), 0),
    };
  });
  const unit = getUnit(state, id);
  const tactics = Object.keys(unit.tactics).filter(name => autoAvailable(unit, name, state)).flatMap((name) =>
    tacticTargets(state, id, name).map((target) => ({
      action: { type: 'tactic', name, target: target.id },
      score: tacticScore(state, id, name, target, weight, orders),
    })));
  return [...attacks, ...tactics];
}

// { move: {x, y}, action: { type: 'attack' | 'tactic' | 'wait', ... } }
// rash: 자동 전투로 내 부대를 움직일 때 켠다.
export function decide(state, id, { rash = false } = {}) {
  const weight = rash ? RASH : WEIGHT;
  const unit = getUnit(state, id);
  const tactical = rash && state.autoTactics && unit.side===state.sides[0];
  const tasks = errandCells(state,unit);
  const special = !(tactical && (tasks.length || reservedGoal(state,unit,unit))) && autoSkill(state,unit);
  if (special) return { move:{x:unit.x,y:unit.y}, action:{type:'tactic',name:'signature',target:special.id} };
  const home = { x: unit.x, y: unit.y };
  // 회복하는 수비대를 제자리에서 끝없이 쏘는 경우, 실제 격파 목표 쪽으로 접근한다.
  const detour = tryDetour(state) && unit.ai==='advance';
  const blocked = new Set();
  if (detour) for (const foe of foesOf(state,unit)) {
    const heal = Math.round(terrainAt(state,foe).heal*foe.maxTroops);
    if (heal && foe.troops===foe.maxTroops && forecastAttack(state,id,foe.id).damage<=heal) blocked.add(foe.id);
  }
  // guard는 자리를 떠나지 않고 닿는 적만 친다.
  const cells = [...reachable(state, id).values()]
    .filter((cell) => cell.stop && (unit.ai !== 'guard' || (cell.x === home.x && cell.y === home.y)));
  // 임무를 맡지 않은 아군이 합류·귀환 칸을 전부 점유한 채 대기하지 않게 한다.
  if (!tactical && state.route && unit.side === state.sides[0] && unit.id !== state.route.unit) {
    const goal = waypoint(state.route);
    if (cells.some(cell => !includesCell(goal,cell))) {
      for (let i = cells.length-1; i >= 0; i--) if (includesCell(goal,cells[i])) cells.splice(i,1);
    }
  }
  if (tactical && cells.some(c=>!reservedGoal(state,unit,c))) {
    for (let i=cells.length-1;i>=0;i--) if (reservedGoal(state,unit,cells[i])) cells.splice(i,1);
  }
  const orders = tactical ? roleOrders(state,unit,detour) : null;
  const cover = cell => orders ? orders.terrain(cell) : terrainAt(state, cell).cover * weight.cover;

  const errands = tasks.map((goal) => travelCosts(state, unit, goal, FOE_COST));
  const advanceWeight = Math.max(weight.errand,orders?.advance ?? 0);
  const farFrom = (cell) => Math.min(...errands.map((costs) => costs.get(`${cell.x},${cell.y}`) ?? Infinity));
  const precious = orders ? orders.leader : !rash && isPrecious(state, unit);

  let best = null;
  const dangers = new Map();
  try {
    for (const cell of cells) {
      // 그 칸에 있다고 치고 계산한 뒤 제자리로 돌려놓는다.
      Object.assign(unit, { x: cell.x, y: cell.y });
      const danger = orders ? orders.danger(home) : precious ? dangerHere(state, unit, weight) : 0;
      dangers.set(cell, danger);
      if (errands.length) {
        // 맡은 일이 있으면 그쪽으로 가면서, 도착한 자리에서 할 수 있는 가장 좋은 행동을 한다.
        const far = farFrom(cell);
        const here = optionsHere(state, id, weight, home, orders).filter(({ score }) => score > 0)
          .reduce((a, b) => (b.score > a.score ? b : a), { action: { type: 'wait' }, score: 0 });
        const advance = far === Infinity ? -1e6 : -far * advanceWeight;
        const total = here.score + cover(cell) - danger + advance + (far === 0 ? 1e6 : 0);
        if (!best || total > best.total) best = { total, move: { x: cell.x, y: cell.y }, action: here.action };
        continue;
      }
      for (const { action, score } of optionsHere(state, id, weight, home, orders)) {
        if (score===-Infinity || (action.type==='attack' && blocked.has(action.target))) continue;
        const total = score + cover(cell) - cell.cost - danger;
        if (!best || total > best.total) best = { total, move: { x: cell.x, y: cell.y }, action };
      }
    }
  } finally {
    Object.assign(unit, home);
  }
  if (state.autoMedic && unit.medic && !errands.length && !detour && best?.total!==Infinity) {
    const support = rescue(state,unit,cells,best);
    if (support) return support;
  }
  // 퇴각하면 안 되는 부대는 잃는 것이 더 큰 공격을 하지 않고 자리를 고른다.
  if (best && (!precious || errands.length || unit.ai === 'guard' || best.total > 0)) return { move: best.move, action: best.action };

  // 적이 전멸한 뒤에도 다음 경유지로 바뀐 칸 위에 아군이 서 있으면 비워 준다.
  const stay = { move: cells.some(c=>c.x===home.x && c.y===home.y) ? home : {x:cells[0].x,y:cells[0].y}, action: { type: 'wait' } };
  let foes = foesOf(state, unit);
  if (detour && blocked.size && foes.some(foe=>!blocked.has(foe.id))) {
    foes=foes.filter(foe=>!blocked.has(foe.id));
  }
  if (unit.ai !== 'advance' || !foes.length) return stay;

  // 칠 상대가 없으면 가장 빨리 닿는 적에게 다가간다.
  let goal = {far:Infinity};
  for (const foe of foes) {
    const costs = travelCosts(state, unit, foe);
    const from = costs.get(`${home.x},${home.y}`) ?? Infinity;
    // 앞이 꽉 막혔을 때는 실제로 멈출 수 있는 칸이 더 가까워지는 다른 표적을 찾는다.
    if (orders && detour && !cells.some(c=>(costs.get(`${c.x},${c.y}`) ?? Infinity)<from)) continue;
    const far = from - (orders?.approach(foe) ?? 0);
    if (far < goal.far) goal = { far, costs };
  }
  // 아직 적에게 갈 수 없으면 개방 예정 지점으로 이동한다.
  if (goal.far === Infinity && state.siege?.passages) {
    for (const p of state.siege.passages) {
      if (!p.turn || p.open) continue;
      for (const [x,y] of p.cells) {
        const costs = travelCosts(state,unit,{x,y});
        const far = costs.get(`${home.x},${home.y}`) ?? Infinity;
        if (far < goal.far) goal = {far,costs};
      }
    }
  }
  if (goal.far === Infinity) return stay;
  const rank = cell => {
    const far = goal.costs.get(`${cell.x},${cell.y}`) ?? Infinity;
    if (orders) return far + (dangers.get(cell)*5-cover(cell))/unit.maxTroops;
    return far - cover(cell)/1000 + dangers.get(cell)/100;
  };
  const next = cells.reduce((a, b) => (rank(b) < rank(a) ? b : a));
  return { move: { x: next.x, y: next.y }, action: { type: 'wait' } };
}

// 다음에 움직일 유닛. 적과 가까운 유닛부터 움직여 길이 막히지 않게 한다.
export function nextToAct(state) {
  let next = null;
  for (const unit of state.units) {
    if (!canAct(state, unit)) continue;
    const gap = Math.min(...foesOf(state, unit).map((foe) => distance(unit, foe)));
    const priority = state.autoTactics && unit.side===state.sides[0] ? initiative(state,unit,gap) : gap;
    if (!next || priority < next.priority) next = {unit,priority};
  }
  return next?.unit ?? null;
}
