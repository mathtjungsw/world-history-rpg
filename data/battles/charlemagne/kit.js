import { officers } from '../../officers.js';
import { fiction, oral } from '../../stories/lines.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 카롤루스 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-charlemagne.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다. 연대기는 아인하르트의 이름으로 전하는 개정 『왕국 연대기』다.
// 생갈의 수도사는 칠십 년쯤 뒤에 전해 들은 이야기를 적었고, 『롤랑의 노래』는 삼백 년 뒤의 서사시라 소설로 적는다.
const book = (name) => (by, text) => record(name, by, text);
export const K = book('왕국 연대기');
export const E = book('아인하르트');
export const N = (by, text) => oral('생갈의 수도사', by, text);
export const R = (by, text) => fiction('롤랑의 노래', by, text);
export const X = adapted;
export const G = guideBy('charlemagne');

const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
const NAMES = { aquitaine: '아키텐', saxon: '작센', lombard: '랑고바르드', saracen: '발리강의', wilzi: '빌치', avar: '아바르' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// side: 적. me: [장수, x, y]의 목록이고 첫째는 카롤루스다.
// win: 물리칠 적장의 목록, { hold: 턴 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, ...more }) {
  const lead = 'charlemagne';
  const mine = 'karling';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : `${win.hold}턴 동안 버티기`;
  return {
    title,
    goal: `목표: ${aim} · 카롤루스가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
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
