import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 란지트 싱 편의 전투를 짧게 적는 도구. 그가 그 자리에 있었다고 적힌 싸움만 담는다. 참전 근거는 docs/ranjit.md에 정리했다.
// P는 국경에 있던 영국 관리들의 보고를 모아 1834년에 낸 책, M은 라호르에 머문 의사의 책, L은 라호르에서 살던 인도 학자의 역사, F는 펀자브에서 일한 영국 관리의 전기다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-ranjit.js)에서 정한다.
export { come, startle, weaken };
export const P = record.bind(null, '프린셉의 시크 기원사');
export const M = record.bind(null, '맥그리거의 시크 역사');
export const L = record.bind(null, '라티프의 펀자브 역사');
export const F = record.bind(null, '그리핀의 란지트 싱');
export const X = adapted;
export const G = guideBy('ranjit');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 본편에서 참전 근거가 없는 실명 동행은 익명 장수로 교체한다.
export const FIRST = 'dalRS smithRS boatRS bullockRS mashkiRS clerkRS';
export const YOUNG = 'sadaRS dalRS kalianRS smithRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const DOAB = 'kalianRS sadaRS smithRS gausRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const CITY = 'fatehRS kalianRS nihalRS gausRS sadaRS smithRS jodhRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const SEVEN = 'fatehRS nalwaRS nihalRS sadaRS jodhRS kalianRS gausRS mohkamRS desaRS attarRS smithRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const HILL = 'nalwaRS nihalRS sadaRS fatehRS desaRS mohkamRS gausRS jodhRS smithRS mithRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const FALL = 'nihalRS sadaRS fatehRS desaRS mohkamRS gausRS jodhRS smithRS mithRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const SNOW = 'nihalRS desaRS nalwaRS diwanRS khushRS smithRS phulaRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const SAND = 'nalwaRS diwanRS kharakRS khushRS fatehRS phulaRS smithRS boatRS bullockRS azizRS mashkiRS clerkRS';
export const WEST = 'phulaRS balbhadraRS diwanRS kharakRS fatehRS smithRS boatRS bullockRS azizRS mashkiRS clerkRS';
const NAMES = { misl: '미슬', nawab: '나와브', pahari: '산악', gorkha: '구르카', barakzai: '아프간' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', musket: '총병', cannon: '포병', cavalry: '기병', horsearcher: '궁기병', elephant: '코끼리' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'khalsa', us: '란지트군', build: side === 'nawab' ? 'islam' : 'indic', region: 'india', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
