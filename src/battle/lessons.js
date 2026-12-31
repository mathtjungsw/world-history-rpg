import { TACTICS } from './rules.js';
import { enhancedAuto } from './strategy.js';

export const LESSON_LEVEL = 10;
// 게임용 역할. 전용 지정이 없으면 기존 주력 책략, 기본 병종과 능력 순으로 정한다.
const specialties = {
  liubang:'heal', liubei:'heal', caocao:'confuse', zhugeliang:'fire',
  yisunsin:'fire', ganggamchan:'confuse', gyebaek:'confuse',
  guanyu:'fire', xiangyu:'fire', fankuai:'fire', hannibal:'confuse', napoleon:'confuse',
};
const roles = { fire:'전투', confuse:'지휘', heal:'지원' };

export function specialty(id, officer) {
  if (Object.hasOwn(specialties,id)) return specialties[id];
  const known = officer.tactics ?? {};
  const main = Object.keys(known).sort((a,b) => known[b]-known[a])[0];
  if (main) return main;
  if (officer.type === 'healer' || officer.intellect > officer.attack + 15) return 'heal';
  if (officer.type === 'strategist' || officer.intellect >= officer.attack * .8) return 'confuse';
  return 'fire';
}

// 새 아군 장수마다 한 번만 만든다. 예전 전투에는 lesson이 없어 이전 규칙대로 진행한다.
export function training(id, officer, level) {
  const key = specialty(id, officer);
  const tactics = { ...officer.tactics };
  const lesson = { key, base: tactics[key] ?? 0 };
  if (level >= LESSON_LEVEL) tactics[key] = lesson.base + 1;
  return { tactics, lesson, tacticMax: { ...tactics } };
}

export const learned = (unit, from) => Boolean(unit.lesson && from < LESSON_LEVEL && unit.level >= LESSON_LEVEL);

export function applyLesson(unit, from) {
  if (!learned(unit, from)) return;
  const { key, base } = unit.lesson;
  if (unit.tacticMax[key] === base + 1) return;
  unit.tacticMax[key] = base + 1;
  unit.tactics[key] = (unit.tactics[key] ?? 0) + 1;
}

// 자동 전투는 기본 횟수까지만 쓴다. 직접 지휘로 쓸 수 있는 마지막 한 번을 남긴다.
export function autoCount(unit, key, state) {
  const reserve = unit.lesson?.key === key && unit.level >= LESSON_LEVEL ? 1 : 0;
  const refill = unit.strategy?.refill === key && !unit.strategy.spent && !enhancedAuto(unit,state) ? 1 : 0;
  return Math.max(0,(unit.tactics[key] ?? 0) - reserve - refill);
}

export const autoAvailable = (unit,key,state) => autoCount(unit,key,state) > 0;

export function reserveNote(unit,state) {
  return Object.keys(unit.tactics).map(key => {
    const auto = autoCount(unit,key,state);
    const held = unit.tactics[key] - auto;
    return TACTICS[key].name+' 자동 '+auto+'회'+(held ? ' · 직접 전용 '+held+'회' : '');
  }).join('\n');
}

export function reward(unit) {
  const { key, base } = unit.lesson;
  return TACTICS[key].name + (base ? ' +1회' : ' 습득');
}

export function lessonNote(unit) {
  if (!unit.lesson) return '';
  const { key } = unit.lesson;
  const role = roles[key] + ' · ';
  if (unit.level < LESSON_LEVEL) return role + '레벨 ' + LESSON_LEVEL + '에 ' + reward(unit);
  return role + TACTICS[key].name + (unit.tactics[key] ? ' 마지막 1회는 직접 지휘' : ' 모두 사용');
}

export function countLabel(unit, key) {
  const left = unit.tactics[key];
  return TACTICS[key].name + ' ' + left + (unit.tacticMax ? '/' + unit.tacticMax[key] : '');
}
