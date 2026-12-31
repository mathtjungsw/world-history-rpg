import { distance, inBattle } from './state.js';

export const AUTO_COVER_TURN = 5;
export const canGuard = u => u.type === 'infantry' && u.general && !u.afloat && typeof u.guarding === 'boolean';
export const guardNote = '엄호 대기 · 다음 아군 차례까지 상하좌우 한 칸의 지상 아군이 일반 공격과 반격으로 받는 피해 10% 감소. 철벽·방패 방어와 중복되지 않습니다.';

// 직접 지휘에서 자동 전투로 바뀌어도 이미 한 대기는 유효하다.
// 엄호를 받는 쪽의 이동, 엄호하는 쪽의 퇴각·혼란은 바로 반영한다.
export function coverSource(state, target) {
  if (target.side !== state.sides?.[0] || target.afloat || !inBattle(target) ||
      target.warded || (target.braced && target.type === 'shield')) return;
  return state.units.find(u => u.guarding && canGuard(u) && u.side === target.side &&
    inBattle(u) && !u.confused && distance(u,target) === 1);
}

export function coverStatus(state, unit) {
  const source = coverSource(state,unit);
  return [unit.guarding && !unit.confused && inBattle(unit) ? '인접 아군 엄호 중' : '',
    source && source.name + '의 엄호 · 일반 피해 10% 감소'].filter(Boolean).join(' · ');
}
