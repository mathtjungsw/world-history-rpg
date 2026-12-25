import { adapted, guideBy, record } from '../lines.js';
import { fight as open, sail as embark } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 양소 편의 전투를 짧게 적는 도구. 양소가 그 자리에서 싸우거나 이끈 싸움만 담는다. 석두성과 건강의 함락, 사만세의 산길 칠백 번 싸움처럼 다른 장수가 맡은 싸움은 이야기로만 전한다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-yangsu.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 『수서』와 『주서』는 당나라 때, 『자치통감』은 북송 때 엮었다. 뜻을 줄여 옮겼다.
export const S = record.bind(null, '수서 양소 열전');
export const T = record.bind(null, '자치통감');
export const R = (name) => record.bind(null, `수서 ${name} 열전`);
export const X = adapted;
export const G = guideBy('yangsu');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const ZHOU = 'yuwenxian yuwenxinZhou liangshiyan duanwenzhen fatherVeteran wangguiZhou yangyue junyiSui';
export const HUAI = 'wangguiZhou liangshiyan yuwenxinZhou weixiaokuan duanwenzhen fatherVeteran yangyue junyiSui';
export const GORGE = 'liurenen wangchangxi lianSui badan wuyaPilot fatherVeteran yangyue junyiSui';
export const SOUTH = 'shiwansui laihuer maitiezhang duyanSui badan huangfuji yangxuangan fengdeyi wuyaPilot junyiSui';
export const FAR = 'laihuer maitiezhang duyanSui yangxuangan badan huangfuji fengdeyi wuyaPilot junyiSui';
export const STEPPE = 'zhouluohou liangmo licheSui yangxuangan maitiezhang zhangsunsheng qimin yangyue junyiSui';
export const HAN = 'liangmo zhouluohou yangxuangan maitiezhang zhangxutuo fengdeyi yangyue junyiSui';

const NAMES = { beiqi: '북제', chen: '진', jiangnan: '봉기군', turk: '돌궐', hanwang: '한왕 군', warlord: '울지형 편' };
const dress = (make) => (title, side, map, { name = NAMES[side], ...data }) => make(title, side, map, { mine: 'sui', name, ...data });
export const fight = dress(open);
export const sail = dress(embark);
// 수나라가 서기 전, 북주의 장수였을 때의 싸움
export const early = (title, side, map, data) => fight(title, side, map, { us: '북주', ...data });
