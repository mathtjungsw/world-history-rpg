import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 파차쿠티 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-pachacuti.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 잉카는 글자가 없었다. 쿠스코의 귀족들이 기억한 이야기를 에스파냐 사람이 받아 적은 세 책을 ‘기록’으로 적는다.
export const S = (by, text) => record('사르미엔토', by, text);
export const B = (by, text) => record('베탄소스', by, text);
export const C = (by, text) => record('시에사 데 레온', by, text);
export const X = adapted;
export const G = guideBy('pachacuti');

// 안데스에는 말도 쇠도 없었다. 활 대신 돌팔매가 멀리 치는 무기였다.
const WORDS = { infantry: '보병', spear: '창병', archer: '돌팔매병' };
const NAMES = { chanca: '찬카', panaka: '우르코 편', soras: '소라스', colla: '코야' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// side: 적, them: 적의 고을 이름(sinchi는 꼭 적는다). me: [장수, x, y]의 목록이고 첫째는 파차쿠티다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, them, ...more }) {
  const lead = 'pachacuti';
  const mine = 'inca';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 파차쿠티가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(them && { sideNames: { [side]: them } }),
    build: 'inca',
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: [mine, side],
    units: [...own(mine, 1, ...me), ...foes(side, 1, { ...named(them ?? NAMES[side]), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : [{ type: 'after', turn: win.hold }, { type: 'rout', side }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive(mine),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}
