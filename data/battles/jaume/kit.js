import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 하이메 1세 편의 전투를 짧게 적는 도구. 왕이 그 자리에 있었다고 적힌 싸움만 담는다. 참전 근거는 docs/jaume.md에 정리했다.
// 거의 모든 줄은 왕이 스스로 남긴 『행적의 책』에서 뜻을 줄여 옮겼다. 이긴 쪽 왕의 자랑과 변명도 함께 들어 있는 책이다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-jaume.js)에서 정한다.
export { come, startle, weaken };
export const J = record.bind(null, '행적의 책');
export const X = adapted;
export const G = guideBy('jaume');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'atrosJM mateuJM alfaroJM exemenJM pomarJM peregJM peroJM';
export const LORDS = 'blascoJM mateuJM atrosJM alfaroJM pomarJM ladroJM';
export const URGELL = 'folchJM mateuJM ramonJM cerveraJM alfaroJM guillemJM pomarJM ladroJM';
export const SEA = 'jaspertJM miguelJM ramonJM guillemJM atrosJM carrozJM mateuJM ladroJM';
export const ISLE = 'jaspertJM miguelJM loveraJM nicoJM atrosJM carrozJM mateuJM ladroJM nunoJM';
export const COAST = 'hughJM mateuJM almogJM peroJM rodrigoJM bernatJM nicoJM miguelJM urreaJM loveraJM';
export const CITY = 'almogJM mateuJM peroJM rodrigoJM miguelJM urreaJM loveraJM ladroJM jaspertJM hughJM';
export const SOUTH = 'toviaJM mateuJM almogJM carrozJM rodrigoJM astrucJM loveraJM atrosJM urreaJM';
export const HILLS = 'toviaJM mateuJM almogJM carrozJM anglesJM astrucJM loveraJM';
export const LATE = 'jacmeJM mateuJM almogJM vilanovaJM anglesJM astrucJM carrozJM toviaJM marquetJM garciaJM';
const NAMES = { ricos: '아라곤 귀족군', urgell: '우르헬 백작군', mayurqa: '마요르카', balansiya: '발렌시아', xateba: '하티바', azraq: '알아즈라크군', mursiya: '무르시아', empuries: '엠푸리에스군' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '석궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'aragon', us: '아라곤군', build: ['ricos', 'urgell', 'empuries'].includes(side) ? 'west' : 'islam', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
