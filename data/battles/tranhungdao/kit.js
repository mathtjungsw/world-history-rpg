import { adapted, guideBy, record } from '../lines.js';
import { fight as open, sail as float } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 쩐흥다오 편의 전투를 짧게 적는 도구. 쩐흥다오가 몸소 싸우거나 그의 군사가 그의 지휘로 싸운 것만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-tranhungdao.js)에서 정한다.
export { come, startle, weaken };

// 대월과 원의 책은 같은 싸움을 달리 적었다. 대월이 이긴 날을 원은 ‘물리쳤다’고 적기도 하므로 대사마다 누구의 책인지 밝힌다.
const book = (name) => (by, text) => record(name, by, text);
export const D = book('대월사기전서');
export const W = book('원사');
export const L = book('레딱, 안남지략');
export const K = book('흠정월사통감강목');
export const X = adapted;
export const G = guideBy;

const TROOPS = { infantry: '한군 보병', spear: '신부군 창병', cavalry: '몽골 기병', horsearcher: '몽골 궁기병', archer: '쇠뇌병', nuseon: '원의 큰 배', kwaeseon: '원의 빠른 배' };
const set = (open) => (title, map, { names, ...data }) => open(title, 'yuan', map, { mine: 'daiviet', name: '원', names: { ...TROOPS, ...names }, ...data });
export const fight = set(open);
export const sail = set(float);
