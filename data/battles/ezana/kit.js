import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 에자나 편의 전투를 짧게 적는 도구. 왕이 군대와 함께 갔다고 비문에 적힌 싸움만 담는다. 형제를 보낸 베자 원정과 군대만 보낸 강 위아래 원정은 이야기로 적었다.
// 비문에는 상대의 이름, 죽은 사람과 사로잡힌 사람, 빼앗은 가축의 수가 있지만 부대의 배치와 싸움의 경과는 거의 없다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-ezana.js)에서 정한다.
export { come, startle, weaken };

export const Z = record.bind(null, '에자나의 비문');
export const K = commentary.bind(null, '유네스코 아프리카 통사');
export const D = disputed.bind(null, '자리와 이름');
export const X = adapted;
export const G = guideBy('ezana');

// 때마다 함께 고를 수 있는 장수. 왕의 형제 둘은 비문에 이름이 있고, 마하자와 하라, 다쿠엔은 군대의 이름으로만 나온다. 대장들의 이름은 게임을 위해 지었다.
export const HILLS = 'saizanaEZ hadefaEZ gebraEZ asgedaEZ senuEZ berekaEZ hisbaEZ ameteEZ';
// 낙타꾼 두르는 아그웨잣 싸움 뒤에 합류한다.
export const ROADS = 'saizanaEZ hadefaEZ gebraEZ asgedaEZ senuEZ berekaEZ hisbaEZ ameteEZ durEZ';
// 길잡이 카르미는 노바를 피해 온 망구르토 사람이다. 코끼리는 여울을 건너지 못해 강가에 남긴다.
export const RIVER = 'saizanaEZ hadefaEZ gebraEZ asgedaEZ senuEZ hisbaEZ ameteEZ durEZ karmiEZ';
export const but = (list, ...ids) => list.split(' ').filter((id) => !ids.includes(id)).join(' ');

const NAMES = { agwezat: '아그웨잣', sarane: '사라네', noba: '노바', kush: '카수' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) =>
  open(title, side, map, { mine: 'aksum', build: 'mud', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
