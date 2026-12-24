import { adapted, record } from '../lines.js';

// 광개토대왕 편 이야기의 출처. 414년에 세운 비문을 먼저 따른다.
export const R = (book) => (by, text, more) => record(book, by, text, more);
export const B = R('광개토대왕릉비');
export const GO = R('삼국사기 고구려본기');
export const BAEK = R('삼국사기 백제본기');
export const SIL = R('삼국사기 신라본기');
export const JIN = R('진서 모용희');
export const X = adapted;
export const ask = (text, ...choices) => X(null, text, { choices: choices.map(([words, ...reply]) => ({ text: words, reply })) });
