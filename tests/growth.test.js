import assert from 'node:assert/strict';
import { test } from 'node:test';
import { joinedRoster } from '../src/battle/muster.js';
import { resumeBattle } from '../src/save.js';
import { officers } from '../data/officers.js';
import { attack, endTurn, useTactic } from '../src/battle/actions.js';
import { EXP, growthReport, expFor, levelRate, levelUps, rosterOf, statsAt } from '../src/battle/growth.js';
import { createBattle, getUnit } from '../src/battle/state.js';

const growth = { troops: 100, attack: 5, defense: 5, intellect: 5 };
const base = { troops: 1000, attack: 50, defense: 50, intellect: 50, tactics: {}, growth };
const crew = {
  hero: { ...base, name: '장수', type: 'infantry' },
  sage: { ...base, name: '책사', type: 'infantry', tactics: { heal: 1 } },
  troop: { ...base, name: '부대', type: 'infantry', soldier: true },
};

function make(units, roster) {
  return createBattle({
    rows: ['....'],
    sides: ['han', 'chu'],
    units: units.map(([id, officer, side, x, level]) => ({ id, officer, side, x, y: 0, level })),
    win: [{ type: 'rout', side: 'chu' }],
    lose: [{ type: 'rout', side: 'han' }],
  }, crew, roster);
}

test('경험치: 상대 레벨이 낮을수록 적게, 높을수록 가산폭이 커진다', () => {
  assert.equal(levelRate(3, 3), 1);
  const rates = [-20, -4, -3, -2, -1, 0, 1, 2, 3, 20].map((gap) => levelRate(30, 30 + gap));
  assert.deepEqual(rates, [...rates].sort((a, b) => a - b));
  assert.equal(rates[0], EXP.lowest);
  assert.equal(rates.at(-1), EXP.highest);
  const gain = (own, foe) => {
    const state = make([['a', 'hero', 'han', 0, own], ['e', 'troop', 'chu', 1, foe]]);
    return expFor(state, getUnit(state, 'a'), getUnit(state, 'e'), 'hit');
  };
  assert.equal(gain(1, 1), EXP.hit);
  assert.equal(gain(6, 1), Math.round(EXP.hit * EXP.lowest));
  const gains = [1,2,3,4,5].map(level=>gain(1,level));
  for (let i=2;i<gains.length;i++) assert.ok(gains[i]-gains[i-1] > gains[i-1]-gains[i-2]);
  assert.equal(gain(1,999), EXP.hit * EXP.highest);
});

test('경험치: 공격, 반격, 퇴각시키기, 회복으로 얻는다', () => {
  const state = make([['a', 'hero', 'han', 0, 1], ['s', 'sage', 'han', 1, 1], ['e', 'troop', 'chu', 2, 1]]);
  getUnit(state, 'a').troops = 500;
  useTactic(state, 's', 'heal', 'a');
  assert.equal(getUnit(state, 's').exp, EXP.hit);
  endTurn(state);
  attack(state, 'e', 's');
  assert.equal(getUnit(state, 's').exp, EXP.hit + EXP.counter);
  assert.equal(getUnit(state, 'e').exp, 0, '적은 얻지 않는다');
  endTurn(state);
  getUnit(state, 'e').troops = 1;
  assert.deepEqual(attack(state, 's', 'e').gains.map(({ exp }) => exp), [EXP.hit + EXP.defeat]);
});

test('경험치: 이름 없는 부대는 얻지 않는다', () => {
  const state = make([['a', 'troop', 'han', 0, 1], ['e', 'troop', 'chu', 1, 1]]);
  assert.deepEqual(attack(state, 'a', 'e').gains, []);
  assert.deepEqual(rosterOf(state), {});
});

test('레벨 업: 능력치와 병력이 오르고 남은 경험치는 이어진다', () => {
  const state = make([['a', 'hero', 'han', 0, 1], ['e', 'troop', 'chu', 1, 1]]);
  const hero = getUnit(state, 'a');
  Object.assign(hero, { exp: EXP.level - 5, troops: 600 });
  const { attackerLeft } = attack(state, 'a', 'e');
  assert.deepEqual([hero.level, hero.exp], [2, EXP.hit - 5]);
  assert.deepEqual([hero.attack, hero.defense, hero.intellect, hero.maxTroops], [55, 55, 55, 1100]);
  assert.equal(hero.troops, attackerLeft + 100);
  assert.deepEqual(levelUps(state), [{ name: '장수', from: 1, to: 2 }]);
  // 전투 중에 오른 능력치는 다음 전투에서 새로 계산한 값과 같다.
  const next = getUnit(make([['x', 'hero', 'han', 0]], rosterOf(state)), 'x');
  assert.deepEqual([next.level, next.exp, next.attack, next.troops], [2, hero.exp, 55, 1100]);
});

test('레벨 업: 반격으로 퇴각한 장수는 경험치만 가져간다', () => {
  const state = make([['a', 'hero', 'han', 0, 1], ['b', 'hero', 'han', 3, 1], ['e', 'troop', 'chu', 1, 1]]);
  const hero = getUnit(state, 'a');
  Object.assign(hero, { exp: EXP.level - 1, troops: 10 });
  attack(state, 'a', 'e');
  assert.deepEqual([hero.troops, hero.level], [0, 2]);
});

test('다음 전투: 최초 합류 레벨과 직접 키운 기록을 구분한다', () => {
  const unit = (roster) => getUnit(make([['a', 'hero', 'han', 0, 3]], roster), 'a');
  assert.deepEqual([unit({ hero: { level: 5, exp: 40 } }).level, unit({ hero: { level: 5, exp: 40 } }).exp], [5, 40]);
  assert.deepEqual([unit({ hero: { level: 2, exp: 40 } }).level, unit({ hero: { level: 2, exp: 40 } }).exp], [2, 40]);
  assert.equal(unit(undefined).level, 3);
  const enemy = getUnit(make([['e', 'hero', 'chu', 0, 1]], { hero: { level: 9, exp: 0 } }), 'e');
  assert.equal(enemy.level, 1, '적에게는 적용하지 않는다');
});

test('장수 자료: 모두 성장값이 있고, 자료에 적은 레벨에서 적은 능력치와 같다', () => {
  for (const officer of Object.values(officers)) {
    assert.ok(Object.values(officer.growth).every((value) => value > 0), officer.name);
    assert.equal(statsAt(officer, officer.level ?? 1).attack, officer.attack);
  }
});

test('성장 보고는 같은 이름의 장수를 구별하고 이전 경험치와 퇴각을 반영한다', () => {
  const state = make([['a','hero','han',0],['b','sage','han',1],['c','hero','chu',3]],{hero:{level:1,exp:280}});
  const [a,b] = state.units;
  Object.assign(a,{level:2,exp:13,troops:0});
  Object.assign(b,{name:a.name,exp:10});
  const rows = growthReport(state,{hero:{level:1,exp:280}});
  assert.deepEqual(rows.map(r=>[r.unit.id,r.from,r.exp]),[['a',1,33],['b',1,10]]);
});

test('합류 후 대기한 장수의 레벨과 경험치도 보존하고 영입 장수는 별도로 둔다',()=>{
  const data={sides:['han','chu'],units:[{officer:'hero',side:'han',level:20}],
    muster:{level:8,choose:[{officer:'sage'},{officer:'visitor',guest:true}]}};
  const roster=joinedRoster(data,crew,{hero:{level:2,exp:299}});
  data.muster.level=40;
  assert.deepEqual(joinedRoster(data,crew,roster),{hero:{level:2,exp:299},sage:{level:8,exp:0}});
});

test('이전 버전에서 보정된 전투는 병력과 획득 경험치를 보존해 이어간다',()=>{
  const data={rows:['....'],sides:['han','chu'],win:[],lose:[],
    units:[{officer:'hero',side:'han',level:10,x:0,y:0},{officer:'troop',side:'chu',level:11,x:1,y:0}]};
  const roster={hero:{level:3,exp:271}};
  const saved=createBattle(data,crew);
  Object.assign(saved.units[0],{troops:322,exp:81});
  const restored=resumeBattle(saved,data,crew,roster,[]);
  assert.deepEqual(restored,saved);
  assert.equal(createBattle(data,crew,roster).units[0].level,3);
  assert.equal(resumeBattle({...saved,rows:['.f..']},data,crew,roster,[]),null);
});

test('높은 레벨의 적과 교전하면 반격 또는 방어 경험치를 한 번만 얻는다',()=>{
  for (const confused of [true,false]) {
    const s=make([['a','hero','han',0,2],['e','troop','chu',1,5]]);
    endTurn(s);
    const [a,e]=s.units;
    a.confused=confused;
    const expected=expFor(s,a,e,confused?'defend':'counter');
    const fight=attack(s,'e','a');
    assert.equal(fight.gains.length,1);
    assert.equal(a.exp,expected);
    assert.equal(e.exp,0);
  }
});

test('아군 회복은 레벨 차이 보너스가 없다',()=>{
  const s=make([['a','hero','han',0,40],['b','sage','han',1,1],['e','troop','chu',3,3]]);
  assert.equal(expFor(s,s.units[1],s.units[0],'hit'),EXP.hit);
});
