import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 곽거병 편의 전투를 짧게 적는 도구. 『사기』는 곽거병이 흉노를 치러 여섯 번 나갔고 그 가운데 네 번은 장군이었다고 적었다. 그 여섯 번의 싸움만 담는다.
// 싸운 곳과 이긴 상대는 대부분 무제가 상을 내리며 한 말에 남아 있다. 맵과 배치, 병력, 턴, 이름이 전하지 않는 적장, 함께 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-huoqubing.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 중국어 위키문헌에 공개된 원문이고, 뜻을 줄여 옮겼다. 벤 머리의 수는 이긴 쪽이 센 것이다.
export const S = record.bind(null, '사기 위장군표기열전');
export const H = record.bind(null, '한서 위청곽거병전');
export const Z = record.bind(null, '자치통감');
export const B = (name) => record.bind(null, name);
export const X = adapted;
export const G = guideBy('huoqubing');
export const by = guideBy;

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const WEI = 'gongsunao gongsunhe liguang sujian liju haoxian zhangqian horseDoctor';
export const WEST = 'zhaoponu gaobushi puduo xuziwei mengyi desertGuide horseDoctor';
export const EIGHT = 'mengyi gaobushi puduo xuziwei zhaoponu desertGuide horseDoctor';
export const CROSS = 'ligan zhaoponu fuluzhi weishan yijiqian zhaoanji xuziwei puduo desertGuide horseDoctor';
export const NORTH = 'ligan zhaoponu fuluzhi lubode weishan yijiqian zhaoanji xuziwei puduo desertGuide horseDoctor';

// 흉노의 진영은 수레로 두른 둥근 천막이다
export const fight = (title, map, data) => open(title, 'hunnu', map, { mine: 'han', name: '흉노', build: 'yurt', ...data });
