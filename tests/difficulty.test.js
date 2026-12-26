import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { decide, nextToAct } from '../src/ai/decide.js';
import { attack, endTurn, moveUnit, useTactic, wait } from '../src/battle/actions.js';
import { startEvents } from '../src/battle/events.js';
import { joinedRoster } from '../src/battle/muster.js';
import { rosterOf } from '../src/battle/growth.js';
import { createBattle } from '../src/battle/state.js';

// 난이도 (사용자 확정): 자동 전투만 돌리면 5번 넘게 진 뒤에야 이긴다(2026-12-24에 10번에서 낮추었다). 져도 경험치가 남아 결국은 이긴다.
const LOSSES = 5;
const PATIENCE = 9;

function autoplay(data, roster) {
  const state = createBattle(data, officers, roster);
  startEvents(state, data);
  while (!state.result) {
    assert.ok(state.turn <= 40, `${data.title}: 40턴이 지나도 끝나지 않았다`);
    for (let unit = nextToAct(state); unit; unit = nextToAct(state)) {
      const { move, action } = decide(state, unit.id, { rash: state.side === data.sides[0] });
      moveUnit(state, unit.id, move.x, move.y);
      if (action.type === 'attack') attack(state, unit.id, action.target);
      else if (action.type === 'tactic') useTactic(state, unit.id, action.name, action.target);
      else wait(state, unit.id);
    }
    if (state.result) break;
    endTurn(state);
    if (!state.result && state.side === data.sides[0]) startEvents(state, data);
  }
  return state;
}

for (const { name, title, id, steps } of chronicles.filter((book) => book.steps)) {
  test(`난이도: ${title ?? name ?? id}. 자동 전투로는 ${LOSSES}번 넘게 지면서 키워야 이긴다`, () => {
    let roster = {};
    for (const { battle } of steps.filter((step) => step.battle)) {
      roster = joinedRoster(battle, officers, roster);
      let lost = 0;
      for (;;) {
        const state = autoplay(battle, roster);
        roster = { ...roster, ...rosterOf(state) };
        if (state.result === 'win') break;
        lost += 1;
        assert.ok(lost <= PATIENCE, `${battle.title}: ${PATIENCE}번을 져도 이기지 못한다`);
      }
      assert.ok(lost >= LOSSES, `${battle.title}: 자동 전투가 ${lost}번만 지고 이겼다`);
    }
  });
}
