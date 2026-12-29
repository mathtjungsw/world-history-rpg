import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 모용각 편의 전투를 짧게 적는 도구. 모용각이 직접 싸우거나 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/murongke.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 『진서』 재기와 『자치통감』은 모두 뒷날 사람이 쓴 책이고, 진 쪽의 말은 거의 남지 않았다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-murongke.js)에서 정한다.
export { come, startle, weaken };
export const J = record.bind(null, '진서');
export const Z = record.bind(null, '자치통감');
export const X = adapted;
export const G = guideBy('murongke');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'liupeiMK muyugenMK horseDocMK scoutMK smithMK fengyiMK yangwuMK huangfuzhenMK';
export const EAST = 'xianyuliangMK horseDocMK scoutMK smithMK muyugenMK murongjunMK yangwuMK huangfuzhenMK fengyiMK';
export const NORTH = 'murongchuiMK xianyuliangMK horseDocMK scoutMK smithMK muyugenMK gaokaiMK fengyiMK yangwuMK murongjunMK';
export const PLAIN = 'xianyuliangMK jiajianMK horseDocMK muyugenMK smithMK scoutMK yuewanMK fengyiMK murongjunMK yangwuMK';
export const QI = 'jiajianMK xianyuliangMK horseDocMK smithMK yuewanMK scoutMK murongjunMK yangwuMK fuyanMK';
export const LATE = 'fuyanMK yuewanMK horseDocMK scoutMK smithMK murongjunMK murongchuiMK yangwuMK huangfuzhenMK';
const NAMES = { houzhao: '후조', yuwen: '우문부', goguryeo: '고구려', buyeo: '부여', ranwei: '염위', duankan: '단감', beifu: '동진' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'murong', us: '전연군', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
