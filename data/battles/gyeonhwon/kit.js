import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 견훤 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-gyeonhwon.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. S는 『삼국사기』 견훤 열전과 신라본기, U는 『삼국유사』, T는 『고려사』 태조세가, Y는 『고려사』 열전, Z는 『고려사』 지리지
const book = (name) => (by, text) => record(name, by, text);
export const S = book('삼국사기');
export const U = book('삼국유사');
export const T = book('고려사 태조세가');
export const Y = book('고려사 열전');
export const Z = book('고려사 지리지');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', nuseon: '누선', kwaeseon: '쾌선' };
const NAMES = { silla: '신라', goryeo: '고려', hubaekje: '신검군', bandit: '해적', warlord: '고을' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

// 때마다 함께 고를 수 있는 장수. 그 전투를 이끄는 사람은 빼고 보여 준다.
export const YOUTH = 'neungae hungyeom yonggae bogae sogae gimchong sangdal choipil jonghun';
export const FOUND = 'neungae hungyeom yonggae gimchong sangdal choipil jonghun chuheojo jihwon bogae sogae';
export const KING = 'sangdal hungyeom singeom yanggeom choipil jonghun chuheojo gimhwon gwanheun yeonggyu gongjik';
export const STORM = 'sangdal hungyeom singeom yanggeom choipil jonghun gimhwon gwanheun yeonggyu geumgang gongjik';
export const LATE = 'sangdal hungyeom singeom yanggeom choipil jonghun geumgang yeonggyu gwanheun gudo yonggeom';
export const FORT = 'hungyeom gudo choigyeon gongdal minhap hanjang aesik deoksul hyobong ubong';
export const SEA = 'hungyeom gimchong neungae choigyeon jihwon jonghun bogae sogae sangdal choipil';

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// 같은 싸움을 맞은편에서 다시 볼 때 왕건 편의 맵을 그대로, 또는 좌우로 뒤집어 쓴다.
export const same = ({ rows }) => rows.join('\n');
export const mirror = ({ rows }) => rows.map((row) => [...row].reverse().join('')).join('\n');

// me: [장수, x, y]의 목록이고 첫째가 그 전투를 이끈 사람이다. 견훤이 가지 않은 전투는 간 장수가 이끈다.
// win: 물리칠 적장의 목록, { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// us: 우리 편의 다른 이름, name: 상대편의 이름, names: 부대의 다른 이름
// mine: 우리 편. 고려로 간 뒤의 마지막 싸움만 고려다.
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, us, name, names, mine = 'hubaekje', ...more }) {
  const lead = me[0][0];
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win.hold ? `${win.hold}턴 동안 버티기` : `${subject(lead)} ${win.to}에 도착`;
  return {
    title,
    goal: `목표: ${aim} · ${subject(lead)} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((us || name) && { sideNames: { ...(us && { [mine]: us }), ...(name && { [side]: name }) } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: [mine, side],
    units: [...own(mine, 1, ...me), ...foes(side, 1, { ...named(name ?? NAMES[side]), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose.split(' ').filter((id) => !me.some(([officer]) => officer === id)).join(' ')) },
    win: targets ? beat(...targets) : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: lead, cells: win.reach }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive(mine),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}

// 배 싸움
export const sail = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'nuseon', ...data });
