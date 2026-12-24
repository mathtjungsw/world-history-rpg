import { come, fight as open, startle, weaken } from '../wellington/kit.js';
import { adapted, guideBy, record } from '../lines.js';
import { fiction } from '../../stories/lines.js';

// 도요토미 히데요시 편의 전투를 짧게 적는 도구. 히데요시가 몸소 싸우거나 총대장으로 지휘한 일본 안의 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-hideyoshi.js)에서 정한다.
export { come, startle, weaken };

const book = (name) => (by, text) => record(name, by, text);
export const K = book('신장공기');
export const S = book('시바타 퇴치기');
export const T = book('태합기');
export const F = book('프로이스 일본사');
export const L = book('히데요시의 편지');
export const H = book('호조 오대기');
export const N = (by, text) => fiction('그림책 태합기', by, text);
export const X = adapted;
export const G = guideBy;

const NAMES = { saito: '사이토', daimyo: '롯카쿠', mori: '모리', akechi: '아케치', shibata: '시바타', tokugawa: '도쿠가와', oda: '노부카쓰', ikko: '네고로', shimazu: '시마즈', hojo: '호조' };
const TROOPS = { infantry: '보병', spear: '장창대', archer: '궁병', cavalry: '기마대', musket: '철포대' };
const called = (name) => Object.fromEntries(Object.entries(TROOPS).map(([type, word]) => [type, `${name} ${word}`]));

// serve: 노부나가를 섬기던 때의 싸움은 오다의 군대로 나간다. 그 뒤로는 하시바, 1586년부터는 도요토미다.
export const fight = (title, side, map, { serve, names, name = NAMES[side], ...data }) => open(title, side, map, {
  mine: serve ? 'oda' : 'toyotomi', build: undefined, name, names: { ...called(name), ...names }, ...data,
});
