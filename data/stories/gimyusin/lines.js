import { adapted, oral, record } from '../lines.js';

// 김유신 편 이야기의 출처. 『삼국사기』를 먼저 따르고, 『삼국유사』와 『파한집』의 이야기는 전해 오는 말로 구분한다.
export const R = (book) => (by, text, more) => record(book, by, text, more);
export const YU = R('삼국사기 김유신전');
export const SIL = R('삼국사기 신라본기');
export const LIVES = R('삼국사기 열전');
export const TALE = (by,text,more) => oral('삼국유사 기이',by,text,more);
export const PAHAN = (by,text,more) => oral('파한집',by,text,more);
export const X = adapted;
export const ask = (text, ...choices) => X(null, text, { choices: choices.map(([words, ...reply]) => ({ text: words, reply })) });
