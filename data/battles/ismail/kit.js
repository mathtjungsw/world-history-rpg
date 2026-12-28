import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 이스마일 1세 편의 전투를 짧게 적는 도구. 이스마일이 몸소 싸우거나 현장에서 이끈 싸움만 담는다.
// 싸움의 차례는 하산 룸루의 『아흐산 앗타와리흐』(세든 영역)를 따르고, 페르시아를 여행한 상인과 안졸렐로의 글, 하이다르의 『타리히 라시디』로 견준다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-ismail.js)에서 정한다.
export { come, startle, weaken };

export const R = record.bind(null, '하산 룸루');
export const V = record.bind(null, '페르시아의 상인');
export const H = record.bind(null, '타리히 라시디');
export const X = adapted;
export const G = guideBy('ismail');

// 때마다 함께 고를 수 있는 장수. 그해 그 자리에 있었다고 적힌 사람과, 게임을 위해 지은 네 사람만 넣는다.
export const FIRST = 'abdalIS healerIS bayramIS khadimIS hunterIS scribeIS qarachaIS';
export const SHIRVAN = 'muhammadUIS healerIS bayramIS abdiIS abdalIS hunterIS scribeIS iliasIS khadimIS minerIS husaynLalaIS';
export const HAMADAN = 'mansurIS healerIS muhammadUIS abdalIS bayramIS scribeIS abdiIS saruAliIS husaynLalaIS hunterIS khadimIS';
export const FORTS = 'abdiIS healerIS bayramIS minerIS husaynLalaIS najmGoldIS mahmudQIS hunterIS scribeIS';
export const WEST = 'amirBegIS healerIS husaynLalaIS abdalIS bayramIS najmGoldIS minerIS hunterIS scribeIS';
export const NORTH = 'bayramIS healerIS mansurIS husaynLalaIS minerIS hunterIS scribeIS abdalIS';
export const MERV = 'chayanIS healerIS zaynalIS badinjanIS talishIS najmSaniIS bayramIS husaynLalaIS abdalIS hunterIS scribeIS';
export const LAST = 'nurAliIS healerIS mantashaIS durmishIS chayanIS khadimIS khalilIS scribeIS hunterIS';

const MEN = {
  shirvan: { cavalry: '시르반 기병', infantry: '시르반 보병', spear: '시르반 창병', archer: '시르반 궁병' },
  white: { cavalry: '백양 기병', horsearcher: '백양 궁기병', infantry: '백양 보병', spear: '백양 창병', archer: '백양 궁병', cannon: '사슬에 묶은 대포' },
  osman: { musket: '예니체리 총병', cannon: '사슬에 묶은 대포', cavalry: '오스만 기병', infantry: '아잡 보병', spear: '예니체리 창병' },
  uzbek: { cavalry: '우즈베크 기병', horsearcher: '우즈베크 궁기병', infantry: '우즈베크 보병', spear: '우즈베크 창병', archer: '성벽의 활잡이' },
};
export const fight = (title, side, map, { name, men, names, choose, ...data }) =>
  open(title, side, map, { mine: 'safavid', build: 'islam', name, names: { ...MEN[men ?? side], ...names }, choose, ...data });
