import { attackTargets, forecastAttack, forecastTactic, tacticTargets } from '../battle/combat.js';
import { reachable, travelCosts } from '../battle/movement.js';
import { canAct } from '../battle/actions.js';
import { distance, getUnit, inBattle, terrainAt } from '../battle/state.js';

// 적의 행동을 정한다. 상태를 바꾸지 않고 무작위도 쓰지 않아 같은 상황에서는 늘 같은 행동을 한다.

const WEIGHT = {
  retreat: 400, // 상대를 퇴각시킬 때 더하는 점수
  leader: 1.4, // 승패가 걸린 상대를 칠 때 곱하는 값
  counter: 0.6, // 반격으로 잃는 병력을 빼는 비율
  cover: 100, // 방어에 좋은 지형을 고르는 정도
  heal: 0.8,
  confuse: 0.25,
};

const foesOf = (state, unit) => state.units.filter((one) => inBattle(one) && one.side !== unit.side);

// 퇴각하면 승패가 갈리는 유닛인가
const isLeader = (state, unit) =>
  [...state.win, ...state.lose].some((one) => one.type === 'defeat' && one.unit === unit.id);

function damageScore(state, target, damage) {
  const score = damage + (damage >= target.troops ? WEIGHT.retreat : 0);
  return isLeader(state, target) ? score * WEIGHT.leader : score;
}

function tacticScore(state, id, name, target) {
  const { change } = forecastTactic(state, id, name, target.id);
  if (name === 'fire') return damageScore(state, target, -change);
  if (name === 'heal') return change * WEIGHT.heal;
  return target.troops * WEIGHT.confuse;
}

function optionsHere(state, id) {
  const attacks = attackTargets(state, id).map((target) => {
    const { damage, counter } = forecastAttack(state, id, target.id);
    return {
      action: { type: 'attack', target: target.id },
      score: damageScore(state, target, damage) - counter * WEIGHT.counter,
    };
  });
  const tactics = Object.keys(getUnit(state, id).tactics).flatMap((name) =>
    tacticTargets(state, id, name).map((target) => ({
      action: { type: 'tactic', name, target: target.id },
      score: tacticScore(state, id, name, target),
    })));
  return [...attacks, ...tactics];
}

// { move: {x, y}, action: { type: 'attack' | 'tactic' | 'wait', ... } }
export function decide(state, id) {
  const unit = getUnit(state, id);
  const home = { x: unit.x, y: unit.y };
  const cells = [...reachable(state, id).values()].filter(({ stop }) => stop);
  const cover = (cell) => terrainAt(state, cell).cover * WEIGHT.cover;

  let best = null;
  try {
    for (const cell of cells) {
      // 그 칸에 있다고 치고 계산한 뒤 제자리로 돌려놓는다.
      Object.assign(unit, { x: cell.x, y: cell.y });
      for (const { action, score } of optionsHere(state, id)) {
        const total = score + cover(cell) - cell.cost;
        if (!best || total > best.total) best = { total, move: { x: cell.x, y: cell.y }, action };
      }
    }
  } finally {
    Object.assign(unit, home);
  }
  if (best) return { move: best.move, action: best.action };

  const stay = { move: home, action: { type: 'wait' } };
  const foes = foesOf(state, unit);
  if (unit.ai === 'hold' || !foes.length) return stay;

  // 칠 상대가 없으면 가장 빨리 닿는 적에게 다가간다.
  let goal = null;
  for (const foe of foes) {
    const costs = travelCosts(state, unit, foe);
    const far = costs.get(`${home.x},${home.y}`) ?? Infinity;
    if (!goal || far < goal.far) goal = { far, costs };
  }
  if (goal.far === Infinity) return stay;
  const rank = (cell) => (goal.costs.get(`${cell.x},${cell.y}`) ?? Infinity) - cover(cell) / 1000;
  const next = cells.reduce((a, b) => (rank(b) < rank(a) ? b : a));
  return { move: { x: next.x, y: next.y }, action: { type: 'wait' } };
}

// 다음에 움직일 유닛. 적과 가까운 유닛부터 움직여 길이 막히지 않게 한다.
export function nextToAct(state) {
  let next = null;
  for (const unit of state.units) {
    if (!canAct(state, unit)) continue;
    const gap = Math.min(...foesOf(state, unit).map((foe) => distance(unit, foe)));
    if (!next || gap < next.gap) next = { unit, gap };
  }
  return next?.unit ?? null;
}
