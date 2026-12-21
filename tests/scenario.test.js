import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleBattle } from '../data/battles/sample.js';
import { yaoguan } from '../data/battles/yaoguan.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { steps } from '../data/scenario.js';
import { decide, nextToAct } from '../src/ai/decide.js';
import { attack, canAct, endTurn, moveUnit, useTactic, wait } from '../src/battle/actions.js';
import { checkBonus, startEvents } from '../src/battle/events.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { SCENES } from '../src/art/scenes.js';
import { createSave, usableBattle } from '../src/save.js';

const battles = steps.filter(({ battle }) => battle).map(({ battle }) => battle);
const everyLine = (lines) => lines.flatMap((line) => [line, ...(line.choices ?? []).flatMap(({ reply }) => everyLine(reply))]);
const allLines = steps.flatMap(({ lines, battle }) =>
  everyLine(lines ?? battle.turns.flatMap(({ talk }) => talk ?? [])));

test('모든 대사에 출처 표시가 있고, 기록에는 편명이 있다', () => {
  for (const { text, from } of allLines) {
    assert.ok(['기록', '소설', '각색', '안내'].includes(from[0]), text);
    assert.equal(from[0] === '기록' || from[0] === '소설', Boolean(from[1]), text);
  }
});

test('말하는 사람은 모두 초상화가 있고, 배경도 준비되어 있다', () => {
  for (const { by, scene } of allLines) {
    if (by) assert.ok(people[by] && PORTRAITS.includes(by), by);
    if (scene) assert.ok(SCENES.includes(scene), scene);
  }
  for (const { lines } of steps) if (lines) assert.ok(lines[0].scene, '첫 줄에 배경이 있어야 한다');
});

test('선택지는 각색이고 그 반응도 각색이다', () => {
  for (const line of allLines.filter(({ choices }) => choices)) {
    assert.ok(line.choices.length >= 2);
    for (const { from } of everyLine([line])) assert.equal(from[0], '각색');
  }
});

test('순서의 id는 겹치지 않고, 전투 맵은 휴대폰에 들어가는 크기다', () => {
  assert.equal(new Set(steps.map(({ id }) => id)).size, steps.length);
  for (const { rows } of battles) assert.ok(rows[0].length <= 15 && rows.length <= 12);
});

test('요관: 셋째 턴에 깃발이 오르면 진군은 한 차례 쉬고, 다섯째 턴부터 나온다', () => {
  const state = createBattle(yaoguan, officers);
  const next = () => {
    endTurn(state);
    endTurn(state);
    return startEvents(state, yaoguan);
  };
  assert.equal(startEvents(state, yaoguan).turn, 1);
  assert.equal(next().turn, 2);
  assert.equal(next().turn, 3);
  assert.equal(state.flags.length, 5);
  for (const { x, y } of state.flags) assert.equal(state.rows[y][x], 'm');
  endTurn(state);
  assert.ok(state.units.filter(({ side }) => side === 'qin').every((unit) => !canAct(state, unit)));
  endTurn(state);
  assert.equal(startEvents(state, yaoguan), null);
  assert.ok(state.units.every(({ confused }) => !confused));
  assert.equal(next().turn, 5);
  assert.equal(getUnit(state, 'qin-cavalry').ai, 'advance');
  assert.equal(getUnit(state, 'qinCaptain').ai, 'hold');
});

test('요관: 양쪽을 모두 맡겨도 끝까지 진행되고 이길 수 있다', () => {
  const state = createBattle(yaoguan, officers);
  startEvents(state, yaoguan);
  while (!state.result) {
    assert.ok(state.turn <= 30, '30턴이 지나도 끝나지 않았다');
    for (let unit = nextToAct(state); unit; unit = nextToAct(state)) {
      const { move, action } = decide(state, unit.id);
      moveUnit(state, unit.id, move.x, move.y);
      if (action.type === 'attack') attack(state, unit.id, action.target);
      else if (action.type === 'tactic') useTactic(state, unit.id, action.name, action.target);
      else wait(state, unit.id);
    }
    if (state.result) break;
    endTurn(state);
    if (!state.result && state.side === 'han') startEvents(state, yaoguan);
  }
  assert.equal(state.result, 'win');
});

test('도전 목표: 한 부대라도 퇴각하면 실패다', () => {
  const state = createBattle(yaoguan, officers);
  assert.deepEqual(checkBonus(state, yaoguan), [{ text: '아군 전원 생존', done: true }]);
  getUnit(state, 'zhoubo').troops = 0;
  assert.equal(checkBonus(state, yaoguan)[0].done, false);
  assert.deepEqual(checkBonus(state, sampleBattle), []);
});

test('저장: 전투 중간 상태까지 그대로 불러온다', () => {
  const box = new Map();
  const save = createSave({ getItem: (key) => box.get(key) ?? null, setItem: (key, value) => box.set(key, value) });
  assert.equal(save.load(), null);
  const state = createBattle(yaoguan, officers);
  moveUnit(state, 'liubang', 2, 5);
  wait(state, 'liubang');
  save.store({ step: 'yaoguan', battle: state, records: {} });
  const loaded = save.load();
  assert.deepEqual(usableBattle(loaded.battle, createBattle(yaoguan, officers)), state);
  assert.equal(usableBattle(loaded.battle, createBattle(sampleBattle, officers)), null, '다른 전투의 저장은 쓰지 않는다');
  assert.equal(usableBattle({ broken: true }, createBattle(yaoguan, officers)), null);
});

test('저장할 수 없거나 저장이 깨졌어도 오류가 나지 않는다', () => {
  assert.equal(createSave(null).load(), null);
  assert.equal(createSave(null).store({ step: 'yaoguan' }), false);
  assert.equal(createSave(null).available(), false);
  assert.equal(createSave({ getItem: () => '{깨짐' }).load(), null);
  assert.equal(createSave({ getItem: () => '{"version":99,"step":"yaoguan"}' }).load(), null);
});
