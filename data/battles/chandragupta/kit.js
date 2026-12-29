import { officers } from '../../officers.js';
import { fiction, oral } from '../../stories/lines.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 찬드라굽타 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-chandragupta.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다. 인도 쪽 책은 여러 백 년 뒤에 적힌 종교의 전설이고, 『무드라락샤사』는 연극이라 소설로 적는다.
const book = (name) => (by, text) => record(name, by, text);
const tradition = name => (by, text) => oral(name, by, text);
export const M = tradition('마하밤사 주석');
export const H = tradition('헤마찬드라 장로전');
export const Q = book('밀린다왕문경');
export const J = book('유스티누스');
export const S = book('스트라본 지리지');
export const A = book('아피아노스');
export const L = book('플루타르코스');
export const D = (by, text) => fiction('무드라락샤사', by, text);
export const X = adapted;
export const G = guideBy('chandragupta');

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', chariot: '전차', elephant: '코끼리 부대' };
const NAMES = { macedon: '마케도니아', nanda: '난다', seleucid: '시리아' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// side: 적. me: [장수, x, y]의 목록이고 첫째는 찬드라굽타다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, moments = {}, ...more }) {
  const lead = 'chandragupta';
  const mine = 'maurya';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 찬드라굽타가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: [mine, side],
    units: [...own(mine, 1, ...me), ...foes(side, 1, { ...named(NAMES[side]), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : [{ type: 'after', turn: win.hold }, { type: 'rout', side }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive(mine),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...moments[turn], ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}
