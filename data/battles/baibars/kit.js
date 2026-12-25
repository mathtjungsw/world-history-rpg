import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 바이바르스 편의 전투를 짧게 적는 도구. 바이바르스가 몸소 싸우거나 이끈 싸움만 담는다.
// 싸움의 차례와 장면은 마크리지의 술탄 역사, 주앵빌의 회고록, 티레의 성전기사가 쓴 연대기를 따르고, 줄마다 어느 책인지 밝힌다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-baibars.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다.
export const K = record.bind(null, '마크리지');
export const J = record.bind(null, '주앵빌');
export const T = record.bind(null, '티레의 성전기사');
export const H = record.bind(null, '호워스');
export const L = record.bind(null, '레인풀');
export const X = adapted;
export const G = guideBy('baibars');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUTH = 'aktayBB qalawunBB sunqurBB baysariBB bektashBB balabanBB medicBB sanjarBB clerkBB taybarsBB aidekinBB';
export const JALUT = 'qutuzBB qalawunBB baysariBB balabanBB medicBB mansurBB atabegBB bektashBB sanjarBB taybarsBB aidekinBB';
export const SULTAN = 'qalawunBB bilikBB baysariBB nafisBB aframBB bektashBB mansurBB hannaBB rumiBB taybarsBB atabegBB isaBB';
export const LATE = 'qalawunBB sunqurBB bilikBB nafisBB baysariBB aframBB bektashBB isaBB abdzahirBB mansurBB taybarsBB khadirBB';
export const LAST = LATE.replace(' khadirBB', ''); // 셰이크 카디르는 1273년에 갇혔다

const NAMES = { crusader: '프랑스 십자군', cairo: '카이로군', ilkhan: '일 칸국', frank: '아크레', templar: '성전기사단', hospitaller: '구호기사단', cilicia: '킬리키아', teutonic: '튜턴 기사단', antioch: '안티오키아' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'bahri', build: 'west', name, names: { cannon: `${name} 투석기`, ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
