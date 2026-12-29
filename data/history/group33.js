import * as charlemagne from './group33-charlemagne.js';
import * as zhuyuanzhang from './group33-zhuyuanzhang.js';
import * as sundiata from './group33-sundiata.js';
import * as pachacuti from './group33-pachacuti.js';
import * as ashurbanipal from './group33-ashurbanipal.js';

const books={charlemagne,zhuyuanzhang,sundiata,pachacuti,ashurbanipal};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const thirtyThirdEvents=byBook('events');
export const thirtyThirdLives=byBook('life');
export const thirtyThirdAftermath=byStep('aftermath');
export const thirtyThirdOutcomes=byStep('outcomes');
export const thirtyThirdInquiries=byStep('inquiries');
export const thirtyThirdStories=byStep('story');
