import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 벨러 4세 편의 전투를 짧게 적는 도구. 왕이 그 자리에 있었던 싸움만 담는다. 참전 근거는 docs/bela.md에 정리했다.
// P는 왕의 문서와 여러 나라 연대기를 모은 19세기 헝가리 역사책, R은 몽골군에게 붙잡혔던 성직자의 기록, T는 왕을 직접 본 스플리트 성직자의 책이다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-bela.js)에서 정한다.
export { come, startle, weaken };
export const P = record.bind(null, '파울레르의 헝가리 역사');
export const R = record.bind(null, '로게리우스의 슬픈 노래');
export const T = record.bind(null, '스플리트의 토마스');
export const X = adapted;
export const G = guideBy('bela');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 본편에서 참전 근거가 없는 실명 동행은 익명 장수로 교체한다.
export const FIRST = 'denesBE paulBE herbordBE balazsBE kumanBE boatBE agnesBE simonBE';
export const FLOOD = 'kalmanBE ugrinBE ernyeBE andrasBE moricBE rolandBE denesBE herbordBE balazsBE martonBE agnesBE simonBE boatBE';
export const HOME = 'ernyeBE herbordBE moricBE andrasBE rolandBE balazsBE martonBE rogerBE agnesBE simonBE boatBE';
export const MID = 'ernyeBE rolandBE rastislavBE moricBE andrasBE kumanBE lorincBE mikudBE balazsBE martonBE agnesBE simonBE boatBE';
export const NORTH = 'rolandBE rastislavBE ernyeBE gutBE lorincBE mikudBE kumanBE balazsBE martonBE agnesBE simonBE boatBE';
const NAMES = { asenid: '불가리아', halych: '루시', mongol: '몽골', babenberg: '오스트리아', premysl: '보헤미아' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'arpad', us: '헝가리군', build: 'west', region: 'europe', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
