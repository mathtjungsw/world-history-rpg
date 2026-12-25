import { adapted, guideBy, record } from '../lines.js';
import { fight as open, sail as float } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 악비 편의 전투를 짧게 적는 도구. 악비가 직접 싸우거나 그 자리에서 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-yuefei.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 『악비 행실편년』은 손자 악가가 할아버지의 누명을 벗기려고 쓴 전기라(『금타수편』에 실림) 이긴 이야기가 부풀었을 수 있다. 뜻을 줄여 옮겼다.
export const S = record.bind(null, '송사 악비 열전');
export const T = (who) => record.bind(null, `송사 ${who} 열전`);
export const H = record.bind(null, '악비 행실편년');
export const J = record.bind(null, '금사 종필 열전');
export const X = adapted;
export const G = guideBy('yuefei');
export const by = guideBy;

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const FIRST = 'wanggui xuqing tanghuai sunge campDoctor';
export const HEBEI = 'wanggui xuqing yueheng jiqian tanghuai sunge campDoctor';
export const KAIFENG = 'zhangxian wanggui xuqing yueheng jiqian yaozheng tanghuai sunge campDoctor';
export const RIVER = 'fuqing zhangxian wanggui xuqing yueheng jiqian yaozheng tanghuai sunge campDoctor';
export const HUNT = 'zhangxian wanggui xuqing wangwanYue fuxuan yaozheng jiqian yueheng sunge campDoctor';
export const LING = 'zhangxian wanggui xuqing yueyun wangwanYue fuxuan yaozheng jiqian sunge campDoctor';
export const GAN = 'zhangxian yangzaixing yueyun wanggui xuqing wangwanYue fuxuan yaozheng sunge campDoctor';
export const HAN = 'niugao wanggui zhangxian yueyun yangzaixing xuqing dongxian wangwanYue lishanYue fuxuan yaozheng yupeng campDoctor';
export const LAKE = 'niugao yangqin huangzuo wanggui zhangxian yueyun yangzaixing xuqing dongxian yaozheng yupeng campDoctor';
export const NORTH = 'yueyun yangzaixing wanggang zhangxian huojian dongxian huqing xuqing lishanYue fuxuan yaozheng yupeng liruoxu campDoctor';

const NAMES = { jin: '금', daqi: '제', dongting: '양요군', bandit: '도적' };
const set = (tool) => (title, side, map, { name, ...data }) => tool(title, side, map, { mine: 'yuejia', name: name ?? NAMES[side], ...data });
export const fight = set(open);
export const sail = set(float);
