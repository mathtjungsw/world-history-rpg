import * as piye from './group9-piye.js';
import * as ahmoseI from './group9-ahmoseI.js';
import * as samori from './group9-samori.js';
import * as menelikII from './group9-menelikII.js';
import * as nzinga from './group9-nzinga.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={piye,ahmoseI,samori,menelikII,nzinga};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const ninthEvents=byBook('events');
export const ninthLives=byBook('life');
export const ninthReferences=byBook('entry');
export const ninthAftermath=byStep('aftermath');
export const ninthOutcomes=byStep('outcomes');
export const ninthInquiries=byStep('inquiries');
export const ninthStories=byStep('story');
