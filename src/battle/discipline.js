import { TYPES } from './rules.js';

export const FIELD_LEVEL = 40;
const drills = {
  archer: '장거리 사격 · 사거리 3칸, 반격 2칸',
  spear: '관통 · 바로 뒤의 적 한 부대에 30%',
  infantry: '사선 공격 · 대각선 한 칸 공격',
  cavalry: '기동 · 이동력 +1칸',
  cannon: '포격 · 인접한 적 최대 두 부대에 20%',
};

// 배에 오른 부대와 이전 버전의 진행 중 전투에는 육상 특성을 부여하지 않는다.
export function discipline(unit) {
  return unit.general && !unit.afloat && unit.drill && drills[unit.type] ? unit.type : null;
}

export const fieldName = unit => drills[discipline(unit)]?.split(' · ')[0];

export const unitNote = unit => TYPES[unit.type]?.trait ?? fieldNote(unit);

export function fieldNote(unit) {
  const type = discipline(unit);
  if (!type) return '';
  return (unit.level < FIELD_LEVEL ? '레벨 ' + FIELD_LEVEL + ' · ' : '') + '직접 지휘 · ' + drills[type];
}

// 명령을 내리는 동안만 적용한다. 자동 전투는 기본 공격과 기본 이동을 사용한다.
export function directOrders(state, enabled) {
  for (const u of state.units) if (u.drill) u.direct = enabled;
}

export const active = u => u.direct && u.level >= FIELD_LEVEL ? discipline(u) : null;
export const movement = u => u.bound ? 0 : TYPES[u.type].move + (active(u) === 'cavalry' ? 1 : 0);
export const counterRange = u => TYPES[u.type].range;
export const reach = u => counterRange(u) + (active(u) === 'archer' ? 1 : 0);
export const extent = u => active(u) === 'infantry' ? 2 : reach(u);
export function canStrike(u, target, origin = u) {
  const dx = Math.abs(origin.x - target.x), dy = Math.abs(origin.y - target.y);
  return dx + dy <= reach(u) || (dx === 1 && dy === 1 && active(u) === 'infantry');
}

export function rangeText(u) {
  return '이동 ' + movement(u) + ' · 사거리 ' + reach(u)
    + (active(u) === 'infantry' ? ' + 대각선' : '')
    + (active(u) === 'archer' ? ' · 반격 ' + counterRange(u) : '');
}
