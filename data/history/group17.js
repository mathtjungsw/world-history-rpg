import * as nader from './group17-nader.js';
import * as edwardI from './group17-edwardI.js';
import * as zizka from './group17-zizka.js';
import * as marius from './group17-marius.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={nader,edwardI,zizka,marius};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const seventeenthEvents=byBook('events');
export const seventeenthLives=byBook('life');
export const seventeenthReferences=byBook('entry');
export const seventeenthAftermath=byStep('aftermath');
export const seventeenthOutcomes=byStep('outcomes');
export const seventeenthInquiries=byStep('inquiries');
export const seventeenthStories=byStep('story');
