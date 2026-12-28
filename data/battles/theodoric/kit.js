import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 테오도리크 편의 전투를 짧게 적는 도구. 테오도리크가 몸소 이끌었다고 볼 근거가 있는 싸움만 담는다.
// 싸움의 차례는 요르다네스의 『게티카』와 발레시우스 무명씨의 기록을 따르고, 엔노디우스의 찬사와 라벤나의 연대기는 호지킨의 『이탈리아와 침략자들』로 견준다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-theodoric.js)에서 정한다.
export { come, startle, weaken };

export const J = record.bind(null, '게티카');
export const A = record.bind(null, '발레시우스 무명씨');
export const E = record.bind(null, '엔노디우스 찬사');
export const M = record.bind(null, '말쿠스');
export const S = commentary.bind(null, '호지킨');
export const D = disputed.bind(null, '호지킨');
export const X = adapted;
export const G = guideBy('theodoric');

// 때마다 함께 고를 수 있는 장수. 그 무렵 활동한 사람과, 게임을 위해 지은 네 사람만 넣는다.
export const YOUTH = 'astatTH inviliaTH soasTH theudimundTH wambaTH ragnarisTH hildeTH leontiaTH';
export const BALKAN = 'soasTH theudimundTH astatTH inviliaTH wambaTH ragnarisTH hildeTH leontiaTH';
export const MARCH = 'soasTH fredericTH pitziaTH ibbaTH wambaTH ragnarisTH hildeTH leontiaTH';
export const ALLIES = 'soasTH visigothTH fredericTH pitziaTH ibbaTH wambaTH ragnarisTH hildeTH leontiaTH';
export const PINE = 'soasTH pitziaTH ibbaTH wambaTH ragnarisTH hildeTH leontiaTH';

const NAMES = { sarmatia: '사르마티아', byzantium: '동로마', bulgar: '불가르', gepid: '게피다이', odoacer: '오도아케르군' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) =>
  open(title, side, map, { mine: 'goth', build: 'classic', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
