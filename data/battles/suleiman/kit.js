import { come, fight as open, startle, weaken } from '../wellington/kit.js';
import { adapted, guideBy, record } from '../lines.js';
import { commentary, oral } from '../../stories/lines.js';

// 술레이만 대제 편의 전투를 짧게 적는 도구. 술레이만이 몸소 나간 원정에서 벌어진 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-suleiman.js)에서 정한다.
export { come, startle, weaken };

const book = (name) => (by, text) => record(name, by, text);
export const M = book('메리먼, 술레이만 대제');
export const C = book('크리시, 오스만 튀르크사');
export const S = book('쉼머, 터키의 빈 포위');
export const W = (by,text) => commentary('튀르키예 이슬람 백과 · 1543년 헝가리와 1548년 반',by,text);
export const L = (by,text) => oral('성에 얽힌 이야기',by,text);
export const X = adapted;
export const G = guideBy;

const NAMES = { hungary: '헝가리', hospital: '기사단', habsburg: '합스부르크', safavid: '사파비' };
export const fight = (title, side, map, data) => open(title, side, map, { mine: 'osman', name: NAMES[side], ...data });
