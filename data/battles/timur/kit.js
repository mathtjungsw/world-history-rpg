import { come, fight as open, startle, weaken } from '../wellington/kit.js';
import { adapted, guideBy, record } from '../lines.js';

// 티무르 편의 전투를 짧게 적는 도구. 티무르가 몸소 싸우거나 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-timur.js)에서 정한다.
export { come, startle, weaken };

// 야즈디는 티무르의 손자를 섬긴 역사가라 티무르를 높였고, 이븐 아랍샤는 어릴 때 다마스쿠스에서 끌려간 사람이라 그를 미워했다.
// 두 사람의 말이 자주 다르므로 대사마다 누구의 책인지 적는다.
const book = (name) => (by, text) => by ? adapted(by,text) : record(name, null, text);
export const Y = book('야즈디, 승리의 책');
export const A = book('이븐 아랍샤, 티무르전');
export const S = book('실트베르거, 속박과 여행');
export const X = adapted;
export const G = guideBy;

const TROOPS = {
  steppe: { infantry: '걷는 병사', spear: '창병', cavalry: '초원 기병', horsearcher: '기마 궁수', archer: '활잡이' },
  iran: { infantry: '칼 든 보병', spear: '창병', cavalry: '갑옷 기병', horsearcher: '기마 궁수', archer: '성벽의 궁수' },
  khwarezm: { infantry: '호라즘 보병', spear: '호라즘 창병', cavalry: '호라즘 기병', horsearcher: '호라즘 기마 궁수', archer: '호라즘 궁병' },
  georgia: { infantry: '조지아 보병', spear: '조지아 창병', cavalry: '조지아 기병', archer: '조지아 궁병' },
  jochi: { infantry: '킵차크 보병', spear: '킵차크 창병', cavalry: '킵차크 기병', horsearcher: '킵차크 기마 궁수', archer: '킵차크 궁병' },
  tribe: { infantry: '카토르 전사', spear: '카토르 창잡이', archer: '카토르 활잡이' },
  india: { infantry: '인도 보병', spear: '인도 창병', cavalry: '인도 기병', archer: '인도 궁병', elephant: '탑을 얹은 코끼리' },
  osman: { infantry: '예니체리', spear: '오스만 창병', cavalry: '시파히', horsearcher: '타타르 기마 궁수', archer: '오스만 궁병' },
  ayyubid: { infantry: '시리아 보병', spear: '시리아 창병', cavalry: '맘루크 기병', horsearcher: '맘루크 기마 궁수', archer: '시리아 궁병' },
  hospital: { infantry: '기사단 병사', spear: '기사단 창병', cavalry: '기사', archer: '석궁병' },
};
const NAMES = { iran: '이란 제후', khwarezm: '호라즘', georgia: '조지아', jochi: '킵차크', tribe: '카토르', india: '델리', osman: '오스만', ayyubid: '맘루크', hospital: '기사단' };
export const fight = (title, side, map, { names, ...data }) => open(title, side, map, { mine: 'timur', build: 'islam', name: NAMES[side], names: { ...TROOPS[side], ...names }, ...data });
