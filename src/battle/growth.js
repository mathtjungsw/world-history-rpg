import { applyLesson } from './lessons.js';
// 레벨과 경험치. 플레이어의 장수만 경험치를 얻고, 적은 정해진 레벨로 싸운다.
export const EXP = {
  level: 300, // 레벨 하나에 필요한 경험치
  hit: 10, // 공격, 화계, 혼란, 회복
  counter: 3, // 반격
  defeat: 15, // 상대를 퇴각시켰을 때 더함
  higher: 0.1, // 상대 레벨이 1 높을 때마다 더 받는 비율
  highest: 1.5,
  lower: 0.2, // 상대 레벨이 1 낮을 때마다 덜 받는 비율
  lowest: 0.1,
};

const STATS = ['troops', 'attack', 'defense', 'intellect'];

// 장수 자료의 능력치는 officer.level일 때의 값이다.
export function statsAt(officer, level) {
  const gap = level - (officer.level ?? 1);
  return Object.fromEntries(STATS.map((name) => [name, Math.max(1, Math.round(officer[name] + (officer.growth?.[name] ?? 0) * gap))]));
}

// 레벨이 많이 낮은 상대에게서는 경험치를 조금만 얻는다.
export function levelRate(own, foe) {
  const gap = foe - own;
  return gap >= 0 ? Math.min(EXP.highest, 1 + gap * EXP.higher) : Math.max(EXP.lowest, 1 + gap * EXP.lower);
}

export const canLearn = (state, unit) => unit.general && unit.side === state.sides[0] && Boolean(unit.growth);

// kind: 'hit' | 'counter'. 회복은 상대가 아군이라 레벨 차이를 따지지 않는다.
export function expFor(state, unit, target, kind, defeated = false) {
  if (!canLearn(state, unit)) return 0;
  const rate = target.side === unit.side ? 1 : levelRate(unit.level, target.level);
  return Math.max(1, Math.round((EXP[kind] + (defeated ? EXP.defeat : 0)) * rate));
}

// 경험치를 더하고 { id, exp, levels, troops }를 돌려준다. troops는 레벨이 올라 늘어난 병력이다.
export function gainExp(unit, exp) {
  unit.exp += exp;
  const levels = Math.floor(unit.exp / EXP.level);
  unit.exp -= levels * EXP.level;
  unit.level += levels;
  if (levels) applyLesson(unit, unit.level - levels);
  const { troops, ...rest } = unit.growth;
  unit.maxTroops += troops * levels;
  for (const name of Object.keys(rest)) unit[name] += rest[name] * levels;
  // 퇴각한 장수는 레벨이 올라도 그 전투에 돌아오지 않는다.
  const joined = unit.troops > 0 ? troops * levels : 0;
  unit.troops += joined;
  return { id: unit.id, exp, levels, troops: joined };
}

// 다음 전투로 가져갈 레벨과 경험치
export const rosterOf = (state) => Object.fromEntries(
  state.units.filter((unit) => canLearn(state, unit)).map(({ officer, level, exp }) => [officer, { level, exp }]),
);

// 이번 전투에서 얻은 경험치. roster는 전투를 시작할 때의 장수들이다.
export const growthReport = (state, roster = {}) => state.units.filter((unit) => canLearn(state, unit))
  .map((unit) => {
    const { id, officer, level, exp } = unit;
    const from = state.start.find((one) => one.id === id).level;
    const before = roster[officer]?.level === from ? roster[officer].exp : 0;
    return { unit, from, exp: (level - from) * EXP.level + exp - before };
  })
  .filter(({ exp }) => exp > 0);

export const expGained = (state, roster) => growthReport(state, roster)
  .map(({unit, exp}) => ({ name:unit.name, exp }));

// 이번 전투에서 오른 레벨
export const levelUps = (state) => state.units
  .map(({ id, name, level }) => ({ name, from: state.start.find((one) => one.id === id).level, to: level }))
  .filter(({ from, to }) => to > from);
