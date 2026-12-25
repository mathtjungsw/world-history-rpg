import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 누르하치 편의 전투를 짧게 적는 도구. 누르하치가 직접 싸우거나 그 자리에서 지휘한 싸움만 담는다.
// 아들과 장수만 보낸 싸움(비유성, 아부다리, 각화도 따위)은 전투로 만들지 않았고, 아부다리는 이야기로 전한다. 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-nurhaci.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 모두 중국어 위키문헌에 공개된 원문이고, 뜻을 줄여 옮겼다. 실록은 이긴 쪽이 적은 책이라 적의 수가 부풀었을 수 있다.
export const J = record.bind(null, '태조무황제실록');
export const Q = record.bind(null, '청사고 태조 본기');
export const L = (name) => record.bind(null, `청사고 ${name} 열전`);
export const M = (name) => record.bind(null, `명사 ${name} 열전`);
export const X = adapted;
export const G = guideBy('nurhaci');
export const by = guideBy;

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const FIRST = 'eidu anfiyanggu murhaci surgaci gongzhenglu ginsengHealer';
export const SECOND = 'eidu anfiyanggu orgoni loko murhaci surgaci gongzhenglu ginsengHealer';
export const FIVE = 'eidu fiongdon hohori hurhan anfiyanggu orgoni loko murhaci surgaci gongzhenglu ginsengHealer';
export const NINE = 'eidu fiongdon hohori hurhan anfiyanggu yanggurli cuyen surgaci murhaci erdeni ginsengHealer';
export const SONS = 'daisan amin fiongdon hohori hurhan eidu anfiyanggu yanggurli hongtaiji erdeni ginsengHealer';
export const BANNERS = 'daisan amin manggultai hongtaiji eidu fiongdon hohori hurhan anfiyanggu yanggurli erdeni ginsengHealer';
export const LIAO = 'daisan amin manggultai hongtaiji hohori hurhan anfiyanggu yanggurli liyongfang fanwencheng ginsengHealer';
export const LAST = 'daisan amin manggultai hongtaiji yanggurli liyongfang unege yotoM fanwencheng ginsengHealer';

const NAMES = { jurchen: '여진', daming: '명나라', mongol: '몽골' };
const WORDS = { cannon: '포대', musket: '총병' };
export const fight = (title, side, map, { name = NAMES[side], names, ...data }) => open(title, side, map, { mine: 'manju', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, ...data });
// 나라를 세운 뒤의 싸움. 우리 편을 후금이라고 부른다
export const war = (title, side, map, data) => fight(title, side, map, { us: '후금', ...data });
