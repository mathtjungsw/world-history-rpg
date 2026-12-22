import { COMBAT, TACTICS, TYPES } from './rules.js';
import { distance, getUnit, inBattle, terrainAt } from './state.js';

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

function strike(state, attacker, defender, troops, scale) {
  const terrain = terrainAt(state, defender);
  return limitDamage(
    troops * COMBAT.power * scale * advantage(attacker, defender) * levelEdge(attacker, defender)
      * (attacker.attack / (defender.defense * terrain.guard)) * (1 - terrain.cover),
    defender,
  );
}

export const inRange = (unit, target) => distance(unit, target) <= TYPES[unit.type].range;

export function attackTargets(state, id) {
  const unit = getUnit(state, id);
  return state.units.filter((one) => inBattle(one) && one.side !== unit.side && inRange(unit, one));
}

export function forecastAttack(state, attackerId, defenderId) {
  const attacker = getUnit(state, attackerId);
  const defender = getUnit(state, defenderId);
  const damage = strike(state, attacker, defender, attacker.troops, 1);
  const defenderLeft = defender.troops - damage;
  // 혼란에 빠진 부대는 반격하지 못한다.
  const canCounter = defenderLeft > 0 && !defender.confused && inRange(defender, attacker);
  const counter = canCounter ? strike(state, defender, attacker, defenderLeft, COMBAT.counter) : 0;
  return {
    advantage: advantage(attacker, defender),
    damage,
    defenderLeft,
    counter,
    attackerLeft: attacker.troops - counter,
  };
}

export function tacticTargets(state, id, name) {
  const unit = getUnit(state, id);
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
  if (name === 'fire') {
    // 불은 지형 방어율을 무시한다.
    const raw = caster.troops * TACTICS.fire.power * (caster.intellect / target.intellect) * levelEdge(caster, target)
      * terrainAt(state, target).fire;
    return { change: -limitDamage(raw, target) };
  }
  if (name === 'heal') {
    const amount = Math.round(target.maxTroops * TACTICS.heal.power);
    return { change: Math.min(target.maxTroops - target.troops, amount) };
  }
  if (name === 'confuse') return { change: 0, confuse: true };
  throw new Error(`없는 책략: ${name}`);
}
