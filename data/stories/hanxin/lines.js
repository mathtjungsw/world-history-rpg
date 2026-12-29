import { adapted, record } from '../lines.js';

// 한신 편 이야기의 출처. 따로 적지 않은 것은 『사기』 회음후열전이다.
export const R = (book) => (by, text, more) => record(book, by, text, more);
export const H = R('회음후열전');
export const HAN = R('한서 한신전');
export const X = adapted;
export const ask = (text, ...choices) => X(null, text, { choices: choices.map(([words, ...reply]) => ({ text: words, reply })) });

export const context = (mode, role, text) => [mode, role, text,
  ['『사기』 권92 회음후열전','https://zh.wikisource.org/wiki/史記/卷092']];
