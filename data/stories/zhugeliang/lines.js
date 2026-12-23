import { adapted, fiction, record } from '../lines.js';

// 제갈량 편 이야기의 출처. 『삼국지』는 전의 이름을, 『삼국지연의』는 몇째 회인지 적는다.
export const P = (part) => (by, text, more) => record(`삼국지 ${part}`, by, text, more);
export const L = P('제갈량전');
export const HAN = P('제갈량전 주 한진춘추');
export const N = (chapter) => (by, text, more) => fiction(`삼국지연의 제${chapter}회`, by, text, more);
export const R = (book) => (by, text, more) => record(book, by, text, more);
export const X = adapted;
export const ask = (text, ...choices) => X(null, text, { choices: choices.map(([words, ...reply]) => ({ text: words, reply })) });
