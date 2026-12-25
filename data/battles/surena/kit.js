import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 수레나 편의 전투를 짧게 적는 도구. 수레나가 그 자리에서 싸우거나 이끈 싸움만 담는다. 실라케스의 이크나이 싸움, 오로데스의 바빌론 포위와 아르메니아 원정은 이야기로만 전한다.
// 카르하이와 시나카의 하루하루는 기록의 차례를 따라 나누었다. 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-surena.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 파르티아 사람이 남긴 글은 없고 모두 그리스와 로마 쪽의 기록이다. 뜻을 줄여 옮겼다.
export const P = record.bind(null, '플루타르코스 크라수스 전');
export const D = record.bind(null, '디오의 로마사');
export const X = adapted;
export const G = guideBy('surena');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const EXILE = 'cataphractSu sillaces cousinSu pomaxathres bowyerSu grandDrummer camelKeeperSu drummerSu healerSu vagises';
export const PLAIN = 'sillaces cataphractSu pomaxathres cousinSu bowyerSu camelKeeperSu grandDrummer vagises drummerSu healerSu';
export const DUSK = 'abgarOs sillaces cataphractSu pomaxathres alchaudonius cousinSu bowyerSu camelKeeperSu grandDrummer vagises drummerSu healerSu';

const NAMES = { mithrid: '미트리다테스군', rome: '로마' };
export const fight = (title, side, map, { name = NAMES[side], ...data }) => open(title, side, map, { mine: 'parthia', us: '파르티아', build: 'ashur', name, ...data });
