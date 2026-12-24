import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 웰링턴 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-wellington.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 프로젝트 구텐베르크에 공개된 책이다. 네이피어는 반도 전쟁에 직접 나가 싸운 사람이다.
const book = (name) => (by, text) => record(name, by, text);
export const H = book('휠러, 웰링턴 이야기');
export const M = book('맥스웰, 웰링턴의 승리');
export const O = book('오만, 반도 전쟁사');
export const N = book('네이피어, 반도 전쟁사');
export const S = book('사이본, 워털루 전역');
export const B = book('그래턴, 코노트 레인저스와 함께한 모험');
export const K = book('킨케이드, 라이플 여단의 모험');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', musket: '총병', cannon: '포대', cavalry: '기병' };
const NAMES = { france: '프랑스', mysore: '마이소르', maratha: '마라타', denmark: '덴마크' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// 같은 싸움을 맞은편에서 다시 볼 때 나폴레옹 편의 맵을 좌우로 뒤집어 쓴다.
export const mirror = ({ rows }) => rows.map((row) => [...row].reverse().join('')).join('\n');

// me: [장수, x, y]의 목록이고 첫째가 그 전투를 이끈 사람이다. 웰링턴이 가지 않은 전투는 실제로 간 장수가 이끈다.
// win: 물리칠 적장의 목록, 'rout'(모두), { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// mine: 우리 편의 진영, ours: 우리 편의 다른 이름, name: 상대편의 이름, names: 부대의 다른 이름
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ours, mine = 'britain', ...more }) {
  const lead = me[0][0];
  const targets = typeof win === 'string' && win !== 'rout' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win === 'rout' ? '적 모두 물리치기' : win.hold ? `${win.hold}턴 동안 버티기` : `${subject(lead)} ${win.to}에 도착`;
  return {
    title,
    build: 'west',
    goal: `목표: ${aim} · ${subject(lead)} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((ours || name) && { sideNames: { ...(ours && { [mine]: ours }), ...(name && { [side]: name }) } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: [mine, side],
    units: [...own(mine, 1, ...me), ...foes(side, 1, { ...named(NAMES[side] ?? name), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win === 'rout' ? [{ type: 'rout', side }] : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: lead, cells: win.reach }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive(mine),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}
