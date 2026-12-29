import * as shivaji from './group23-shivaji.js';
import * as williamI from './group23-williamI.js';
import * as subutai from './group23-subutai.js';
import * as jangbogo from './group23-jangbogo.js';
import * as shaka from './group23-shaka.js';

// 사건의 시점, 결과, 대화, 탐구, 완독 기록이 같은 출처를 참조하도록 편별로 관리한다.
const books={shivaji,williamI,subutai,jangbogo,shaka};
const byBook=field=>Object.fromEntries(Object.entries(books).map(([id,data])=>[id,data[field]]));
const byStep=field=>Object.assign({},...Object.values(books).map(data=>data[field]));
export const twentyThirdEvents=byBook('events');
export const twentyThirdLives=byBook('life');
export const twentyThirdReferences=byBook('entry');
export const twentyThirdAftermath=byStep('aftermath');
export const twentyThirdOutcomes=byStep('outcomes');
export const twentyThirdInquiries=byStep('inquiries');
export const twentyThirdStories=byStep('story');
