import test from 'node:test';
import assert from 'node:assert/strict';
import { TYPES } from '../src/battle/rules.js';
import { corps } from '../src/battle/corps.js';
import { matchups } from '../tools/balance/matchups.mjs';

const rows = matchups();
const at = (id, mode='direct', level=40) =>
  rows.find(row => row.id===id && row.mode===mode && row.level===level);

test('B1 동일 조건 검사에서 모든 병종과 레벨, 지휘 방식이 한 번씩 나온다', () => {
  const ids = [...Object.keys(TYPES),...Object.keys(corps)];
  const expected = ids.flatMap(id => ['direct','auto','special'].flatMap(mode =>
    [1,10,20,30,40,50].map(level => [id, mode, level])));
  assert.deepEqual(rows.map(({id,mode,level}) => [id,mode,level]), expected);
  for (const row of rows) {
    assert.ok(row.name);
    assert.equal(row.type, corps[row.id]?.type ?? row.id);
    const targets = Object.keys(TYPES).filter(id => at(id).sea === row.sea);
    assert.deepEqual(Object.keys(row.vs).sort(), targets.sort());
    for (const results of Object.values(row.vs)) {
      for (const n of Object.values(results)) assert.ok(Number.isInteger(n) && n >= 0 && n <= 1000);
    }
  }
});

test('B1 아군과 상대가 먼저 공격할 때마다 원래 병력에서 최대 거리 피해와 반격을 구한다', () => {
  assert.deepEqual(at('nuseon').vs.kwaeseon, {near:240, damage:240, counter:0, taken:375, reply:105});
  assert.deepEqual(at('kwaeseon').vs.nuseon, {near:375, damage:375, counter:105, taken:240, reply:0});
  assert.equal(at('gunboat').vs.frigate.reply, 0);
  assert.equal(at('shield').terrain['.'].taken, 300);
  assert.equal(at('shield').afterWait, 210);
  assert.equal(at('infantry').afterWait, 300);
});

test('B1 특수 전술과 40레벨 직접 지휘의 효과를 구분한다', () => {
  const profile = u => [u.move,u.range,u.reply,u.vs.infantry.damage];
  assert.deepEqual(profile(at('rocket','auto')), [4,2,2,375]);
  assert.deepEqual(profile(at('rocket','special')), [3,3,1,413]);
  assert.deepEqual(profile(at('rocket','direct',30)), [3,3,1,413]);
  assert.deepEqual(profile(at('rocket')), [3,3,1,433]);
  assert.equal(at('infantry','auto').diagonal, false);
  assert.equal(at('infantry').diagonal, true);
  assert.deepEqual(at('cannon','special').extra, []);
  assert.deepEqual(at('cannon').extra, [75,75]);
  assert.deepEqual(at('spear').extra, [113]);
});

test('B1 지형 진입 불가와 지형 밖에서의 공격, 시험 책략을 구분한다', () => {
  assert.equal(at('mountain').terrain.f.cost, 1);
  assert.equal(at('gaema').terrain.f.cost, 3);
  assert.equal(at('gaema','auto').terrain.f.cost, 2);
  const ford = at('elephant').terrain.r;
  assert.equal(ford.cost, null);
  assert.equal(ford.taken, null);
  assert.equal(ford.fireTaken, null);
  assert.equal(ford.damage, 375);
  assert.equal(at('strategist').terrain.f.fire, 300);
  assert.deepEqual(at('strategist').tactics,
    {fire:200,halfFire:125,heal:300,fireRange:4,confuseRange:4,healRange:3});
  for (const mode of ['auto','special']) assert.equal(at('strategist',mode).tactics.halfFire,100);
  assert.equal(at('healer').tactics.healRange, 3);
  assert.equal(at('archer').tactics.healRange, 2);
  for (const mode of ['direct','auto','special']) {
    assert.equal(at('tekko',mode).terrain.s.fireTaken, 100);
    assert.equal(at('tekko',mode).terrain.w.fireTaken, 100);
    assert.equal(at('atake',mode).terrain.s.fireTaken, 200);
  }
});
