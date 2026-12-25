import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 백기 편의 전투를 짧게 적는 도구. 『사기』에 백기가 이끌었다고 적힌 싸움만 담는다.
// 기록은 “아무 성을 빼앗았다”처럼 한 줄뿐인 곳이 많다. 맵과 배치, 병력, 턴, 이름이 전하지 않는 적장, 함께 나간 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-baiqi.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 중국어 위키문헌에 공개된 원문이고, 뜻을 줄여 옮겼다.
export const S = record.bind(null, '사기 백기 열전');
export const Q = record.bind(null, '사기 진본기');
export const Z = record.bind(null, '전국책 중산책');
export const W = record.bind(null, '수경주');
export const B = (name) => record.bind(null, `사기 ${name}`);
export const X = adapted;
export const G = guideBy('baiqi');
export const by = guideBy;

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUNG = 'renbi simacuo weiSili qinCharioteer qinCrossbowman qinHydraulic qinPhysician';
export const RIVER = 'simacuo renbi weiSili qinCharioteer qinCrossbowman mengwu qinHydraulic qinPhysician';
export const SOUTH = 'mengwu weiSili zhangtang zhangruo qinCrossbowman qinCharioteer simacuo qinHydraulic qinPhysician';
export const EAST = 'huyangQin mengwu mengao zhangtang weiSili qinCrossbowman qinCharioteer qinHydraulic qinPhysician';
export const PASS = 'wangheQin wanglingQin mengao simageng zhangtang qinCrossbowman qinCharioteer qinHydraulic qinPhysician';
export const LONG = 'wangheQin simajin wanglingQin mengao simageng zhangtang qinCrossbowman qinCharioteer qinHydraulic qinPhysician';

const NAMES = { hanguo: '한나라', weiguo: '위나라', zhaoguo: '조나라', chuguo: '초나라' };
const WORDS = { chariot: '전차' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) => open(title, side, map, { mine: 'qinguo', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
