import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 셀레우코스 1세 편의 전투를 짧게 적는 도구. 셀레우코스가 몸소 싸우거나 현장에서 이끈 싸움만 담는다. 참전 근거는 docs/seleukos.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-seleukos.js)에서 정한다.
export { come, startle, weaken };

export const A = record.bind(null, '아리아노스');
export const D = record.bind(null, '디오도로스');
export const Y = record.bind(null, '폴리아이노스');
export const P = record.bind(null, '플루타르코스');
export const S = record.bind(null, '아피아노스');
export const J = record.bind(null, '유스티누스');
export const V = record.bind(null, '베번');
export const X = adapted;
export const G = guideBy('seleukos');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 무렵 셀레우코스 곁에 있었다고 볼 수 있는 때를 맞추고, 확인되지 않은 동행은 각색이다.
export const YOUTH = 'tauron antigenesSL koinos perdikkas ptolemaios lysimachos hephaistion krateros leonnatos';
export const SATRAP = 'menonSL zoilosSL belesSL berossosSL patroklesI kallipposSL amaktionSL';
export const FLEET = 'polykleitosSL menelaosSL menonSL zoilosSL belesSL kallipposSL myrmidonSL patroklesI';
export const RETURN = 'menonSL zoilosSL belesSL kallipposSL patroklesI polyarchosSL berossosSL amaktionSL';
export const EAST = 'patroklesI polyarchosSL menonSL zoilosSL belesSL berossosSL kallipposSL demodamasSL amaktionSL';
export const KING = 'antiochosP patroklesI hastiSL bactrianChief demodamasSL menonSL sibyrtios zoilosSL belesSL berossosSL polyarchosSL kallipposSL tiriSL';
export const LATE = 'lysiasSL patroklesI hastiSL tiriSL demodamasSL erasistratosSL amaktionSL bactrianChief apollonidesSL menonSL zoilosSL berossosSL';
export const LAST = 'malakonSL alexLySL keraunosSL hastiSL lysiasSL patroklesI erasistratosSL demodamasSL tiriSL amaktionSL bactrianChief apollonidesSL';
export const but = (list, ...ids) => list.split(' ').filter((id) => !ids.includes(id)).join(' ');

const NAMES = { india: '포로스', macedon: '마케도니아', greek: '섬 사람', carthage: '키티온', steppe: '박트리아', tribe: '산골 부족' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병', elephant: '코끼리 부대', chariot: '전차' };
  return open(title, side, map, { mine: 'seleucid', build: 'classic', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: but(choose, ...must), ...data });
};
