import { officers } from '../../officers.js';
import { oral } from '../../stories/lines.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 순디아타 케이타 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-sundiata.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 그리오가 칠백 년 넘게 노래로 전한 이야기는 ‘전승’으로, 14세기 역사가 이븐 할둔의 글만 ‘기록’으로 적는다.
export const E = (by, text) => oral('순자타 서사시', by, text);
export const K = (by, text) => record('이븐 할둔', by, text);
export const X = adapted;
export const G = guideBy('sundiata');

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병' };
const NAMES = { sosso: '소소', hillfolk: '산 사람', diaghan: '디아간', kita: '키타' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// side: 적. me: [장수, x, y]의 목록이고 첫째는 순디아타다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, us, ...more }) {
  const lead = 'sundiata';
  const mine = 'mali';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 순디아타가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(us && { sideNames: { [mine]: us } }),
    build: 'mud',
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
