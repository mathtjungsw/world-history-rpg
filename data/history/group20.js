import * as shingen from './group20-shingen.js';
import * as tecumseh from './group20-tecumseh.js';
import * as kimsimin from './group20-kimsimin.js';
import * as weiqing from './group20-weiqing.js';
import * as gwonyul from './group20-gwonyul.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={shingen,tecumseh,kimsimin,weiqing,gwonyul};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentiethEvents=byBook('events');
export const twentiethLives=byBook('life');
export const twentiethReferences=byBook('entry');
export const twentiethAftermath=byStep('aftermath');
export const twentiethOutcomes=byStep('outcomes');
export const twentiethInquiries=byStep('inquiries');
export const twentiethStories=byStep('story');
