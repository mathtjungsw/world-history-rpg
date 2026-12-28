import * as honda from './group5-honda.js';
import * as moriM from './group5-moriM.js';
import * as yuanKhan from './group5-yuanKhan.js';
import * as antonius from './group5-antonius.js';
import * as sulla from './group5-sulla.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={honda,moriM,yuanKhan,antonius,sulla};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const fifthEvents=byBook('events');
export const fifthLives=byBook('life');
export const fifthReferences=byBook('entry');
export const fifthAftermath=byStep('aftermath');
export const fifthOutcomes=byStep('outcomes');
export const fifthInquiries=byStep('inquiries');
export const fifthStories=byStep('story');
