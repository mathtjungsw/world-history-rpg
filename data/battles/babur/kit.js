import { come, fight as open, startle, weaken } from '../wellington/kit.js';
import { adapted, guideBy, record } from '../lines.js';

// 바부르 편의 전투를 짧게 적는 도구. 바부르가 몸소 싸우거나 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-babur.js)에서 정한다.
export { come, startle, weaken };

// 바부르는 자기 삶을 스스로 적었다. 책이 끊긴 해(1508~1518년)는 어린 나이에 그 곁에 있던 사촌 하이다르의 책으로 잇는다.
const book = (name) => (by, text) => record(name, by, text);
export const B = book('바부르나마');
export const H = book('하이다르 미르자, 타리히 라시디');
export const Z = book('셰이흐 자인의 승전 편지');
export const N = book('베버리지, 바부르나마 해설');
export const X = adapted;
export const G = guideBy;

const TROOPS = {
  steppe: { infantry: '탐발의 보병', spear: '탐발의 창병', cavalry: '몽골 기병', horsearcher: '몽골 기마 궁수', archer: '성벽의 활잡이' },
  timur: { infantry: '사마르칸트 보병', spear: '사마르칸트 창병', cavalry: '사마르칸트 기병', horsearcher: '사마르칸트 기마 궁수', archer: '사마르칸트 궁병' },
  uzbek: { infantry: '우즈베크 보병', spear: '우즈베크 창병', cavalry: '우즈베크 기병', horsearcher: '우즈베크 기마 궁수', archer: '우즈베크 활잡이' },
  iran: { infantry: '아르군 보병', spear: '아르군 창병', cavalry: '아르군 기병', horsearcher: '아르군 기마 궁수', archer: '아르군 궁병' },
  tribe: { infantry: '산골짜기 전사', spear: '산골짜기 창잡이', cavalry: '산골짜기 기병', archer: '산비탈의 활잡이' },
  india: { infantry: '로디 보병', spear: '로디 창병', cavalry: '로디 기병', archer: '로디 궁병', elephant: '갑옷 입은 코끼리' },
  rajput: { infantry: '라지푸트 보병', spear: '라지푸트 창병', cavalry: '라지푸트 기병', archer: '라지푸트 궁병', elephant: '메와르의 코끼리' },
};
const NAMES = { steppe: '탐발', timur: '사마르칸트', uzbek: '우즈베크', iran: '아르군', tribe: '산골짜기 부족', india: '로디', rajput: '메와르' };
export const fight = (title, side, map, { names, ...data }) => open(title, side, map, { mine: 'babur', build: 'islam', name: NAMES[side], names: { ...TROOPS[side], ...names }, ...data });
