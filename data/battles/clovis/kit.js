import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 클로비스 1세 편의 전투를 짧게 적는 도구. 클로비스가 몸소 군대를 이끌었다고 적은 싸움만 담는다.
// 싸움의 차례는 그레고리우스의 『프랑크사』 2권을 따르고, 고드프루아 쿠르트의 『클로비스』로 견준다. 베르됭 포위만 『막시미누스 전』에서 왔다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-clovis.js)에서 정한다.
export { come, startle, weaken };

export const F = record.bind(null, '프랑크사');
export const V = record.bind(null, '막시미누스 전');
export const K = commentary.bind(null, '쿠르트');
export const D = disputed.bind(null, '쿠르트');
export const X = adapted;
export const G = guideBy('clovis');

// 때마다 함께 고를 수 있는 장수. 기록에 이름이 나오는 사람과, 게임을 위해 지은 다섯 사람을 넣는다.
export const YOUNG = 'wakoCL leudoCL radoCL aldaCL aurelianCL';
export const RHINE = 'wakoCL leudoCL radoCL aldaCL sigivaldCL';
export const SOUTH = 'wakoCL leudoCL radoCL aldaCL aurelianCL sigivaldCL florusCL';
export const LAST = 'wakoCL radoCL aldaCL aurelianCL sigivaldCL florusCL theudericCL';

const NAMES = { syagrius: '시아그리우스군', thoring: '튀링겐', alaman: '알라만', burgund: '부르군트', goth: '서고트', salian: '캉브레' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) =>
  open(title, side, map, { mine: 'merovi', build: 'classic', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
