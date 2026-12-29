import * as genghis from './group25-genghis.js';
import * as alexander from './group25-alexander.js';
import * as caesar from './group25-caesar.js';
import * as yiseonggye from './group25-yiseonggye.js';
import * as caocao from './group25-caocao.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={genghis,alexander,caesar,yiseonggye,caocao};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentyFifthEvents=byBook('events');
export const twentyFifthLives=byBook('life');
export const twentyFifthReferences=byBook('entry');
export const twentyFifthAftermath=byStep('aftermath');
export const twentyFifthOutcomes=byStep('outcomes');
export const twentyFifthInquiries=byStep('inquiries');
export const twentyFifthStories=byStep('story');
