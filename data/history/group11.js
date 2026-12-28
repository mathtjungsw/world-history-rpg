import * as gimchunchu from './group11-gimchunchu.js';
import * as luxun from './group11-luxun.js';
import * as simayi from './group11-simayi.js';
import * as hamilcar from './group11-hamilcar.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={gimchunchu,luxun,simayi,hamilcar};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const eleventhEvents=byBook('events');
export const eleventhLives=byBook('life');
export const eleventhReferences=byBook('entry');
export const eleventhAftermath=byStep('aftermath');
export const eleventhOutcomes=byStep('outcomes');
export const eleventhInquiries=byStep('inquiries');
export const eleventhStories=byStep('story');
