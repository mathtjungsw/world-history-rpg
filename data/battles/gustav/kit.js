import { adapted, guideBy, record } from '../lines.js';
import { fight as open } from '../gyeonhwon/kit.js';
import { come, startle, weaken } from '../army.js';

// 구스타브 아돌프 편의 전투를 짧게 적는 도구. 왕이 몸소 싸우거나 이끈 싸움만 담는다.
// 싸움의 차례와 장면은 플레처, 도지, 스티븐스, 하트, 홀링스가 쓴 전기와 먼로의 참전 기록을 따르고, 줄마다 어느 책인지 밝힌다.
// 맵과 배치, 병력, 턴, 고를 수 있는 장수의 구성은 게임용 각색이고, 레벨은 순서표(scenario-gustav.js)에서 정한다. 날짜는 스웨덴이 쓰던 옛 달력이다.
export { come, startle, weaken };

// 대사의 출처. 뜻을 줄여 옮겼다.
export const F = record.bind(null, '플레처');
export const D = record.bind(null, '도지');
export const S = record.bind(null, '스티븐스');
export const H = record.bind(null, '하트');
export const O = record.bind(null, '홀링스');
export const M = record.bind(null, '먼로');
export const X = adapted;
export const G = guideBy('gustav');

// 때마다 함께 고를 수 있는 장수. 앞에서부터 추천한다.
export const YOUTH = 'wrangelGA axelGA larssonGA medicGA gyllenGA dalaGA gunnerGA skytteGA';
export const NARVA = 'evertGA jakobGA wrangelGA axelGA medicGA larssonGA gunnerGA dalaGA gyllenGA skytteGA';
export const BALTIC = 'jakobGA hornGA wrangelGA axelGA medicGA banerGA torstenGA thurnGA dalaGA larssonGA stalhanGA gyllenGA';
export const GERMANY = 'banerGA hornGA torstenGA hepburnGA medicGA sadlerGA monroGA rheinGA stalhanGA knypGA leslieGA tottGA fabriciusGA baudissinGA';
export const LION = 'hornGA banerGA torstenGA bernardGA medicGA sadlerGA hepburnGA stalhanGA lillieGA monroGA nilsGA fabriciusGA rheinGA leslieGA';
export const LAST = 'bernardGA banerGA torstenGA nilsGA medicGA axelGA hepburnGA stalhanGA knypGA monroGA taupadelGA fabriciusGA';
export const MIST = 'stalhanGA nilsGA knypGA medicGA sadlerGA gunnerGA larssonGA taupadelGA dalaGA fabriciusGA'; // 호른은 라인강에 있었고, 바네르는 다쳤고, 토르스텐손은 갇혀 있었다

const NAMES = { oldenburg: '덴마크', muscovy: '러시아', rzecz: '폴란드', ferdinand: '황제군', liga: '가톨릭 동맹', tercio: '에스파냐' };
export const fight = (title, side, map, { name = NAMES[side], choose, names, ...data }) => {
  const must = data.me.map(([id]) => id);
  return open(title, side, map, { mine: 'vasa', build: 'west', name, names: { musket: `${name} 총병`, spear: `${name} 창병`, cannon: `${name} 포대`, ...names }, choose: choose.split(' ').filter((id) => !must.includes(id)).join(' '), ...data });
};
