import * as napoleon from './group26-napoleon.js';
import * as lishimin from './group26-lishimin.js';
import * as saladin from './group26-saladin.js';
import * as jeanne from './group26-jeanne.js';
import * as wanggeon from './group26-wanggeon.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={napoleon,lishimin,saladin,jeanne,wanggeon};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentySixthEvents=byBook('events');
export const twentySixthLives=byBook('life');
export const twentySixthReferences=byBook('entry');
export const twentySixthAftermath=byStep('aftermath');
export const twentySixthOutcomes=byStep('outcomes');
export const twentySixthInquiries=byStep('inquiries');
export const twentySixthStories=byStep('story');
