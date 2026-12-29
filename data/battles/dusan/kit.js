import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 스테판 두샨 편의 전투를 짧게 적는 도구. 왕이 직접 군대를 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/dusan.md에 정리했다.
// J는 여러 나라의 문서와 연대기를 모은 20세기 초의 역사책, K는 벗이었다가 적이 된 동로마 황제의 회고록, O는 두 세기 뒤에 전승을 모은 라구사 수도사의 책이다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-dusan.js)에서 정한다.
export { come, startle, weaken };
export const J = record.bind(null, '이레체크의 세르비아 역사');
export const K = record.bind(null, '칸타쿠제노스의 회고록');
export const O = record.bind(null, '오르비니의 슬라브인의 왕국');
export const X = adapted;
export const G = guideBy('dusan');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const FIRST = 'hreljaDU gjurasDU mladenDU vojnoDU srdjanDU mishaDU ruzaDU georgiDU';
export const CROWN = 'gjurasDU karavidaDU bogojeDU sumaDU hreljaDU srdjanDU mishaDU ruzaDU georgiDU';
export const SOUTH = 'hreljaDU palmanDU oliverDU gjurasDU vojihnaDU bratkoDU lekaDU srdjanDU mishaDU ruzaDU georgiDU bucaDU';
export const CITY = 'oliverDU palmanDU preljubDU vojihnaDU bratkoDU dejanDU sasDU lekaDU srdjanDU mishaDU ruzaDU georgiDU bucaDU';
export const TSAR = 'preljubDU palmanDU oliverDU dejanDU vojihnaDU hlapenDU borilDU sasDU lekaDU srdjanDU mishaDU ruzaDU georgiDU';
const NAMES = { bosnia: '보스니아', asenid: '불가리아', raska: '왕의 군대', palaiologos: '동로마', anjou: '헝가리' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'nemanjic', us: '세르비아군', build: 'classic', region: 'mediterranean', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
