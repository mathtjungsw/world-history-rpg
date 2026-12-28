import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 셰르 샤 편의 전투를 짧게 적는 도구. 셰르 샤가 몸소 싸우거나 현장에서 이끈 싸움만 담는다.
// 싸움의 차례는 압바스 칸 사르와니의 『타리히 셰르 샤히』(엘리엇·다우슨 영역)를 따르고, 카눈고의 연구와 무굴·포르투갈 쪽 기록으로 견준다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-shershah.js)에서 정한다.
export { come, startle, weaken };

export const A = record.bind(null, '압바스 칸 사르와니');
export const N = record.bind(null, '아크바르나마');
export const M = record.bind(null, '타리히 라시디');
export const P = record.bind(null, '캄포스, 벵골의 포르투갈인');
export const D = record.bind(null, '니아마툴라, 아프간인의 역사');
export const X = adapted;
export const G = guideBy('shershah');

// 때마다 함께 고를 수 있는 장수. 그 무렵 셰르 샤와 함께 적힌 사람과, 게임을 위해 지은 다섯 사람만 넣는다.
export const VILLAGE = 'nizamSS healerSS hunterSS scribeSS maheshSS';
export const BIHAR = 'habibSS healerSS nizamSS hunterSS diggerSS scribeSS maheshSS';
export const PASS = 'habibSS healerSS qutbSonSS jalalSS diggerSS hunterSS scribeSS maheshSS nizamSS';
export const ROHTAS = 'nizamSS healerSS qutbSonSS isaHajibSS hunterSS scribeSS diggerSS';
export const GANGES = 'haibatSS healerSS sarmastSS qutbLodiSS hajiSS diggerSS hunterSS scribeSS';
export const CAMP = 'jalalSS healerSS hajiSS qutbLodiSS habibSS diggerSS hunterSS scribeSS';
export const RIVER = 'haibatSS healerSS shujaatSS jalalJaluSS sarmastSS azamSS qutbLodiSS nizamSS hunterSS diggerSS scribeSS';
export const PLAIN = 'haibatSS healerSS hajiSS sarmastSS jalalJaluSS adilSS husainJSS barmazidSS hunterSS diggerSS scribeSS';
export const SALT = 'haibatSS healerSS isaNiaziSS habibSS sarmastSS barmazidSS hunterSS diggerSS scribeSS';
export const HILLS = 'jalalSS healerSS adilSS habibSS daryaSS hunterSS diggerSS scribeSS';
export const DESERT = 'khawasSS healerSS isaNiaziSS isaHajibSS jalalJaluSS daryaSS hunterSS diggerSS scribeSS';
export const LAST = 'daryaSS healerSS qutbLodiSS khalilSS mahmudGSS hunterSS diggerSS scribeSS';

const MEN = {
  tribe: { infantry: '숲 마을의 칼잡이', spear: '숲 마을의 창잡이', archer: '숲 마을의 활잡이', cavalry: '숲길의 기병' },
  india: { infantry: '벵골 보병', spear: '벵골 창병', archer: '벵골 궁병', cavalry: '벵골 기병', elephant: '벵골 코끼리', cannon: '벵골 대포', musket: '벵골 총병' },
  babur: { infantry: '무굴 보병', spear: '무굴 창병', archer: '무굴 궁병', cavalry: '무굴 기병', horsearcher: '무굴 궁기병', cannon: '수레 위의 대포', musket: '무굴 총병' },
  rajput: { infantry: '라지푸트 보병', spear: '라지푸트 창병', archer: '라지푸트 궁병', cavalry: '라지푸트 기병', elephant: '성의 코끼리' },
};
export const fight = (title, side, map, { name, men, names, choose, ...data }) =>
  open(title, side, map, { mine: 'sur', build: 'indic', name, names: { ...MEN[men ?? side], ...names }, choose, ...data });
