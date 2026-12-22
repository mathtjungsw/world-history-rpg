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
  // 사기가 떨어져 공격력과 방어력이 줄어든다.
  weaken: (state, { side, rate }) => {
    for (const unit of state.units) {
      if (unit.side !== side) continue;
      unit.attack = Math.round(unit.attack * rate);
      unit.defense = Math.round(unit.defense * rate);
    }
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
  rescue: (state, { pickup }) => state.pickups.some((one) => one.id === pickup && one.taken && inBattle(getUnit(state, one.by))),
  within: (state, { turn }) => state.turn <= turn,
};

export const checkBonus = (state, data) =>
  (data.bonus ?? []).map((goal) => ({ text: goal.text, done: BONUS[goal.type](state, goal) }));

// 이긴 전투를 부르는 말. 팽성처럼 이기는 것이 목표가 아닌 전투는 자료에 따로 적는다.
export const victoryOf = (data) => ({ title: '승리', verb: '승리', ...data.victory });

export const describeReport = (data, { turns, bonus }) =>
  [`${data.title}: ${turns}턴 만에 ${victoryOf(data).verb}`, ...bonus.map(({ text, done }) => `${text} ${done ? '달성' : '실패'}`)].join(' · ');
