import { noteProgress } from './progress.js';
import { commitRoute, defendRoute } from './route.js';
import { updatePassages } from './siege.js';
import { previewSkill, warnedTarget, warnSkills } from './signature.js';
import { attackTargets, forecastAttack, forecastTactic, tacticTargets } from './combat.js';
import { canLearn, expFor, gainExp } from './growth.js';
import { pathTo, reachable } from './movement.js';
import { getUnit, inBattle, terrainAt } from './state.js';
import { enhancedAuto, formationOf, replenish } from './strategy.js';
import { applyCare, care } from './medicine.js';
import { AUTO_COVER_TURN, canGuard } from './cover.js';
import { navalPreview } from './naval.js';
import { pushOption } from './maneuver.js';
import { withdrawalCells } from './ranged.js';

// 상태를 바꾸는 행동이다. 한 유닛은 한 턴에 이동 한 번과 행동 한 번을 한다.
// 규칙에 어긋난 행동은 상태를 바꾸기 전에 오류를 낸다.

function ready(state, id) {
  const unit = getUnit(state, id);
  if (state.result) throw new Error('이미 끝난 전투다');
  if (unit.side !== state.side) throw new Error(`${unit.name}의 차례가 아니다`);
  if (!inBattle(unit)) throw new Error(`${unit.name}은(는) 퇴각했다`);
  if (unit.acted) throw new Error(`${unit.name}은(는) 이미 행동했다`);
  return unit;
}

export const canAct = (state, unit) =>
  !state.result && unit.side === state.side && inBattle(unit) && !unit.acted;

// 왼쪽은 -1, 오른쪽은 1. 수직 구간은 마지막 수평 이동 방향을 유지한다.
export function pathFacing(path, index, initial) {
  for (let i = index; i > 0; i--) {
    const dx = path[i].x - path[i-1].x;
    if (dx) return Math.sign(dx);
  }
  return initial;
}

export function faceTarget(unit, target) {
  if (target.x !== unit.x) unit.facing = Math.sign(target.x - unit.x);
}

// 지나간 길을 돌려준다.
export function moveUnit(state, id, x, y) {
  const unit = ready(state, id);
  if (unit.movedFrom) throw new Error(`${unit.name}은(는) 이미 이동했다`);
  const path = pathTo(reachable(state, id), x, y);
  if (!path) throw new Error(`${unit.name}이(가) 갈 수 없는 칸이다`);
  if (path.length > 1) {
    unit.movedFrom = { x: unit.x, y: unit.y, facing: unit.facing ?? null };
    unit.facing = pathFacing(path, path.length - 1, unit.facing ?? null);
    Object.assign(unit, { x, y });
  }
  return path;
}

// 공격, 책략, 대기를 하기 전에는 이동을 취소할 수 있다.
export function undoMove(state, id) {
  const unit = ready(state, id);
  if (!unit.movedFrom) return false;
  Object.assign(unit, unit.movedFrom, { movedFrom: null });
  return true;
}

export function attack(state, attackerId, defenderId, withdraw, push = false) {
  const attacker = ready(state, attackerId);
  const defender = getUnit(state, defenderId);
  if (!attackTargets(state, attackerId).includes(defender)) throw new Error('공격할 수 없는 상대다');
  const outcome = forecastAttack(state, attackerId, defenderId);
  if (withdraw != null && !withdrawalCells(state,attacker,defender,outcome)
      .some(c=>c.x===withdraw.x && c.y===withdraw.y)) throw Error('사격 후 이동할 수 없는 칸이다');
  const to = push && pushOption(state,attacker,defender,outcome)?.to;
  if (push && !to) throw Error('밀어낼 수 없는 상대다');
  return resolveAttack(state,attacker,defender,outcome,withdraw,to);
}

// 이동과 공격을 한 행동으로 확정한다. 돌입만 하고 대기하거나 다른 적을 칠 수 없다.
export function navalAttack(state,id,targetId,cell) {
  const unit=ready(state,id);
  const {spot,fight}=navalPreview(state,id,targetId,cell);
  unit.facing=pathFacing(spot.path,spot.path.length-1,unit.facing);
  Object.assign(unit,{x:spot.x,y:spot.y,navalUsed:true});
  return resolveAttack(state,unit,getUnit(state,targetId),fight);
}

function resolveAttack(state,attacker,defender,outcome,withdraw,to) {
  faceTarget(attacker, defender);
  if (outcome.counter) faceTarget(defender, attacker);
  defender.troops = outcome.defenderLeft;
  for (const hit of outcome.extra) getUnit(state, hit.id).troops = hit.left;
  attacker.troops = outcome.attackerLeft;
  const gains = [learn(state, attacker, defender, 'hit')];
  if (outcome.counter) gains.push(learn(state, defender, attacker, 'counter'));
  else if (defender.level < attacker.level && outcome.damage > 0)
    gains.push(learn(state, defender, attacker, 'defend'));
  if (withdraw != null) {
    const {x,y}=withdraw;
    outcome.path=[{x:attacker.x,y:attacker.y},{x,y}];
    attacker.facing=pathFacing(outcome.path,1,attacker.facing);
    Object.assign(attacker,{x,y});
  }
  if (to) {
    outcome.push = {from:{x:defender.x,y:defender.y},to};
    Object.assign(defender,to);
  }
  finish(state, attacker);
  return { ...outcome, gains: gains.filter(Boolean) };
}

export function useTactic(state, casterId, name, targetId) {
  const caster = ready(state, casterId);
  const target = getUnit(state, targetId);
  if (name === 'signature') {
    const hits = previewSkill(state,caster,target);
    if (!hits.length || (caster.side!==state.sides[0] && warnedTarget(state,caster)!==target)) {
      throw new Error('고유 기술을 쓸 수 없는 상대다');
    }
    faceTarget(caster, target);
    caster.signature.used = true;
    caster.signature.warning = null;
    if (formationOf(caster)?.ward) caster.warded = true;
    for (const hit of hits) {
      const other = getUnit(state,hit.id);
      other.troops = hit.left;
      if (hit.bind) other.bound = true;
      if (hit.disrupt) other.disrupted = true;
      if (hit.deceive) {
        other.confused = true;
        other.deceived = true;
      }
    }
    const gain = learn(state,caster,target,'hit');
    finish(state,caster);
    return { hits, change: -hits.reduce((sum,h)=>sum+h.damage,0), gains:gain ? [gain] : [] };
  }
  const medical = Object.hasOwn(care,name);
  if (name !== 'plan' && !medical && !tacticTargets(state, casterId, name).includes(target)) throw new Error('책략을 쓸 수 없는 상대다');
  const outcome = forecastTactic(state, casterId, name, targetId);
  faceTarget(caster, target);
  target.troops += outcome.change;
  if (outcome.confuse) target.confused = true;
  if (medical) {
    applyCare(state,caster,name,target,outcome);
  } else if (name === 'plan') {
    caster.strategy.used = true;
    if (outcome.status) target[outcome.status] = true;
    for (const hit of outcome.extra ?? []) getUnit(state,hit.id).troops = hit.left;
  } else {
    if (caster.strategy?.refill === name && (caster.direct || enhancedAuto(caster,state))) caster.strategy.spent = true;
    caster.tactics[name] -= 1;
  }
  let gain;
  if (outcome.support === undefined) gain = learn(state,caster,target,'hit');
  else if (outcome.support && canLearn(state,caster)) {
    caster.medic.earned += outcome.support;
    gain = gainExp(caster,outcome.support);
  }
  finish(state, caster);
  return { ...outcome, gains: gain ? [gain] : [] };
}

function learn(state, unit, target, kind) {
  return canLearn(state, unit) ? gainExp(unit, expFor(state, unit, target, kind, !inBattle(target))) : null;
}

export function wait(state, id) {
  const unit = ready(state, id);
  if (unit.type === 'shield' && !unit.afloat) unit.braced = true;
  if (canGuard(unit) && unit.side === state.sides[0] &&
      (unit.direct || (state.autoCover && state.turn >= AUTO_COVER_TURN))) unit.guarding = true;
  finish(state, unit);
}

// 차례를 상대에게 넘긴다. 새 차례에 회복한 유닛 목록을 돌려준다.
export function endTurn(state) {
  if (state.result) throw new Error('이미 끝난 전투다');
  for (const unit of state.units) {
    if (unit.side !== state.side) continue;
    // 혼란은 당한 쪽의 차례가 한 번 지나면 풀린다.
    if (unit.bound) delete unit.bound;
    if (unit.deceived) delete unit.deceived;
    if (unit.skippedByConfusion) delete unit.skippedByConfusion;
    if (unit.inspired) delete unit.inspired;
    Object.assign(unit, { confused: false, movedFrom: null, acted: false });
  }
  state.side = state.sides.find((side) => side !== state.side);
  if (state.side === state.sides[0]) {
    state.turn += 1;
    if (state.route) defendRoute(state.route, getUnit(state, state.route.unit));
  }

  judge(state);
  const healed = [];
  if (state.result) return healed;
  for (const unit of state.units) {
    if (unit.side === state.side && unit.guarding) unit.guarding = false;
    if (unit.side !== state.side || !inBattle(unit)) continue;
    if (unit.braced) delete unit.braced;
    if (unit.warded) delete unit.warded;
    if (unit.disrupted) delete unit.disrupted;
    if (state.side === state.sides[0] && unit.strategy) replenish(unit,state.turn);
    unit.acted = unit.confused;
    if (unit.confused) unit.skippedByConfusion = true;
    const amount = Math.min(
      unit.maxTroops - unit.troops,
      Math.round(unit.maxTroops * terrainAt(state, unit).heal),
    );
    if (amount > 0) {
      unit.troops += amount;
      healed.push({ id: unit.id, amount });
    }
  }
  if (state.side===state.sides[0]) {
    warnSkills(state);
    noteProgress(state);
  }
  return healed;
}

function finish(state, unit) {
  if (state.siege) updatePassages(state);
  unit.movedFrom = null;
  unit.acted = true;
  if (inBattle(unit)) {
    commitRoute(state.route, unit);
    for (const one of state.pickups) if (one.by === unit.id && one.x === unit.x && one.y === unit.y) one.taken = true;
  }
  judge(state);
}

// 승패 조건
// { type: 'rout', side }          그 진영 전멸
// { type: 'defeat', unit }        그 유닛 퇴각
// { type: 'defeatAll', units }     그 유닛들이 모두 퇴각
// { type: 'reach', unit, cells }  그 유닛이 정해진 칸에서 행동을 마침
// { type: 'after', turn }         그 턴이 끝날 때까지 결판이 나지 않음
const CONDITIONS = {
  rout: (state, { side }) => state.units.every((unit) => unit.side !== side || !inBattle(unit)),
  defeat: (state, { unit }) => !inBattle(getUnit(state, unit)),
  defeatAll: (state, { units }) => units.every((id) => !inBattle(getUnit(state, id))),
  reach: (state, { unit, cells }) => {
    if (state.route?.unit === unit && state.route.index !== state.route.stages.length) return false;
    const one = getUnit(state, unit);
    return inBattle(one) && one.movedFrom === null && cells.some(([x, y]) => x === one.x && y === one.y);
  },
  after: (state, { turn }) => state.turn > turn,
};

// 이기는 조건과 지는 조건이 함께 맞으면 진 것으로 본다.
function judge(state) {
  const met = (condition) => CONDITIONS[condition.type](state, condition);
  if (state.lose.some(met)) state.result = 'lose';
  else if (state.win.some(met)) state.result = 'win';
}
