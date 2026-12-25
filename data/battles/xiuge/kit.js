import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 야율휴가 편의 전투를 짧게 적는 도구. 휴가가 그 자리에서 싸우거나 이끈 싸움만 담는다. 와교관의 야습, 고안성과 역주의 함락, 야율사진의 산 뒤 싸움처럼 다른 장수나 황제가 맡은 싸움은 이야기로만 전한다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-xiuge.js)에서 정한다.
export { come, startle, weaken };

// 대사의 출처. 『요사』와 『송사』는 원나라 때, 『속자치통감장편』은 남송의 이도가 엮었다. 뜻을 줄여 옮겼다.
export const S = record.bind(null, '요사 야율휴가 열전');
export const T = record.bind(null, '요사 경종 본기');
export const U = record.bind(null, '요사 성종 본기');
export const L = (name) => record.bind(null, `요사 ${name} 열전`);
export const C = record.bind(null, '속자치통감장편');
export const R = (name) => record.bind(null, `송사 ${name} 열전`);
export const X = adapted;
export const G = guideBy('xiuge');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const STEPPE = 'yelvxianshi xiaotaogu yelvxidi yelvshanbu cartDriver woodcutterYan shamanLiao';
export const YOU = 'xiaoganBei handerang yelvsha xiaotaogu yelvmozhi yelvxuegu yelvshanbu cartDriver yanjingHealer';
export const SOUTH = 'xiezhen xiaoganBei handerang yelvsha yelvmozhi yelvxuegu xiaotaogu yelvshanbu cartDriver yanjingHealer';
export const GUARD = 'chouning punuling pode yelvxuegu sobaeap gaobaXg gaoshiXg cartDriver woodcutterYan yanjingHealer';
export const RELIEF = 'talin chouning punuling puling pode yelvmozhi sobaeap sosonnyeong gaobaXg gaoshiXg cartDriver yanjingHealer';
export const WINTER = 'talin sobaeap chouning sosonnyeong puling pode gaobaXg gaoshiXg handerang yanjingHealer';
export const LAST = 'sobaeap talin chouning gaobaXg gaoshiXg pode sosonnyeong cartDriver woodcutterYan yanjingHealer';

const NAMES = { wugu: '오고부', dasong: '송나라' };
export const fight = (title, side, map, { name = NAMES[side], ...data }) => open(title, side, map, { mine: 'khitan', us: '요나라', name, ...data });
