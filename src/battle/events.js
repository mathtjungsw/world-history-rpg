import { updatePassages } from './siege.js';
import { getUnit, inBattle } from './state.js';

// 그 진영 전부, 또는 units에 적은 부대만. except에 적은 부대는 뺀다.
const chosen = (state, { side, units, except = [] }) =>
  state.units.filter((unit) => (units ? units.includes(unit.id) : unit.side === side) && !except.includes(unit.id));

// 전투마다 정해 둔 사건. 플레이어의 차례가 시작될 때 일어난다.
// data.turns: [{ turn, effects: [...], talk: [...] }]
const EFFECTS = {
  // 산 위에 깃발을 세운다. art를 적으면 깃발 대신 그 그림을 둔다. 규칙에는 영향이 없다.
  flags: (state, { side, cells, art }) => {
    state.flags = cells.map(([x, y]) => ({ x, y, side, ...(art && { art }) }));
  },
  // 한 차례를 쉰다. 지금 차례인 쪽은 이번 차례를, 상대는 다음 차례를 쉰다.
  confuse: (state, target) => {
    for (const unit of chosen(state, target).filter(inBattle)) {
      unit.confused = true;
      if (unit.side === state.side) {
        if (!unit.acted) unit.skippedByConfusion = true;
        unit.acted = true;
      }
    }
  },
  // 사기가 떨어져 공격력과 방어력이 줄어든다.
  weaken: (state, { rate, ...target }) => {
    for (const unit of chosen(state, target)) {
      unit.attack = Math.round(unit.attack * rate);
      unit.defense = Math.round(unit.defense * rate);
    }
  },
  // 화살에 맞는 것처럼 병력을 잃는다. 이것만으로 퇴각하지는 않는다.
  hurt: (state, { unit: id, rate }) => {
    const unit = getUnit(state, id);
    if (inBattle(unit)) unit.troops = Math.max(1, unit.troops - Math.round(unit.maxTroops * rate));
  },
  // 자리를 지키던 부대를 움직이게 하거나 그 반대로 바꾼다.
  order: (state, { units, ai }) => {
    for (const id of units) getUnit(state, id).ai = ai;
  },
};

// 이번 턴의 사건을 일으키고 돌려준다. 없으면 null
export function startEvents(state, data) {
  if (state.siege) updatePassages(state,true);
  const event = data.turns?.find(({ turn }) => turn === state.turn) ?? null;
  if (event?.source && event.title) {
    if (state.phase?.turn===state.turn) return null;
    const targets = new Set(event.effects.flatMap(e=>e.units ?? (e.unit ? [e.unit] : [])));
    const active=state.units.filter(u=>targets.has(u.id) && inBattle(u));
    state.phase={ turn:state.turn, active:active.map(u=>u.id), total:targets.size };
  }
  for (const effect of event?.effects ?? []) EFFECTS[effect.type](state, effect);
  return event;
}

// 이긴 뒤에 따지는 도전 목표
const BONUS = {
  // generals: 이름 없는 부대는 따지지 않는다. units: 적은 부대만 따진다.
  survive: (state, { generals, ...target }) => chosen(state, target).every((unit) => (generals && !unit.general) || inBattle(unit)),
  rescue: (state, { pickup }) => state.pickups.some((one) => one.id === pickup && one.taken && inBattle(getUnit(state, one.by))),
  within: (state, { turn }) => state.turn <= turn,
};

export const checkBonus = (state, data) =>
  (data.bonus ?? []).map((goal) => ({ text: goal.text, done: BONUS[goal.type](state, goal) }));

// 이긴 전투를 부르는 말. 팽성처럼 이기는 것이 목표가 아닌 전투는 자료에 따로 적는다.
export const victoryOf = (data) => ({ title: '승리', verb: '승리', ...data.victory });

// 버티기는 다음 턴 사건보다 먼저 판정한다. 저장된 판정 턴과 끝까지 버틴 턴 수를 구분한다.
export const heldTurns = (data, turns) =>
  data.win?.find(goal=>goal.type==='after' && goal.turn+1===turns)?.turn;

export function outcomeOf(data, turns, neutral=false) {
  const victory = victoryOf(data);
  if (victory.report) return victory.report;
  const held = heldTurns(data,turns);
  if (held) return held+'턴 버티기 성공';
  const verb = neutral && victory.title==='승리' ? '목표 달성' : victory.verb;
  return turns+'턴 만에 '+verb;
}

export const describeReport = (data, { turns, bonus }) =>
  [`${data.title}: ${outcomeOf(data, turns)}`, ...bonus.map(({ text, done }) => `${text} ${done ? '달성' : '실패'}`)].join(' · ');
