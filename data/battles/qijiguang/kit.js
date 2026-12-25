import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 척계광 편의 전투를 짧게 적는 도구. 척계광이 그 자리에서 싸우거나 지휘한 싸움만 담는다. 유의와 누남이 쫓은 온령의 대맥갱, 우천석이 이끈 온주의 싸움처럼 부하나 다른 장수만 나간 싸움은 뺐다.
// 태주의 싸움은 『주해도편』의 ‘영대온의 승첩’, 평해위와 선유의 싸움은 순무 담륜이 조정에 올린 글이 날짜와 부대의 이름까지 적었다. 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-qijiguang.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 중국어 위키문헌에 공개된 원문이고, 뜻을 줄여 옮겼다. 적의 수와 벤 머리의 수는 이긴 쪽이 센 것이다.
export const M = record.bind(null, '명사 척계광 열전');
export const C = record.bind(null, '주해도편');
export const T = record.bind(null, '담양민주의');
export const K = record.bind(null, '기효신서');
export const J = record.bind(null, '명사기사본말');
export const B = (name) => record.bind(null, name);
export const X = adapted;
export const G = guideBy('qijiguang');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const ISLE = 'yudayou lutang wuchengqi tanlun armySurgeon';
export const TAI = 'chendacheng dingbangyan hushouren zhangyuanxun lounan chenhao wuchengqi zhaodahe tangyaochen armySurgeon';
export const FLOWER = 'chendacheng dingbangyan hushouren wangrulong zhangyuanxun lounan chenhao wuweizhong zhaodahe tangyaochen armySurgeon';
export const MIN = 'wangrulong chendacheng hushouren zhangyuanxun wuweizhong chenhao zhujiulong dingmao zhaodahe mudGuide armySurgeon';
export const THREE = 'wangrulong hushouren zhangyuanxun wuweizhong yudayou liuxian chenhao zhujiulong dingmao wangdaokun tanlun armySurgeon';
export const XIAN = 'wangrulong hushouren zhangyuanxun chenhao lichaoM zhujiulong dingmao gengzongyuan jinke wangdaokun tanlun armySurgeon';
export const ISLAND = 'wangrulong hushouren zhangyuanxun lichaoM fuyingjia zhujiulong gengzongyuan jinke yudayou wangdaokun armySurgeon';
export const WALL = 'hushouren wuweizhong lichaoM shichen luoduan qijimei jinke zhujiulong tanlun armySurgeon';

const NAMES = { wokou: '왜구', haidao: '해적', mongol: '몽골' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) => open(title, side, map, { mine: 'daming', us: '척가군', name, names: { musket: `${name} 조총수`, cannon: `${name} 포수`, ...names }, ...(side === 'mongol' ? { build: 'greatwall' } : { build: 'stockade' }), ...data });
