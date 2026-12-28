import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 탁발도 편의 전투를 짧게 적는 도구. 태무제 탁발도가 몸소 싸우거나 현장에서 이끈 싸움만 담는다.
// 싸움의 차례는 『위서』 세조기와 열전을 따르고, 남쪽과 싸운 일은 『송서』와 『자치통감』으로 견준다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-tuobatao.js)에서 정한다.
export { come, startle, weaken };

export const W = record.bind(null, '위서 세조기');
export const R = record.bind(null, '위서 유연전');
export const H = record.bind(null, '위서 혁련씨전');
export const V = (book) => record.bind(null, `위서 ${book}`);
export const S = record.bind(null, '송서 색로전');
export const T = record.bind(null, '자치통감');
export const C = commentary;
export const I = disputed;
export const X = adapted;
export const G = guideBy('tuobatao');

// 때마다 함께 고를 수 있는 장수. 그 무렵 탁발도를 따라간 사람과, 게임을 위해 지은 다섯 사람만 넣는다.
export const FRONTIER = 'tuobaqiTW healerTW heduoluoTW hunterTW groomTW';
export const FROST = 'heduoluoTW healerTW tuobaqiTW weijuanTW hunterTW groomTW haroTW';
export const WINDS = 'changsunhanTW healerTW cuihaoTW qiuduiTW eqing heduoluoTW doudaitianTW tuobajianTW hunterTW groomTW haroTW';
export const STEPPE = 'tuobaqiTW healerTW doudaitianTW heduoluoTW hunterTW groomTW haroTW';
export const PLATEAU = 'gubiTW healerTW doudaitianTW heduoluoTW hunterTW groomTW masonTW haroTW';
export const EAST = 'xijinTW healerTW tuobajianTW tuobapiTW doudaitianTW weijuanTW heduoluoTW hunterTW groomTW masonTW haroTW';
export const PATROL = 'yuanheTW healerTW yifuTW hunterTW groomTW haroTW';
export const WEST = 'cuihaoTW healerTW tuobajianTW tuobapiTW yifuTW heduoluoTW hunterTW groomTW masonTW haroTW';
export const DESERT = 'yuanheTW healerTW yifuTW chenjianTW hunterTW groomTW masonTW haroTW';
export const RIVER = 'yuanheTW healerTW yifuTW chenjianTW hunterTW groomTW masonTW haroTW';
export const SOUTH = 'yuanheTW healerTW yifuTW lixiaoboTW doudaitianTW chenjianTW hunterTW groomTW masonTW haroTW';

const MEN = {
  rouran: { infantry: '유연 도끼병', spear: '유연 창병', archer: '유연 활잡이', cavalry: '유연 기병', horsearcher: '유연 궁기병' },
  helian: { infantry: '하나라 보병', spear: '하나라 창병', archer: '하나라 궁병', cavalry: '하나라 기병', horsearcher: '하나라 궁기병' },
  yan: { infantry: '북연 보병', spear: '북연 창병', archer: '북연 궁병', cavalry: '북연 기병', horsearcher: '북연 궁기병' },
  tribe: { infantry: '산골의 칼잡이', spear: '산골의 창잡이', archer: '산골의 활잡이', cavalry: '산길의 기병' },
  juqu: { infantry: '북량 보병', spear: '북량 창병', archer: '북량 궁병', cavalry: '북량 기병', horsearcher: '북량 궁기병' },
  beifu: { infantry: '송나라 보병', spear: '송나라 창병', archer: '송나라 궁병', cavalry: '송나라 기병' },
};
export const fight = (title, side, map, { name, men, names, choose, ...data }) =>
  open(title, side, map, { mine: 'tuoba', name, names: { ...MEN[men ?? side], ...names }, choose, ...data });
