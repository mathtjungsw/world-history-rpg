import { activeCorps, corpsFactor } from './corps.js';
import { active, canStrike, counterRange } from './discipline.js';
import { COMBAT, TACTICS, TYPES } from './rules.js';
import { distance, getUnit, inBattle, terrainAt, unitAt } from './state.js';
import { fieldPlan, fireStrength, planOf, planTarget } from './strategy.js';
import { care, careTargets, forecastCare } from './medicine.js';
import { coverSource } from './cover.js';
import { focused, FOCUS_BONUS } from './ranged.js';

// 여기 있는 함수는 결과를 계산만 하고 상태를 바꾸지 않는다.
// 실제 공격도 같은 계산을 쓰므로 예상 피해와 실제 피해가 항상 같다.

export function advantage(attacker, defender) {
  if (TYPES[attacker.type].strong?.includes(defender.type)) return COMBAT.strong;
  if (TYPES[defender.type].strong?.includes(attacker.type)) return COMBAT.weak;
  return 1;
}

// 레벨 차이에 따른 피해 배율. 레벨을 올리면 주는 피해는 늘고 받는 피해는 준다.
export function levelEdge(attacker, defender) {
  const edge = (attacker.level - defender.level) * COMBAT.level;
  return 1 + Math.max(-COMBAT.levelMost, Math.min(COMBAT.levelMost, edge));
}

const limitDamage = (raw, target) => Math.min(target.troops, Math.max(1, Math.round(raw)));

const precisionFactor = (a, d) => active(a) === 'archer' && activeCorps(a)?.range === 3
  && distance(a,d) === 3 ? 1.05 : 1;

// 일반 공격의 병과·병종·정밀 사격만 묶는다. 지형 방어, 능력치, 명령은 예상 피해에서 계산한다.
export function troopFactors(state, a, d) {
  const base = advantage(a,d), special = corpsFactor(state,a,d), precision = precisionFactor(a,d);
  return { base, special, precision, total:base * special * precision };
}

export function strike(state, attacker, defender, troops, scale, normal = true) {
  const terrain = terrainAt(state, defender);
  return limitDamage(
    troops * COMBAT.power * scale * (normal ? corpsFactor(state, attacker, defender) : 1)
      * (normal ? precisionFactor(attacker, defender) : 1)
      * (normal && attacker.inspired ? 1.2 : 1)
      * (normal && (defender.warded || (defender.braced && defender.type === 'shield' && !defender.afloat)) ? .7
        : normal && coverSource(state,defender) ? .9 : 1)
      * advantage(attacker, defender) * levelEdge(attacker, defender)
      * (attacker.attack / (defender.defense * (defender.deceived ? .8 : 1) * terrain.guard)) * (1 - terrain.cover),
    defender,
  );
}

export const inRange = (unit, target) => canStrike(unit, target);
export const canReply = (unit, target) => distance(unit, target) <= counterRange(unit);

// 화계는 지형 방어율을 무시한다. 이동 후보지의 화재 위험도 같은 식으로 구한다.
export function fireDamage(state, caster, target) {
  const raw = fireStrength(state,caster) * TACTICS.fire.power * (caster.intellect / target.intellect) * levelEdge(caster, target)
    * terrainAt(state, target).fire * (target.afloat && target.type==='tekko' && target.fireResist ? 1-target.fireResist/100 : 1);
  return limitDamage(raw, target);
}

// 포격은 목표에서 위·오른쪽·아래·왼쪽 순으로 최대 두 부대만 맞는다.
function extraHits(state, unit, target) {
  const type = active(unit);
  if (type !== 'spear' && type !== 'cannon') return [];
  if (!inRange(unit, target) || unit.side === target.side || !inBattle(target)) return [];
  const steps = type === 'spear' ? [[target.x-unit.x, target.y-unit.y]] : [[0,-1],[1,0],[0,1],[-1,0]];
  const hits = [];
  for (const [dx,dy] of steps) {
    const x = target.x + dx, y = target.y + dy;
    const other = unitAt(state, x, y);
    if (!other || other.side === unit.side || other === target) continue;
    const damage = strike(state, unit, other, unit.troops, type === 'spear' ? .3 : .2);
    hits.push({id:other.id, x, y, damage, left:other.troops-damage});
    if (hits.length === 2) break;
  }
  return hits;
}

export function attackTargets(state, id) {
  const unit = getUnit(state, id);
  return state.units.filter((one) => inBattle(one) && one.side !== unit.side && inRange(unit, one));
}

export function forecastAttack(state, attackerId, defenderId, origin) {
  const attacker = getUnit(state, attackerId);
  const defender = getUnit(state, defenderId);
  const focus = focused(state,attacker,defender,origin);
  return exchange(state,attacker,defender,focus ? {bonus:FOCUS_BONUS,focus} : undefined);
}

// 주 공격에만 위력 보정을 넣는다. 반격은 실제로 남은 병력과 같은 칸의 지형을 쓴다.
export function exchange(state, attacker, defender, {bonus=0, counterCut=0, focus=false}={}) {
  const damage = strike(state, attacker, defender, attacker.troops, 1 + bonus/100);
  const defenderLeft = defender.troops - damage;
  // 혼란에 빠진 부대는 반격하지 못한다.
  const canCounter = defenderLeft > 0 && !defender.confused && !defender.disrupted && canReply(defender, attacker);
  const counter = canCounter ? strike(state, defender, attacker, defenderLeft, COMBAT.counter * (1-counterCut/100)) : 0;
  return {
    advantage: advantage(attacker, defender),
    ...(focus && {focus:true}),
    damage,
    defenderLeft,
    extra: extraHits(state, attacker, defender),
    counter,
    attackerLeft: attacker.troops - counter,
  };
}

export function tacticTargets(state, id, name) {
  const unit = getUnit(state, id);
  if (Object.hasOwn(care,name)) return careTargets(state,unit,name);
  if (name === 'plan') {
    const plan = planOf(unit);
    if (!plan || !unit.direct || unit.strategy.used || !inBattle(unit) || unit.confused) return [];
    return state.units.filter(one => inBattle(one) && distance(unit,one) <= plan.range &&
      (one.side === unit.side) === plan.ally && planTarget(state,unit,one));
  }
  const tactic = TACTICS[name];
  if (!tactic || !unit.tactics[name]) return [];
  const range = tactic.range + (TYPES[unit.type].reach ?? 0);
  return state.units.filter((one) => {
    if (!inBattle(one) || distance(unit, one) > range) return false;
    if ((one.side === unit.side) !== (tactic.target === 'ally')) return false;
    if (name === 'heal') return one.troops < one.maxTroops;
    if (name === 'confuse') return !one.confused;
    return true;
  });
}

export function forecastTactic(state, casterId, name, targetId) {
  const caster = getUnit(state, casterId);
  const target = getUnit(state, targetId);
  if (Object.hasOwn(care,name) || (name === 'heal' && caster.medic)) return forecastCare(state,caster,name,target);
  if (name === 'plan') {
    if (!tacticTargets(state,casterId,name).includes(target)) throw new Error('추가 책략을 쓸 수 없는 상대다');
    const plan = planOf(caster);
    if (plan.ally) return {change:0, name:plan.name, effect:'heal', status:caster.strategy.plan === 'ward' ? 'warded' : 'inspired'};
    const terrain = fieldPlan(state,target);
    const damage = (one,scale) => limitDamage(fireStrength(state,caster) * TACTICS.fire.power *
      (caster.intellect/one.intellect) * levelEdge(caster,one) * terrain.factor * scale,one);
    const extra = [];
    if (terrain.spread) {
      for (const [dx,dy] of [[0,-1],[1,0],[0,1],[-1,0]]) {
        const other = unitAt(state,target.x+dx,target.y+dy);
        if (!other || other.side === caster.side || fieldPlan(state,other) !== terrain) continue;
        const hit = damage(other,terrain.spread);
        extra.push({id:other.id,x:other.x,y:other.y,damage:hit,left:other.troops-hit});
        break;
      }
    }
    return {change:-damage(target,1), name:terrain.name, effect:terrain.effect, extra};
  }
  if (name === 'fire') {
    return { change: -fireDamage(state,caster,target) };
  }
  if (name === 'heal') {
    const amount = Math.round(target.maxTroops * TACTICS.heal.power);
    return { change: Math.min(target.maxTroops - target.troops, amount) };
  }
  if (name === 'confuse') return { change: 0, confuse: true };
  throw new Error(`없는 책략: ${name}`);
}
