import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 바인나웅 편의 전투를 짧게 적는 도구. 바인나웅이 몸소 싸우거나 이끈 싸움만 담는다.
// 싸움의 차례와 장면은 하비와 페이어의 『버마사』, 흐마난 야자윈(유리궁 대연대기)의 시암 원정 대목, 우드의 『시암사』를 따르고, 줄마다 어느 책인지 밝힌다.
// 버마와 시암의 기록은 연도와 까닭이 자주 엇갈린다. 하비는 연대기의 병력이 실제의 열 배쯤 된다고 보았다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-bayinnaung.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다.
export const H = record.bind(null, '하비');
export const F = record.bind(null, '페이어');
export const M = record.bind(null, '흐마난 야자윈');
export const W = record.bind(null, '우드');
export const X = adapted;
export const G = guideBy('bayinnaung');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const RISE = 'kamaniBN doctorBN tihathuBN minkhaungBN raftBN scribeBN minsawBN mahoutBN tadoduBN';
export const COAST = 'kamaniBN doctorBN cayeyroBN payuBN tihathuBN minkhaungBN dalaBN raftBN minsawBN mahoutBN scribeBN';
export const SIAM = 'kamaniBN doctorBN soaresBN dalaBN minkhaungBN payuBN minsawBN mahoutBN tadoduBN raftBN';
export const THRONE = 'kamaniBN doctorBN soaresBN dalaBN nandaBN herbBN minsawBN spearBN mahoutBN scribeBN raftBN';
export const EMPIRE = 'kamaniBN doctorBN nandaBN minsawBN dalaBN minkhaungBN tadoduBN nawadeBN herbBN spearBN mahoutBN';
export const ELEPHANT = 'nandaBN doctorBN guardBN minsawBN kamaniBN dalaBN tadoduBN minkhaungBN nawadeBN herbBN spearBN mahoutBN';
export const LAST = 'nandaBN doctorBN guardBN minsawBN kyandawBN dalaBN minkhaungBN nawadeBN herbBN spearBN mahoutBN';

const NAMES = { hanthawaddy: '한타와디', ava: '아바', shan: '샨', arakan: '아라칸', ayutthaya: '아유타야', lanna: '란나', lanxang: '란상' };
const MEN = {
  shan: { cavalry: '샨 기병', elephant: '샨 코끼리 부대' },
  ayutthaya: { musket: '포르투갈 용병', cannon: '아유타야 대포' },
  hanthawaddy: { musket: '포르투갈 용병', infantry: '몬 보병', archer: '몬 궁병', spear: '몬 창병', elephant: '몬 코끼리 부대', cavalry: '몬 기병' },
};
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'taungoo', build: 'stockade', name, names: { musket: `${name} 총병`, spear: `${name} 창병`, cannon: `${name} 포대`, elephant: `${name} 코끼리 부대`, ...MEN[side], ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
// 긴 싸움배를 타고 싸운다.
export const sail = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'kwaeseon', ...data });
