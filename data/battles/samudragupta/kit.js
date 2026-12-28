import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 사무드라굽타 편의 전투를 짧게 적는 도구. 하리셰나가 지은 알라하바드 기둥 글에 이름이 나오고, 어디에서 다스렸는지 짐작할 수 있는 왕과의 싸움만 담는다.
// 글에는 왕의 이름과 사로잡음, 풀어 줌, 뿌리째 뽑음이라는 말만 있다. 싸운 날과 자리, 부대의 수는 전하지 않는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-samudragupta.js)에서 정한다.
export { come, startle, weaken };

export const P = record.bind(null, '알라하바드 기둥 글');
export const K = commentary.bind(null, '라이차우두리 고대 인도 정치사');
export const D = disputed.bind(null, '왕국의 자리');
export const X = adapted;
export const G = guideBy('samudragupta');

// 때마다 함께 고를 수 있는 장수. 하리셰나와 그의 아버지 드루바부티, 틸라바타카는 기둥 글 끝에 나온다. 나머지는 게임을 위해 지은 사람이다.
export const FIRST = 'harishenaSG dhruvabhutiSG tilabhattakaSG virakaSG gopalaSG dhanakaSG subhadraSG';
export const SOUTH = 'harishenaSG dhruvabhutiSG tilabhattakaSG virakaSG gopalaSG dhanakaSG bhadrakaSG subhadraSG';
export const COAST = 'harishenaSG dhruvabhutiSG tilabhattakaSG virakaSG gopalaSG dhanakaSG bhadrakaSG subhadraSG jalakaSG';
// 드루바부티는 남쪽에서 돌아온 뒤 물러난 것으로 두었다.
export const NORTH = 'harishenaSG tilabhattakaSG virakaSG gopalaSG dhanakaSG bhadrakaSG subhadraSG jalakaSG';
export const but = (list, ...ids) => list.split(' ').filter((id) => !ids.includes(id)).join(' ');

const NAMES = { naga: '나가', kosala: '코살라', atavi: '숲 나라', kalinga: '바닷가 나라', vengi: '벵기', pallava: '팔라바', pushkara: '푸슈카라나' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', elephant: '코끼리' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) =>
  open(title, side, map, { mine: 'gupta', build: 'indic', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
