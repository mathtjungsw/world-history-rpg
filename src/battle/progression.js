import { corpsOf } from './corps.js';
import { canGuard, guardNote } from './cover.js';
import { FIELD_LEVEL, fieldDrill } from './discipline.js';
import { EXP } from './growth.js';
import { LESSON_LEVEL, reward } from './lessons.js';
import { maneuverNote } from './maneuver.js';
import { care } from './medicine.js';
import { navalNote } from './naval.js';
import { baseType, levels, promotion } from './promotion.js';
import { shootingNote } from './ranged.js';
import { TYPES } from './rules.js';
import { SIGNATURE_LEVEL, skillOf, skillRule, skillScope } from './signature.js';
import { AUTO_STRATEGY_LEVEL, formationOf, planOf } from './strategy.js';

// 새 능력을 지급하지 않는다. 현재 출전의 표식과 실제 판정에 쓰이는 기준으로만 학습표를 만든다.
function role(unit) {
  const type = corpsOf(unit) ?? TYPES[unit.type];
  const plan = planOf(unit);
  const detail = [
    (unit.corps ? '직접 지휘 · ' : '')+'기본 이동 '+type.move+' · 사거리 '+type.range+' · 반격 '+(type.reply ?? type.range),
    type.trait, canGuard(unit) && guardNote, shootingNote(unit), maneuverNote(unit), navalNote(unit),
    plan && '직접 지휘 · '+plan.name+' 1회 · '+plan.detail,
    plan && unit.strategy.plan === 'field' && '직접 지휘 화계 · 현재 병력 75% + 최대 병력 25%',
    unit.medic && '직접 지휘 · '+care.cleanse.name+' 1회 · '+care.cleanse.detail,
    unit.basicOrders && '기본 자동 전투에서는 기초 병과의 이동·사거리·반격을 따릅니다.',
  ].filter(Boolean).join('\n');
  return {level:levels[0], title:(unit.afloat ? '승선 · ' : '')+type.name, detail};
}

function fieldStep(unit) {
  // 승선한 새 장수는 다음 육상 출전에서 쓸 전술만 예고한다. 표식이 없는 옛 저장은 그대로 둔다.
  const shore = unit.afloat && unit.drill === false;
  const land = shore ? {...unit, type:baseType(unit), corps:unit.landCorps, afloat:false, drill:true} : unit;
  const drill = fieldDrill(land);
  if (!drill) return {level:FIELD_LEVEL, title:'병종 전술', detail:'새 전술 없이 기본 역할을 이어갑니다.', skip:true};
  const {name:title, detail} = drill;
  return {
    level:FIELD_LEVEL, title:title+(shore ? ' · 육상 전용' : ''),
    detail:(shore ? '승선 중에는 적용되지 않습니다.\n' : '')+'직접 지휘 · '+detail,
    popup:title+(shore ? ' · 육상 전용' : ' 습득!'),
  };
}

export function growthSteps(unit) {
  if (!unit.general || !unit.growth) return [];
  const path = promotion(unit);
  const steps = [role(unit)];
  if (unit.lesson) {
    const title = reward(unit);
    steps.push({level:LESSON_LEVEL, title, detail:'주특기 · 전투당 '+(unit.lesson.base+1)+'회 · 마지막 1회는 직접 지휘용', popup:title});
  }
  if (path) path.names.slice(1).forEach((name,i) => {
    steps.push({level:levels[i+1], title:name, detail:(i ? '최종' : '1차')+' 승급 · 계급장 변경', popup:name+' 승급!'});
  });
  if (unit.medic) {
    const {name,level,detail} = care.relief;
    steps.push({level, title:name, detail:'직접 지휘 1회 · '+detail, popup:name+' 습득!'});
  }
  if (unit.strategy && unit.strategy.plan !== 'ward') {
    const effect = unit.strategy.plan === 'field' ? '강화 화계와 보충분' : '회복 보충분';
    steps.push({level:AUTO_STRATEGY_LEVEL, title:'책략가 자동 강화', detail:'설정을 켜면 5턴부터 '+effect+' 사용 · 직접 지휘 위력은 그대로', popup:'자동 강화 가능'});
  }
  const skill = skillOf(unit);
  steps.push(skill ? {
    level:SIGNATURE_LEVEL, title:skill.name, detail:'고유 기술 · '+skillScope(unit)+' · 전투당 1회\n'+skillRule(unit)+
      (formationOf(unit) ? '\n육상 강화 · 승선 시 기본 3칸 봉쇄' : ''),
    popup:skill.name+' 습득!',
  } : {level:SIGNATURE_LEVEL, title:'고유 기술', detail:'이번 출전에는 고유 기술이 없습니다.', skip:true});
  steps.push(fieldStep(unit));
  return steps.sort((a,b) => a.level-b.level);
}

// 한 행동에서 여러 단계를 넘거나 같은 레벨에 승급과 습득이 겹쳐도 전투·결과의 순서는 같다.
export const growthChanges = (unit, from) => growthSteps(unit)
  .filter(step => step.popup && step.level > from && step.level <= unit.level);

export function nextGrowth(unit, steps = growthSteps(unit)) {
  const next = steps.filter(step => step.popup && step.level > unit.level);
  if (!next.length) return '매 레벨 능력치 성장';
  const level = next[0].level;
  return '레벨 '+level+' · '+next.filter(s=>s.level===level).map(s=>s.title).join(' · ')+'까지 '+(level-unit.level)+'레벨';
}

// 부상·배치 병력과 별개로 남은 경험치와 성장 증가분만 보여 준다.
export function projection(unit, level) {
  const gap = level - unit.level;
  if (!Number.isSafeInteger(gap) || gap <= 0) return null;
  return {
    exp:gap*EXP.level-unit.exp,
    stats:Object.fromEntries(Object.entries(unit.growth).map(([key,value]) => [key,value*gap])),
  };
}
