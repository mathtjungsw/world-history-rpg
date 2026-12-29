import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 아흐마드 샤 두라니 편의 전투를 짧게 적는 도구. 그가 그 자리에서 지휘했다고 적힌 싸움만 담는다. 참전 근거는 docs/ahmadshah.md에 정리했다.
// A는 여러 말의 기록을 모아 20세기에 엮은 전기, M은 무굴의 마지막을 다룬 역사책, P는 파니파트를 눈으로 본 서기의 글, N은 1765년 원정을 따라간 시인의 책이다. 줄마다 뜻을 줄여 옮겼다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-ahmadshah.js)에서 정한다.
export { come, startle, weaken };
export const A = record.bind(null, '간다 싱의 아흐마드 샤 두라니 전기');
export const M = record.bind(null, '사르카르의 무굴 제국의 몰락');
export const P = record.bind(null, '카시 라지의 파니파트 목격담');
export const N = record.bind(null, '누르 무함마드의 장나마');
export const X = adapted;
export const G = guideBy('ahmadshah');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const CAMP = 'jahanAH shahwaliAH azizAH khushalAH hadiAH gulAH pasandAH barkhurdarAH';
export const FIRST = 'jahanAH shahwaliAH zamanAH pasandAH azizAH khushalAH barkhurdarAH samadAH hadiAH gulAH';
export const WEST = 'jahanAH shahwaliAH nasirAH pasandAH zamanAH ustadAH barkhurdarAH darweshAH azizAH khushalAH hadiAH gulAH';
export const RAVI = 'jahanAH shahwaliAH abdullahAH zamanAH pasandAH ustadAH barkhurdarAH samadAH azizAH khushalAH hadiAH gulAH';
export const NORTH = 'shahwaliAH najibAH pasandAH barkhurdarAH rahmatAH dundiAH samadAH zamanAH ustadAH azizAH khushalAH hadiAH gulAH';
export const PLAIN = 'najibAH barkhurdarAH pasandAH rahmatAH shujaAH dundiAH bangashAH ataiAH zamanAH ustadAH azizAH khushalAH hadiAH gulAH yaqutAH';
export const LATE = 'jahanAH shahwaliAH nasirAH anzalaAH barkhurdarAH zamanAH ustadAH azizAH khushalAH hadiAH gulAH yaqutAH';
const NAMES = { afshar: '페르시아', mughal: '무굴', khurasan: '후라산', jat: '자트', baloch: '발루치', maratha: '마라타', misl: '시크' };
const WORDS = { infantry: '보병', spear: '창병', archer: '궁병', musket: '총병', cannon: '포병', cavalry: '기병', horsearcher: '궁기병', elephant: '코끼리' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'durrani', us: '아흐마드군', build: 'islam', region: 'india', name, names: { ...Object.fromEntries(Object.entries(WORDS).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
