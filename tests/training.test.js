import test from 'node:test';
import assert from 'node:assert/strict';
import { trainingBattle, trainingOfficers, recruits, exercises } from '../src/battle/training.js';
import { createBattle } from '../src/battle/state.js';
import { attack, wait, endTurn, moveUnit } from '../src/battle/actions.js';
import { strike } from '../src/battle/combat.js';
import { decide, nextToAct } from '../src/ai/decide.js';

function simulate(stage, type) {
  const state = createBattle(trainingBattle(stage, type), trainingOfficers);
  for (let i = 0; !state.result && i < 40; i++) {
    const unit = nextToAct(state);
    if (!unit) {
      endTurn(state);
      continue;
    }
    const { move, action } = decide(state, unit.id, { rash: unit.side === 'han' });
    if (move) moveUnit(state, unit.id, move.x, move.y);
    if (action.type === 'attack') attack(state, unit.id, action.target);
    else wait(state, unit.id);
  }
  return [state.result, Math.min(stage.limit, state.turn), state.units[0].troops];
}

test('훈련장 세 지형에서 보병과 신규 두 병종의 자동 행동을 비교한다', () => {
  assert.deepEqual(exercises.map(stage => recruits.map(type => simulate(stage, type))), [
    [['lose',3,0], ['win',3,211], ['lose',3,0]],
    [['lose',3,1000], ['lose',3,1000], ['win',2,1000]],
    [['win',4,481], ['win',3,615], ['lose',3,0]],
  ]);
});

test('방패 대기는 일반 공격에만 적용하고 다음 아군 차례에 해제한다', () => {
  const state = createBattle(trainingBattle(exercises[0], 'shield'), trainingOfficers);
  const [lead, foe] = state.units;
  const damage = (normal = true) => strike(state, foe, lead, 1000, 1, normal);
  assert.equal(damage(), 375);
  wait(state, lead.id);
  endTurn(state);
  assert.equal(damage(), 263);
  assert.equal(damage(false), 375);
  endTurn(state);
  assert.equal(damage(), 375);
});

test('신규 병종도 승선하면 함선 병종을 따른다', () => {
  for (const type of ['mountain','shield']) {
    const data = trainingBattle(exercises[0], type);
    const state = createBattle({ ...data, rows: data.rows.map(row => 's'.repeat(row.length)), sea: true }, trainingOfficers);
    assert.equal(state.units[0].type, 'panok');
    wait(state, 'lead');
    assert.ok(!state.units[0].braced);
  }
});
