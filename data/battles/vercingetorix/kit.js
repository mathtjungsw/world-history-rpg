import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 베르킨게토릭스 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-vercingetorix.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. B는 카이사르가 쓴 『갈리아 원정기』 7권, D는 디오 카시우스의 『로마사』 40권
const book = (name) => (by, text) => record(name, by, text);
export const B = book('갈리아 원정기 7권');
export const D = book('디오 로마사 40권');
export const X = adapted;
export const G = guideBy;

const WORDS = { infantry: '군단병', spear: '방패대', archer: '투창병', cavalry: '기병' };
const named = (name, words) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${words?.[type] ?? word}`]));

// 때마다 함께 고를 수 있는 장수. 갈리아 사람들이 언제 어디 있었는지는 원정기에 나온 만큼만 따르고 나머지는 각색이다.
export const RISING = 'arvernianDruid gaulArcher cotuatus drappes vercassivellaunus critognatus';
export const SPRING = 'arvernianDruid gaulArcher vercassivellaunus critognatus drappes lucterius cotuatus';
export const HILL = 'arvernianDruid gaulArcher vercassivellaunus critognatus teutomatus lucterius avaricumSurvivor cotuatus';
export const UNITED = 'arvernianDruid gaulArcher vercassivellaunus critognatus teutomatus lucterius litaviccus viridomarus eporedorix avaricumSurvivor';
export const INSIDE = 'arvernianDruid gaulArcher critognatus avaricumSurvivor mandubianChief teutomatus';

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
const nameOf = (id) => officers[id].name;
const listed = (ids) => ids.map(nameOf).reduce((text, name) => `${text}${last(text) ? '과' : '와'} ${name}`);

// 카이사르 편의 맵을 그대로, 또는 좌우로 뒤집어 맞은편에서 다시 본다.
export const same = ({ rows }) => rows.join('\n');
export const mirror = ({ rows }) => rows.map((row) => [...row].reverse().join('')).join('\n');

// me: [장수, x, y]의 목록. 모든 전투를 베르킨게토릭스가 이끈다.
// win: 물리칠 적장의 목록이나 { hold: 턴 }. bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, map, { me, foe, size, spots, choose, win, bonus, turns, side = 'rome', name = '로마', words, names, ...more }) {
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 베르킨게토릭스가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(name !== '로마' && { sideNames: { [side]: name } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['gaul', side],
    units: [...own('gaul', 1, ...me), ...foes(side, 1, { ...named(name, words), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose.split(' ').filter((id) => !me.some(([officer]) => officer === id)).join(' ')) },
    win: targets ? beat(...targets) : [{ type: 'after', turn: win.hold }, { type: 'rout', side }],
    lose: fall('vercingetorix'),
    bonus: bonus ? within(bonus) : alive('gaul'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: 'vercingetorix',
    ...more,
  };
}
