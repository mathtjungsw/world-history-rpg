import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, record } from '../lines.js';

// 살라딘 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-saladin.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. N은 살라딘 곁에서 지낸 이븐 샤다드, A는 같은 때를 산 이븐 알아시르가 쓴 책이다.
const book = (name) => (by, text) => record(name, by, text);
export const N = book('술탄의 진기한 일들');
export const A = book('완전한 역사');
export const R = book('사자심왕 리처드');
export const X = adapted;

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
const named = (name, more) => ({ ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...more });
const NAMES = {
  fatimid: named('이집트'), frank: named('프랑크', { cavalry: '프랑크 기사', archer: '프랑크 쇠뇌병' }), zengid: named('모술'),
  nizari: named('암살단', { infantry: '자객' }), crusader: named('십자군', { cavalry: '십자군 기사', archer: '십자군 쇠뇌병' }),
};

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y]의 목록이고 첫째가 살라딘이다. foe: foes()의 목록, ours: 아이유브 왕조가 서기 전의 우리 편 이름
// win: 물리칠 적장의 목록, { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ours, ...more }) {
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win.hold ? `${win.hold}턴 동안 버티기` : `살라딘이 ${win.to}에 도착`;
  const sideNames = { ...(ours && { ayyubid: ours }), ...(name && { [side]: name }) };
  return {
    title,
    goal: `목표: ${aim} · 살라딘이 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((ours || name) && { sideNames }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    // 성을 지은 쪽을 따른다. 프랑크와 십자군이 차지한 이집트의 도시는 전투마다 build를 따로 적는다.
    build: ['frank', 'crusader'].includes(side) ? 'west' : 'islam',
    sides: ['ayyubid', side],
    units: [...own('ayyubid', 1, ...me), ...foes(side, 1, name ? named(name, names) : { ...NAMES[side], ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: 'saladin', cells: win.reach }],
    lose: fall('saladin'),
    bonus: bonus ? within(bonus) : alive('ayyubid'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: 'saladin',
    ...more,
  };
}
