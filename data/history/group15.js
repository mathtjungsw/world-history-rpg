import * as yungwan from './group15-yungwan.js';
import * as gangisik from './group15-gangisik.js';
import * as naresuan from './group15-naresuan.js';
import * as lvbu from './group15-lvbu.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={yungwan,gangisik,naresuan,lvbu};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const fifteenthEvents=byBook('events');
export const fifteenthLives=byBook('life');
export const fifteenthReferences=byBook('entry');
export const fifteenthAftermath=byStep('aftermath');
export const fifteenthOutcomes=byStep('outcomes');
export const fifteenthInquiries=byStep('inquiries');
export const fifteenthStories=byStep('story');
