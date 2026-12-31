import { guarded, reachable } from './movement.js';
import { distance, inBattle } from './state.js';

export const AUTO_FOCUS_TURN = 9;
export const FOCUS_BONUS = 15;
export const shooter = u => u.shooting && u.general && !u.afloat;
export function shootingNote(u) {
  if (!shooter(u)) return '';
  if (u.type === 'musket') return '집중 사격 · 이동하지 않고 두 칸 거리에서 일반 공격 시 위력 +'+FOCUS_BONUS+'%';
  if (u.type === 'horsearcher') return '사격 후 이동 · 직접 지휘로 제자리에서 두 칸 거리의 적을 쏜 뒤 한 칸 물러날 수 있습니다.';
  return '';
}

// 자동 지휘는 이동 후보마다 좌표를 바꾸어 본다. 실제 출발점과 다르면 제자리 사격이 아니다.
export function focused(state,u,target,origin=u) {
  return u.type === 'musket' && shooter(u) && !u.movedFrom && !u.confused &&
    (u.direct || (state.autoFocus && state.turn >= AUTO_FOCUS_TURN)) &&
    distance(u,origin) === 0 && distance(u,target) === 2;
}

// 반격은 원래 위치에서 먼저 받는다. 사격 후에는 이동 비용 1인 빈칸으로만 물러난다.
// 인접 교전, 이동 봉쇄, 수문장 임무, 산·강과 통행 제한은 원래 이동 규칙을 따른다.
export function withdrawalCells(state,u,target,forecast) {
  if (u.type !== 'horsearcher' || !shooter(u) || !u.direct || u.movedFrom || u.confused ||
      u.acted || !inBattle(u) || !inBattle(target) || u.side === target.side ||
      distance(u,target) !== 2 || !forecast.attackerLeft || guarded(state,u,u)) return [];
  return [...reachable(state,u.id).values()]
    .filter(c => c.stop && c.cost === 1 && distance(c,target) > 2 && !guarded(state,u,c))
    .map(({x,y}) => ({x,y}));
}
