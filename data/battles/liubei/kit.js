import { officers } from '../../officers.js';
import { fiction } from '../../stories/lines.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 유비 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-liubei.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 『삼국지』는 편의 이름을 적고, 『삼국지연의』는 몇째 회인지 적는다.
export const S = (part) => (by, text) => record(`삼국지 ${part}`, by, text);
export const J = S('선주전'); // 유비의 전기
export const N = (chapter) => (by, text) => fiction(`삼국지연의 제${chapter}회`, by, text);
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', nuseon: '누선', kwaeseon: '쾌선' };
const NAMES = { yellow: '황건', dong: '동탁군', hebei: '원소군', lu: '여포군', wei: '조조군', wu: '강동', nanzhong: '남중', baekje: '백제', silla: '신라', sui: '수나라', goguryeo: '고구려', bidam: '비담군', yamato: '왜', buyeo: '동부여' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const subject = (id) => `${nameOf(id)}${last(nameOf(id)) ? '이' : '가'}`;
function listed(ids) {
  const names = ids.map(nameOf);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// 같은 싸움을 맞은편에서 다시 볼 때 조조 편의 맵을 좌우로 뒤집어 쓴다.
export const mirror = ({ rows }) => rows.map((row) => [...row].reverse().join('')).join('\n');

// me: [장수, x, y, 배]의 목록이고 첫째가 그 전투를 이끈 사람이다. 유비가 가지 않은 전투는 실제로 간 장수가 이끈다.
// win: 물리칠 적장의 목록, 'rout'(모두), { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
// mine: 우리 편의 진영, ours: 우리 편의 다른 이름, name: 상대편의 이름, names: 부대의 다른 이름
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, name, names, ours, mine = 'shu', ...more }) {
  const lead = me[0][0];
  const targets = typeof win === 'string' && win !== 'rout' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win === 'rout' ? '적 모두 물리치기' : win.hold ? `${win.hold}턴 동안 버티기` : `${subject(lead)} ${win.to}에 도착`;
  return {
    title,
    goal: `목표: ${aim} · ${subject(lead)} 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...((ours || name) && { sideNames: { ...(ours && { [mine]: ours }), ...(name && { [side]: name }) } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: [mine, side],
    units: [...own(mine, 1, ...me).map((unit, index) => ({ ...unit, ...(me[index][3] && { ship: me[index][3] }) })), ...foes(side, 1, { ...named(name ?? NAMES[side]), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win === 'rout' ? [{ type: 'rout', side }] : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: lead, cells: win.reach }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive(mine),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}

// 배 싸움
export const sail = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'nuseon', ...data });
