import { EXP } from './growth.js';
import { TACTICS, TYPES } from './rules.js';
import { distance, getUnit, inBattle } from './state.js';

const perAction = 24;
export const SUPPORT_LIMIT = 4 * perAction;
export const CARE_RANGE = TACTICS.heal.range + TYPES.healer.reach;
export const care = {
  cleanse:{ name:'간파', level:1, detail:'동료 한 명의 혼란과 이동 봉쇄 해제' },
  relief:{ name:'구호', level:20, detail:'부상자와 그 옆 부상자 한 명을 각각 최대 20% 회복' },
};

export function medicRate(unit) {
  return Math.round(TACTICS.heal.power*100) + Math.min(6,Math.floor(unit.intellect/20));
}

export function medicNote(unit, inCombat = true) {
  if (!unit.medic) return '';
  return [
    '기본 자동 30% · 직접 지휘와 구조 우선은 최대 '+medicRate(unit)+'% (지력 20마다 +1%p, 최대 36%)',
    '실제 회복량에 따라 경험치 최대 '+perAction+' · '+(inCombat ? '이번 전투 '+unit.medic.earned+'/'+SUPPORT_LIMIT : '전투당 최대 '+SUPPORT_LIMIT),
    ...Object.entries(care).map(([key,skill]) => skill.name+' · '+skill.detail+' · 직접 지휘 '+
      (unit.level < skill.level ? skill.level+'레벨부터 1회' : unit.medic[key] ? '사용 완료' : '1회')),
  ].join('\n');
}

// 구호는 선택한 부대 바로 옆에서 남은 병력 비율이 가장 낮은 한 부대만 함께 치료한다.
function neighbor(state, target) {
  let other;
  for (const u of state.units) {
    if (u.side !== target.side || !inBattle(u) || u.troops >= u.maxTroops || distance(u,target) !== 1) continue;
    if (!other || u.troops*other.maxTroops < other.troops*u.maxTroops) other = u;
  }
  return other;
}

export function careTargets(state, unit, name) {
  if (!unit.medic || !unit.direct || unit.medic[name] || unit.level < care[name].level ||
      !inBattle(unit) || unit.confused || unit.acted) return [];
  return state.units.filter(u => u.side === unit.side && inBattle(u) && distance(unit,u) <= CARE_RANGE &&
    (name === 'cleanse' ? u!==unit && (u.confused || u.bound) : u.troops < u.maxTroops && neighbor(state,u)));
}

// 기본 자동으로 전환하더라도 같은 전투의 지원 경험치 한도를 공유한다.
const amount = (u,rate) => inBattle(u) ? Math.max(0,Math.min(u.maxTroops-u.troops,Math.round(u.maxTroops*rate/100))) : 0;
// 최대 병력의 1/3을 실제로 회복하면 한 행동의 상한에 도달한다.
const earned = (u,change) => Math.floor(3*perAction*change/u.maxTroops);
export function forecastCare(state, caster, name, target) {
  const special = care[name];
  if (special && !careTargets(state,caster,name).includes(target)) throw new Error('치료 기술을 쓸 수 없는 상대다');
  const effect = special ? {name:special.name,effect:'heal'} : {};
  if (name === 'cleanse') return {...effect, change:0, status:'cleanse', support:0};
  const other = name === 'relief' && neighbor(state,target);
  const enhanced = caster.direct || state.autoMedic;
  const change = amount(target,other ? 20 : enhanced ? medicRate(caster) : TACTICS.heal.power*100);
  let points = enhanced ? earned(target,change) : change ? EXP.hit : 0;
  if (other) {
    const healed = amount(other,20);
    effect.aid = {id:other.id,x:other.x,y:other.y,change:healed};
    points += earned(other,healed);
  }
  return {...effect,change,support:Math.max(0,Math.min(perAction,points,SUPPORT_LIMIT-caster.medic.earned))};
}

export function applyCare(state, caster, name, target, outcome) {
  caster.medic[name] = true;
  if (name === 'cleanse') {
    // 이미 행동을 마친 부대는 다시 움직일 수 없다.
    if (target.confused && target.skippedByConfusion) target.acted = false;
    target.confused = false;
    delete target.skippedByConfusion;
    delete target.bound;
    delete target.deceived;
  } else {
    getUnit(state,outcome.aid.id).troops += outcome.aid.change;
  }
}
