import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 완안아골타 편의 전투를 짧게 적는 도구. 아골타가 그 자리에서 싸우거나 이끈 싸움만 담는다. 고영창과의 싸움, 질려산, 석련역처럼 다른 장수가 맡은 싸움은 이야기로만 전한다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-aguda.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 『금사』와 『요사』는 원나라 때, 『삼조북맹회편』은 남송의 서몽신이 엮었다. 뜻을 줄여 옮겼다.
export const J = record.bind(null, '금사 태조 본기');
export const K = (name) => record.bind(null, `금사 ${name} 열전`);
export const W = record.bind(null, '금사 세기');
export const L = record.bind(null, '요사 천조제 본기');
export const Q = record.bind(null, '거란국지');
export const X = adapted;
export const G = guideBy('aguda');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUNG = 'huandu shahudai huolahu wuyashu cibushi polhuo pujianu alihemen falconer wanyanShaman';
export const KIN = 'huandu zonghan zonggan zongxiong cibushi loushi polhuo xiyin pujianu falconer alihemen wanyanShaman';
export const RISE = 'zongxiong loushi zonggan digunai yinshuke cibushi huonuJin polhuo xieye falconer xiyin alihemen wanyanShaman';
export const GOLD = 'zonghan loushi zongxiong yinshuke zonggan digunai xieye huonuJin dumu menggua dihudie polhuo xiyin alihemen falconer wanyanShaman';
export const WEST = 'zonghan zongwang loushi zongxiong yinshuke dumu zonggan digunai huonuJin menggua polhuo dihudie xiyin wanyanShaman';
export const PASS = 'zonghan zongwang loushi yinshuke dumu zonggan digunai huonuJin menggua polhuo dihudie xiyin wanyanShaman';

const NAMES = { jurchen: '여진', khitan: '요나라' };
export const fight = (title, side, map, { name = NAMES[side], ...data }) => open(title, side, map, { mine: 'wanyan', name, ...data });
// 1115년 정월에 나라를 세운 뒤의 싸움
export const reign = (title, map, data) => fight(title, 'khitan', map, { us: '금나라', ...data });
