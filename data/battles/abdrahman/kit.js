import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 압드 알라흐만 1세 편의 전투를 짧게 적는 도구. 그가 몸소 군대를 이끌었다고 적은 싸움만 담는다.
// 차례와 대화는 『아흐바르 마즈무아』를 따르고 마카리와 도지로 견준다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-abdrahman.js)에서 정한다.
export { come, startle, weaken };

export const Q = record.bind(null, '아흐바르 마즈무아');
export const M = record.bind(null, '마카리');
export const K = commentary.bind(null, '도지');
export const D = disputed.bind(null, '이븐 이다리와 마카리');
export const X = adapted;
export const G = guideBy('abdrahman');

// 때마다 함께 고를 수 있는 장수. 아부 사바흐는 766년에 죽고, 압드 알라 이븐 할리드는 그 일로 물러난다.
export const LANDING = 'khalidDK asimDK habibDK nuaymDK shajraDK tammamDK badrDK wadiDK yunusDK lubnaDK';
export const EARLY = 'badrDK tammamDK khalidDK asimDK habibDK nuaymDK shajraDK sabbahDK wadiDK yunusDK lubnaDK';
export const MIDDLE = 'tammamDK asimDK habibDK marwaniDK shajraDK khalidDK wadiDK yunusDK lubnaDK';
export const LATER = 'asimDK habibDK baziDK tammamDK wadiDK yunusDK lubnaDK';
export const NORTH = 'tammamDK habibDK asimDK qaqaaDK wadiDK yunusDK lubnaDK';

const NAMES = { fihr: '피흐르', yaman: '예멘', abbasid: '아바스', ansar: '사라고사', vascon: '바스콘' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) =>
  open(title, side, map, { mine: 'umayyad', build: 'islam', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
