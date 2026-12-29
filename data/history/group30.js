import * as eulji from './group30-eulji.js';
import * as ganggamchan from './group30-ganggamchan.js';
import * as bolivar from './group30-bolivar.js';
import * as suleiman from './group30-suleiman.js';
import * as belisarius from './group30-belisarius.js';

const books={eulji,ganggamchan,bolivar,suleiman,belisarius};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtiethEvents=byBook('events');
export const thirtiethLives=byBook('life');
export const thirtiethReferences=byBook('entry');
export const thirtiethAftermath=byStep('aftermath');
export const thirtiethOutcomes=byStep('outcomes');
export const thirtiethInquiries=byStep('inquiries');
export const thirtiethStories=byStep('story');
