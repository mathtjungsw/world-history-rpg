import * as zhaoyun from './group16-zhaoyun.js';
import * as vladIII from './group16-vladIII.js';
import * as pyrrhus from './group16-pyrrhus.js';
import * as mehmedII from './group16-mehmedII.js';
import * as frederick from './group16-frederick.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={zhaoyun,vladIII,pyrrhus,mehmedII,frederick};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const sixteenthEvents=byBook('events');
export const sixteenthLives=byBook('life');
export const sixteenthReferences=byBook('entry');
export const sixteenthAftermath=byStep('aftermath');
export const sixteenthOutcomes=byStep('outcomes');
export const sixteenthInquiries=byStep('inquiries');
export const sixteenthStories=byStep('story');
