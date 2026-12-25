import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 이츠코아틀 편의 전투를 짧게 적는 도구. 왕이 직접 싸우거나 군대를 보내 지휘한 싸움만 담는다.
// 싸움의 차례와 모습은 백 년 남짓 뒤에 옛 그림책과 노인들의 말을 모아 적은 책들을 따른다. 책마다 말이 달라 어느 책의 이야기인지 줄마다 밝힌다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-itzcoatl.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다.
export const D = record.bind(null, '뒤란');
export const T = record.bind(null, '테소소목');
export const R = record.bind(null, '라미레스 사본');
export const I = record.bind(null, '익스틀릴소치틀');
export const C = record.bind(null, '치말파인');
export const X = adapted;
export const G = guideBy('itzcoatl');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const REVOLT = 'moctezumaIz godBearerIz tlacahuepanIz cuatlecoatlIz totopillaIz telpochIz tlacaelelIz epcoatlIz schoolIz herbIz tlatolzacaIz';
export const ALLIED = 'nezahualIz godBearerIz moctezumaIz tlacaelelIz cuauhtlatoaIz tlacahuepanIz cuatlecoatlIz totopillaIz schoolIz epcoatlIz herbIz tlatolzacaIz telpochIz';
export const CROWNED = 'moctezumaIz nezahualIz godBearerIz tlacaelelIz totoquihuaIz tlacahuepanIz cuatlecoatlIz cuitlahuacIz schoolIz totopillaIz epcoatlIz herbIz tlatolzacaIz telpochIz';

const NAMES = { tepanec: '테파넥', acolhua: '아콜우아 반란군', xochimilca: '소치밀코', cuitlahuaca: '쿠이틀라우악', tlalhuica: '틀랄우이카' };
export const fight = (title, side, map, { name = NAMES[side], choose, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'mexica', build: 'aztec', name, names: { kwaeseon: `${name} 통나무배` }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
// 호수의 싸움. 두 편 모두 바닥이 넓적한 통나무배를 탄다.
export const paddle = (title, side, map, data) => fight(title, side, map, { sea: true, ship: 'kwaeseon', ...data });
