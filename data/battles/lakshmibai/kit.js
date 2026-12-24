import { officers } from '../../officers.js';
import { alive, beat, come, fall, foes, own, pick, startle, weaken, within } from '../army.js';
import { adapted, guideBy, record } from '../lines.js';

// 락슈미바이 편의 전투를 짧게 적는 도구. 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이고, 레벨은 순서표(scenario-lakshmibai.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 책은 모두 archive.org와 프로젝트 구텐베르크에 공개된 것이다. 로우는 휴 로즈의 군대를 따라간 군의관이다.
const book = (name) => (by, text) => record(name, by, text);
export const F = book('포리스트, 인도 반란사');
export const N = book('센, 1857년');
export const L = book('로우, 중앙인도');
export const Z = book('잔시 지방지');
export const U = book('우타르프라데시의 자유 투쟁');
export const D = book('도드, 인도 반란의 역사');
export const X = adapted;
export const G = guideBy('lakshmibai');

const WORDS = { infantry: '보병', musket: '총병', cannon: '포대', cavalry: '기병' };
const NAMES = { orchha: '오르차', raj: '영국', sindhia: '신디아' };
const named = (name) => Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`]));

const last = (text) => (text.charCodeAt(text.length - 1) - 0xac00) % 28 > 0;
function listed(ids) {
  const names = ids.map((id) => officers[id].name);
  return names.length < 2 ? names[0] : `${names[0]}${last(names[0]) ? '과' : '와'} ${names.slice(1).join(', ')}`;
}

// 잔시를 떠난 뒤 타티아 토페, 라오 사히브와 함께 싸운 군대
export const REBELS = '봉기군';

// me: [장수, x, y]의 목록이고 첫째는 락슈미바이다.
// win: 물리칠 적장의 목록, { hold: 턴 }, { reach: 칸 목록, to: 도착할 곳 }
// bonus: 턴 수를 적으면 그 안에 승리, 없으면 장수 전원 생존. turns: [턴, 효과 목록, ...대사]
export function fight(title, side, map, { me, foe, size, spots, choose, win, bonus, turns, names, ours, ...more }) {
  const lead = 'lakshmibai';
  const targets = typeof win === 'string' ? win.split(' ') : null;
  const aim = targets ? `${listed(targets)} 격파` : win.hold ? `${win.hold}턴 동안 버티기` : `락슈미바이가 ${win.to}에 도착`;
  return {
    title,
    build: 'islam',
    goal: `목표: ${aim} · 락슈미바이가 퇴각하면 패배 · 도전: ${bonus ? `${bonus}턴 안에 승리` : '장수 전원 생존'}`,
    ...(ours && { sideNames: { jhansi: ours } }),
    rows: map.trim().split('\n').map((row) => row.trim()),
    sides: ['jhansi', side],
    units: [...own('jhansi', 1, ...me), ...foes(side, 1, { ...named(NAMES[side]), ...names }, foe)],
    muster: { size, level: 1, spots, choose: pick(choose) },
    win: targets ? beat(...targets) : win.hold ? [{ type: 'after', turn: win.hold }, { type: 'rout', side }] : [{ type: 'reach', unit: lead, cells: win.reach }],
    lose: fall(lead),
    bonus: bonus ? within(bonus) : alive('jhansi'),
    turns: turns.map(([turn, effects, ...talk]) => ({ turn, ...(effects.length && { effects }), ...(talk.length && { talk }) })),
    focus: lead,
    ...more,
  };
}
