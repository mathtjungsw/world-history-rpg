import { applyLesson } from './lessons.js';
// 레벨과 경험치. 플레이어의 장수만 경험치를 얻고, 적은 정해진 레벨로 싸운다.
export const EXP = {
  level: 300, // 레벨 하나에 필요한 경험치
  hit: 10, // 공격, 화계, 혼란, 회복
  defend: 3, // 높은 레벨의 적에게 피격되고 반격할 수 없을 때
  counter: 3, // 반격
  defeat: 15, // 상대를 퇴각시켰을 때 더함
  higher: 0.25, // 레벨 차이의 제곱에 곱하는 가산 계수
  highest: 101,
  lower: 0.15, // 상대 레벨이 1 낮을 때마다 덜 받는 비율
  lowest: 0.4,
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
  if (gap <= 0) return Math.max(EXP.lowest, 1 + gap * EXP.lower);
  // 격차가 큰 장수도 직접 교전하면 따라갈 수 있게 한다.
  const rate = 1 + gap * gap * EXP.higher;
  return Math.min(EXP.highest, rate);
}

export const canLearn = (state, unit) => unit.general && unit.side === state.sides[0] && Boolean(unit.growth);

export function gapBonus(unit, target) {
  if (unit.side === target.side || target.level <= unit.level) return 0;
  return Math.round(EXP.hit * (levelRate(unit.level, target.level) - 1));
}

// kind: 'hit' | 'counter' | 'defend'. 회복은 상대가 아군이라 레벨 차이를 따지지 않는다.
export function expFor(state, unit, target, kind, defeated = false) {
  if (!canLearn(state, unit)) return 0;
  const rate = target.side === unit.side ? 1 : levelRate(unit.level, target.level);
  const base = EXP[kind] + (defeated ? EXP.defeat : 0);
  if (rate > 1) return base + gapBonus(unit, target);
  return Math.max(1, Math.round(base * rate));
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
