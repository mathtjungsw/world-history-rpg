import { officers } from '../../officers.js';
import { disputed, fiction } from '../../stories/lines.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 키루스 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-cyrus.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다. 크테시아스의 책은 사라져 뒷사람의 요약으로 전하고, 『키루스의 교육』은 크세노폰이 역사에 지어낸 이야기를 섞어 쓴 책이라 소설로 적는다.
const book = (name) => (by, text) => record(name, by, text);
export const H = book('헤로도토스 역사');
export const C = (by, text) => disputed('크테시아스 페르시아 역사', by, text);
export const N = (by, text) => disputed('다마스쿠스의 니콜라오스 단편 66', by, text);
export const B = book('나보니도스 연대기');
export const P = (by, text) => disputed('플루타르코스 여성의 덕행 5', by, text);
export const E = (by, text) => fiction('키루스의 교육', by, text);
export const X = adapted;
export const G = guideBy('cyrus');

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', chariot: '전차' };
const NAMES = { media: '메디아', lydia: '리디아', saka: '사카', babylon: '바빌로니아', massagetae: '마사게타이' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// side: 적. me: [장수, x, y]의 목록이고 첫째는 키루스다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, moments = {}, ...more }) {
  const lead = 'cyrus';
  const mine = 'persia';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 키루스가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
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
