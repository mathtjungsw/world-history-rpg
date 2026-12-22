import { adapted, note, record } from '../stories/lines.js';

// 전투 중 대사를 만드는 도구. 안내는 그 전투에 함께 있는 사람이 말한다.
export { adapted, record };
export const guideBy = (by) => (text) => ({ ...note(text), by });
