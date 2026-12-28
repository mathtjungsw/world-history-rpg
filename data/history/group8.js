import * as jalal from './group8-jalal.js';
import * as ghazniM from './group8-ghazniM.js';
import * as bajirao from './group8-bajirao.js';
import * as tipu from './group8-tipu.js';
import * as uzunAq from './group8-uzunAq.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={jalal,ghazniM,bajirao,tipu,uzunAq};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const eighthEvents=byBook('events');
export const eighthLives=byBook('life');
export const eighthReferences=byBook('entry');
export const eighthAftermath=byStep('aftermath');
export const eighthOutcomes=byStep('outcomes');
export const eighthInquiries=byStep('inquiries');
export const eighthStories=byStep('story');
