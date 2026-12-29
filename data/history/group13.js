import * as garibaldi from './group13-garibaldi.js';
import * as leloi from './group13-leloi.js';
import * as peterI from './group13-peterI.js';
import * as charlesXII from './group13-charlesXII.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={garibaldi,leloi,peterI,charlesXII};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirteenthEvents=byBook('events');
export const thirteenthLives=byBook('life');
export const thirteenthReferences=byBook('entry');
export const thirteenthAftermath=byStep('aftermath');
export const thirteenthOutcomes=byStep('outcomes');
export const thirteenthInquiries=byStep('inquiries');
export const thirteenthStories=byStep('story');
