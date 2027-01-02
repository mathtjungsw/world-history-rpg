import { closed, installSiege, passageAt, wallAt } from './siege.js';
import { assignment, corps } from './corps.js';
import { signatures, warnSkills } from './signature.js';
import { directOrders } from './discipline.js';
import { training } from './lessons.js';
import { strategyFor } from './strategy.js';
import { statsAt } from './growth.js';
import { deploy, recommended } from './muster.js';
import { SIDES, TACTICS, TERRAIN, TYPES, shipOf } from './rules.js';

// 전투 상태는 함수가 없는 단순한 자료라서 그대로 저장하고 불러올 수 있다.

export const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const gate = { ...TERRAIN['.'], name: '성문', cover: .25 };
export const terrainAt = (state, cell) => {
  const p = passageAt(state,cell);
  if (p && !closed(state,p)) return TERRAIN['.'];
  if (p && !p.breach) return gate;
  return TERRAIN[state.rows[cell.y]?.[cell.x]] ?? null;
};
// 배의 갑판 위에서는 같은 지형을 다른 이름으로 부른다. 효과는 같다.
const DECK_NAMES = { '.': '갑판', f: '엉킨 돛', m: '돛대', c: '뒷갑판' };
export const terrainName = (state, { x, y }) =>
  state.theme==='earthwork' && state.rows[y][x]==='c' ? '흙 보루' :
  (state.theme === 'deck' && DECK_NAMES[state.rows[y][x]]) || terrainAt(state, { x, y }).name;
export const inBattle = (unit) => unit.troops > 0;
export const unitAt = (state, x, y) =>
  state.units.find((unit) => inBattle(unit) && unit.x === x && unit.y === y) ?? null;

export function getUnit(state, id) {
  const unit = state.units.find((one) => one.id === id);
  if (!unit) throw new Error(`없는 유닛: ${id}`);
  return unit;
}

export { wallAt };
export const gateAt = (state,cell) => !!passageAt(state,cell);
export const gateClosed = (state,cell) => closed(state,cell ? passageAt(state,cell) : state.siege?.passages?.[0] ?? state.siege);

export function placeDefenders(state) {
  if (state.siege) for (const u of state.units) {
    if (wallAt(state,u) && (u.ai === 'guard' || u.ai === 'hold')) u.rampart = true;
  }
  return state;
}

export const canEnter = (state, unit, cell) => {
  const terrain = terrainAt(state, cell);
  if (wallAt(state,cell)) return false;
  const p=passageAt(state,cell);
  // 종전 단일 성문에서는 수비 진영만 문을 통과할 수 있었다.
  if (p && closed(state,p) && (p.cells || unit.side !== state.sides[1])) return false;
  return terrain !== null && Boolean(terrain.water) === Boolean(unit.afloat) && !terrain.blocks.includes(unit.type);
};

// 바다 전투(data.sea)에서는 ashore로 적은 부대만 땅에 있고 나머지는 배를 탄다.
// 배를 탄 부대면 그 전투에서 흔히 타는 배(data.ship)를, 땅에 있으면 null을 돌려준다.
export const shipIn = (data, place) => (data.sea && !place.ashore ? data.ship ?? 'panok' : null);

// 전투 자료의 한 줄로 부대를 만든다. roster는 createBattle과 같다. ship: 배를 탔으면 흔히 타는 배. 자리에 배(place.ship)를 적으면 그 배를 탄다.
// ally는 새로 출전하는 아군과 아군 능력치를 표시하는 미리보기에서만 켠다.
export function createUnit(place, officers, roster = {}, ship = null, ally = false) {
  const officer = officers[place.officer];
  if (!officer) throw new Error(`없는 장수: ${place.officer}`);
  const initial = place.level ?? officer.level ?? 1;
  const grown = officer.soldier ? null : roster[place.officer];
  // 아군은 처음 합류할 때만 배치 레벨을 사용한다.
  const level = grown?.level ?? initial;
  const stats = statsAt(officer, level);
  const branch = corps[officer.soldier ? place.corps : officer.corps ?? assignment[place.officer]];
  const type = ship ? place.ship ?? shipOf(officer, ship) : officer.type;
  return {
    id: place.id ?? place.officer,
    officer: place.officer,
    name: place.name ?? officer.name,
    general: !officer.soldier,
    ...(branch && branch.type === officer.type && (ship ? { landCorps: branch.id } : { corps: branch.id })),
    ...(!officer.soldier && Object.hasOwn(signatures,place.officer) && { signature:{used:false} }),
    type,
    ...(ship && { afloat: true }),
    // 전투 단위로만 저장한다. 표식 없는 옛 전투에는 새 명령과 내성을 소급하지 않는다.
    ...(ship && TYPES[type]?.fireResist && { fireResist:TYPES[type].fireResist }),
    ...(ship && ally && !officer.soldier && officer.growth && TYPES[type]?.order && { navalUsed:false }),
    side: place.side,
    x: place.x,
    y: place.y,
    level,
    exp: grown?.exp ?? 0,
    growth: officer.growth ? { ...officer.growth } : null,
    troops: place.troops ?? stats.troops,
    maxTroops: place.troops ?? stats.troops,
    attack: stats.attack,
    defense: stats.defense,
    intellect: stats.intellect,
    ...(ally && !officer.soldier && officer.growth
      ? { ...training(place.officer, officer, level), drill: !ship, direct: true }
      : { tactics: { ...officer.tactics } }),
    // 이전 전투에는 이 필드가 없다. 새 출전부터 보병의 대기를 엄호 대기로 바꾼다.
    ...(ally && !ship && !officer.soldier && officer.growth && type === 'infantry' && { guarding:false }),
    ...(ally && !ship && !officer.soldier && officer.growth && (type === 'musket' || type === 'horsearcher') && { shooting:true }),
    ...(ally && !ship && !officer.soldier && officer.growth && (type === 'chariot' || type === 'elephant') && { maneuver:true }),
    ...(ally && !ship && !officer.soldier && officer.growth && officer.type === 'strategist' && { strategy:strategyFor(officer) }),
    ...(ally && !officer.soldier && officer.growth && officer.type === 'healer' && type === 'healer'
      && { medic:{ earned:0, cleanse:false, relief:false } }),
    ai: place.ai ?? 'advance', // hold: 적이 닿을 거리에 올 때까지 자리를 지킨다. guard: 자리를 떠나지 않는다
    confused: false,
    movedFrom: null,
    acted: false,
  };
}

// 단독 저장 대조에서도 H14 이전의 배치와 병력으로 확인한다. 새 저장에 옛 전투를 넣지 않는다.
const earlierFields = new WeakMap();
export const priorBattle = state => earlierFields.get(state)?.();

// 전투 자료와 장수 자료로 새 전투를 만든다.
// 병력은 항상 최대로 시작하므로 지난 전투에서 퇴각한 장수도 복귀한다.
// roster: 지난 전투까지 키운 장수 { 장수: { level, exp } }
// picked: 고른 장수. 주지 않으면 추천하는 장수가 나간다.
export function createBattle(data, officers, roster = {}, picked) {
  const state = {
    ...(data.training && { autoCorps: true }),
    rows: [...data.rows],
    theme: data.theme ?? '', // 'snow'면 눈 덮인 땅, 'sand'면 사막, 'night'면 밤, 'fog'면 안개 낀 땅, 'deck'이면 배의 갑판으로 그린다
    build: data.build ?? '', // 성을 짓는 방식. 'west' 유럽, 'classic' 그리스와 로마, 'islam' 이슬람, 'levant' 옛 서아시아, 'indic' 옛 인도, 비우면 동아시아
    sides: [...data.sides],
    side: data.sides[0],
    turn: 1,
    result: null,
    win: structuredClone(data.win),
    ...(data.fieldVersion && { fieldVersion:data.fieldVersion }),
    ...(data.routeLevels && { routeLevels: true }),
    ...(data.route && { route: { ...structuredClone(data.route), index:0, held:0, holding:false } }),
    lose: structuredClone(data.lose),
    units: [],
    flags: [],
    // 정해진 부대가 그 칸에서 행동을 마치면 태우는 사람
    pickups: (data.pickups ?? []).map(({ id, x, y, by }) => ({ id, x, y, by, taken: false })),
  };
  if (state.sides.length !== 2 || state.sides.some((side) => !SIDES[side])) {
    throw new Error('진영은 두 개여야 한다');
  }
  if (state.rows.some((row) => row.length !== state.rows[0].length)) throw new Error('맵의 줄 길이가 다르다');

  // 직접 고른 장수만 구판 복원에 넘긴다. 기본 추천은 각 판의 후보에서 뽑는다.
  const selected = picked === undefined ? recommended(data, officers) : picked;
  const deployment = deploy(data, officers, selected);
  for (const place of deployment) {
    const unit = createUnit(place, officers, place.side === data.sides[0] ? roster : {}, shipIn(data, place), place.side === data.sides[0]);
    if (!TYPES[unit.type]) throw new Error(`${unit.id}: 없는 병과`);
    if (!state.sides.includes(unit.side)) throw new Error(`${unit.id}: 없는 진영`);
    if (Object.keys(unit.tactics).some((name) => !TACTICS[name])) throw new Error(`${unit.id}: 없는 책략`);
    // 투스타르 여울에 전차를 초빙한 경우처럼 원래 자리에 설 수 없을 때만 빈 후보 칸을 쓴다.
    if (place.guest && !canEnter(state, unit, unit)) {
      const spare = data.muster.spots.slice(selected.length).find(([x, y]) =>
        canEnter(state, unit, {x, y}) && !unitAt(state, x, y) &&
        !deployment.some(p => p.x === x && p.y === y));
      if (spare) [unit.x, unit.y] = spare;
    }
    if (!canEnter(state, unit, unit)) throw new Error(`${unit.id}: 들어갈 수 없는 자리`);
    if (unitAt(state, unit.x, unit.y)) throw new Error(`${unit.id}: 이미 다른 유닛이 있는 자리`);
    if (state.units.some(({ id }) => id === unit.id)) throw new Error(`${unit.id}: 중복된 이름`);
    state.units.push(unit);
  }

  for (const condition of [...state.win, ...state.lose]) {
    for (const id of condition.units ?? (condition.unit ? [condition.unit] : [])) getUnit(state, id);
  }
  // 시작할 때의 모습. 레벨이 얼마나 올랐는지, 저장이 이 자료와 맞는지 볼 때 쓴다.
  if (data.siege) {
    installSiege(state,data.siege);
    placeDefenders(state);
  }
  directOrders(state, false);
  warnSkills(state);
  state.start = state.units.map(({ id, type, level, maxTroops }) => ({ id, type, level, maxTroops }));
  if (data.muster?.former || data.formerUnits) state.formationVersion = 1;
  if (data.priorField) earlierFields.set(state,()=>createBattle(data.priorField,officers,roster,picked));
  for (const { by } of state.pickups) getUnit(state, by);
  return state;
}
