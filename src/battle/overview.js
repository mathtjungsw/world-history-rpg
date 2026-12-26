import { reachable } from './movement.js';
import { canStrike, extent } from './discipline.js';
import { passageAt, passageText } from './siege.js';
import { wallAt, inBattle, terrainAt, terrainName } from './state.js';

// 현재 배치에서 한 적이 움직인 뒤 일반 공격할 수 있는 칸의 합집합.
// 다른 적의 선행 이동, 턴 이벤트, 책략과 반격은 예측하지 않는다.
export function dangerCells(state, player) {
  const cells = new Map();
  const occupied = new Set(state.units.filter(u => inBattle(u) && u.side !== player).map(u => u.y * state.rows[0].length + u.x));
  const width = state.rows[0].length;
  for (const u of state.units) {
    if (!inBattle(u) || u.side === player || u.confused) continue;
    const range = extent(u);
    const stops = u.ai === 'guard' ? [{ x: u.x, y: u.y, stop: true }] : reachable(state, u.id).values();
    for (const from of stops) {
      if (!from.stop) continue;
      for (let dy = -range; dy <= range; dy++) {
        const y = from.y + dy;
        if (y < 0 || y >= state.rows.length) continue;
        const span = range - Math.abs(dy);
        for (let x = Math.max(0, from.x - span); x <= Math.min(width - 1, from.x + span); x++) {
          const k = y * width + x;
          if ((x !== from.x || dy !== 0) && !occupied.has(k) && canStrike(u, {x,y}, from)) cells.set(k, { x, y });
        }
      }
    }
  }
  return [...cells.values()];
}

export function ground(state, cell) {
  const t = terrainAt(state, cell);
  const p = passageAt(state,cell);
  if (p) return passageText(state,p);
  const notes = [wallAt(state,cell) ? '성벽 · 통행 불가 · 수비 궁병 사거리 +1' : terrainName(state, cell)];
  if (t.name === '깊은 강') notes.push('육군 통행 불가');
  if (['얕은 강(여울)', '다리', '나루터'].includes(t.name)) notes.push('이동력 ' + t.cost);
  if (t.name === '얕은 강(여울)') notes.push('코끼리·대포·전차 통행 불가');
  if (t.cover) notes.push('엄폐 ' + Math.round(t.cover * 100) + '%');
  if (t.guard !== 1) notes.push('방어력 ×' + t.guard);
  if (t.heal) notes.push('턴 회복 ' + Math.round(t.heal * 100) + '%');
  if (t.fire !== 1) notes.push('화계 ×' + t.fire);
  return notes.join(' · ');
}
