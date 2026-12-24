import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 아슈르바니팔 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-ashurbanipal.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 왕이 스스로 새기게 한 글이라 자랑이 섞여 있다. 러켄빌의 영어 번역(1927)을 줄여서 옮겼다.
export const A = (by, text) => record('라삼 원통', by, text);
export const B = (by, text) => record('B 원통', by, text);
export const R = (by, text) => record('돋을새김의 글', by, text);
export const D = (by, text) => record('점토판', by, text);
export const X = adapted;
export const G = guideBy('ashurbanipal');

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', chariot: '전차' };
const NAMES = { kush: '쿠시', canaan: '티로스', mannai: '만나이', elam: '엘람', babylon: '바빌론', arab: '아랍', lion: '사자' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// side: 적, them: 진영과 다르게 적을 적의 이름. me: [장수, x, y]의 목록이고 첫째는 아슈르바니팔이다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, them, ...more }) {
  const lead = 'ashurbanipal';
  const mine = 'ashur';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 아슈르바니팔이 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(them && { sideNames: { [side]: them } }),
    build: 'ashur',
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
