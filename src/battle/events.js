import { getUnit, inBattle } from './state.js';

// 전투마다 정해 둔 사건. 플레이어의 차례가 시작될 때 일어난다.
// data.turns: [{ turn, effects: [...], talk: [...] }]
const EFFECTS = {
  // 산 위에 깃발을 세운다. 규칙에는 영향이 없다.
  flags: (state, { side, cells }) => {
    state.flags = cells.map(([x, y]) => ({ x, y, side }));
  },
  // 그 진영이 다음 차례를 쉰다.
  confuse: (state, { side }) => {
    for (const unit of state.units) if (unit.side === side && inBattle(unit)) unit.confused = true;
  },
  // 자리를 지키던 부대를 움직이게 하거나 그 반대로 바꾼다.
  order: (state, { units, ai }) => {
    for (const id of units) getUnit(state, id).ai = ai;
  },
};

// 이번 턴의 사건을 일으키고 돌려준다. 없으면 null
export function startEvents(state, data) {
  const event = data.turns?.find(({ turn }) => turn === state.turn) ?? null;
  for (const effect of event?.effects ?? []) EFFECTS[effect.type](state, effect);
  return event;
}

// 이긴 뒤에 따지는 도전 목표
const BONUS = {
  survive: (state, { side }) => state.units.every((unit) => unit.side !== side || inBattle(unit)),
};

export const checkBonus = (state, data) =>
  (data.bonus ?? []).map((goal) => ({ text: goal.text, done: BONUS[goal.type](state, goal) }));
