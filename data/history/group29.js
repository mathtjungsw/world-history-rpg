import * as hanxin from './group29-hanxin.js';
import * as gwanggaeto from './group29-gwanggaeto.js';
import * as gimyusin from './group29-gimyusin.js';
import * as gyebaek from './group29-gyebaek.js';

const books={hanxin,gwanggaeto,gimyusin,gyebaek};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentyNinthEvents=byBook('events');
export const twentyNinthLives=byBook('life');
export const twentyNinthReferences=byBook('entry');
export const twentyNinthAftermath=byStep('aftermath');
export const twentyNinthOutcomes=byStep('outcomes');
export const twentyNinthInquiries=byStep('inquiries');
export const twentyNinthStories=byStep('story');
