import * as guoziyi from './group36-guoziyi.js';
import * as liyuanhao from './group36-liyuanhao.js';
import * as aguda from './group36-aguda.js';
import * as yangsu from './group36-yangsu.js';
import * as xiuge from './group36-xiuge.js';

const books={guoziyi,liyuanhao,aguda,yangsu,xiuge};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtySixthEvents=byBook('events');
export const thirtySixthLives=byBook('life');
export const thirtySixthAftermath=byStep('aftermath');
export const thirtySixthOutcomes=byStep('outcomes');
export const thirtySixthInquiries=byStep('inquiries');
export const thirtySixthStories=byStep('story');
