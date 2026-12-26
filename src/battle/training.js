import { corps } from './corps.js';
import { TYPES } from './rules.js';

export const recruits = ['infantry', 'shield', 'mountain'];
export const trainingOfficers = Object.fromEntries([...recruits, 'archer', 'cavalry'].map(type =>
  ['drill-' + type, { name: TYPES[type].name, type, level: 1, troops: 1000, attack: 100, defense: 100, intellect: 50, tactics: {} }]));

export const groups = [
  ['기본',recruits], ['공통',['light','heavy','bow','cross','javelin','siege']],
  ['삼국·한국',['tiger','white','gaema','flower','rocket']],
  ['동아시아',['keshig','samurai']], ['유럽',['legion','phalanx','english','guard']],
  ['서남·남아시아',['immortal','janissary','tusk']],
];
for (const c of Object.values(corps)) {
  trainingOfficers['drill-'+c.id] = { ...trainingOfficers['drill-infantry'], name:c.name, type:c.type, corps:c.id };
}

export const exercises = [
  {
    title: '길목 방어', goal: '궁병의 사격을 3턴 버티세요.',
    rows: ['mmssssff','ffssssmf','ss.s.sff','mfssssfm','ffssssmm'],
    enemy: 'archer', start: 2, foe: 4, limit: 3, win: { type: 'after', turn: 3 },
  },
  {
    title: '산길 돌파', goal: '3턴 안에 동쪽 성에 도착하세요.',
    rows: ['fffmmmfff','sssssssss','..fmfmfc.','sssssssss','mmmfffmmm'],
    start: 1, limit: 3, win: { type: 'reach', unit: 'lead', cells: [[7,2]] },
  },
  {
    title: '평지 대결', goal: '6턴 안에 적 기병을 격파하세요.',
    rows: ['ff......f','.........','.........','.........','f......ff'],
    enemy: 'cavalry', start: 1, foe: 7, limit: 6, win: { type: 'rout', side: 'chu' },
  },
];

export const stages = [...exercises, {
  title:'성 공략', goal:'8턴 안에 성을 지키는 궁병을 격파하세요.',
  rows:['fff...fff','...m.m...','.......c.','...m.m...','fff...fff'],
  enemy:'archer', start:1, foe:7, limit:8, win:{type:'rout',side:'chu'},
}];

export function trainingBattle(stage, type) {
  const { title, goal, rows, start, enemy, foe, win, limit } = stage;
  const units = [{ id: 'lead', officer: 'drill-' + type, side: 'han', x: start, y: 2 }];
  if (enemy) units.push({ id: 'foe', officer: 'drill-' + enemy, side: 'chu', x: foe, y: 2, ai: enemy === 'archer' ? 'guard' : 'advance' });
  const lose = [{ type: 'defeat', unit: 'lead' }];
  if (win.type !== 'after') lose.push({ type: 'after', turn: limit });
  return {
    training: true, title, goal, rows, units, limit, focus: 'lead',
    sides: ['han','chu'], sideNames: { han: '청군', chu: '홍군' },
    win: [win], lose, turns: [], bonus: [],
  };
}
