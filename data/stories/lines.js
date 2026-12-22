// 대사 한 줄을 만드는 도구. 기록에는 책이나 편의 이름을 적는다.
export const record = (book, by, text, more) => ({ by, text, from: ['기록', book], ...more });
export const novel = (by, text, more) => ({ by, text, from: ['소설', '초한지'], ...more });
// 『초한지』가 아닌 소설이나 서사시
export const fiction = (book, by, text, more) => ({ by, text, from: ['소설', book], ...more });
export const adapted = (by, text, more) => ({ by, text, from: ['각색'], ...more });
export const note = (text, more) => ({ by: null, text, from: ['안내'], ...more });
