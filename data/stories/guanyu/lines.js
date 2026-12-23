import { adapted, fiction, record } from '../lines.js';

// 관우 편 이야기의 출처. 『삼국지』는 전의 이름을, 『삼국지연의』는 몇째 회인지 적는다.
export const P = (part) => (by, text, more) => record(`삼국지 ${part}`, by, text, more);
export const G = P('관우전');
export const SHU = P('관우전 주 촉기');
export const N = (chapter) => (by, text, more) => fiction(`삼국지연의 제${chapter}회`, by, text, more);
export const X = adapted;
export const ask = (text, ...choices) => X(null, text, { choices: choices.map(([words, ...reply]) => ({ text: words, reply })) });
