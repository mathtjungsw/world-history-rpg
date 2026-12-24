import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 투트모세 3세 편의 전투를 짧게 적는 도구. 왕이 몸소 나선 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-thutmose.js)에서 정한다.
// 적의 우두머리는 거의 모두 이름이 전하지 않아 맡은 자리로 부른다.
export { come, startle, weaken };

// 대사의 출처. 연대기는 서기 타네니의 기록을 카르나크 신전 벽에 옮겨 새긴 글이고, 전기는 아메넴하브의 무덤 벽에 적힌 글이다.
const book = (name) => (by, text) => record(name, by, text);
export const A = book('투트모세 3세 연대기');
export const M = book('아메넴하브의 전기');
export const H = book('브레스티드, 이집트의 역사');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', chariot: '전차', elephant: '코끼리' };
const NAMES = { kadesh: '카데시', mitanni: '미탄니', shasu: '샤수', herd: '들' };

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y]의 목록이고 첫째가 왕이다. foe: [장수나 병과, x, y, 더할 레벨, ai, 다른 이름]
// win: 물리칠 적의 목록. bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// name: 적의 이름. 가나안과 바닷가의 도시처럼 전투마다 다를 때 적는다.
export function fight(title, side, map, { me, foe, size, spots, choose, win, aim, bonus, turns, name, names, ...more }) {
  const targets = win.split(' ');
  const called = Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name ?? NAMES[side]} ${word}`]));
  return {
    title,
    build: 'levant',
    theme: 'sand',
    goal: `목표: ${aim ?? `${listed(targets)} 격파`} · 투트모세 3세가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(name && { sideNames: { [side]: name } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['kemet', side],
    units: [...own('kemet', 1, ...me), ...foes(side, 1, { ...called, ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: beat(...targets),
    lose: fall('thutmose'),
    bonus: bonus ? within(bonus) : alive('kemet'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: 'thutmose',
    ...more,
  };
}
