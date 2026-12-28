import * as cortesC5 from './group10-cortesC5.js';
import * as cuauhtemoc from './group10-cuauhtemoc.js';
import * as lautaro from './group10-lautaro.js';
import * as quangTrung from './group10-quangTrung.js';
import * as alaung from './group10-alaung.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={cortesC5,cuauhtemoc,lautaro,quangTrung,alaung};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const tenthEvents=byBook('events');
export const tenthLives=byBook('life');
export const tenthReferences=byBook('entry');
export const tenthAftermath=byStep('aftermath');
export const tenthOutcomes=byStep('outcomes');
export const tenthInquiries=byStep('inquiries');
export const tenthStories=byStep('story');
