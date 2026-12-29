import * as timur from './group31-timur.js';
import * as tranhungdao from './group31-tranhungdao.js';
import * as babur from './group31-babur.js';
import * as hashiba from './group31-hideyoshi.js';
import * as nelson from './group31-nelson.js';

const books={timur,tranhungdao,babur,hashiba,nelson};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtyFirstEvents=byBook('events');
export const thirtyFirstLives=byBook('life');
export const thirtyFirstReferences=byBook('entry');
export const thirtyFirstAftermath=byStep('aftermath');
export const thirtyFirstOutcomes=byStep('outcomes');
export const thirtyFirstInquiries=byStep('inquiries');
export const thirtyFirstStories=byStep('story');
