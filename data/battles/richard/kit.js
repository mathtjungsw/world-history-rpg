import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 사자심왕 리처드 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-richard.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 노게이트의 전기는 프로젝트 구텐베르크에, 두 연대기의 영어 번역은 인터넷 아카이브에 공개되어 있다.
// I는 십자군과 함께 걸은 사람이 쓴 『리처드 왕의 순례기』, V는 같은 때를 산 호브든의 로저가 쓴 연대기다.
const book = (name) => (by, text) => record(name, by, text);
export const N = book('노게이트, 사자심왕 리처드');
export const I = book('리처드 왕의 순례기');
export const V = book('호브든의 로저, 연대기');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', spear: '창병', archer: '쇠뇌병', cavalry: '기사', horsearcher: '궁기병', trireme: '갤리선', quinquereme: '큰 배' };
const NAMES = { aquitaine: '아키텐', capet: '프랑스', cyprus: '키프로스', messina: '메시나', ayyubid: '아이유브' };
const named = (name, side) => ({
  ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])),
  ...(side === 'ayyubid' && { archer: `${name} 궁병`, cavalry: `${name} 기병` }),
});

// 때마다 함께 고를 수 있는 장수. 그 전투를 이끄는 사람은 빼고 보여 준다.
export const DUKE = 'chabot johnPoitiers bertinP mauleonR chauvigny blondelN poitouBowman';
export const COUNT = `${DUKE} mercadier mandevilleW`;
// 고를 사람이 너무 많으면 고르기 어려우므로 한 전투에 열 명 안팎만 보여 준다.
export const SAIL = 'chauvigny preaux turnhamS turnhamR hubertW leicesterR harcourtR duBoisW besace sableR';
export const SHIPS = 'chauvigny mauleonR turnhamR hubertW leicesterR duBoisW blondelN sableR garnierN besace';
export const TRENCH = 'chauvigny preaux turnhamS hubertW leicesterR duBoisW besace geoffrey carronB stpolH';
export const MARCH = 'chauvigny preaux hubertW leicesterR duBoisW besace sableR jacques hughBurgundy desBarres';
export const HOST = 'mauleonR harcourtR turnhamS hubertW besace garnierN henry geoffrey carronB stpolH';
export const RAID = 'chauvigny leicesterR hubertW besace duBoisW garnierN desBarres tosnyR brugesR stpolH';
export const HOLY = 'henry geoffrey hughBurgundy carronB mauleonR harcourtR turnhamS pisanCaptain blondelN besace';
export const KING = 'mercadier marshalW chauvigny turnhamR mauleonR desRoches longchampW miloPin welshCaptain blondelN';
export const LATE = 'mercadier marshalW chauvigny turnhamR leicesterR mauleonR desRoches miloPin welshCaptain blondelN';

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// 같은 싸움을 맞은편에서 다시 볼 때 살라딘 편의 맵을 좌우로 뒤집어 쓴다.
export const mirror = ({ rows }) => rows.map((row) => [...row].reverse().join('')).join('\n');

// me: [장수, x, y]의 목록이고 첫째가 그 전투를 이끈 사람이다. 리처드가 가지 않은 전투는 실제로 간 사람이 이끈다.
// win: 물리칠 적장의 목록, 'rout'(모두), { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// name: 상대편의 이름, names: 부대의 다른 이름
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ...more }) {
  const lead = me[0][0];
  const targets = typeof win === 'string' && win !== 'rout' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win === 'rout' ? '적 모두 물리치기' : `${win.hold}턴 동안 버티기`;
  return {
    title,
    build: ['ayyubid', 'cyprus'].includes(side) ? 'islam' : 'west',
    goal: `목표: ${aim} · ${subject(lead)} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(name && { sideNames: { [side]: name } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['angevin', side],
    units: [...own('angevin', 1, ...me), ...foes(side, 1, { ...named(name ?? NAMES[side], side), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose.split(' ').filter((id) => !me.some(([officer]) => officer === id)).join(' ')) },
    win: targets ? beat(...targets) : win === 'rout' ? [{ type: 'rout', side }] : [{ type: 'after', turn: win.hold }, { type: 'rout', side }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive('angevin'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}
