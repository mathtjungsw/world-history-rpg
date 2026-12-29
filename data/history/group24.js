import * as liubang from './group24-liubang.js';
import * as xiangyu from './group24-xiangyu.js';
import * as hannibal from './group24-hannibal.js';
import * as yisunsin from './group24-yisunsin.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={liubang,xiangyu,hannibal,yisunsin};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentyFourthEvents=byBook('events');
export const twentyFourthLives=byBook('life');
export const twentyFourthReferences=byBook('entry');
export const twentyFourthAftermath=byStep('aftermath');
export const twentyFourthOutcomes=byStep('outcomes');
export const twentyFourthInquiries=byStep('inquiries');
export const twentyFourthStories=byStep('story');
