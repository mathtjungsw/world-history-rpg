// 대사 한 줄을 만드는 도구. 기록에는 『사기』의 편명을 적는다.
export const record = (book, by, text, more) => ({ by, text, from: ['기록', book], ...more });
export const novel = (by, text, more) => ({ by, text, from: ['소설', '초한지'], ...more });
export const adapted = (by, text, more) => ({ by, text, from: ['각색'], ...more });
export const note = (text, more) => ({ by: null, text, from: ['안내'], ...more });
