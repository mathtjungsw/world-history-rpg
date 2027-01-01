import { TACTICS } from './rules.js';

// 새로 출전하는 아군 육상 책략가에만 붙인다. 장수의 영구 능력치와 기본 책략은 그대로 둔다.
export const plans = {
  field: { name:'지형 책략', range:3, ally:false, detail:'숲에서 연환화계, 여울·나루에서 수계, 산에서 낙석 중 한 번' },
  inspire: { name:'고무', range:3, ally:true, detail:'아직 행동하지 않은 동료의 이번 차례 일반 공격 피해 +20%' },
  ward: { name:'철벽', range:3, ally:true, detail:'자신 또는 아군이 다음 아군 차례까지 받는 일반 공격 피해 −30% · 방패 대기와 중복 불가' },
};

export function strategyFor(officer) {
  const plan = officer.tactics?.fire ? 'field' : officer.tactics?.heal ? 'inspire' : 'ward';
  return { plan, used:false };
}

export const planOf = unit => plans[unit.strategy?.plan];
export const planLabel = unit => planOf(unit).name + (unit.strategy.used ? ' 0/1' : ' 1/1');
export const AUTO_STRATEGY_LEVEL = 20;
export const enhancedAuto = (unit,state) => !!state?.autoStrategy && !!unit.strategy && unit.level >= AUTO_STRATEGY_LEVEL && state.turn >= 5;

export function strategyNote(unit, turn = 1) {
  const plan = planOf(unit);
  if (!plan) return '';
  const fire = unit.tactics.fire !== undefined;
  const notes = [planLabel(unit)+' · 직접 지휘 '+plan.range+'칸 · '+plan.detail];
  if (fire) notes.push('강화 화계 · 현재 병력 75% + 최대 병력 25%로 위력 계산');
  if (unit.strategy.refill) {
    notes.push('5턴 보충 · '+TACTICS[unit.strategy.refill].name+' 1회'+(unit.strategy.spent ? ' 사용 완료' : ''));
  } else if (fire || unit.tactics.heal !== undefined) {
    notes.push(turn >= 5 ? '5턴 보충 없음 · 당시 최대 횟수' :
      '5턴 시작에 소모한 책략 1회 보충 · '+(fire && unit.tactics.heal !== undefined ? '화계 우선, 없으면 회복' : fire ? '화계' : '회복'));
  }
  return notes.join('\n');
}

// 예비 횟수를 별도 재고로 더하지 않는다. 남은 횟수 가운데 자동 사용을 허용할 몫만 구분한다.
export function replenish(unit, turn) {
  if (turn !== 5 || !unit.strategy || unit.strategy.refill || !unit.troops) return;
  const key = ['fire','heal'].find(k => unit.tactics[k] < unit.tacticMax[k]);
  if (!key) return;
  unit.tactics[key]++;
  unit.strategy.refill = key;
}

export function fireStrength(state, caster) {
  return caster.strategy && (caster.direct || enhancedAuto(caster,state))
    ? (3 * caster.troops + caster.maxTroops) / 4 : caster.troops;
}

const chain = { name:'연환화계', effect:'fire', factor:1.5, spread:.3 };
const flood = { name:'수계', effect:'gust', factor:1.3 };
const rock = { name:'낙석', effect:'boulder', factor:1.4 };
export function fieldPlan(state, target) {
  if (state.theme === 'deck' || target.afloat) return;
  const tile = state.rows[target.y]?.[target.x];
  if (tile === 'f') return chain;
  if (tile === 'm') return rock;
  if (['r','n','N'].includes(tile)) return flood;
}

export function planTarget(state, caster, target) {
  const {plan} = caster.strategy;
  if (plan === 'field') return !!fieldPlan(state,target);
  if (plan === 'inspire') return target !== caster && !target.acted && !target.confused && !target.inspired;
  return !target.warded && !target.braced;
}

export function statusNote(unit) {
  return [
    unit.warded && '철벽 · 다음 아군 차례까지 받는 일반 공격 피해 −30%',
    unit.inspired && '고무 · 이번 차례 일반 공격 피해 +20%',
    unit.disrupted && '교란 · 이번 차례 반격 불가',
    unit.deceived && '표리비흥 · 한 턴 혼란 · 방어 −20%',
  ].filter(Boolean).join(' · ');
}

// 고유 기술의 기본 십자 봉쇄는 유지한다. 추가 판정은 새 아군 책략가에게만 적용한다.
const formations = {
  zhugeliang:{ disrupt:'center', note:'중심 적 교란' },
  simayi:{ range:4, note:'봉쇄 사거리 4칸' },
  gwonyul:{ ward:true, note:'자신에게 철벽' },
  abumuslim:{ disrupt:'neighbors', note:'중심을 제외한 주변 적 교란' },
  ganggamchan:{ extend:'flanks', note:'공격 방향의 좌우 2칸까지 봉쇄' },
  lijingTang:{ extend:'depth', note:'공격 방향의 앞뒤 2칸까지 봉쇄' },
  eulji:{ disrupt:'ford', note:'여울·나루 위 적 교란' },
  luxun:{ disrupt:'forest', note:'숲의 적 교란' },
  gimchunchu:{ range:4, disrupt:'fort', note:'성 안의 적 교란' },
  guanyiwu:{ extend:'diagonal', range:2, note:'중심의 대각선 적까지 봉쇄' },
};

export const formationOf = unit => unit.strategy && formations[unit.officer];
export function formationOffsets(formation, x, y) {
  const cross = [[0,-1],[1,0],[0,1],[-1,0]];
  if (!formation?.extend) return cross;
  if (formation.extend === 'diagonal') return [...cross,[-1,-1],[1,-1],[1,1],[-1,1]];
  const horizontal = (Math.abs(x) >= Math.abs(y)) === (formation.extend === 'depth');
  return cross.concat(horizontal ? [[-2,0],[2,0]] : [[0,-2],[0,2]]);
}

export function disrupts(formation, state, target, index) {
  switch (formation?.disrupt) {
    case 'center': return index === 0;
    case 'neighbors': return index > 0;
    case 'forest': return fieldPlan(state,target) === chain;
    case 'ford': return fieldPlan(state,target) === flood;
    case 'fort': return state.theme !== 'deck' && state.rows[target.y]?.[target.x] === 'c';
    default: return false;
  }
}
