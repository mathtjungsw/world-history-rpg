import * as lvmeng from './group3-lvmeng.js';
import * as dengai from './group3-dengai.js';
import * as xiahouyuan from './group3-xiahouyuan.js';
import * as xuhuang from './group3-xuhuang.js';
import * as wangjian from './group3-wangjian.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={lvmeng,dengai,xiahouyuan,xuhuang,wangjian};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirdEvents=byBook('events');
export const thirdLives=byBook('life');
export const thirdReferences=byBook('entry');
export const thirdAftermath=byStep('aftermath');
export const thirdOutcomes=byStep('outcomes');
export const thirdInquiries=byStep('inquiries');
export const thirdStories=byStep('story');
