import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 야기에우워 편의 전투를 짧게 적는 도구. 그가 직접 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/jagiello.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 드우고시는 폴란드 쪽, 비간트와 포실게는 기사단 쪽의 책이다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-jagiello.js)에서 정한다.
export { come, startle, weaken };
export const D = record.bind(null, '드우고시의 연대기');
export const C = record.bind(null, '1410년 분쟁의 연대기');
export const W = record.bind(null, '비간트의 연대기');
export const O = record.bind(null, '포실게의 연대기');
export const P = record.bind(null, '프로하스카의 야기에우워전');
export const X = adapted;
export const G = guideBy('jagiello');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const VILNIA = 'skirgailaJG herbJG korybutJG hanulJG guardJG hunterJG groomJG carpJG ruthJG';
export const NEMAN = 'skirgailaJG herbJG vytautasJG korybutJG guardJG hunterJG groomJG carpJG ruthJG';
export const CROWN = 'spytekJG herbJG tarnowJG zyndramJG krystynJG czajJG hunterJG groomJG carpJG ruthJG';
export const GRODNO = 'spytekJG herbJG skirgailaJG tarnowJG zyndramJG czajJG korybutJG krystynJG hunterJG groomJG carpJG ruthJG';
export const OPOLE = 'spytekJG herbJG tarnowJG krystynJG januszJG zyndramJG hunterJG groomJG carpJG ruthJG';
export const NOTEC = 'zyndramJG monkJG dobiesJG krystynJG zawiszaJG tarnowJG zbigJG gunnerJG puchalaJG mikolajJG jaroJG';
export const FIELD = 'vytautasJG monkJG zyndramJG zawiszaJG dobiesJG jalalJG lingvenJG krystynJG zbigJG januszJG tarnowJG puchalaJG olesJG gunnerJG mikolajJG jaroJG';
export const RADZYN = 'zawiszaJG monkJG dobiesJG zyndramJG puchalaJG krystynJG zbigJG tarnowJG gunnerJG olesJG mikolajJG jaroJG';
export const HUNGER = 'vytautasJG monkJG zawiszaJG dobiesJG zbigJG krystynJG januszJG tarnowJG puchalaJG gunnerJG olesJG jaroJG';
export const MELNO = 'vytautasJG monkJG dobiesJG puchalaJG goszczaJG zbigJG krystynJG tarnowJG januszJG gunnerJG olesJG jaroJG';
export const STYR = 'dobiesJG monkJG janolesJG kozJG szafraJG gunnerJG leszkoJG jaroJG';
export const LUTSK = 'dobiesJG monkJG janolesJG mezykJG kozJG kazimJG szafraJG gunnerJG leszkoJG jaroJG';
const NAMES = { trakai: '비타우타스군', ordensland: '독일 기사단', opole: '오폴레', volhyn: '시비드리기에우워군' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '석궁병', cavalry: '기병', cannon: '대포', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'jagiellon', us: '폴란드군', build: 'west', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
