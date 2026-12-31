import { TYPES } from '../../src/battle/rules.js';
import { paths } from '../../src/battle/promotion.js';
import { corps } from '../../src/battle/corps.js';
import { createUnit } from '../../src/battle/state.js';
import { reachable } from '../../src/battle/movement.js';
import { wait } from '../../src/battle/actions.js';
import { canStrike, counterRange, directOrders, movement, reach } from '../../src/battle/discipline.js';
import { forecastAttack, forecastTactic, tacticTargets } from '../../src/battle/combat.js';

const levels = [1, 10, 20, 30, 40, 50];
const modes = ['direct', 'auto', 'special'];
const land = Object.keys(paths);
const ships = Object.keys(TYPES).filter(id => !Object.hasOwn(paths, id));

// 배치 레벨, 인물별 능력치와 고유기를 제외한다. 같은 책략을 지급해 병종 차이만 본다.
function specimen(id, level, sea, ally) {
  const branch = corps[id];
  const officer = {
    name: (branch ?? TYPES[id]).name, type: branch?.type ?? id, corps: branch?.id,
    troops: 1000, attack: 100, defense: 100, intellect: 100,
    growth: {}, tactics: {fire:1, confuse:1, heal:1},
  };
  const place = {officer:'probe', level, id:ally?'a':'b', side:ally?'han':'chu', x:ally?0:1, y:0};
  return createUnit(place, {probe:officer}, {}, sea ? id : null, ally);
}

// 예측 함수는 공격 가능 여부를 따로 검사하지 않으므로 유효한 거리만 사용한다.
// 근접 공격, 최대 거리 공격, 적의 최대 거리 공격을 각각 만병력에서 시작한다.
function duel(unit, foe, ground) {
  const state = {units:[unit, foe], rows:[ground.repeat(1 + Math.max(reach(unit), reach(foe)))]};
  const close = forecastAttack(state, unit.id, foe.id);
  foe.x = reach(unit);
  const hit = foe.x === 1 ? close : forecastAttack(state, unit.id, foe.id);
  foe.x = reach(foe);
  const incoming = forecastAttack(state, foe.id, unit.id);
  return {near:close.damage, damage:hit.damage, counter:hit.counter,
    taken:incoming.damage, reply:incoming.counter};
}

// 시험 대상 한 부대가 다음 칸에 진입할 때의 비용. 반대 방향의 시험은 각자 따로 한다.
// 산과 여울 등에 들어갈 수 없는 병종도 밖에서 그 지형의 적을 공격할 수 있다.
function terrainProbe(unit, foe, ground, tile) {
  const cell = {rows:[ground+tile], units:[unit]};
  const cost = reachable(cell, unit.id).get('1,0')?.cost ?? null;
  const to = {rows:cell.rows, units:[unit, foe]};
  const from = {rows:[tile+ground], units:to.units};
  return {
    cost,
    damage:forecastAttack(to, unit.id, foe.id).damage,
    taken:cost === null ? null : forecastAttack(from, foe.id, unit.id).damage,
    fire:-forecastTactic(to, unit.id, 'fire', foe.id).change,
    fireTaken:cost === null ? null : -forecastTactic(from, foe.id, 'fire', unit.id).change,
  };
}

function tacticsProbe(unit, foe, ground) {
  const friend = {...unit, id:'hurt', troops:500, x:1};
  const row = ground.repeat(10);
  function range(key, target) {
    const other = {...target};
    const state = {units:[unit, other], rows:[row]};
    for (other.x=1; other.x<row.length; other.x++) {
      if (!tacticTargets(state, unit.id, key).includes(other)) return other.x-1;
    }
    throw Error('시험 전장보다 긴 책략 사거리: ' + key);
  }
  const fire = troops => -forecastTactic({rows:[row], units:[{...unit,troops},foe]},
    unit.id, 'fire', foe.id).change;
  return {
    fire:fire(1000), halfFire:fire(500),
    heal:forecastTactic({rows:[row], units:[unit,friend]}, unit.id, 'heal', friend.id).change,
    fireRange:range('fire',foe), confuseRange:range('confuse',foe), healRange:range('heal',friend),
  };
}

function measure(id, mode, level) {
  const sea = ships.includes(id);
  const ground = sea ? 's' : '.';
  const unit = specimen(id, level, sea, true);
  directOrders({units:[unit]}, mode === 'direct', mode !== 'auto');
  const vs = {};
  for (const type of sea ? ships : land) {
    vs[type] = duel(unit, specimen(type, level, sea, false), ground);
  }

  // 지형과 추가 타격은 보병(해상은 판옥선)을 표적으로 고정한다.
  const foe = specimen(sea ? 'panok' : 'infantry', level, sea, false);
  const terrain = {};
  for (const tile of sea ? 'sw' : '.fmrc') terrain[tile] = terrainProbe(unit, foe, ground, tile);
  const group = {rows:[ground.repeat(3),ground.repeat(3)],
    units:[unit, foe, {...foe,id:'behind',x:2}, {...foe,id:'flank',y:1}]};
  const extra = forecastAttack(group, unit.id, foe.id).extra.map(hit => hit.damage);
  const resting = {side:unit.side, sides:[unit.side,foe.side], units:[{...unit},foe], rows:[ground.repeat(2)], pickups:[], win:[], lose:[]};
  wait(resting, unit.id);
  const afterWait = forecastAttack(resting, foe.id, unit.id).damage;
  return {
    id, name:unit.name, type:unit.type, mode, level, sea,
    move:movement(unit), range:reach(unit), reply:counterRange(unit),
    diagonal:canStrike(unit,{x:1,y:1}), extra, afterWait, vs, terrain,
    tactics:tacticsProbe(unit, foe, ground),
  };
}

export function matchups() {
  return [...Object.keys(TYPES),...Object.keys(corps)].flatMap(id =>
    modes.flatMap(mode => levels.map(level => measure(id,mode,level))));
}
