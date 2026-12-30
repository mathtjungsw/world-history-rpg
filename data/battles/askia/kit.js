import { adapted, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 아스키아 무함마드 편의 전투를 짧게 적는 도구. 본편과 완독 뒤 가상 재현을 함께 정의한다. 참전 근거는 docs/askia.md에 정리했다.
// 줄마다 어느 책의 이야기인지 밝히고, 모두 뜻을 줄여 옮겼다. 두 타리크는 모두 그를 좋게 본 팀북투 학자 집안에서 나왔다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-askia.js)에서 정한다.
export { come, startle, weaken };
export const T = record.bind(null, '타리크 앗수단');
export const F = record.bind(null, '타리크 알파타시');
export const H = record.bind(null, '유네스코 아프리카사');
export const X = adapted;
export const G = adapted.bind(null, 'askia');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const YOUNG = 'umarAM usmanAM cookAM alifulanAM sorkoAM hunterAM karayAM';
export const RISE = 'umarAM kuraAM salihAM alifulanAM cookAM hunterAM karayAM sorkoAM tulAM katiAM';
export const EMPIRE = 'umarAM alifulanAM cookAM kuraAM karayAM hunterAM kindaAM masonAM salihAM musaAM tulAM katiAM sorkoAM';
export const FAR = 'alifulanAM kuraAM cookAM karayAM musaAM hunterAM kindaAM salihAM dendiAM tulAM katiAM sorkoAM';
export const SONS = 'musaAM youbaboAM solimanAM umarAM alifulanAM cookAM hunterAM dendiAM salihAM karayAM katiAM';
export const EAST = 'dendiAM yahyaAM alifulanAM musaAM youbaboAM cookAM hunterAM solimanAM salihAM karayAM katiAM kindaAM';
const NAMES = { mossi: '모시', hillfolk: '칸키', baru: '손니 바루군', maga: '바카르 마가군', fula: '풀라니', tuareg: '투아레그', mali: '말리', borgu: '보르구', hausa: '카트시나', kebbi: '칸타군' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'songhai', us: '송가이군', build: 'mud', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
