import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 미트리다테스 6세 편의 전투를 짧게 적는 도구. 왕이 직접 그 자리에 있었다고 적힌 싸움만 담는다. 참전 근거는 docs/eupator.md에 정리했다.
// L은 흩어진 고대 기록을 모아 쓴 19세기의 전기, A는 2세기 알렉산드리아 사람의 전쟁사, P는 맞은편 장군들의 전기다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-eupator.js)에서 정한다.
export { come, startle, weaken };
export const L = record.bind(null, '라이나흐의 미트리다테스 에우파토르');
export const A = record.bind(null, '아피아노스의 미트리다테스 전쟁');
export const P = record.bind(null, '플루타르코스의 영웅전');
export const X = adapted;
export const G = guideBy('eupator');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
const HOME = 'klonEU sinaEU damasEU tirisEU glottasEU';
export const EARLY = `dorylaosEU gordiosEU gaiosEU diophantosEU ${HOME}`;
export const ASIA = `archelaosEU neoptolemosEU dorylaosEU arkathiasEU taxilesEU leonikosEU pelopidasEU gaiosEU ${HOME}`;
export const PORT = `taxilesEU princeEU diophantosEU dorylaosEU gaiosEU ${HOME}`;
export const HOMELAND = `gordiosEU taxilesEU diophantosEU metrodorosEU dorylaosEU gaiosEU ${HOME}`;
export const THIRD = `taxilesEU hermokratesEU mariusEU nikonidesEU metrophanesEU metrodorosEU menandrosEU gaiosEU hermaiosEU ${HOME}`;
export const FOREST = `menandrosEU taxilesEU olthakosEU ptolemaiosEU dorylaosEU gaiosEU hermaiosEU ${HOME}`;
export const FLEET = `aristonikosEU ${THIRD}`;
export const EAST = `tigranesEU taxilesEU bituitosEU timotheosEU gaiosEU ${HOME}`;
export const RETURN = `taxilesEU bituitosEU menandrosEU timotheosEU gaiosEU ${HOME}`;
export const NIGHT = `hypsikrateiaEU menandrosEU bituitosEU timotheosEU gaiosEU ${HOME}`;
export const FLIGHT = `hypsikrateiaEU bituitosEU pharnakesEU timotheosEU gaiosEU ${HOME}`;
const NAMES = { kappadok: '카파도키아', rome: '로마', karia: '카리아', rhodos: '로도스', lykia: '리키아', achaioi: '아카이아이', kyzikos: '키지코스', perinthos: '페린토스', chotene: '코테네' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'pontos', us: '폰토스군', build: 'west', region: 'levant', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
