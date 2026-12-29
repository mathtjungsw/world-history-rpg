import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 가르친링 편의 전투를 짧게 적는 도구. 당나라 책이 논흠릉이라 부른 토번의 대신이 직접 이끈 싸움만 담는다. 참전 근거는 docs/trinring.md에 정리했다.
// 줄마다 어느 글의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 토번의 연대기는 해마다 한두 줄뿐이고, 싸움의 모습은 거의 당나라 책에만 나온다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-trinring.js)에서 정한다.
export { come, startle, weaken };

export const A = record.bind(null, '토번 대사기년');
export const R = record.bind(null, '토번 찬보전기');
export const N = record.bind(null, '신당서 토번전');
export const J = record.bind(null, '구당서');
export const Z = record.bind(null, '자치통감');
export const X = adapted;
export const G = guideBy('trinring');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 이름이 전하는 사람도 그 싸움에 함께 있었다는 기록이 없으면 동행은 각색이다.
export const YOUNG = 'tsenbaTR dondrupTR lhamoTR norbuTR staguTR suheguiTR tsennyenTR gyatsoTR badisheTR';
export const LAKE = 'badisheTR tsenbaTR lhamoTR norbuTR dondrupTR suheguiTR staguTR gyatsoTR tsennyenTR';
export const VALLEY = 'gongrenTR dondrupTR norbuTR lhamoTR badisheTR tseringTR gyatsoTR staguTR tsennyenTR';
export const WEST = 'staguTR gongrenTR lhamoTR dondrupTR norbuTR tsennyenTR tseringTR gyatsoTR zhongcongTR';
export const LATE = 'gongrenTR mangpojeTR dondrupTR lhamoTR norbuTR azhaTR tseringTR gyatsoTR zhongcongTR';

const NAMES = { tang: '당나라', yanqi: '언기' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'tubo', us: '토번군', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
