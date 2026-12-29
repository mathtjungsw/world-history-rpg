import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 퀼 테긴 편의 전투를 짧게 적는 도구. 형 빌게 카간이 세운 돌비석에 퀼 테긴이 말을 타거나 걸어서 돌격했다고 적힌 싸움만 담는다. 참전 근거는 docs/kultegin.md에 정리했다.
// 줄마다 어느 글의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 비문은 이긴 쪽의 형이 동생을 기리며 쓴 글이라 진 쪽의 말은 전하지 않는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-kultegin.js)에서 정한다.
export { come, startle, weaken };

export const K = record.bind(null, '퀼 테긴 비문');
export const B = record.bind(null, '빌게 카간 비문');
export const T = record.bind(null, '톤유쿠크 비문');
export const N = record.bind(null, '신당서 돌궐전');
export const X = adapted;
export const G = guideBy('kultegin');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 비문에 이름이 있는 사람도 그 싸움에 함께 있었다는 기록이 없으면 동행은 각색이다.
export const YOUNG = 'tadikKT yamtarKT tokanKT temirKT kunKT yeginKT bughaKT apaKT tongaKT inelKT';
export const SNOW = 'temirKT tokanKT yamtarKT tadikKT kunKT bughaKT yeginKT apaKT tongaKT inelKT';
export const WEST = 'yamtarKT temirKT kunKT tadikKT bughaKT tokanKT yeginKT apaKT tongaKT';
export const TIRED = 'tadikKT temirKT tokanKT kunKT yamtarKT bughaKT yeginKT apaKT inelKT tonyukukKT';
export const KIN = 'temirKT yamtarKT kunKT tokanKT tadikKT yeginKT bughaKT apaKT inelKT tonyukukKT';

const NAMES = { tang: '당나라', oguz: '오구즈', kyrgyz: '키르기스', turgesh: '튀르기시', karluk: '카를룩', azfolk: '아즈' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'turk', build: 'yurt', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
