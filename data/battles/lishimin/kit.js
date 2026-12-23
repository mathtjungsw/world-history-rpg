import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, record } from '../lines.js';

// 이세민 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-lishimin.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처
const book = (name) => (by, text) => record(name, by, text);
export const J = book('구당서 태종본기');
export const T = book('자치통감');
export const D = book('구당서 단지현전');
export const K = book('삼국사기');
export const X = adapted;

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
const named = (name, more) => ({ ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...more });
const NAMES = {
  sui: named('수나라'), bandit: named('도적'), xueqin: named('설거의', { cavalry: '농서 기병' }), dingyang: named('유무주의'), zheng: named('정나라', { spear: '배창병' }),
  xia: named('하나라'), turk: named('돌궐', { cavalry: '돌궐 철기병' }), donggong: named('동궁'), goguryeo: named('고구려', { cavalry: '고구려 철기병' }),
};

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y]의 목록이고 첫째가 이세민이다. foe: foes()의 목록, ours: 당나라가 서기 전의 우리 편 이름
// win: 물리칠 적장의 목록, { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ours, ...more }) {
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win.hold ? `${win.hold}턴 동안 버티기` : `이세민이 ${win.to}에 도착`;
  const sideNames = { ...(ours && { tang: ours }), ...(name && { [side]: name }) };
  return {
    title,
    goal: `목표: ${aim} · 이세민이 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((ours || name) && { sideNames }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['tang', side],
    units: [...own('tang', 1, ...me), ...foes(side, 1, name ? named(name, names) : { ...NAMES[side], ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: 'lishimin', cells: win.reach }],
    lose: fall('lishimin'),
    bonus: bonus ? within(bonus) : alive('tang'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: 'lishimin',
    ...more,
  };
}
