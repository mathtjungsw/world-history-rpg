import * as hunyadi from './group7-hunyadi.js';
import * as savoyE from './group7-savoyE.js';
import * as ney from './group7-ney.js';
import * as jebe from './group7-jebe.js';
import * as batu from './group7-batu.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={hunyadi,savoyE,ney,jebe,batu};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const seventhEvents=byBook('events');
export const seventhLives=byBook('life');
export const seventhReferences=byBook('entry');
export const seventhAftermath=byStep('aftermath');
export const seventhOutcomes=byStep('outcomes');
export const seventhInquiries=byStep('inquiries');
export const seventhStories=byStep('story');
