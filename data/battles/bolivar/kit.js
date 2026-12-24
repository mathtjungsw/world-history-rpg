import { come, fight as open, startle, weaken } from '../wellington/kit.js';
import { adapted, guideBy, record } from '../lines.js';

// 시몬 볼리바르 편의 전투를 짧게 적는 도구. 볼리바르가 몸소 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-bolivar.js)에서 정한다.
export { come, startle, weaken };

const book = (name) => (by, text) => record(name, by, text);
export const P = book('피터, 시몬 볼리바르');
export const W = book('셔웰, 해방자 시몬 볼리바르');
export const M = book('밀러 장군 회고록');
export const X = adapted;
export const G = guideBy;

export const fight = (title, map, data) => open(title, 'spain', map, { mine: 'colombia', name: '왕당파', ...data });
