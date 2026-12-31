import { active, counterRange, fieldName } from '../battle/discipline.js';
import { cavalryRisk } from '../battle/overview.js';
import { FOCUS_BONUS } from '../battle/ranged.js';
import { distance, getUnit } from '../battle/state.js';

export const ranged = unit => !unit.afloat && ['archer','horsearcher','musket','cannon','chariot'].includes(unit.type);
export const direction = (u,c) => c.x<u.x ? '왼쪽' : c.x>u.x ? '오른쪽' : c.y<u.y ? '위' : '아래';

export function shotPreview(state,unit,target,result,withdraw,edge,back,experience) {
  const range = distance(unit,target);
  const reply = counterRange(target);
  const riders = cavalryRisk(state,unit,target,result,withdraw);
  const row = (name,damage,left) => name+' −'+damage+(left ? ' (잔여 '+left+')' : ' 퇴각');
  let bonus = '';
  if (result.focus) bonus = '집중 사격 +'+FOCUS_BONUS+'%';
  if (range===3 && active(unit)==='archer') bonus = fieldName(unit);
  return [
    '거리 '+range+'칸 / 적 반격 '+reply+'칸',
    [bonus,edge.replace(/^ · /,'').trim()].filter(Boolean).join(edge.startsWith('\n') ? '\n' : ' · '),
    row(target.name,result.damage,result.defenderLeft),
    ...result.extra.map(h=>'포격 20% '+row(getUnit(state,h.id).name,h.damage,h.left)),
    range>reply ? '반격 범위 밖' : back,
    withdraw && '사격 후 이동 · '+direction(unit,withdraw)+' 한 칸',
    riders && '적 기병 '+riders+'부대 접근 가능',
    experience.replace(' · ',''),
  ].filter(Boolean).join('\n');
}
