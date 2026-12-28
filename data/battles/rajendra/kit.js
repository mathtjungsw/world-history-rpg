import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 라젠드라 1세 편의 전투를 짧게 적는 도구. 왕이나 왕세자가 몸소 이끌었다고 볼 근거가 있는 싸움만 담는다.
// 싸움의 차례는 왕의 타밀어 비문 머리글 「티루 만니 발라라」와 티루발랑가두 동판을 따르고, 닐라칸타 사스트리의 『촐라 왕조사』로 견준다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-rajendra.js)에서 정한다.
export { come, startle, weaken };

export const V = record.bind(null, '티루발랑가두 동판');
export const K = record.bind(null, '카란다이 동판');
export const M = record.bind(null, '티루 만니 발라라');
export const R = (book) => record.bind(null, book);
export const S = commentary.bind(null, '사스트리 촐라 왕조사');
export const D = disputed.bind(null, '사스트리 촐라 왕조사');
export const X = adapted;
export const G = guideBy('rajendra');

// 때마다 함께 고를 수 있는 장수. 그 무렵 활동한 사람과, 게임을 위해 지은 네 사람만 넣는다.
export const COAST = 'ramanRJ vandiyaRJ chandranRJ nolambaRJ kodaiRJ velanRJ marudanRJ kadalanRJ';
export const WEST = 'ramanRJ vandiyaRJ chandranRJ manijaRJ nolambaRJ kodaiRJ velanRJ marudanRJ';
export const RETURN = 'ramanRJ manijaRJ nolambaRJ kodaiRJ velanRJ marudanRJ kadalanRJ';
export const SOUTH = 'ramanRJ araiyanRJ arulmoliRJ kodaiRJ velanRJ marudanRJ kadalanRJ';
export const DOAB = 'araiyanRJ ramanRJ arulmoliRJ nolambaRJ kodaiRJ velanRJ marudanRJ kadalanRJ';
export const NORTH = 'ramanRJ arulmoliRJ kodaiRJ velanRJ marudanRJ kadalanRJ';

const NAMES = { kalyani: '서찰루키아', alupa: '툴루바', chera: '케랄라', pandya: '판디야', odra: '오타' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', elephant: '코끼리' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) =>
  open(title, side, map, { mine: 'chola', build: 'indic', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
