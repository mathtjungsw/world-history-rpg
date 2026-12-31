import { corps, corpsOf } from './corps.js';
import { TYPES } from './rules.js';
import { officers } from '../../data/officers.js';

// 전투 중 병종과 저장값은 그대로 두고 출전 레벨을 읽어 표시한다.
export const levels = [1, 20, 50];
export const paths = {
  shield: ['방패병', '중장방패병', '근위방패병'],
  mountain: ['산악병', '숙련산악병', '정예산악병'],
  infantry: ['보병', '중보병', '근위보병'],
  spear: ['창병', '장창병', '정예창병'],
  cavalry: ['기병', '숙련기병', '정예기병'],
  archer: ['궁병', '숙련궁병', '명궁병'],
  strategist: ['책략가', '군사', '대군사'],
  healer: ['치료사', '의원', '명의'],
  horsearcher: ['궁기병', '숙련궁기병', '정예궁기병'],
  musket: ['총병', '숙련총병', '정예총병'],
  cannon: ['포병', '숙련포병', '정예포병'],
  elephant: ['코끼리', '숙련 코끼리', '정예 코끼리'],
  chariot: ['전차', '중전차', '정예전차'],
};
export const personal = {};

export function checkPath(names, gates = levels) {
  if (!Array.isArray(names) || names.length !== 3 || new Set(names).size !== 3 ||
      !Array.isArray(gates) || gates.length !== 3 || gates[0] !== 1) return false;
  return [0,1,2].every(i => typeof names[i] === 'string' && names[i].trim() &&
    Number.isInteger(gates[i]) && (!i || gates[i] > gates[i-1]));
}

export const baseType = unit => officers[unit.officer]?.type ?? unit.type;

function pathOf(unit) {
  const base = baseType(unit);
  return corpsOf(unit)?.names ?? corps[unit.landCorps]?.names ?? personal[unit.officer] ?? paths[base];
}

const rankAt = level => levels.findLastIndex(l => level >= l);

export function promotion(unit) {
  if (!unit.general) return null;
  const base = baseType(unit);
  const names = pathOf(unit);
  if (!names) return null;
  const rank = rankAt(unit.level);
  if (rank < 0) return null;
  const name = names[rank];
  const next = names[rank+1];
  const ship = unit.afloat && unit.type !== base;
  const note = next ? '레벨 ' + levels[rank+1] + ' → ' + next + ' · ' + (levels[rank+1]-unit.level) + '레벨 남음' : '최종 승급';
  return {
    rank, name, names,
    route: names.map((n,i) => n + ' (' + levels[i] + ')').join(' → '),
    label: ship ? TYPES[unit.type].name + (rank ? ' · ' + rank + '차' : '') : name,
    note, detail: ship ? name + ' · ' + note : note,
  };
}

export function classNameOf(unit) {
  const label = promotion(unit)?.label ?? corpsOf(unit)?.name ?? TYPES[unit.type]?.name;
  if (unit.afloat || corpsOf(unit)) return label;
  const regional = unit.side === 'rome' && unit.type === 'infantry' ? '군단병'
    : unit.side === 'macedon' && unit.type === 'spear' ? '팔랑크스' : '';
  return regional ? regional + ' · ' + label : label;
}
export function advances(unit, from) {
  const path = promotion(unit);
  return path ? path.names.filter((_,i) => i && levels[i] > from && levels[i] <= unit.level) : [];
}

// 장수 왼쪽의 은색·금색 계급장. 25%에서도 계단 모양과 줄 수를 유지한다.
export function drawRank(ctx, x, y, tile, unit, layout, nameHeight=0) {
  if (!unit.general || unit.level < levels[1]) return;
  if (!pathOf(unit)) return;
  const rank = rankAt(unit.level);
  const pattern = rank === 2
    ? ['..###..','.##*##.','##*+*##','#*###*#','###+###','.##*##.','##*+*##','#*###*#','##...##']
    : ['..###..','.##*##.','##*+*##','#*###*#','##...##'];
  // 긴 이름과 레벨 사이가 좁으면 병력 막대 바로 위로 계급장을 옮긴다.
  const beside = layout && nameHeight+pattern.length>layout.top;
  const bottom = beside ? Math.floor(tile*.87) : (layout?.top ?? tile);
  const p = Math.max(1, Math.floor(Math.min(tile/28,(bottom-nameHeight)/pattern.length)));
  const left = Math.round(x + (beside ? layout.barStart : tile*.06));
  const top = Math.round(y)+Math.min(Math.max(nameHeight,Math.floor(tile*.49)),bottom-pattern.length*p);
  const colors = {'#':'#171825','*':rank===2?'#ffbe32':'#b8e6ff','+':'#fffbe4'};
  pattern.forEach((row,j) => {
    for (let i=0;i<row.length;i++) if (row[i] !== '.') {
      ctx.fillStyle = colors[row[i]];
      ctx.fillRect(left+i*p, top+j*p, p, p);
    }
  });
}
