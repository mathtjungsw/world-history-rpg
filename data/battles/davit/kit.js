import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';
// 다비트 4세 편의 전투를 짧게 적는 도구. 왕이 직접 나섰다고 적힌 싸움만 담는다. 참전 근거는 docs/davit.md에 정리했다.
// D는 왕을 곁에서 본 이름 모를 사람이 쓴 『왕 중의 왕 다비트의 전기』다. 왕을 몹시 떠받드는 책이라 적의 수와 이긴 이야기는 가려 읽어야 한다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-davit.js)에서 정한다.
export { come, startle, weaken };
export const D = record.bind(null, '다비트의 전기');
export const A = record.bind(null, '이븐 알아시르');
export const W = record.bind(null, '안티오키아의 발터');
export const M = record.bind(null, '에데사의 마테오스');
export const X = adapted;
export const G = guideBy('davit');
// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다. 그 싸움에 이름이 적히지 않은 사람의 동행은 각색이다.
export const FIRST = 'nikaDT gogaDT makaDT tsotneDT giorgiDT kakhaDT';
export const HERET = 'arishianDT baramDT kavtarDT nikaDT gogaDT tsotneDT makaDT giorgiDT';
export const NIGHT = 'teodoreDT ivaneDT abuletiDT nikaDT gogaDT tsotneDT makaDT arishianDT';
export const TAO = 'beshkenDT teodoreDT ivaneDT abuletiDT nikaDT gogaDT tsotneDT makaDT baramDT';
export const SOMKH = 'teodoreDT ivaneDT abuletiDT demetreDT giorgiDT nikaDT gogaDT vacheDT makaDT';
export const RIDERS = 'atrakDT brotherDT demetreDT ivaneDT abuletiDT nikaDT vacheDT simonDT makaDT teodoreDT';
export const GREAT = 'atrakDT brotherDT demetreDT ivaneDT abuletiDT frankDT ossDT teodoreDT nikaDT simonDT arsenDT gogaDT';
export const LATE = 'demetreDT atrakDT brotherDT ivaneDT abuletiDT simonDT ossDT vacheDT nikaDT arsenDT makaDT gogaDT';
const NAMES = { kakheti: '카헤티', turkmen: '투르크', ganja: '간자', tiflis: '트빌리시', shirvan: '시르반', darband: '데르벤트', ilghazi: '일가지군' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  const words = { infantry: '보병', spear: '창병', archer: '궁병', cavalry: '기병', horsearcher: '궁기병' };
  return open(title, side, map, { mine: 'georgia', us: '조지아군', build: side === 'kakheti' ? 'west' : 'islam', name, names: { ...Object.fromEntries(Object.entries(words).map(([type, word]) => [type, `${name} ${word}`])), ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
