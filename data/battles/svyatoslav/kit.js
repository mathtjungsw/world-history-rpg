import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 스뱌토슬라프 편의 전투를 짧게 적는 도구. 그가 직접 싸우거나 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/svyatoslav.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 키이우의 연대기와 동로마의 두 책은 같은 싸움을 서로 다르게 적었다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-svyatoslav.js)에서 정한다.
export { come, startle, weaken };
export const P = record.bind(null, '루시 원초 연대기');
export const L = record.bind(null, '레온 디아코노스의 역사');
export const K = record.bind(null, '스킬리체스의 역사');
export const X = adapted;
export const G = guideBy('svyatoslav');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'sveneldRU volkhvRU asmudRU varangRU bowRU oarRU maidenRU cookRU';
export const SHIPS = 'sveneldRU volkhvRU ikmorRU sphengelRU varangRU bowRU oarRU maidenRU kalokyrRU cookRU';
export const HOME = 'boyRU volkhvRU sveneldRU ikmorRU varangRU bowRU maidenRU cookRU oarRU';
export const SOUTH = 'sveneldRU volkhvRU ikmorRU sphengelRU magyarRU bulgarAllyRU varangRU boyRU bowRU maidenRU kalokyrRU cookRU oarRU';
export const WALLS = 'sveneldRU volkhvRU ikmorRU sphengelRU bulgarAllyRU varangRU boyRU bowRU maidenRU cookRU oarRU';
export const LATE = 'sveneldRU volkhvRU ikmorRU bulgarAllyRU varangRU boyRU bowRU maidenRU cookRU oarRU';
export const LAST = 'sveneldRU volkhvRU bulgarAllyRU varangRU boyRU bowRU maidenRU cookRU oarRU';
export const END = 'volkhvRU varangRU bowRU maidenRU bulgarAllyRU cookRU';
const NAMES = { khazar: '하자르', alania: '야시', vyatich: '뱌티치', preslav: '불가리아', pecheneg: '페체네그', romaioi: '동로마' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'rusi', us: '루시군', build: 'classic', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
