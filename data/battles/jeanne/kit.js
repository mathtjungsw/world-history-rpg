import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, record } from '../lines.js';

// 잔 다르크 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-jeanne.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. T는 1431년 루앙의 재판에서 잔이 한 대답, W는 뒷날 복권 재판에서 함께 싸운 이들이 한 증언,
// C는 같은 때를 산 이들의 연대기, F는 기록을 모아 쓴 아나톨 프랑스의 책이다.
const book = (name) => (by, text) => record(name, by, text);
export const T = book('재판 기록');
export const W = book('복권 재판 증언');
export const C = book('카니의 연대기');
export const F = book('잔 다르크의 생애');
export const X = adapted;

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', cannon: '포병' };
const named = (name, more) => ({ ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...more });
const NAMES = {
  england: named('잉글랜드', { archer: '잉글랜드 장궁병', cavalry: '잉글랜드 기사' }),
  burgundy: named('부르고뉴', { archer: '부르고뉴 쇠뇌병', cavalry: '부르고뉴 기사' }),
};

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y]의 목록이고 첫째가 잔이다. foe: foes()의 목록
// win: 물리칠 적장의 목록, { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ours, ...more }) {
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win.hold ? `${win.hold}턴 동안 버티기` : `잔이 ${win.to}에 도착`;
  const sideNames = { ...(ours && { valois: ours }), ...(name && { [side]: name }) };
  return {
    title,
    goal: `목표: ${aim} · 잔이 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((ours || name) && { sideNames }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['valois', side],
    units: [...own('valois', 1, ...me), ...foes(side, 1, name ? named(name, names) : { ...NAMES[side], ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: 'jeanne', cells: win.reach }],
    lose: fall('jeanne'),
    bonus: bonus ? within(bonus) : alive('valois'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: 'jeanne',
    ...more,
  };
}
