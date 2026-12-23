import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 왕건 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-wanggeon.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. T는 『고려사』 태조세가, Y는 『고려사』 열전, S는 『삼국사기』 궁예·견훤 열전
const book = (name) => (by, text) => record(name, by, text);
export const T = book('고려사 태조세가');
export const Y = book('고려사 열전');
export const S = book('삼국사기');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', nuseon: '누선', kwaeseon: '쾌선' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y]의 목록이고 첫째가 그 전투를 이끈 사람이다. 왕건이 가지 않은 전투는 간 장수가 이끈다.
// win: 물리칠 적장의 목록, { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// ours: 고려를 세우기 전의 우리 편 이름, name: 상대편의 이름, names: 부대의 다른 이름
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ours, ...more }) {
  const lead = me[0][0];
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win.hold ? `${win.hold}턴 동안 버티기` : `${subject(lead)} ${win.to}에 도착`;
  return {
    title,
    goal: `목표: ${aim} · ${subject(lead)} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((ours || name) && { sideNames: { ...(ours && { goryeo: ours }), ...(name && { [side]: name }) } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['goryeo', side],
    units: [...own('goryeo', 1, ...me), ...foes(side, 1, { ...named(name ?? '후백제'), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: lead, cells: win.reach }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive('goryeo'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}

// 배 싸움
export const sail = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'nuseon', ...data });
