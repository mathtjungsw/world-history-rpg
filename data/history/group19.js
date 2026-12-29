import * as lijingTang from './group19-lijingTang.js';
import * as bruce from './group19-bruce.js';
import * as leonidas from './group19-leonidas.js';
import * as tupacInca from './group19-tupacInca.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={lijingTang,bruce,leonidas,tupacInca};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const nineteenthEvents=byBook('events');
export const nineteenthLives=byBook('life');
export const nineteenthReferences=byBook('entry');
export const nineteenthAftermath=byStep('aftermath');
export const nineteenthOutcomes=byStep('outcomes');
export const nineteenthInquiries=byStep('inquiries');
export const nineteenthStories=byStep('story');
