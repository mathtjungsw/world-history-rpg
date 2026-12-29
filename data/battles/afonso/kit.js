import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 아폰수 1세 편의 전투를 짧게 적는 도구. 왕이 그 자리에 있었다고 적힌 싸움만 담는다. 참전 근거는 docs/afonso.md에 정리했다.
// P는 왕의 나라에서 쓴 연대기, S는 왕의 입을 빌려 쓴 산타렝의 기록, L은 함께 싸운 잉글랜드 사람의 편지다. H는 19세기 역사가가 여러 나라의 옛 책을 견준 글이다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-afonso.js)에서 정한다.
export { come, startle, weaken };
export const P = record.bind(null, '고트인의 연대기');
export const S = record.bind(null, '산타렝 정복기');
export const L = record.bind(null, '리스본에서 온 편지');
export const H = record.bind(null, '에르쿨라누의 포르투갈사');
export const X = adapted;
export const G = guideBy('afonso');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'egasAF lidadorAF smithAF gilAF sueiroAF mariaAF clerkAF';
export const PLAIN = 'tejaAF lidadorAF egasAF smithAF cativoAF gilAF joaoAF sueiroAF mendoAF mariaAF clerkAF';
export const LADDER = 'mogueAF goncaloAF smithAF tejaAF peroAF cativoAF gilAF lidadorAF mariaAF clerkAF';
export const CITY = 'pisanAF herveyAF cativoAF tejaAF smithAF peroAF joaoAF mogueAF goncaloAF mendoAF gilAF mariaAF clerkAF';
export const SOUTH = 'peroAF tejaAF mogueAF goncaloAF smithAF lidadorAF mendoAF gilAF joaoAF mariaAF clerkAF';
export const MINHO = 'sanchoAF peroAF tejaAF smithAF mogueAF lidadorAF goncaloAF gilAF joaoAF mariaAF clerkAF';
export const EDGE = 'geraldoAF peroAF tejaAF mogueAF smithAF lidadorAF goncaloAF gilAF joaoAF mariaAF clerkAF';
const NAMES = { leones: '갈리시아', gharb: '안달루스', muwahhid: '알모아데' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'borgonha', us: '포르투갈군', build: side === 'leones' ? 'west' : 'islam', region: 'mediterranean', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
