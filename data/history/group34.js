import * as jayavarman from './group34-jayavarman.js';
import * as shapur from './group34-shapur.js';
import * as yuefei from './group34-yuefei.js';
import * as suvorov from './group34-suvorov.js';

const books={jayavarman,shapur,yuefei,suvorov};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtyFourthEvents=byBook('events');
export const thirtyFourthLives=byBook('life');
export const thirtyFourthAftermath=byStep('aftermath');
export const thirtyFourthOutcomes=byStep('outcomes');
export const thirtyFourthInquiries=byStep('inquiries');
export const thirtyFourthStories=byStep('story');
