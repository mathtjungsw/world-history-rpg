import { officers } from '../../officers.js';
import { fiction } from '../../stories/lines.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 관중 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-guanyiwu.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 책은 모두 중국어 위키문헌에 공개된 원문이고, 뜻을 줄여 옮겼다. 열국지(동주열국지)는 명나라와 청나라 때의 소설이다.
const book = (name) => (by, text) => record(name, by, text);
export const S = book('사기 제태공세가');
export const Z = book('좌전');
export const K = book('국어 제어');
export const M = book('관자 대광');
export const H = book('한비자');
export const Y = (by, text) => fiction('동주열국지', by, text);
export const X = adapted;
export const G = guideBy('guanyiwu');

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', chariot: '전차' };
const NAMES = { qiguo: '제나라', luguo: '노나라', shanrong: '산융', guzhu: '고죽', chidi: '북적', caiguo: '채나라', chuguo: '초나라' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// sides: '우리 적'. me: [장수, x, y]의 목록이고 첫째는 관중이다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, sides, map, { me, foe, size, spots, choose, win, bonus, turns, names, ...more }) {
  const lead = 'guanyiwu';
  const [mine, side] = sides.split(' ');
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 관중이 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: [mine, side],
    units: [...own(mine, 1, ...me), ...foes(side, 1, { ...named(NAMES[side]), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : [{ type: 'after', turn: win.hold }, { type: 'rout', side }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive(mine),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}
