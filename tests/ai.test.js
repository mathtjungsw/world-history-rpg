import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleBattle } from '../data/battles/sample.js';
import { officers } from '../data/officers.js';
import { decide, nextToAct } from '../src/ai/decide.js';
import { attack, endTurn, moveUnit, useTactic, wait } from '../src/battle/actions.js';
import { createBattle, getUnit } from '../src/battle/state.js';

const base = { troops: 1000, attack: 50, defense: 50, intellect: 50, tactics: {} };
const crew = {
  inf: { ...base, name: '보병', type: 'infantry' },
  cav: { ...base, name: '기병', type: 'cavalry' },
  arc: { ...base, name: '궁병', type: 'archer' },
  healer: { ...base, name: '의원', type: 'infantry', tactics: { heal: 1 } },
};

const make = (rows, units, extra = {}) => createBattle({
  rows,
  sides: ['chu', 'han'],
  units: units.map(([id, officer, side, x, y, ai]) => ({ id, officer, side, x, y, ai })),
  win: [{ type: 'rout', side: 'han' }],
  lose: [{ type: 'rout', side: 'chu' }],
  ...extra,
}, crew);

function perform(state, id, { move, action }) {
  moveUnit(state, id, move.x, move.y);
  if (action.type === 'attack') attack(state, id, action.target);
  else if (action.type === 'tactic') useTactic(state, id, action.name, action.target);
  else wait(state, id);
}

test('판단은 상태를 바꾸지 않는다', () => {
  const state = createBattle(sampleBattle, officers);
  const before = JSON.stringify(state);
  for (const { id } of state.units) decide(state, id);
  assert.equal(JSON.stringify(state), before);
});

test('궁병은 반격받지 않는 거리에서 공격한다', () => {
  const state = make(['......'], [['a', 'arc', 'chu', 0, 0], ['b', 'inf', 'han', 4, 0]]);
  assert.deepEqual(decide(state, 'a'), { move: { x: 2, y: 0 }, action: { type: 'attack', target: 'b' } });
});

test('퇴각시킬 수 있는 상대와 승패가 걸린 상대를 먼저 노린다', () => {
  const units = [['a', 'inf', 'chu', 1, 0], ['b', 'inf', 'han', 0, 0], ['c', 'inf', 'han', 2, 0]];
  const weak = make(['...'], units);
  getUnit(weak, 'c').troops = 100;
  assert.equal(decide(weak, 'a').action.target, 'c');
  const leader = make(['...'], units, { win: [{ type: 'defeat', unit: 'c' }] });
  assert.equal(decide(leader, 'a').action.target, 'c');
});

test('칠 상대가 없으면 길을 돌아서라도 다가가고, 지키는 부대는 움직이지 않는다', () => {
  const rows = ['.m......', '.m......', '.m......', '........'];
  const go = make(rows, [['a', 'cav', 'chu', 0, 0], ['b', 'inf', 'han', 7, 0]]);
  // 산을 넘지 못하는 기병은 아래쪽 길로 돌아간다.
  const { move, action } = decide(go, 'a');
  assert.equal(action.type, 'wait');
  assert.ok(move.x >= 2, JSON.stringify(move));
  const hold = make(rows, [['a', 'cav', 'chu', 0, 0, 'hold'], ['b', 'inf', 'han', 7, 0]]);
  assert.deepEqual(decide(hold, 'a'), { move: { x: 0, y: 0 }, action: { type: 'wait' } });
});

test('다친 아군을 회복한다', () => {
  const state = make(['.......'], [['a', 'healer', 'chu', 0, 0], ['c', 'inf', 'chu', 1, 0], ['b', 'inf', 'han', 6, 0]]);
  getUnit(state, 'c').troops = 300;
  assert.deepEqual(decide(state, 'a').action, { type: 'tactic', name: 'heal', target: 'c' });
});

test('양쪽을 모두 맡겨도 규칙을 어기지 않고 결판이 난다', () => {
  const state = createBattle(sampleBattle, officers);
  while (!state.result) {
    assert.ok(state.turn <= 40, '40턴이 지나도 끝나지 않았다');
    for (let unit = nextToAct(state); unit; unit = nextToAct(state)) perform(state, unit.id, decide(state, unit.id));
    if (!state.result) endTurn(state);
  }
});

test('자리를 떠나지 않는 부대는 닿는 적만 친다', () => {
  const near = make(['....'], [['a', 'inf', 'chu', 0, 0, 'guard'], ['b', 'inf', 'han', 1, 0]]);
  assert.deepEqual(decide(near, 'a'), { move: { x: 0, y: 0 }, action: { type: 'attack', target: 'b' } });
  const far = make(['....'], [['a', 'inf', 'chu', 0, 0, 'guard'], ['b', 'inf', 'han', 2, 0]]);
  assert.deepEqual(decide(far, 'a'), { move: { x: 0, y: 0 }, action: { type: 'wait' } });
});

test('자동 전투는 단순하게 싸운다: 반격을 따지지 않고 피해가 큰 상대에게 달려든다', () => {
  const state = make(['......'], [['a', 'arc', 'chu', 1, 0], ['b', 'inf', 'han', 2, 0]]);
  const before = JSON.stringify(state);
  const rash = decide(state, 'a', { rash: true });
  assert.equal(rash.action.type, 'attack');
  assert.equal(JSON.stringify(state), before);
  // 거의 쓰러진 상대를 먼저 노리지 않는다.
  const weak = make(['...'], [['a', 'inf', 'chu', 1, 0], ['b', 'inf', 'han', 0, 0], ['c', 'inf', 'han', 2, 0]]);
  getUnit(weak, 'c').troops = 100;
  assert.equal(decide(weak, 'a').action.target, 'c');
  assert.equal(decide(weak, 'a', { rash: true }).action.target, 'b');
});
