import { corpsOf, activeCorps } from './corps.js';
import { TYPES } from './rules.js';

export const FIELD_LEVEL = 40;
const drills = {
  archer: '장거리 사격 · 사거리 3칸, 반격 2칸',
  spear: '관통 · 바로 뒤 적 한 부대에 위력 30% (뒤 부대의 방어·지형 적용)',
  infantry: '사선 공격 · 대각선 한 칸 공격',
  cavalry: '기동 · 이동력 +1칸',
  cannon: '포격 · 표적 상하좌우 적 최대 2부대에 위력 20% (위·오른쪽·아래·왼쪽 순)',
};

// 배에 오른 부대와 이전 버전의 진행 중 전투에는 육상 특성을 부여하지 않는다.
export function discipline(unit) {
  return unit.general && !unit.afloat && unit.drill && drills[unit.type] ? unit.type : null;
}

export const fieldName = unit => discipline(unit) === 'archer' && corpsOf(unit)?.range === 3 ? '정밀 사격' : drills[discipline(unit)]?.split(' · ')[0];

export const unitNote = unit => [unit.basicOrders ? '자동 기본 전술 · 병종 특성 끔' : corpsOf(unit)?.trait ?? TYPES[unit.type]?.trait, fieldNote(unit)].filter(Boolean).join(' · ');

export function fieldNote(unit) {
  const type = discipline(unit);
  if (!type) return '';
  let note = drills[type];
  if (type === 'archer' && corpsOf(unit)) {
    note = corpsOf(unit).range === 3 ? '정밀 사격 · 사거리 3칸 유지 · 거리 3 일반 공격 +5%' : '장거리 사격 · 사거리 3칸';
  }
  return (unit.level < FIELD_LEVEL ? '레벨 ' + FIELD_LEVEL + ' · ' : '') + '직접 지휘 · ' + note;
}

// 40레벨 특성은 직접 지휘에만, 병종 전술은 양측에 함께 적용한다.
export function directOrders(state, enabled, special = enabled || state.autoCorps) {
  for (const u of state.units) {
    if (u.drill || u.medic || u.navalUsed !== undefined) u.direct = enabled;
    if (u.corps) u.basicOrders = !special;
  }
}

export const active = u => u.direct && u.level >= FIELD_LEVEL ? discipline(u) : null;
export const movement = u => u.bound || u.rampart || u.gateDuty ? 0 : (activeCorps(u)?.move ?? TYPES[u.type].move) + (active(u) === 'cavalry' ? 1 : 0);
export const counterRange = u => activeCorps(u)?.reply ?? TYPES[u.type].range;
export const reach = u => active(u) === 'archer' || (u.rampart && u.type === 'archer') ? 3 : activeCorps(u)?.range ?? TYPES[u.type].range;
export const extent = u => active(u) === 'infantry' ? 2 : reach(u);
export function canStrike(u, target, origin = u) {
  const dx = Math.abs(origin.x - target.x), dy = Math.abs(origin.y - target.y);
  return dx + dy <= reach(u) || (dx === 1 && dy === 1 && active(u) === 'infantry');
}

export function rangeText(u) {
  return '이동 ' + movement(u) + ' · 사거리 ' + reach(u)
    + (active(u) === 'infantry' ? ' + 대각선' : '')
    + (reach(u) !== counterRange(u) ? ' · 반격 ' + counterRange(u) : '');
}
