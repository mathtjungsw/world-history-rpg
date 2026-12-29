import * as staufen from './group18-staufen.js';
import * as kenshin from './group18-kenshin.js';
import * as zhangfei from './group18-zhangfei.js';
import * as pompey from './group18-pompey.js';
import * as alfred from './group18-alfred.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={staufen,kenshin,zhangfei,pompey,alfred};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const eighteenthEvents=byBook('events');
export const eighteenthLives=byBook('life');
export const eighteenthReferences=byBook('entry');
export const eighteenthAftermath=byStep('aftermath');
export const eighteenthOutcomes=byStep('outcomes');
export const eighteenthInquiries=byStep('inquiries');
export const eighteenthStories=byStep('story');
