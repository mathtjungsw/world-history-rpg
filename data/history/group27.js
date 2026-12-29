import * as nobunaga from './group27-nobunaga.js';
import * as washington from './group27-washington.js';
import * as liubei from './group27-liubei.js';
import * as wellington from './group27-wellington.js';
import * as richard from './group27-richard.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={nobunaga,washington,liubei,wellington,richard};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentySeventhEvents=byBook('events');
export const twentySeventhLives=byBook('life');
export const twentySeventhReferences=byBook('entry');
export const twentySeventhAftermath=byStep('aftermath');
export const twentySeventhOutcomes=byStep('outcomes');
export const twentySeventhInquiries=byStep('inquiries');
export const twentySeventhStories=byStep('story');
