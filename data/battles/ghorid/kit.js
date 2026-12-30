import { disputed } from '../../stories/lines.js';
import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 고르의 무함마드 편의 전투를 짧게 적는 도구. 무함마드가 직접 싸우거나 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/ghorid.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 『나시르 연대기』를 쓴 주즈자니의 집안은 고르 왕가를 섬겼고, 진 쪽의 말은 드물게만 남았다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-ghorid.js)에서 정한다.
export { come, startle, weaken };
export const N = record.bind(null, '나시르 연대기');
export const T = record.bind(null, '타지 울마아시르');
export const A = record.bind(null, '이븐 알아시르의 역사');
export const F = disputed.bind(null, '피리슈타의 역사 · 래버티 영역의 주석에서 재인용');
export const D = disputed.bind(null, '나시르 연대기 · 래버티 영역의 본문과 주석');
export const P = record.bind(null, '프라반다친타마니');
export const W = record.bind(null, '자와미 울히카야트');
export const X = adapted;
export const G = guideBy('ghorid');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'oathGH karwahGH doctorGH guideGH kharnakGH standardGH yildizGH';
export const SOUTH = 'kharmilGH karwahGH doctorGH oathGH yildizGH standardGH guideGH kharnakGH';
export const LAHORE = 'kharmilGH karwahGH doctorGH mahoutGH yildizGH guideGH standardGH kharnakGH oathGH';
export const HIND = 'aibakGH karwahGH doctorGH tughrilGH mahoutGH kharmilGH yildizGH kharnakGH guideGH standardGH';
export const WEST = 'kharmilGH ayyahGH karwahGH doctorGH yildizGH qubachaGH mahoutGH khaljGH guideGH';
export const LAST = 'iltutmishGH ayyahGH karwahGH doctorGH qubachaGH mahoutGH khaljGH yildizGH guideGH';
const NAMES = { iran: '헤라트', oguz: '구즈', ghaznavid: '가즈니', fatimid: '물탄', solanki: '구자라트', khwarezm: '호라즘', chauhan: '차우한', gahadavala: '카나우지', nizari: '쿠히스탄', khitan: '카라키타이', khokhar: '코카르' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', elephant: '코끼리' };
  return open(title, side, map, { mine: 'ghorid', us: '고르군', build: 'islam', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
