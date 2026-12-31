import { joinedRoster } from '../src/battle/muster.js';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { decide, nextToAct } from '../src/ai/decide.js';
import { attack, endTurn, moveUnit, useTactic, wait } from '../src/battle/actions.js';
import { checkBonus, startEvents } from '../src/battle/events.js';
import { rosterOf } from '../src/battle/growth.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { canReply } from '../src/battle/combat.js';

export const books = chronicles.filter(b => b.steps);
export const battles = book => book.steps.filter(s => s.battle);
export const allies = s => s.units.filter(u => u.general && u.side === s.sides[0]);

// tests/difficulty.test.js와 같은 추천 편성·행동 순서. 관측만 추가한다.
export function simulate(data, roster, picked, capture, turnCap = 40, observer) {
  const state = createBattle(data, officers, roster, picked);
  const start = allies(state).map(u => [u.officer,u.level,u.exp]);
  let dealt = 0, taken = 0, attacks = 0, safe = 0, casts = 0;
  observer?.start?.(state);
  startEvents(state, data);
  while (!state.result) {
    if (state.turn > turnCap) throw new RangeError(data.title + ' 턴 제한 초과');
    const ours = state.side === data.sides[0];
    if (ours) observer?.turn?.(state);
    for (let unit = nextToAct(state); unit; unit = nextToAct(state)) {
      if (ours && capture) capture(state);
      const { move, action } = decide(state, unit.id, { rash: ours });
      moveUnit(state, unit.id, move.x, move.y);
      let outcome;
      if (action.type === 'attack') {
        const target = getUnit(state, action.target);
        if (ours) {
          attacks++;
          if (!canReply(target, unit)) safe++;
        }
        outcome = attack(state, unit.id, action.target);
        const { damage, counter, extra } = outcome;
        const total = damage + extra.reduce((sum,hit) => sum + hit.damage, 0);
        dealt += ours ? total : counter;
        taken += ours ? counter : total;
      } else if (action.type === 'tactic') {
        outcome = useTactic(state, unit.id, action.name, action.target);
        const {change} = outcome;
        if (ours) casts++;
        if (change < 0) {
          if (ours) dealt -= change;
          else taken -= change;
        }
      } else wait(state, unit.id);
      observer?.action?.(state, unit, action, outcome);
    }
    if (state.result) break;
    endTurn(state);
    if (!state.result && state.side === state.sides[0]) startEvents(state, data);
  }
  return { state, start, stats:{dealt,taken,attacks,safe,casts} };
}

export function campaign(book) {
  let roster = {};
  return battles(book).map(({id,battle:data},i) => {
    roster = joinedRoster(data, officers, roster);
    const row = { book:book.id, hero:book.name, index:i+1, id, title:data.title, sea:!!data.sea,
      losses:0, turns:0, bonus:0, goals:0, dealt:0, taken:0, attacks:0, safe:0, casts:0 };
    for (;;) {
      const {state,start,stats} = simulate(data,roster);
      if (!row.losses) row.first = start;
      for (const [key,value] of Object.entries(stats)) row[key] += value;
      roster = {...roster,...rosterOf(state)};
      if (state.result === 'win') {
        const bonus = checkBonus(state,data);
        row.turns = state.turn;
        row.bonus = bonus.filter(goal=>goal.done).length;
        row.goals = bonus.length;
        row.win = start;
        row.end = allies(state).map(u=>[u.officer,u.level,u.exp]);
        return row;
      }
      if (++row.losses > 40) throw Error(book.id + '/' + id + ' 40패 초과');
    }
  });
}
