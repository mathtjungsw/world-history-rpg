import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 자야바르만 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-jayavarman.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 비문은 세데스와 마줌다르가 간추린 것을, 『문헌통고』는 세데스가 옮긴 구절을 썼다. 돋을새김에는 글이 없어 그림을 말로 풀었다.
export const K = (by, text) => record('반테아이 츠마르 비문', by, text);
export const P = (by, text) => record('피메아나카스 비문', by, text);
export const Q = (by, text) => record('프레아 칸 비문', by, text);
export const M = (by, text) => record('미선 비문', by, text);
export const N = (by, text) => record('포나가르 비문', by, text);
export const T = (by, text) => record('문헌통고', by, text);
export const R = (by, text) => record('바이욘의 돋을새김', by, text);
export const X = adapted;
export const G = guideBy('jayavarman');

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', elephant: '코끼리 부대', kwaeseon: '싸움배' };
const NAMES = { cham: '참파' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// side: 적, them: 진영과 다르게 적을 적의 이름. me: [장수, x, y]의 목록이고 첫째는 자야바르만이다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, them, ...more }) {
  const lead = 'jayavarman';
  const mine = 'khmer';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 자야바르만 7세가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(them && { sideNames: { [side]: them } }),
    build: 'khmer',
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

// 호수의 싸움. 두 편 모두 노를 젓는 긴 싸움배를 탄다.
export const sail = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'kwaeseon', ...data });
