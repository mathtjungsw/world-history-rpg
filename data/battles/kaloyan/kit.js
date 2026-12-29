import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 칼로얀 편의 전투를 짧게 적는 도구. 왕이 그 자리에 있었다고 적힌 싸움만 담는다. 참전 근거는 docs/kaloyan.md에 정리했다.
// V는 싸운 상대인 십자군 원수, N과 A는 동로마 사람이 쓴 책이다. 세 책 모두 왕을 미워하거나 두려워한 쪽의 글이라 가려 읽어야 한다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-kaloyan.js)에서 정한다.
export { come, startle, weaken };
export const V = record.bind(null, '빌라르두앵의 정복기');
export const N = record.bind(null, '코니아테스의 역사');
export const A = record.bind(null, '아크로폴리테스의 역사');
export const X = adapted;
export const G = guideBy('kaloyan');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'groomKL bowKL towerKL digKL spearKL basilKL blasiusKL';
export const PLAIN = 'kotzasKL groomKL bowKL borilKL leonKL strezKL slavKL spearKL digKL basilKL blasiusKL';
export const WEST = 'shishmanKL groomKL bowKL towerKL strezKL borilKL leonKL spearKL slavKL digKL basilKL blasiusKL';
export const CITY = 'paulKL groomKL towerKL stoneKL bowKL digKL borilKL slavKL leonKL spearKL basilKL blasiusKL';
export const COAST = 'kotzasKL groomKL towerKL stoneKL bowKL digKL paulKL manastrasKL borilKL spearKL basilKL blasiusKL';
const NAMES = { romaioi: '동로마', latinos: '라틴' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'asenid', us: '불가리아군', build: 'classic', region: 'mediterranean', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
