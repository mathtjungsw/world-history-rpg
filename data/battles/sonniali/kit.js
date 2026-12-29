import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 손니 알리 편의 전투를 짧게 적는 도구. 알리가 직접 싸우거나 이끌었다고 적힌 싸움만 담는다. 참전 근거는 docs/sonniali.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 두 책은 모두 그에게 쫓긴 팀북투 학자들의 뒷사람이 썼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-sonniali.js)에서 정한다.
export { come, startle, weaken };
export const T = record.bind(null, '타리크 앗수단');
export const F = record.bind(null, '타리크 알파타시');
export const H = record.bind(null, '유네스코 아프리카사');
export const X = adapted;
export const G = guideBy('sonniali');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'askiaSN sorkoSN zimaSN baghnaSN umarSN afnunSN hunterSN usmanSN drumSN bakarSN';
export const MIDDLE = 'askiaSN sorkoSN zimaSN afnunSN mukhtarSN ibrahimSN umarSN wankiSN hunterSN usmanSN drumSN bakarSN';
export const RIVER = 'bakarSN askiaSN zimaSN sorkoSN wankiSN afnunSN ibrahimSN mukhtarSN umarSN hunterSN usmanSN drumSN';
export const LATE = 'askiaSN baruSN zimaSN dirmaSN afnunSN ibrahimSN mukhtarSN sorkoSN umarSN wankiSN hunterSN usmanSN drumSN bakarSN';
export const LAST = 'dirmaSN zimaSN afnunSN ibrahimSN sorkoSN umarSN wankiSN hunterSN usmanSN drumSN bakarSN';
const NAMES = { mossi: '모시', dogon: '툰디', jenne: '젠네', tuareg: '투아레그', fula: '풀라니', mali: '말리', diaghan: '바이단', hillfolk: '비스마', kita: '실라' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'songhai', us: '송가이군', build: 'mud', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
