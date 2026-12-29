import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 이드리스 알로마 편의 전투를 짧게 적는 도구. 왕이 직접 이끌었고 상대도 맞서 싸웠다고 적힌 싸움만 담는다. 참전 근거는 docs/alooma.md에 정리했다.
// F와 K는 왕의 이맘 아흐마드 이븐 푸르투가 쓴 두 책이다. 왕을 몹시 떠받드는 책이라 이긴 이야기와 상대를 욕하는 말은 가려 읽어야 한다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-alooma.js)에서 정한다.
export { come, startle, weaken };
export const F = record.bind(null, '첫 열두 해의 역사');
export const K = record.bind(null, '카넴 원정기');
export const X = adapted;
export const G = guideBy('alooma');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const TREES = 'kursuBO gunBO biriBO gasmaBO axeBO hirimaBO fartuaBO bumaBO mulimaBO yerimaBO kadaiBO drumBO umarBO';
export const FORTS = 'kursuBO turkBO gunBO axeBO mulimaBO hirimaBO fartuaBO kadaiBO yerimaBO drumBO umarBO';
export const SAND = 'kursuBO turkBO kuyamBO gunBO hirimaBO yerimaBO fartuaBO mulimaBO drumBO kadaiBO umarBO';
export const HILL = 'kursuBO kuyamBO gunBO hirimaBO yerimaBO fartuaBO mulimaBO drumBO kadaiBO axeBO umarBO';
export const WALLS = 'kursuBO gunBO nasarBO axeBO mulimaBO hirimaBO fartuaBO kadaiBO yerimaBO drumBO umarBO';
export const LAKE = 'harunBO gunBO nasarBO kadaiBO hirimaBO mulimaBO fartuaBO axeBO yerimaBO drumBO umarBO';
export const KANEM = 'harunBO meydelaBO hannuBO semhBO kuluymaBO kuyamBO fartuaBO aishaBO birBO delatuBO gunBO drumBO umarBO';
// 심을 지키던 델레투는 그 원정길에 멘두에서 죽었다.
export const LATER = KANEM.replace('delatuBO ', '');
const NAMES = { ngafata: '은가파타', amsaka: '암사카', kano: '카노', tuareg: '투아레그', tubu: '투부', mandara: '만다라', ngizim: '은기짐', makari: '마카리', bulala: '불랄라', kenaniyya: '케나니야' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'bornu', us: '보르누군', build: 'mud', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
