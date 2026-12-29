import * as scipio from './group28-scipio.js';
import * as gyeonhwon from './group28-gyeonhwon.js';
import * as vercingetorix from './group28-vercingetorix.js';
import * as guanyu from './group28-guanyu.js';
import * as zhugeliang from './group28-zhugeliang.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={scipio,gyeonhwon,vercingetorix,guanyu,zhugeliang};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentyEighthEvents=byBook('events');
export const twentyEighthLives=byBook('life');
export const twentyEighthReferences=byBook('entry');
export const twentyEighthAftermath=byStep('aftermath');
export const twentyEighthOutcomes=byStep('outcomes');
export const twentyEighthInquiries=byStep('inquiries');
export const twentyEighthStories=byStep('story');
