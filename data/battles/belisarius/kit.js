import { come, fight as open, startle, weaken } from '../wellington/kit.js';
import { adapted, guideBy, record } from '../lines.js';

// 벨리사리우스 편의 전투를 짧게 적는 도구. 벨리사리우스가 몸소 싸우거나 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-belisarius.js)에서 정한다.
export { come, startle, weaken };

// 프로코피우스는 벨리사리우스의 비서로 527년부터 540년 무렵까지 거의 모든 싸움을 곁에서 보고 적었다.
const book = (name) => (by, text) => record(name, by, text);
export const P = book('프로코피우스, 전쟁사');
export const M = book('마혼, 벨리사리우스전');
export const B = book('베리, 후기 로마 제국사');
export const X = adapted;
export const G = guideBy;

const NAMES = { sasan: '페르시아', vandal: '반달', goth: '고트', mutiny: '반란군', steppe: '코트리구르' };
const TROOPS = {
  sasan: { infantry: '페르시아 보병', spear: '페르시아 창병', cavalry: '페르시아 기병', horsearcher: '사라센 기병', archer: '페르시아 궁병', elephant: '페르시아 전투 코끼리' },
  vandal: { infantry: '반달 보병', spear: '반달 창병', cavalry: '반달 기병', horsearcher: '무어 투창 기병', archer: '무어 투창병' },
  goth: { infantry: '고트 보병', spear: '고트 창병', cavalry: '고트 창기병', archer: '고트 궁병', horsearcher: '고트 척후 기병' },
  mutiny: { infantry: '반란군 보병', spear: '반란군 창병', cavalry: '반란군 기병', archer: '반란군 궁병' },
  steppe: { horsearcher: '코트리구르 기마 궁수', cavalry: '코트리구르 기병', infantry: '코트리구르 보병' },
};
export const fight = (title, side, map, { names, ...data }) => open(title, side, map, { mine: 'byzantium', build: 'classic', name: NAMES[side], names: { ...TROOPS[side], ...names }, ...data });
