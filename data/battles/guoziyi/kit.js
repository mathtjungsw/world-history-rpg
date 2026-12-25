import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 곽자의 편의 전투를 짧게 적는 도구. 곽자의가 그 자리에서 싸우거나 지휘한 싸움만 담는다. 아들 곽간의 영풍창, 이광필의 태원과 하양, 복고회은의 낙양, 백효덕과 곽희의 빈주,
// 백원광의 영무, 혼감의 황부원, 이회광의 방거처럼 부하나 동료가 따로 나간 싸움은 이야기로만 전한다. 장안을 되찾은 763년과 건릉 남쪽의 764년은 적이 싸우지 않고 물러나 이야기로 담았다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-guoziyi.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 중국어 위키문헌에 공개된 원문이고, 뜻을 줄여 옮겼다. 벤 머리의 수는 이긴 쪽의 기록이라 부풀었을 수 있다.
export const O = record.bind(null, '구당서 곽자의 열전');
export const N = record.bind(null, '신당서 곽자의 열전');
export const T = record.bind(null, '자치통감');
export const B = (name) => record.bind(null, `구당서 ${name} 열전`);
export const X = adapted;
export const G = guideBy('guoziyi');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const FRONTIER = 'liguangbi hunshizhi gaojun gongsunqiongyan chenhuiguang guoxi shuofangHealer ordosGuide';
export const HEBEI = 'hunshizhi chenhuiguang hunzhen gongsunqiongyan guoxi zhangyongji hebeiRebel shuofangHealer ordosGuide';
export const RIVERS = 'hunshizhi chenhuiguang guoxi wangzhongsheng liruoyou hunzhen zhangyongji zhaofu shuofangHealer';
export const CAPITAL = 'lisiye yehu wangsili wangnande hunshizhi guoxi chenhuiguang wangzhongsheng liruoyou zhangyongji malinT shuofangHealer';
export const NORTH = 'lisiye hunshizhi guoxi zhangyongji hunzhen chenhuiguang guchuo wangsili lihuaiguang shuofangHealer';
export const LATE = 'hunzhen baiyuanguang guoxi lihuaiguang liguochen weichuyu zhuyuancong malinT zhaofu shuofangHealer';

const NAMES = { dayan: '연나라', turk: '동라', huihe: '회흘과 토번', tubo: '토번' };
export const fight = (title, side, map, { name = NAMES[side], ...data }) => open(title, side, map, { mine: 'tang', name, ...data });
