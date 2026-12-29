import * as hodong from './group14-hodong.js';
import * as haraldIII from './group14-haraldIII.js';
import * as khalid from './group14-khalid.js';
import * as choiyeong from './group14-choiyeong.js';
import * as jiangwei from './group14-jiangwei.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={hodong,haraldIII,khalid,choiyeong,jiangwei};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const fourteenthEvents=byBook('events');
export const fourteenthLives=byBook('life');
export const fourteenthReferences=byBook('entry');
export const fourteenthAftermath=byStep('aftermath');
export const fourteenthOutcomes=byStep('outcomes');
export const fourteenthInquiries=byStep('inquiries');
export const fourteenthStories=byStep('story');
