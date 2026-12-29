import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 앙리 4세 편의 전투를 짧게 적는 도구. 앙리가 몸소 싸우거나 현장에서 이끈 싸움만 담는다. 참전 근거는 docs/henriIV.md에 정리했다.
// 싸움의 차례와 장면은 바츠트랑켈레옹, 윌러트, 베어드의 책과 곁에서 싸운 쉴리(로니)의 회고록을 따르고, 줄마다 어느 책인지 밝힌다. 모두 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-henriIV.js)에서 정한다.
export { come, startle, weaken };

export const B = record.bind(null, '바츠트랑켈레옹');
export const W = record.bind(null, '윌러트');
export const R = record.bind(null, '쉴리 회고록');
export const H = record.bind(null, '베어드');
export const X = adapted;
export const G = guideBy('henriIV');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 이름이 기록에 나오는 싸움과 그 무렵 앙리 곁에 있던 때를 맞추고, 확인되지 않은 동행은 각색이다.
export const BOY = 'condeH4 colignyH4 vivansH4 janotH4 beauvoirH4';
export const GASCON = 'batzH4 roquelaureH4 rosnyH4 mornayH4 janotH4 vivansH4 aubigneH4';
export const SIEGE = 'lanoueH4 batzH4 rosnyH4 roquelaureH4 janotH4 aubigneH4 vivansH4 mornayH4';
export const NIGHT = 'batzH4 roquelaureH4 rosnyH4 vivansH4 janotH4 aubigneH4 turenneH4 mornayH4';
export const POITOU = 'rosnyH4 latremH4 turenneH4 condeH4 janotH4 aubigneH4 mornayH4 vivansH4 montgomH4 roquelaureH4';
export const MARSH = 'rosnyH4 latremH4 mornayH4 janotH4 aubigneH4 vivansH4 montgomH4 roquelaureH4 turenneH4';
export const CROWN = 'chatillonH4 bironH4 rosnyH4 galatiH4 janotH4 daumontH4 lanoueH4 montgomH4 aubigneH4 mornayH4 chicotH4 roquelaureH4';
export const PLUME = 'bironH4 baronH4 rosnyH4 galatiH4 janotH4 daumontH4 givryH4 lanoueH4 mornayH4 chatillonH4 aubigneH4 latremH4 chicotH4 cureeH4';
export const TOWNS = 'bironH4 baronH4 rosnyH4 crillonH4 janotH4 givryH4 galatiH4 arambureH4 chicotH4 aubigneH4 cureeH4 mornayH4';
export const STATE = 'baronH4 rosnyH4 crillonH4 galatiH4 janotH4 givryH4 arambureH4 cureeH4 mornayH4 latremH4 roquelaureH4';
export const PEACE = 'rosnyH4 baronH4 crillonH4 janotH4 galatiH4 arambureH4 cureeH4 mornayH4 roquelaureH4';
export const but = (list, ...ids) => list.split(' ').filter((id) => !ids.includes(id)).join(' ');

const NAMES = { lily: '국왕군', ligue: '가톨릭 동맹', tercio: '에스파냐', savoia: '사보이' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'navarre', build: 'west', name, names: { musket: `${name} 총병`, spear: `${name} 창병`, cannon: `${name} 포대`, cavalry: `${name} 기병`, infantry: `${name} 보병`, ...names }, choose: but(choose, ...must), ...data });
};
