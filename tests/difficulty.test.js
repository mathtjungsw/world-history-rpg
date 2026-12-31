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

// 추천 편성, 초빙 없음, 패배 경험치 이월. 양 끝값을 포함한다.
import { MIN_LOSSES as LOSSES, MAX_LOSSES as PATIENCE } from '../tools/balance/target.mjs';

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
  test(`난이도: ${title ?? name ?? id}. 자동 전투 ${LOSSES}~${PATIENCE}패 뒤 승리`, () => {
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
