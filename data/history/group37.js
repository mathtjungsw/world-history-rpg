import * as surena from './group37-surena.js';
import * as abumuslim from './group37-abumuslim.js';
import * as krishnadevaraya from './group37-krishnadevaraya.js';
import * as itzcoatl from './group37-itzcoatl.js';
import * as charles5 from './group37-charles5.js';

const books={surena,abumuslim,krishnadevaraya,itzcoatl,charles5};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtySeventhEvents=byBook('events');
export const thirtySeventhLives=byBook('life');
export const thirtySeventhAftermath=byStep('aftermath');
export const thirtySeventhOutcomes=byStep('outcomes');
export const thirtySeventhInquiries=byStep('inquiries');
export const thirtySeventhStories=byStep('story');
