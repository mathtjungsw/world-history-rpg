import * as limu from './group4-limu.js';
import * as xuerengui from './group4-xuerengui.js';
import * as xuda from './group4-xuda.js';
import * as sanadaN from './group4-sanadaN.js';
import * as shimazu from './group4-shimazu.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={limu,xuerengui,xuda,sanadaN,shimazu};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const fourthEvents=byBook('events');
export const fourthLives=byBook('life');
export const fourthReferences=byBook('entry');
export const fourthAftermath=byStep('aftermath');
export const fourthOutcomes=byStep('outcomes');
export const fourthInquiries=byStep('inquiries');
export const fourthStories=byStep('story');
