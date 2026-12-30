import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 퀼 테긴 편의 전투를 짧게 적는 도구. 비문에 왕자의 행동이 남은 싸움은 본편에, 집단의 승리만 적힌 바이르쿠는 재현에 담는다. 참전 근거는 docs/kultegin.md에 정리했다.
// 줄마다 어느 글의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 비문은 이긴 쪽의 형이 동생을 기리며 쓴 글이라 진 쪽의 말은 전하지 않는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-kultegin.js)에서 정한다.
export { come, startle, weaken };

export const K = record.bind(null, '퀼 테긴 비문');
export const B = record.bind(null, '빌게 카간 비문');
export const T = record.bind(null, '톤유쿠크 비문');
export const N = record.bind(null, '신당서 돌궐전');
export const X = adapted;
export const G = guideBy('kultegin');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 구판 명단을 보존하고 본편에서 동행 기록이 없는 실명 자리는 data/campaigns/relief.js로 교체한다.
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
