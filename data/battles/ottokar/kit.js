import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 오타카르 2세 편의 전투를 짧게 적는 도구. 그가 직접 군대를 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/ottokar.md에 정리했다.
// P는 체코 역사가가 문서와 연대기를 모아 쓴 19세기의 역사책, O는 프라하 성당 사람들이 이어 쓴 연대기, V는 빈의 연대기, R은 맞은편 왕의 전기, L은 바이에른 쪽 기록을 견준 역사책, H는 뒷날의 긴 시다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-ottokar.js)에서 정한다.
export { come, startle, weaken };
export const P = record.bind(null, '팔라츠키의 보헤미아 역사');
export const O = record.bind(null, '프라하의 연대기');
export const V = record.bind(null, '빈의 연대기');
export const R = record.bind(null, '레들리히의 루돌프 폰 합스부르크');
export const L = record.bind(null, '로렌츠의 독일사');
export const H = record.bind(null, '슈타이어마르크의 운문 연대기');
export const X = adapted;
export const G = guideBy('ottokar');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
const HOME = 'irkaOT hynekOT baraOT masaOT jakubOT';
export const FIRST = `ctiborOT hermanOT ${HOME}`;
export const EARLY = `vokOT ctiborOT hermanOT ${HOME}`;
export const NORTH = `poppoOT brandOT brunoOT benesOT smilOT hermanOT ${HOME}`;
export const INN = `vokOT smilOT albOT heinOT burkOT benesOT ctiborOT ${HOME}`;
export const MARCH = `jarosOT vokOT brandOT brunoOT hwroOT smilOT burkOT benesOT heinOT hermanOT paltOT ${HOME}`;
export const FOOD = `brunoOT jarosOT smilOT burkOT heinOT paltOT ${HOME}`;
export const SOUTH = `ulriOT milotaOT burkOT heinOT ondraOT paltOT ${HOME}`;
export const EAST = `ulriOT milotaOT brunoOT burkOT paltOT heinOT ondraOT ${HOME}`;
export const LAKE = `mikulOT paltOT milotaOT brunoOT burkOT heinOT ondraOT ${HOME}`;
export const LAST = `mikulOT heinOT ${HOME}`;
export const FIELD = `mikulOT heinOT leskOT ${HOME}`;
const NAMES = { vaclav: '왕의 군대', wittel: '바이에른', samb: '잠비아', arpad: '헝가리', krain: '크라인', rudolf: '독일' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'premysl', us: '보헤미아군', build: 'west', region: 'europe', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
