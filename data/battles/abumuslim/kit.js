import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 아부 무슬림 편의 전투를 짧게 적는 도구. 그가 그 자리에서 이끌었거나 제 진영에서 군사를 보내 지휘한 싸움만 담는다. 발흐와 구르간, 니하반드, 자브강, 탈라스의 싸움은 보낸 장수들의 것이라 이야기로만 전한다.
// 싸움의 차례와 장수의 자리는 타바리를 따랐다. 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-abumuslim.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다.
export const T = record.bind(null, '타바리의 역사');
export const X = adapted;
export const G = guideBy('abumuslim');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const MERV = 'malikAm healerAm shiblAm taiAm muhrizAm asidAm qasimAm lahizAm abuIshaqAm beaconAm drummerAm kamilAm sulaymanAm';
export const EAST = 'abuDawudAm malikAm healerAm nizakAm shiblAm asidAm muhrizAm abuIshaqAm beaconAm drummerAm kamilAm';
export const WEST = 'malikAm hasanAm humaydAm khazimAm healerAm nizakAm muhrizAm abuIshaqAm beaconAm drummerAm';

const NAMES = { umayyad: '나스르군', sogd: '소그드', syria: '시리아군' };
export const fight = (title, side, map, { name = NAMES[side], us = '검은 깃발', ...data }) => open(title, side, map, { mine: 'abbasid', us, build: 'islam', name, ...data });
