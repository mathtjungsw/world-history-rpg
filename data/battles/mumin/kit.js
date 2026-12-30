import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 압드 알무민 편의 전투를 짧게 적는 도구. 압드 알무민이 직접 그 자리에 있었다고 적힌 싸움만 담는다. 참전 근거는 docs/mumin.md에 정리했다.
// Q는 14세기 페스의 왕조사, H는 이븐 할둔의 부족사, A는 동쪽 모술에서 쓴 연대기, M은 손자들을 직접 만난 마라케시 사람의 책이다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-mumin.js)에서 정한다.
export { come, startle, weaken };
export const Q = record.bind(null, '루드 알키르타스');
export const H = record.bind(null, '베르베르인의 역사');
export const A = record.bind(null, '이븐 알아시르');
export const M = record.bind(null, '마라쿠시');
export const X = adapted;
export const G = guideBy('mumin');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
const CAMP = 'fadmaQM izriQM wasQM ziriQM titritQM';
export const FIRST = `hafsQM bashirQM ismailQM aznajQM wahidQM ${CAMP}`;
export const HILL = `hafsQM ismailQM aznajQM jamiQM yaghmurQM wanudinQM wahidQM ${CAMP}`;
export const ROAD = `hafsQM wanudinQM yaghmurQM barrazQM anmarQM ismailQM jamiQM aznajQM wahidQM ${CAMP}`;
export const WEST = `hafsQM makhukhQM barrazQM anmarQM yaghmurQM wanudinQM ismailQM jamiQM wahidQM ${CAMP}`;
export const EAST = `barrazQM atiyyaQM yaghmurQM ismailQM jamiQM anmarQM wahidQM ${CAMP}`;
export const SEA = `hasanQM abdullahQM ismailQM jamiQM makhukhQM wahidQM ${CAMP}`;
const NAMES = { murabit: '무라비트', ghomara: '산지 부족', zenata: '제나타', sebta: '세우타', sanhaja: '산하자', barghawata: '바르가와타', tunis: '튀니스', normans: '시칠리아' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'muwahhid', us: '무와히드군', build: 'islam', region: 'mediterranean', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
