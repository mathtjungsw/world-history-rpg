import { adapted, guideBy, record } from '../lines.js';
import { fight as open, sail as embark } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 유유 편의 전투를 짧게 적는 도구. 유유가 그 자리에서 싸우거나 지휘한 싸움만 담는다. 유의 등이 환현을 쫓은 쟁영주, 유도규의 강릉, 손처의 번우, 왕진악의 강릉과 장안, 주령석의 촉, 심전자의 청니는 부하만 나간 싸움이라 이야기로만 전한다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-liuyu.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 중국어 위키문헌에 공개된 원문이고, 뜻을 줄여 옮겼다. 『송서』는 유유가 세운 나라의 역사책이라 유유에게 후하고, 적의 수를 크게 적었다.
export const S = record.bind(null, '송서 무제기');
export const T = record.bind(null, '자치통감');
export const J = record.bind(null, '진서 모용초 재기');
export const L = record.bind(null, '진서 손은·노순 열전');
export const B = (name) => record.bind(null, `송서 ${name} 열전`);
export const X = adapted;
export const G = guideBy('liuyu');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const EAST = 'liujingxuan kuaien beifuHealer seaPilot';
export const COAST = 'kuaien liuzhong yuqiujin sunjigao liujingxuan seaPilot beifuHealer';
export const RISE = 'liuzhong kuaien xiangmi tanshao menghuaiyu menglongfu zangxi yuqiujin sunjigao liudaolian beifuHealer';
export const YAN = 'hufan xiangmi tanshao suomiao liuzhong kuaien liujingxuan wangzhene shenlinzi yuqiujin liudaolian sunjigao liumuzhi beifuHealer';
export const CITY = 'liuzhong zhulingshi hufan kuaien suomiao xiangmi wangzhongde shenlinzi menghuaiyu liujingxuan yuqiujin sunjigao liumuzhi beifuHealer';
export const RIVER = 'wangzhongde kuaien hufan tanshao liujingxuan menghuaiyu zhulingshi liuzhong shenlinzi seaPilot beifuHealer';
export const WEST = 'kuaien shentianzi shenlinzi wangzhene dingwu xiangmi yuqiujin menghuaiyu xiehui beifuHealer';
export const NORTH = 'hufan liurongzu fuhongzhi shentianzi xiehui wangzhongde xiangmi beifuHealer';

const NAMES = { wudou: '손은군', huanchu: '환초', yan: '남연', tuoba: '북위' };
const dress = (make) => (title, side, map, { name = NAMES[side], ...data }) => make(title, side, map, { mine: 'beifu', name, ...data });
export const fight = dress(open);
export const sail = dress(embark);
