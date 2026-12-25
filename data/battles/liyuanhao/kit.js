import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 이원호 편의 전투를 짧게 적는 도구. 이원호가 그 자리에서 싸우거나 지휘한 싸움만 담는다. 소노아의 묘우성 첫 싸움, 야포이수귀의 유리보, 백표성과 금탕성처럼 부하가 따로 맡은 싸움과
// 장항의 토모천, 왕개의 두고천처럼 이원호가 그 자리에 있었는지 알 수 없는 싸움은 이야기로만 전한다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-liyuanhao.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 『송사』와 『요사』는 원나라 때, 『속자치통감장편』은 송나라 때 엮었고, 『서하서사』는 청나라의 오광성이 여러 책을 모아 뒤늦게 엮은 책이다. 뜻을 줄여 옮겼다.
export const S = record.bind(null, '송사 하국전');
export const C = (name) => record.bind(null, `송사 ${name} 열전`);
export const L = record.bind(null, '요사 서하외기');
export const H = record.bind(null, '서하서사');
export const X = adapted;
export const G = guideBy('liyuanhao');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUNG = 'yeliyuqi weimingshanyu yeliwangrong sunuer eyuXia chengbu weimingshouquan hengshanArcher xiaHealer yelirenrong';
export const WEST = 'yeliyuqi weimingshanyu ironHawk yeliwangrong kechengshang duoduomaXia chengbu weijiXia eyuXia hengshanArcher raftman yelirenrong xiaHealer';
export const EARLY = 'yeliyuqi ironHawk yeliwangrong kechengshang duoduomaXia duwoXia chengbu weijiXia poxiGunner hengshanArcher yangshousu xiaHealer';
// 1040년 여름에 장원과 오호가 찾아온 뒤
export const WAR = 'yeliyuqi ironHawk yeliwangrong kechengshang duoduomaXia duwoXia chengbu weijiXia poxiGunner hengshanArcher yangshousu zhangyuanXia wuhaoXia xiaHealer';
export const RIVER = 'yeliyuqi ironHawk kechengshang duoduomaXia duwoXia yebuyishougui chengbu weijiXia poxiGunner raftman mieluo zhangyuanXia wuhaoXia xiaHealer';
export const LATE = 'nuoyishangdu ironHawk weiminglangbu yemielangluo maiyixiangre kechengshang duoduomaXia duwoXia weijiXia poxiGunner hengshanArcher yangshousu zhangyuanXia xiaHealer';

const NAMES = { dasong: '송나라', tubo: '청당의 토번', huihe: '회흘', khitan: '요나라' };
export const fight = (title, side, map, { name = NAMES[side], ...data }) => open(title, side, map, { mine: 'tangut', name, ...data });
