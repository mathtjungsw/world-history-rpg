import { adapted, guideBy, record } from '../lines.js';
import { fight as open, sail as float } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 주원장 편의 전투를 짧게 적는 도구. 주원장이 직접 싸우거나 그 자리에서 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-zhuyuanzhang.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 『명사』는 뜻을 줄여 옮기고, 태조본기가 아닌 곳은 사람의 이름을 단다.
export const M = record.bind(null, '명사');
export const T = (who) => record.bind(null, `명사 ${who} 열전`);
export const X = adapted;
export const G = guideBy;

const set = (open) => (title, side, map, { name, ...data }) => open(title, side, map, { mine: 'ming', name: name ?? { yuan: '원', chenhan: '한', zhangwu: '오' }[side], us: '홍건군', ...data });
export const fight = set(open);
export const sail = set(float);
