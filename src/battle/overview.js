import { reachable } from './movement.js';
import { canStrike, extent } from './discipline.js';
import { passageAt, passageText } from './siege.js';
import { wallAt, inBattle, terrainAt, terrainName } from './state.js';

const attackStops = (state,u) => u.ai === 'guard' ? [{ x:u.x, y:u.y, stop:true }] : reachable(state,u.id).values();

// 기병이 공격을 마친 배치에서, 이 칸을 공격할 수 있는 적만 한 부대씩 센다.
// 퇴각한 수문장을 제외하면 이동 판정에서도 그 문이 열린다. 실제 행동 순서는 예측하지 않는다.
export function cavalryThreats(state, unit, target, result) {
  const counts = { spear:0, infantry:0 };
  if (unit.type !== 'cavalry' || unit.afloat || !result.attackerLeft) return counts;
  return threatsAfter(state,unit,target,result,counts);
}

// 포격으로 함께 퇴각하는 적과 궁기병이 사격 후 옮길 위치까지 반영한다.
export function cavalryRisk(state, unit, target, result, withdraw) {
  if (!result.attackerLeft) return 0;
  return threatsAfter(state,unit,target,result,{cavalry:0},withdraw).cavalry;
}

function threatsAfter(state, unit, target, result, counts, withdraw) {
  const position = withdraw ? {...unit,x:withdraw.x,y:withdraw.y} : unit;
  const fallen = (result.extra ?? []).filter(h=>!h.left).map(h=>h.id);
  if (!result.defenderLeft) fallen.push(target.id);
  const after = !withdraw && !fallen.length ? state : { ...state,
    units:state.units.filter(u=>!fallen.includes(u.id)).map(u=>u===unit ? position : u) };
  for (const foe of after.units) {
    if (foe.side === unit.side || !inBattle(foe) || foe.confused || foe.afloat || !Object.hasOwn(counts,foe.type)) continue;
    for (const at of attackStops(after,foe)) {
      if (at.stop && canStrike(foe,position,at)) {
        counts[foe.type]++;
        break;
      }
    }
  }
  return counts;
}

// 현재 배치에서 한 적이 움직인 뒤 일반 공격할 수 있는 칸의 합집합.
// 다른 적의 선행 이동, 턴 이벤트, 책략과 반격은 예측하지 않는다.
export function dangerCells(state, player) {
  const cells = new Map();
  const occupied = new Set(state.units.filter(u => inBattle(u) && u.side !== player).map(u => u.y * state.rows[0].length + u.x));
  const width = state.rows[0].length;
  for (const u of state.units) {
    if (!inBattle(u) || u.side === player || u.confused) continue;
    const range = extent(u);
    for (const from of attackStops(state,u)) {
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
