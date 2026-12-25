import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 얀 소비에스키 편의 전투를 짧게 적는 도구. 소비에스키가 몸소 싸우거나 이끈 싸움만 담는다.
// 싸움의 차례와 장면은 코르존, 살방디, 코이에, 테이섬의 전기와 소비에스키가 왕비에게 보낸 편지를 따르고, 줄마다 어느 책인지 밝힌다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-sobieski.js)에서 정한다. 날짜는 그레고리력이다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다.
export const K = record.bind(null, '코르존');
export const V = record.bind(null, '살방디');
export const C = record.bind(null, '코이에');
export const T = record.bind(null, '테이섬');
export const L = record.bind(null, '소비에스키의 편지');
export const X = adapted;
export const G = guideBy('sobieski');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUTH = 'czarnieckiSO polanowskiSO jablonSO orchowskiSO chaplainSO wilczkowskiSO potockiSO dragonSO';
export const CUDNOW = 'jablonSO katskiSO polanowskiSO orchowskiSO chaplainSO wilczkowskiSO potockiSO dragonSO'; // 차르니에츠키는 리투아니아에서 싸우고 있었다
export const PODHAJCE = 'jablonSO katskiSO wilczkowskiSO polanowskiSO chaplainSO clerkSO peasantSO potockiSO dragonSO bidzinskiSO';
export const UKRAINE = 'jablonSO sieniawSO bidzinskiSO katskiSO chaplainSO clerkSO sirkoSO hanenkoSO ruszczycSO dymitrSO lubomSO polanowskiSO';
export const RAID = 'jablonSO bidzinskiSO sieniawSO ruszczycSO chaplainSO clerkSO polanowskiSO potockiSO peasantSO dragonSO';
export const CHOCIM = 'jablonSO bidzinskiSO katskiSO radziwSO chaplainSO clerkSO dymitrSO potockiSO sieniawSO pacSO ruszczycSO polanowskiSO';
export const KING = 'jablonSO sieniawSO katskiSO bidzinskiSO jonasSO dupontSO radziwSO dymitrSO lubomSO ruszczycSO potockiSO polanowskiSO';
export const VIENNA = 'lorraineSO jablonSO katskiSO sieniawSO jonasSO dupontSO waldeckSO maxEmSO lubomSO jakubSO matczSO kalmukSO';
export const HUNGARY = 'lorraineSO jablonSO katskiSO lubomSO jonasSO dupontSO starhemSO jakubSO matczSO kalmukSO polanowskiSO';
export const LATE = 'jablonSO katskiSO lubomSO jakubSO jonasSO dupontSO matczSO kalmukSO ruszczycSO polanowskiSO';

const NAMES = { krym: '크림 칸국', kozak: '코사크', vasa: '스웨덴', muscovy: '러시아', osman: '오스만' };
const MEN = { osman: { musket: '예니체리', cavalry: '시파히', horsearcher: '타타르 기병', infantry: '아자프' }, krym: { horsearcher: '타타르 기병', cavalry: '노가이 기병', musket: '코사크 총병', cannon: '코사크 포대' }, kozak: { horsearcher: '타타르 기병' } };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'rzecz', build: side === 'osman' ? 'islam' : 'west', name, names: { musket: `${name} 총병`, spear: `${name} 창병`, cannon: `${name} 포대`, ...MEN[side], ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
