import { passageAt, closed } from './siege.js';
import { movement } from './discipline.js';
import { canEnter, distance, getUnit, inBattle, terrainAt, unitAt } from './state.js';

// 그 병과가 그 칸에 들어서는 데 드는 이동 비용
export const costAt = (state, unit, cell) => {
  if (!unit.basicOrders && unit.corps === 'gaema' && state.rows[cell.y][cell.x] === 'f') return 3;
  const { cost, slow } = terrainAt(state, cell);
  return slow?.[unit.type] ?? cost;
};

const STEPS = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const key = (x, y) => `${x},${y}`;

// 적의 바로 옆이라 들어서면 멈춰야 하는 칸인가(지배 영역). 그 칸에 들어올 수 없는 적은 막지 못한다.
export const guarded = (state, unit, cell) =>
  state.units.some((foe) => foe.side !== unit.side && inBattle(foe) && distance(foe, cell) === 1 && canEnter(state, foe, cell));

// 갈 수 있는 칸을 찾는다. 아군은 지나갈 수 있지만 적은 지나갈 수 없다.
// 적의 바로 옆 칸에 들어서면 그 턴에는 더 나아가지 못한다. 처음부터 적 옆에 있던 부대는 떠날 수 있다.
// stop이 false인 칸은 아군이 있어 지나가기만 할 수 있다.
export function reachable(state, id) {
  const unit = getUnit(state, id);
  const limit = movement(unit);
  const cells = new Map([[key(unit.x, unit.y), { x: unit.x, y: unit.y, cost: 0, from: null, stop: true }]]);
  // 시나리오에서 개방 전 성문을 지키는 부대는 문이 열릴 때까지 문 위에서만 싸운다.
  const passage=state.siege && passageAt(state,unit);
  if (passage?.turn && closed(state,passage)) return cells;
  const open = [cells.get(key(unit.x, unit.y))];

  while (open.length) {
    open.sort((a, b) => a.cost - b.cost);
    const cell = open.shift();
    if (cells.get(key(cell.x, cell.y)) !== cell) continue;
    if (cell.from && guarded(state, unit, cell)) continue;
    for (const [dx, dy] of STEPS) {
      const next = { x: cell.x + dx, y: cell.y + dy };
      if (!canEnter(state, unit, next)) continue;
      const other = unitAt(state, next.x, next.y);
      if (other && other.side !== unit.side) continue;
      const cost = cell.cost + costAt(state, unit, next);
      const known = cells.get(key(next.x, next.y));
      if (cost > limit || (known && known.cost <= cost)) continue;
      const found = { ...next, cost, from: cell, stop: !other || other === unit };
      cells.set(key(next.x, next.y), found);
      open.push(found);
    }
  }
  return cells;
}

// 출발 칸부터 도착 칸까지의 길. 갈 수 없으면 null
export function pathTo(cells, x, y) {
  let cell = cells.get(key(x, y));
  if (!cell?.stop) return null;
  const path = [];
  for (; cell; cell = cell.from) path.unshift({ x: cell.x, y: cell.y });
  return path;
}

// 모든 칸에서 goal까지 가는 데 드는 이동 비용. 유닛이 길을 막는 것은 따지지 않고,
// foeCost를 주면 적이 있는 칸에 그만큼 더한다.
export function travelCosts(state, unit, goal, foeCost = 0) {
  const blocked = (cell) => {
    const other = foeCost && unitAt(state, cell.x, cell.y);
    return other && other.side !== unit.side ? foeCost : 0;
  };
  const costs = new Map([[key(goal.x, goal.y), 0]]);
  const open = [{ x: goal.x, y: goal.y, cost: 0 }];
  while (open.length) {
    open.sort((a, b) => a.cost - b.cost);
    const cell = open.shift();
    if (cell.cost > costs.get(key(cell.x, cell.y))) continue;
    const cost = cell.cost + costAt(state, unit, cell) + blocked(cell);
    for (const [dx, dy] of STEPS) {
      const from = { x: cell.x + dx, y: cell.y + dy };
      if (!canEnter(state, unit, from) || cost >= (costs.get(key(from.x, from.y)) ?? Infinity)) continue;
      costs.set(key(from.x, from.y), cost);
      open.push({ ...from, cost });
    }
  }
  return costs;
}
