import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 넬슨 편의 전투를 짧게 적는 도구. 넬슨이 몸소 싸우거나 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-nelson.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 서한집은 니컬러스가 모은 『넬슨의 공문과 편지』, 비티는 트라팔가르에서 넬슨의 마지막을 지킨 의사다.
const book = (name) => (by, text) => record(name, by, text);
export const D = book('넬슨 서한집');
export const S = book('사우디, 넬슨의 생애');
export const M = book('머핸, 넬슨의 생애');
export const B = book('비티, 넬슨 경의 죽음');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '수병', musket: '총병', cannon: '포대', cavalry: '기병', frigate: '프리깃', liner: '전열함', gunboat: '무장 보트' };
const NAMES = { france: '프랑스', spain: '에스파냐', denmark: '덴마크' };

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y]의 목록이고 첫째가 넬슨이다. foe: [장수나 병과, x, y, 더할 레벨, ai, 다른 이름]
// win: 물리칠 적의 목록(이름 없는 부대가 끼면 aim에 목표를 적는다)이나 { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// ships: 그 전투에서 남다른 배를 타는 사람. ashore: 바다 전투에서 땅에 선 부대
export function fight(title, side, map, { me, foe, size, spots, choose, win, aim, bonus, turns, name = NAMES[side], names, ours, ships = {}, ashore = '', ...more }) {
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const goal = aim ?? (targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`);
  const land = ashore.split(' ');
  const placed = (unit) => ({ ...unit, ...(ships[unit.officer] && { ship: ships[unit.officer] }), ...(land.includes(unit.id ?? unit.officer) && { ashore: true }) });
  const called = Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));
  return {
    title,
    build: 'west',
    goal: `목표: ${goal} · ${subject('nelson')} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(ours && { sideNames: { britain: ours } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['britain', side],
    units: [...own('britain', 1, ...me), ...foes(side, 1, { ...called, ...names }, foe)].map(placed),
    muster: { size, level: 1, spots, choose: pick(choose).map((one) => ({ ...one, ...(ships[one.officer] && { ship: ships[one.officer] }) })) },
    win: targets ? beat(...targets) : [{ type: 'after', turn: win.hold }, { type: 'rout', side }],
    lose: fall('nelson'),
    bonus: bonus ? within(bonus) : alive('britain'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: 'nelson',
    ...more,
  };
}

// 배 싸움. 따로 적지 않으면 전열함을 탄다.
export const sail = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'liner', ...data });
// 맞붙은 배의 갑판 위에서 벌이는 싸움. 숲은 엉킨 돛과 밧줄, 산은 돛대, 성은 높은 뒷갑판이다.
export const board = (title, side, map, data) => fight(title, side, map, { theme: 'deck', ...data });
