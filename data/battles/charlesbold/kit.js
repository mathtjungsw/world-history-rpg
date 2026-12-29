import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 용담공 샤를 편의 전투를 짧게 적는 도구. 그가 직접 싸우거나 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/charlesbold.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 라 마르슈는 끝까지 곁에 있던 신하이고, 코민은 1472년에 프랑스 왕에게로 옮긴 사람이다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-charlesbold.js)에서 정한다.
export { come, startle, weaken };
export const M = record.bind(null, '라 마르슈의 회고록');
export const P = record.bind(null, '코민의 회고록');
export const H = record.bind(null, '애냉의 회고록');
export const R = record.bind(null, '장 드 루아의 일지');
export const D = record.bind(null, '밀라노 대사들의 급보');
export const K = record.bind(null, '커크의 용담공 샤를사');
export const X = adapted;
export const G = guideBy('charlesbold');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const GHENT = 'marcheCT nurseCT jacquesCT antoineCT auxyCT bowCT scribeCT pikeCT';
export const GAVERE = 'antoineCT nurseCT marcheCT auxyCT bowCT scribeCT pikeCT';
export const WEAL = 'antoineCT nurseCT saintpolCT marcheCT crevecoeurCT contayCT baudouinCT bowCT geraudCT commynesCT pikeCT scribeCT';
export const PARIS = 'antoineCT nurseCT saintpolCT marcheCT crevecoeurCT cooperCT contayCT baudouinCT bowCT geraudCT commynesCT pikeCT scribeCT';
export const MEUSE = 'antoineCT nurseCT bievresCT marcheCT contayCT crevecoeurCT baudouinCT bowCT geraudCT cooperCT commynesCT pikeCT scribeCT';
export const LIEGE = 'antoineCT nurseCT bievresCT jossetCT marcheCT crevecoeurCT baudouinCT bowCT geraudCT cooperCT commynesCT pikeCT scribeCT';
export const SOMME = 'antoineCT nurseCT crevecoeurCT jossetCT bievresCT chimayCT marcheCT quingeyCT bowCT geraudCT cooperCT commynesCT pikeCT scribeCT';
export const GELRE = 'antoineCT mateuCT bievresCT jossetCT chimayCT marcheCT quingeyCT bowCT geraudCT cooperCT pikeCT scribeCT nurseCT';
export const NEUSS = 'galeottoCT mateuCT campobassoCT jossetCT bievresCT chimayCT marcheCT middletonCT quingeyCT bowCT geraudCT cooperCT pikeCT scribeCT nurseCT';
export const LORRAINE = 'galeottoCT mateuCT campobassoCT chateauguyonCT antoineCT jossetCT bievresCT chimayCT marcheCT rosimbosCT middletonCT quingeyCT bowCT geraudCT cooperCT pikeCT scribeCT nurseCT';
export const ALPS = 'chateauguyonCT mateuCT antoineCT rosimbosCT romontCT jossetCT galeottoCT middletonCT quingeyCT bowCT geraudCT cooperCT pikeCT scribeCT nurseCT';
export const MORAT = 'romontCT mateuCT antoineCT rosimbosCT jossetCT galeottoCT middletonCT quingeyCT bowCT geraudCT cooperCT pikeCT scribeCT nurseCT';
export const NANCY = 'galeottoCT mateuCT campobassoCT bievresCT jossetCT chimayCT engelbertCT antoineCT marcheCT bowCT geraudCT cooperCT pikeCT scribeCT nurseCT';
export const LAST = 'galeottoCT mateuCT bievresCT jossetCT chimayCT engelbertCT antoineCT marcheCT bowCT geraudCT cooperCT pikeCT scribeCT nurseCT';
const NAMES = { ghent: '헨트', louisxi: '프랑스', liege: '리에주', gelre: '네이메헌', rheinland: '노이스', lorraine: '로렌', swiss: '스위스' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '장창병', archer: '궁병', cavalry: '기병', cannon: '대포' };
  return open(title, side, map, { mine: 'toison', us: '부르고뉴군', build: 'west', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
