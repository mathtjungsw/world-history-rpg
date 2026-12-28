import { adapted, guideBy, record } from '../lines.js';
import { commentary, disputed } from '../../stories/lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 이존욱 편의 전투를 짧게 적는 도구. 후당 장종 이존욱이 몸소 싸우거나 현장에서 이끈 싸움만 담는다.
// 싸움의 차례는 『구오대사』 장종기를 따르고, 『자치통감』과 『신오대사』, 장수들의 열전으로 견준다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-licunxu.js)에서 정한다.
export { come, startle, weaken };

export const J = record.bind(null, '구오대사 장종기');
export const V = (book) => record.bind(null, `구오대사 ${book}`);
export const N = (book) => record.bind(null, `신오대사 ${book}`);
export const T = record.bind(null, '자치통감');
export const C = commentary;
export const I = disputed;
export const X = adapted;
export const G = guideBy('licunxu');

// 때마다 함께 고를 수 있는 장수. 그 무렵 이존욱을 따라간 사람과, 게임을 위해 지은 다섯 사람만 넣는다.
export const FOG = 'siyuanLX cunshenLX cunzhangLX shijiantangLX healerLX clapLX hawkLX smithLX';
export const PLAIN = 'zhoudeweiLX siyuanLX cunzhangLX shijiantangLX chengyeLX anjinquanLX healerLX clapLX hawkLX smithLX';
export const GATE = 'zhoudeweiLX jianjiLX shijiantangLX anjinquanLX healerLX clapLX hawkLX smithLX';
export const PASS = 'jianjiLX cunzhangLX healerLX clapLX hawkLX smithLX ferryLX';
export const YAN = 'siyuanLX xingqinLX jianjiLX anjinquanLX healerLX clapLX hawkLX smithLX';
export const SCOUT = 'xingqinLX shijiantangLX jianjiLX healerLX clapLX hawkLX';
export const RELIEF = 'siyuanLX luqiLX xingqinLX shijiantangLX healerLX clapLX hawkLX';
export const RING = 'cunshenLX luqiLX xingqinLX jianjiLX shijiantangLX jingtangLX healerLX clapLX hawkLX smithLX ferryLX';
export const RIVER = 'siyuanLX yanbaoLX cunshenLX luqiLX xingqinLX jingtangLX healerLX clapLX hawkLX smithLX ferryLX';
export const HILL = 'yanbaoLX sizhaoLX cunshenLX congkeLX luqiLX xingqinLX healerLX clapLX hawkLX smithLX ferryLX';
export const BOATS = 'cunshenLX siyuanLX luqiLX xingqinLX congkeLX chongtaoLX healerLX clapLX hawkLX smithLX ferryLX';
export const NORTH = 'cunshenLX congkeLX jingtangLX luqiLX xingqinLX chongtaoLX healerLX clapLX hawkLX smithLX ferryLX';
export const SIEGE = 'yanbaoLX cunjinLX luqiLX xingqinLX chongtaoLX healerLX clapLX hawkLX smithLX ferryLX';
export const SNOW = 'luqiLX xingqinLX chongtaoLX healerLX clapLX hawkLX smithLX ferryLX';
export const DITCH = 'luqiLX xingqinLX fuxiLX yanqingLX healerLX clapLX hawkLX smithLX ferryLX';
export const DASH = 'siyuanLX yanxiaoLX congkeLX xingqinLX chongtaoLX yanqingLX healerLX clapLX hawkLX smithLX ferryLX';
export const PALACE = 'fujinLX quanbinLX healerLX clapLX hawkLX smithLX ferryLX';

const MEN = {
  houliang: { infantry: '양나라 보병', spear: '양나라 창병', archer: '양나라 궁병', cavalry: '양나라 기병' },
  dayan: { infantry: '연나라 보병', spear: '연나라 창병', archer: '연나라 궁병', cavalry: '연나라 기병' },
  khitan: { infantry: '거란 보병', spear: '거란 창병', archer: '거란 활잡이', cavalry: '거란 기병', horsearcher: '거란 궁기병' },
};
export const fight = (title, side, map, { name, men, names, choose, ...data }) =>
  open(title, side, map, { mine: 'hedong', name, names: { ...MEN[men ?? side], ...names }, choose, ...data });
