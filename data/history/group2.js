import * as gwakjaeu from './group2-gwakjaeu.js';
import * as giryong from './group2-giryong.js';
import * as eungha from './group2-eungha.js';
import * as sunjian from './group2-sunjian.js';
import * as zhanghe from './group2-zhanghe.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={gwakjaeu,giryong,eungha,sunjian,zhanghe};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const secondEvents=byBook('events');
export const secondLives=byBook('life');
export const secondReferences=byBook('entry');
export const secondAftermath=byStep('aftermath');
export const secondOutcomes=byStep('outcomes');
export const secondInquiries=byStep('inquiries');
export const secondStories=byStep('story');
