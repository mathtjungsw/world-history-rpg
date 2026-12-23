import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 조지 워싱턴 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-washington.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 어빙과 마셜은 둘 다 『워싱턴의 생애』를 썼다. 어빙은 1850년대의 작가, 마셜은 워싱턴과 함께 싸운 군인이자 뒷날의 대법원장이다.
const book = (name) => (by, text) => record(name, by, text);
export const I = book('어빙, 워싱턴의 생애');
export const M = book('마셜, 워싱턴의 생애');
export const F = book('피스크, 미국 독립 혁명');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', musket: '총병', cannon: '포병', cavalry: '기병', frigate: '프리깃', liner: '전열함' };
const NAMES = { crown: '영국군', hessian: '헤센군', loyalist: '왕당파', newfrance: '프랑스군', nations: '연합' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// me: [장수, x, y, 배]의 목록이고 첫째가 그 전투를 이끈 사람이다. 워싱턴이 가지 않은 전투는 간 장수가 이끈다. 배는 바다에서 남다른 배를 탈 때만 적고, 바다 전투에서 땅에 선 장수는 'ashore'라고 적는다.
// win: 물리칠 적장의 목록, 'rout'(모두), { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// ours: 우리 편의 다른 이름, name: 상대편의 이름, names: 부대의 다른 이름
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ours, ...more }) {
  const lead = me[0][0];
  const targets = typeof win === 'string' && win !== 'rout' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win === 'rout' ? '적 모두 물리치기' : win.hold ? `${win.hold}턴 동안 버티기` : `${subject(lead)} ${win.to}에 도착`;
  return {
    title,
    build: 'west',
    goal: `목표: ${aim} · ${subject(lead)} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((ours || name) && { sideNames: { ...(ours && { continental: ours }), ...(name && { [side]: name }) } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['continental', side],
    units: [...own('continental', 1, ...me).map((unit, index) => ({ ...unit, ...(me[index][3] && (me[index][3] === 'ashore' ? { ashore: true } : { ship: me[index][3] })) })), ...foes(side, 1, { ...named(name ?? NAMES[side]), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win === 'rout' ? [{ type: 'rout', side }] : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: lead, cells: win.reach }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive('continental'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}

// 배 싸움
export const sail = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'frigate', ...data });
