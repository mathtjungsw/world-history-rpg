import * as baiqi from './group35-baiqi.js';
import * as nurhaci from './group35-nurhaci.js';
import * as huoqubing from './group35-huoqubing.js';
import * as qijiguang from './group35-qijiguang.js';
import * as liuyu from './group35-liuyu.js';

const books={baiqi,nurhaci,huoqubing,qijiguang,liuyu};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtyFifthEvents=byBook('events');
export const thirtyFifthLives=byBook('life');
export const thirtyFifthAftermath=byStep('aftermath');
export const thirtyFifthOutcomes=byStep('outcomes');
export const thirtyFifthInquiries=byStep('inquiries');
export const thirtyFifthStories=byStep('story');
