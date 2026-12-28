import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 유수프 이븐 타슈핀 편의 전투를 짧게 적는 도구. 유수프가 몸소 군대를 이끌었다고 적은 싸움만 담는다.
// 마그레브의 차례는 『루드 알키르타스』를 따르고 이븐 할둔의 『베르베르인의 역사』로 견준다. 안달루스는 도지와 마라쿠시를 더했다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-yusuf.js)에서 정한다.
export { come, startle, weaken };

export const Q = record.bind(null, '루드 알키르타스');
export const H = record.bind(null, '베르베르인의 역사');
export const M = record.bind(null, '마라쿠시');
export const K = commentary.bind(null, '도지');
export const D = disputed.bind(null, '이븐 할둔');
export const X = adapted;
export const G = guideBy('yusuf');

// 때마다 함께 고를 수 있는 장수. 기록에 이름이 나오는 사람과, 게임을 위해 지은 다섯 사람을 넣는다.
export const DESERT = 'wassuYU izemYU harunYU tamuraYU';
export const FOUR = 'sirYU jadaliYU masufiYU mudrikYU izemYU yubaYU harunYU tamuraYU wassuYU';
export const HILLS = 'sirYU dawudYU masufiYU mudrikYU izemYU yubaYU harunYU tamuraYU wassuYU';
export const EAST = 'sirYU mazdaliYU dawudYU salihYU izemYU yubaYU harunYU tamuraYU wassuYU';
export const SPAIN = 'sirYU mazdaliYU izemYU yubaYU harunYU tamuraYU wassuYU';

const NAMES = { sus: '수스', zenata: '제나타', ghomara: '산지 부족', castile: '카스티야' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) =>
  open(title, side, map, { mine: 'murabit', build: 'islam', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
