import { fireDamage, forecastAttack, forecastTactic, strike } from '../battle/combat.js';
import { canStrike } from '../battle/discipline.js';
import { autoAvailable } from '../battle/lessons.js';
import { CARE_RANGE } from '../battle/medicine.js';
import { reachable } from '../battle/movement.js';
import { TACTICS, TYPES } from '../battle/rules.js';
import { distance, inBattle, terrainAt } from '../battle/state.js';

// 한 번의 판단 안에서만 적의 이동 가능 칸을 재사용한다. 혼란·성문·수비 위치를 반영한다.
function threats(state, unit) {
  const enemies = state.units.filter(u => inBattle(u) && u.side !== unit.side && !u.confused);
  const ranges = enemies.map(foe => ({
    foe, stops:foe.ai === 'guard' ? [foe] : [...reachable(state,foe.id).values()].filter(c=>c.stop),
  }));
  return target => {
    let danger = 0;
    for (const {foe,stops} of ranges) {
      if (foe.tactics.fire && stops.some(c=>distance(c,target) <= TACTICS.fire.range + (TYPES[foe.type].reach ?? 0))) {
        danger = Math.max(danger,fireDamage(state,foe,target));
      }
      for (const c of stops) {
        if (!distance(c,target) || !canStrike(foe,target,c)) continue;
        danger = Math.max(danger,strike(state,{...foe,x:c.x,y:c.y},target,foe.troops,1));
        if (danger >= target.troops) return true;
      }
    }
    return danger >= target.troops;
  };
}

export function rescue(state, unit, cells, normal) {
  if (!autoAvailable(unit,'heal',state)) return;
  const allies = state.units.filter(u => inBattle(u) && u.side === unit.side);
  const fatal = threats(state,unit);
  const protectedUnit = u => state.lose.some(rule => (rule.type === 'defeat' && rule.unit === u.id) ||
    (rule.type === 'defeatAll' && rule.units.includes(u.id) && !allies.some(v=>v!==u && rule.units.includes(v.id))))
    || state.pickups.some(p => p.taken && p.by === u.id);
  let best;
  for (const u of allies) {
    if (u.troops >= u.maxTroops || (u!==unit && !cells.some(c=>distance(c,u)<=CARE_RANGE))) continue;
    const { change } = forecastTactic(state,unit.id,'heal',u.id);
    const risk = fatal(u);
    const leader = protectedUnit(u);
    if (!risk && (!leader || u.troops > u.maxTroops*.5)) continue;
    // 회복해도 같은 한 타를 못 버티는 동료에게는 구조 우선권을 쓰지 않는다.
    // 패배 조건에 해당하는 부대는 살릴 마지막 기회일 수 있으므로 계속 고려한다.
    if (!leader && fatal({...u,troops:u.troops+change})) continue;
    const score = (risk ? 4 : 0) + (leader ? 2 : 0) + change/u.maxTroops + (1-u.troops/u.maxTroops);
    if (!best || score > best.score) best = {target:u,score};
  }
  // 안전하게 마무리할 수 있는 공격과 일반 회복은 살리고, 치명적인 근접 돌진만 피한다.
  const others = allies.filter(u=>u!==unit);
  if (!best) {
    if (!others.length || unit.ai !== 'advance' || normal?.action.type !== 'attack') return;
    const moved = {...unit,...normal.move};
    const fight = forecastAttack({...state,units:state.units.map(u=>u===unit ? moved : u)},unit.id,normal.action.target);
    if (!fight.defenderLeft || (fight.attackerLeft && !fatal({...moved,troops:fight.attackerLeft}))) return;
  }
  const target = best?.target;
  let place;
  for (const c of cells) {
    if (target && target !== unit && distance(c,target) > CARE_RANGE) continue;
    const danger = fatal({...unit,x:c.x,y:c.y});
    const near = Math.min(...others.map(u=>distance(c,u)));
    const score = (danger ? -100 : 0) + terrainAt(state,c).cover - c.cost*.01
      - (target ? 0 : Math.abs(near-2));
    if (!place || score > place.score) place = {score,x:c.x,y:c.y};
  }
  if (!place) return;
  return {
    move:{x:place.x,y:place.y},
    action:target ? {type:'tactic',name:'heal',target:target.id} : {type:'wait'},
  };
}
