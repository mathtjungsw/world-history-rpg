import * as alpArslan from './group21-alpArslan.js';
import * as yoshitsune from './group21-yoshitsune.js';
import * as masamuneD from './group21-masamuneD.js';
import * as themistocles from './group21-themistocles.js';
import * as ramesses from './group21-ramesses.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={alpArslan,yoshitsune,masamuneD,themistocles,ramesses};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentyFirstEvents=byBook('events');
export const twentyFirstLives=byBook('life');
export const twentyFirstReferences=byBook('entry');
export const twentyFirstAftermath=byStep('aftermath');
export const twentyFirstOutcomes=byStep('outcomes');
export const twentyFirstInquiries=byStep('inquiries');
export const twentyFirstStories=byStep('story');
