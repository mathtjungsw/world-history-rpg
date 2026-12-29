import * as zhouyu from './group22-zhouyu.js';
import * as yeon from './group22-yeon.js';
import * as guiscard from './group22-guiscard.js';
import * as sunce from './group22-sunce.js';
import * as basilII from './group22-basilII.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={zhouyu,yeon,guiscard,sunce,basilII};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentySecondEvents=byBook('events');
export const twentySecondLives=byBook('life');
export const twentySecondReferences=byBook('entry');
export const twentySecondAftermath=byStep('aftermath');
export const twentySecondOutcomes=byStep('outcomes');
export const twentySecondInquiries=byStep('inquiries');
export const twentySecondStories=byStep('story');
