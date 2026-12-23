import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 스키피오 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-scipio.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 리비우스와 폴리비오스의 영어 번역은 프로젝트 구텐베르크에, 아피아노스의 영어 번역은 인터넷 아카이브에 공개되어 있다.
const book = (name) => (by, text) => record(name, by, text);
export const L = (volume) => book(`리비우스 로마사 ${volume}권`);
export const P = (volume) => book(`폴리비오스 역사 ${volume}권`);
export const A = book('아피아노스 로마사');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', spear: '창병', archer: '투창병', cavalry: '기병', horsearcher: '투창 기병', elephant: '코끼리', trireme: '삼단노선', quinquereme: '오단노선' };
const NAMES = { carthage: '카르타고', tribe: '부족', numidia: '누미디아', seleucid: '시리아' };
const named = (name, side) => ({
  ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])),
  ...(side === 'carthage' && { horsearcher: '누미디아 투창 기병', elephant: '코끼리' }),
});

// 때마다 함께 고를 수 있는 장수. 그 전투를 이끄는 사람은 빼고 보여 준다.
export const YOUTH = 'laelius scipioLucius bibulus fabiusYoung philus archagathos';
export const ELDER = 'marciusL fonteius trebellius digitius massiliaCaptain abilyx archagathos';
export const FIRST = 'laelius silanusM marciusL scipioLucius trebellius digitius flaminiusG archagathos';
export const SPAIN = 'laelius silanusM marciusL scipioLucius trebellius digitius flaminiusG archagathos edeco allucius';
export const SICILY = 'laelius sergiusM matienus trebellius digitius catoQ archagathos scipioLucius';
export const NUMID = 'massiva dacamas galaVeteran balbusHerder';
export const AFRICA = 'laelius masinissa catoQ baebius octaviusG thermusQ digitius trebellius archagathos';

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// 같은 싸움을 맞은편에서 다시 볼 때 한니발 편의 맵을 좌우로 뒤집어 쓴다.
export const mirror = ({ rows }) => rows.map((row) => [...row].reverse().join('')).join('\n');

// me: [장수, x, y]의 목록이고 첫째가 그 전투를 이끈 사람이다. 스키피오가 없던 전투는 실제로 간 사람이 이끈다.
// win: 물리칠 적장의 목록, 'rout'(모두), { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳, unit: 빠져나갈 사람(없으면 첫째) }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// us: 우리 편의 다른 이름, name: 상대편의 이름, names: 부대의 다른 이름
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, us, name, names, guard, ...more }) {
  const lead = me[0][0];
  const targets = typeof win === 'string' && win !== 'rout' ? win.split(' ') : null;
  const runner = win.unit ?? lead;
  const aim = targets ? `${listed(targets)} 격파` : win === 'rout' ? '적 모두 물리치기' : win.hold ? `${win.hold}턴 동안 버티기` : `${subject(runner)} ${win.to}에 도착`;
  const kept = guard ? [lead, guard] : [lead];
  return {
    title,
    goal: `목표: ${aim} · ${guard ? `${nameOf(lead)}나 ${subject(guard)}` : subject(lead)} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((name || us) && { sideNames: { ...(us && { rome: us }), ...(name && { [side]: name }) } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['rome', side],
    units: [...own('rome', 1, ...me), ...foes(side, 1, { ...named(name ?? NAMES[side], side), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose.split(' ').filter((id) => !me.some(([officer]) => officer === id)).join(' ')) },
    win: targets ? beat(...targets) : win === 'rout' ? [{ type: 'rout', side }] : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: runner, cells: win.reach }],
    lose: fall(...kept),
    bonus: bonus ? within(bonus) : alive('rome'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}
