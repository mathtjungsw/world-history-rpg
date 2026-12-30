import * as baibars from './group38-baibars.js';
import * as gustav from './group38-gustav.js';
import * as sobieski from './group38-sobieski.js';
import * as bayinnaung from './group38-bayinnaung.js';
import * as ieyasu from './group38-ieyasu.js';

const books={baibars,gustav,sobieski,bayinnaung,ieyasu};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtyEighthEvents=byBook('events');
export const thirtyEighthLives=byBook('life');
export const thirtyEighthAftermath=byStep('aftermath');
export const thirtyEighthOutcomes=byStep('outcomes');
export const thirtyEighthInquiries=byStep('inquiries');
export const thirtyEighthStories=byStep('story');
