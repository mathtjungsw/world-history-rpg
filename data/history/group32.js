import * as thutmose from './group32-thutmose.js';
import * as lakshmibai from './group32-lakshmibai.js';
import * as guanyiwu from './group32-guanyiwu.js';
import * as cyrus from './group32-cyrus.js';
import * as chandragupta from './group32-chandragupta.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={thutmose,lakshmibai,guanyiwu,cyrus,chandragupta};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const group32Events=byBook('events');
export const group32Lives=byBook('life');
export const group32References=byBook('entry');
export const group32Aftermath=byStep('aftermath');
export const group32Outcomes=byStep('outcomes');
export const group32Inquiries=byStep('inquiries');
export const group32Stories=byStep('story');
export const group32Archives=Object.fromEntries(Object.entries(books).filter(([,b])=>b.archive).map(([id,b])=>[id,b.archive]));
