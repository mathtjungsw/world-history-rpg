import { attackTargets, forecastAttack } from './combat.js';
import { reachable } from './movement.js';
import { getUnit, inBattle, terrainAt } from './state.js';

const better = (a, b) => {
  const index = a.findIndex((value, i) => value !== b[i]);
  return index >= 0 && a[index] < b[index];
};

// 지금 칠 수 있거나, 옮겨 가면 칠 수 있는 적마다 어디에 서서 칠지 고른다.
// 이미 닿는 적은 그 자리에서 치고, 아니면 반격이 적은 칸, 추가 피해가 큰 칸, 지형이 좋은 칸, 가까운 칸 순서로 고른다.
export function approaches(state, id) {
  const unit = getUnit(state, id);
  const found = new Map(attackTargets(state, id).map((target) => [target.id, { x: unit.x, y: unit.y }]));
  if (unit.movedFrom || !inBattle(unit)) return found;
  const near = new Set(found.keys());
  const best = new Map();
  for (const { x, y, cost, stop } of reachable(state, id).values()) {
    if (!stop) continue;
    const moved = { ...state, units: state.units.map((one) => (one === unit ? { ...unit, x, y } : one)) };
    for (const target of attackTargets(moved, id)) {
      if (near.has(target.id)) continue;
      const { counter, extra } = forecastAttack(moved, id, target.id, unit);
      const rank = [counter, -extra.reduce((sum,h) => sum+h.damage,0), -terrainAt(state, { x, y }).cover, cost];
      if (best.has(target.id) && !better(rank, best.get(target.id))) continue;
      best.set(target.id, rank);
      found.set(target.id, { x, y });
    }
  }
  return found;
}
