// 대사 한 줄을 만드는 도구. 기록에는 책이나 편의 이름을 적는다.
export const record = (book, by, text, more) => ({ by, text, from: ['기록', book], ...more });
// 자료의 제목에 ‘전설’이 있어도 학술서일 수 있다. 장면을 쓸 때 성격을 지정한다.
export const commentary = (book, by, text, more) => ({ by, text, from: ['해설', book], ...more });
export const disputed = (book, by, text, more) => ({ by, text, from: ['이설', book], ...more });
export const novel = (by, text, more) => ({ by, text, from: ['소설', '초한지'], ...more });
// 『초한지』가 아닌 소설이나 서사시
export const fiction = (book, by, text, more) => ({ by, text, from: ['소설', book], ...more });
// 글로 적히기 전에 입으로 전해진 이야기
export const oral = (book, by, text, more) => ({ by, text, from: ['전승', book], ...more });
export const adapted = (by, text, more) => ({ by, text, from: ['각색'], ...more });
// 전투 결과를 적은 문장들을 한 화면에 네 줄씩 보여 준다.
export const results = (summary) => summary.flatMap((_, index) => (index % 4 ? [] : [note(summary.slice(index, index + 4).join('\n'))]));
export const note = (text, more) => ({ by: null, text, from: ['안내'], ...more });
