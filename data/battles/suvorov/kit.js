import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 수보로프 편의 전투를 짧게 적는 도구. 수보로프가 직접 싸우거나 그 자리에서 지휘한 싸움만 담는다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-suvorov.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 저작권이 끝난 영어 전기다. 앤팅은 수보로프의 부관이라 자랑이 섞였을 수 있다. 뜻을 줄여 옮겼다.
export const B = record.bind(null, '블리스 수보로프전');
export const A = record.bind(null, '앤팅 수보로프 원정사');
export const P = record.bind(null, '스폴딩 수보로프전');
export const X = adapted;
export const G = guideBy('suvorov');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUNG = 'tekely medem durovCossack svGunner svJaeger svSurgeon';
export const BAR = 'kastelli shepelev ribock kiselevS bakhul svGunner svJaeger svSurgeon';
export const DANUBE = 'ribock maurinov motchebelov rosenHussar kiselevS bakhul svGunner svJaeger svSurgeon';
export const COAST = 'reck orlovV isaevCossack novikov ribock svGunner svJaeger svSurgeon';
export const RYMNIK = 'derfelden karaczay shakhovsky isaevCossack orlovV novikov svGunner svJaeger svSurgeon';
export const STORM = 'kutuzov lacyB platov lvovS deRibas orlovV shakhovsky isaevCossack kutkinsky svGunner svJaeger svSurgeon';
export const POLISH = 'shevich islenyev buxhoeveden isaevCossack derfelden fersen lacyB potemkinP svJaeger svGunner beloposki';
export const ITALY = 'bagration miloradovich denisovCossack derfelden rosenbergA chasteler liechtenstein constantine schveikovski fuchsE svJaeger svGunner beloposki';
export const ALPS = 'bagration miloradovich rehbinder trubnikov trevogin kamenskyN derfelden rosenbergA denisovCossack constantine weyrother fuchsE beloposki';

const named = (name, more) => ({ infantry: `${name} 보병`, musket: `${name} 총병`, cannon: `${name} 포대`, cavalry: `${name} 기병`, ...more });
const NAMES = {
  prussia: named('프로이센', { infantry: '프로이센 척탄병', cavalry: '프로이센 후사르' }),
  poland: named('폴란드', { cavalry: '폴란드 창기병', spear: '폴란드 낫병' }),
  ottoman: named('오스만', { infantry: '예니체리', cavalry: '시파히', horsearcher: '타타르 기병' }),
  france: named('프랑스', { musket: '프랑스 산병', cavalry: '프랑스 용기병' }),
};
export const fight = (title, side, map, { names, ...data }) => open(title, side, map, { mine: 'catherine', ...(side === 'ottoman' && { build: 'islam' }), names: { ...NAMES[side], ...names }, ...data });
