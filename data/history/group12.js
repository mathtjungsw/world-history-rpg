import * as spartacus from './group12-spartacus.js';
import * as zhangliao from './group12-zhangliao.js';
import * as jeongji from './group12-jeongji.js';
import * as akbar from './group12-akbar.js';
import * as banchao from './group12-banchao.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={spartacus,zhangliao,jeongji,akbar,banchao};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twelfthEvents=byBook('events');
export const twelfthLives=byBook('life');
export const twelfthReferences=byBook('entry');
export const twelfthAftermath=byStep('aftermath');
export const twelfthOutcomes=byStep('outcomes');
export const twelfthInquiries=byStep('inquiries');
export const twelfthStories=byStep('story');
