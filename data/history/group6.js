import * as germanicus from './group6-germanicus.js';
import * as trajan from './group6-trajan.js';
import * as skanderbeg from './group6-skanderbeg.js';
import * as blackPrince from './group6-blackPrince.js';
import * as guesclin from './group6-guesclin.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={germanicus,trajan,skanderbeg,blackPrince,guesclin};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const sixthEvents=byBook('events');
export const sixthLives=byBook('life');
export const sixthReferences=byBook('entry');
export const sixthAftermath=byStep('aftermath');
export const sixthOutcomes=byStep('outcomes');
export const sixthInquiries=byStep('inquiries');
export const sixthStories=byStep('story');
