import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 카를 5세 편의 전투를 짧게 적는 도구. 황제가 몸소 나가 지휘한 원정의 싸움만 담는다.
// 싸움의 차례와 장면은 산도발의 역사, 카를이 남긴 회고록, 암스트롱의 전기를 따르고, 줄마다 어느 책인지 밝힌다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-charles5.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다.
export const S = record.bind(null, '산도발');
export const M = record.bind(null, '카를 5세 회고록');
export const A = record.bind(null, '암스트롱');
export const X = adapted;
export const G = guideBy('charles5');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const TUNIS = 'albaC5 hospitalC5 vastoC5 luisC5 alarconC5 quijadaC5 gonzagaC5 orgazC5 granvelleC5 doriaC5';
export const ALGIERS = 'albaC5 matthysC5 sandeC5 gonzagaC5 colonnaC5 quijadaC5 cortesC5 egmontC5 granvelleC5 hospitalC5 maltaC5';
export const FRANCE = 'gonzagaC5 matthysC5 reneC5 sandeC5 egmontC5 quijadaC5 monsalvaC5 bravoC5 mauriceC5 granvelleC5 avilaC5';
export const DANUBE = 'albaC5 matthysC5 sandeC5 maxC5 savoyC5 egmontC5 quijadaC5 marignanoC5 avilaC5 granvelleC5 burenC5';
export const ELBE = 'albaC5 matthysC5 aldanaC5 mauriceC5 ferdinandC5 hussarC5 quijadaC5 maxC5 avilaC5 savoyC5 marignanoC5';
export const LAST = 'savoyC5 matthysC5 navarreteC5 egmontC5 quijadaC5 albaC5 manriqueC5 marignanoC5 alcibiadesC5 avilaC5 hussarC5';

const NAMES = { corsair: '바르바로사 편', algiers: '알제', cleves: '클레베', lily: '프랑스', schmalk: '신교 동맹' };
export const fight = (title, side, map, { name = NAMES[side], choose, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'kaiser', build: 'west', name, names: { musket: `${name} 총병`, cannon: `${name} 대포` }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
