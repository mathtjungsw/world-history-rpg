import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleBattle } from '../data/battles/sample.js';
import { yaoguan } from '../data/battles/yaoguan.js';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { people } from '../data/people.js';
import { steps } from '../data/scenario.js';
import { gaixia } from '../data/battles/gaixia.js';
import { pengcheng } from '../data/battles/pengcheng.js';
import { decide, nextToAct } from '../src/ai/decide.js';
import { attack, canAct, endTurn, moveUnit, useTactic, wait } from '../src/battle/actions.js';
import { checkBonus, describeReport, startEvents } from '../src/battle/events.js';
import { levelUps, rosterOf } from '../src/battle/growth.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { PORTRAITS } from '../src/art/portraits.js';
import { SCENES } from '../src/art/scenes.js';
import { SLOTS, catchUp, createSave, usableBattle } from '../src/save.js';

const battles = steps.filter(({ battle }) => battle).map(({ battle }) => battle);
const everyLine = (lines) => lines.flatMap((line) => [line, ...(line.choices ?? []).flatMap(({ reply }) => everyLine(reply))]);
const report = (done) => ({ turns: 5, bonus: [{ text: '도전', done }] });
const linesOf = ({ lines }) => (typeof lines !== 'function' ? lines
  : [true, false].flatMap((done) => lines({ pengcheng: report(done) }, ['요약'])));
const allLines = steps.flatMap((step) => everyLine(step.battle
  ? [...step.battle.turns, ...(step.battle.pickups ?? [])].flatMap(({ talk }) => talk ?? [])
  : linesOf(step)));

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
  for (const step of steps) if (!step.battle) assert.ok(linesOf(step)[0].scene, '첫 줄에 배경이 있어야 한다');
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

// 자동 전투와 같은 방법으로 한 판을 끝까지 한다.
function autoplay(data, roster) {
  const state = createBattle(data, officers, roster);
  startEvents(state, data);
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
    if (!state.result && state.side === 'han') startEvents(state, data);
  }
  return state;
}

test('모든 전투는 처음부터 이어서 해도, 레벨 기록이 없는 저장으로 해도 자동 전투로 이길 수 있다', () => {
  let roster = {};
  for (const data of battles) {
    assert.equal(autoplay(data).result, 'win', data.title);
    const state = autoplay(data, roster);
    assert.equal(state.result, 'win', data.title);
    assert.ok(checkBonus(state, data)[0].done, `${data.title}: 도전 목표`);
    assert.ok(levelUps(state).length > 0, `${data.title}: 오른 레벨이 없다`);
    roster = { ...roster, ...rosterOf(state) };
  }
});

test('팽성: 자동 전투는 두 아이를 태우고 유방을 탈출시킨다', () => {
  const state = autoplay(pengcheng);
  assert.equal(state.pickups[0].taken, true);
  assert.equal(getUnit(state, 'liubang').x, 0);
});

test('팽성: 하후영이 아이들 칸에서 행동을 마쳐야 태운다', () => {
  const state = createBattle(pengcheng, officers);
  const { x, y } = state.pickups[0];
  Object.assign(getUnit(state, 'guanying'), { x, y });
  wait(state, 'guanying');
  assert.equal(state.pickups[0].taken, false, '다른 부대는 태우지 못한다');
  Object.assign(getUnit(state, 'guanying'), { x: 0, y: 5 });
  Object.assign(getUnit(state, 'xiahouying'), { x: x + 1, y });
  moveUnit(state, 'xiahouying', x, y);
  assert.equal(state.pickups[0].taken, false, '이동만으로는 태우지 않는다');
  wait(state, 'xiahouying');
  assert.equal(checkBonus(state, pengcheng)[0].done, true);
  getUnit(state, 'xiahouying').troops = 0;
  assert.equal(checkBonus(state, pengcheng)[0].done, false, '하후영이 퇴각하면 실패다');
});

test('해하: 셋째 턴에 초군의 힘이 떨어지고 넷째 턴에 모두 나온다', () => {
  const state = createBattle(gaixia, officers);
  const before = getUnit(state, 'xiangyu').attack;
  state.turn = 3;
  startEvents(state, gaixia);
  assert.equal(getUnit(state, 'xiangyu').attack, Math.round(before * 0.8));
  assert.equal(getUnit(state, 'hanxin').attack, officers.hanxin.attack);
  state.turn = 4;
  startEvents(state, gaixia);
  assert.ok(state.units.every(({ side, ai }) => side === 'han' || ai === 'advance'));
  state.turn = 7;
  assert.equal(checkBonus(state, gaixia)[0].done, true);
  state.turn = 8;
  assert.equal(checkBonus(state, gaixia)[0].done, false);
});

test('예전 판에서 끝까지 본 저장은 새로 생긴 이야기부터 잇는다', () => {
  const old = { step: 'end', battle: null, records: { yaoguan: report(true) } };
  assert.equal(catchUp(old, steps).step, 'pengcheng-before');
  const all = { step: 'end', records: { yaoguan: report(true), pengcheng: report(true), gaixia: report(true) } };
  assert.equal(catchUp(all, steps).step, 'end');
  assert.equal(catchUp({ step: 'gaixia' }, steps).step, 'gaixia');
  assert.equal(catchUp(null, steps), null);
  assert.equal(describeReport(pengcheng, report(false)), '팽성 탈출: 5턴 만에 탈출 · 도전 실패');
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
  const save = createSave({ getItem: (key) => box.get(key) ?? null, setItem: (key, value) => box.set(key, value) }, 'yeoljeon-liubang');
  assert.equal(save.load(), null);
  const state = createBattle(yaoguan, officers);
  moveUnit(state, 'liubang', 2, 5);
  wait(state, 'liubang');
  save.store({ step: 'yaoguan', battle: state, records: {} });
  const loaded = save.load();
  assert.deepEqual(usableBattle(loaded.battle, createBattle(yaoguan, officers)), state);
  assert.equal(usableBattle(loaded.battle, createBattle(sampleBattle, officers)), null, '다른 전투의 저장은 쓰지 않는다');
  const { start, ...ancient } = loaded.battle;
  assert.equal(usableBattle(ancient, createBattle(yaoguan, officers)), null, '레벨이 없던 때의 전투는 처음부터 한다');
  assert.equal(usableBattle(loaded.battle, createBattle(yaoguan, officers, { liubang: { level: 3, exp: 0 } })), null);
  const { pickups, ...older } = loaded.battle;
  assert.deepEqual(usableBattle(older, createBattle(yaoguan, officers)).pickups, [], '예전 저장에 없던 항목은 채운다');
  assert.equal(usableBattle({ broken: true }, createBattle(yaoguan, officers)), null);
});

test('저장 칸: 저절로 저장되는 자리와 열전이 다른 저장에 섞이지 않는다', () => {
  const box = new Map();
  const storage = { getItem: (key) => box.get(key) ?? null, setItem: (key, value) => box.set(key, value) };
  const save = createSave(storage, 'yeoljeon-liubang');
  save.store({ step: 'yaoguan', battle: null, records: {} });
  assert.equal(save.store(save.load(), 2), true);
  save.store({ step: 'hongmen', battle: null, records: {} });
  assert.deepEqual([undefined, ...SLOTS].map((slot) => save.load(slot)?.step), ['hongmen', undefined, 'yaoguan', undefined]);
  assert.ok(Math.abs(Date.now() - save.load(2).savedAt) < 5000);
  assert.equal(createSave(storage, 'yeoljeon-xiangyu').load(2), null);
});

test('열전 목록: 이름과 초상화가 있고, 이미 올린 저장 이름을 그대로 쓴다', () => {
  for (const { id, name } of chronicles) assert.equal(officers[id].name, name);
  const ready = chronicles.filter((one) => one.steps);
  assert.deepEqual(ready.map(({ id, saveKey }) => [id, saveKey]), [['liubang', 'yeoljeon-liubang']]);
  assert.equal(ready[0].steps, steps);
});

test('저장할 수 없거나 저장이 깨졌어도 오류가 나지 않는다', () => {
  assert.equal(createSave(null).load(), null);
  assert.equal(createSave(null).store({ step: 'yaoguan' }), false);
  assert.equal(createSave(null).available(), false);
  assert.equal(createSave({ getItem: () => '{깨짐' }).load(), null);
  assert.equal(createSave({ getItem: () => '{"version":99,"step":"yaoguan"}' }).load(), null);
});
