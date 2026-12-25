import { oral } from '../../stories/lines.js';
import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 크리슈나데바라야 편의 전투를 짧게 적는 도구. 왕이 몸소 군대를 이끈 싸움만 담는다. 팀마라수가 콘다비두로 가다 치른 싸움은 이야기로도 넣지 않았다.
// 싸움의 차례와 모습은 페르낭 누니스의 연대기(1535년 무렵)를 따르고, 누니스에 없는 초기의 싸움과 산고개의 싸움은 뒷날의 『라야바차카무』를 따라 전승으로 적었다. 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-krishnadevaraya.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다. N은 누니스의 연대기, R은 『라야바차카무』, V는 비문과 『아묵타말랴다』를 모은 비자야나가르 사료집
export const N = record.bind(null, '누니스 연대기');
export const R = oral.bind(null, '라야바차카무');
export const V = record.bind(null, '비자야나가르 사료집');
export const X = adapted;
export const G = guideBy('krishnadevaraya');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUNG = 'ramalingaVj waterVj kamaVj ayyamarasuVj timmapaVj adapaVj timmarasuVj mahoutVj trimbakaVj peddanaVj herbVj';
export const EAST = 'kondamarasuVj waterVj ramalingaVj mahoutVj kamaVj timmapaVj adapaVj timmarasuVj gopaVj peddanaVj stonecutterVj trimbakaVj herbVj';
export const WEST = 'kumaraVj waterVj kamaVj ramalingaVj kondamarasuVj timmapaVj adapaVj mahoutVj herbVj trimbakaVj timmarasuVj peddanaVj';

const NAMES = { ummattur: '우마투르', gajapati: '가자파티', bijapur: '비자푸르' };
const WORDS = { elephant: '코끼리', musket: '총병', cannon: '포병' };
export const fight = (title, side, map, { name = NAMES[side], ...data }) => open(title, side, map, { mine: 'vijaya', build: 'indic', name, names: Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...data });
