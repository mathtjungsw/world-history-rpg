import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, record } from '../lines.js';

// 나폴레옹 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-napoleon.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 프로젝트 구텐베르크에 공개된 책이다.
const book = (name) => (by, text) => record(name, by, text);
export const L = book('록하트 나폴레옹전');
export const S = book('슬론 나폴레옹의 생애');
export const R = book('로즈 나폴레옹 1세의 생애');
export const B = book('부리엔 회고록');
export const C = book('콩스탕 회고록');
export const G = book('세귀르 러시아 원정사');
export const W = book('로프스 워털루 전역');
export const O = book('나폴레옹 전집');
export const X = adapted;

const TYPES = { infantry: '보병', musket: '총병', cannon: '포대', cavalry: '기병' };
const named = (name, more) => ({ ...Object.fromEntries(Object.entries(TYPES).map(([type, word]) => [type, `${name} ${word}`])), ...more });
const NAMES = {
  britain: named('영국', { musket: '영국 소총병', cavalry: '영국 용기병' }),
  austria: named('오스트리아', { infantry: '오스트리아 척탄병', musket: '크로아티아 저격병' }),
  russia: named('러시아', { infantry: '러시아 척탄병', musket: '러시아 엽병', cavalry: '코사크' }),
  prussia: named('프로이센', { musket: '프로이센 엽병', cavalry: '프로이센 후사르' }),
  sardinia: named('사르데냐'),
  royalist: named('왕당파', { infantry: '국민방위대', musket: '왕당파 총병' }),
  mamluk: named('맘루크', { infantry: '이집트 민병', musket: '오스만 총병' }),
  ottoman: named('오스만', { infantry: '예니체리', cavalry: '시파히' }),
  spain: named('에스파냐'),
  allied: named('연합군'),
};

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y]의 목록이고 첫째가 나폴레옹이다. foe: foes()의 목록
// win: 물리칠 적장의 목록, { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ...more }) {
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win.hold ? `${win.hold}턴 동안 버티기` : `나폴레옹이 ${win.to}에 도착`;
  return {
    title,
    goal: `목표: ${aim} · 나폴레옹이 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(name && { sideNames: { [side]: name } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    ...(['mamluk', 'ottoman'].includes(side) && { build: 'islam' }), // 나머지는 순서표에서 유럽의 성으로 정한다
    sides: ['france', side],
    units: [...own('france', 1, ...me), ...foes(side, 1, name ? named(name, names) : { ...NAMES[side], ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: 'napoleon', cells: win.reach }],
    lose: fall('napoleon'),
    bonus: bonus ? within(bonus) : alive('france'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: 'napoleon',
    ...more,
  };
}
