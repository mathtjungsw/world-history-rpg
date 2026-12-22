import { adapted, guideBy, record } from './lines.js';

// 해하 전투. 한신과 공장군, 비장군, 유방, 주발의 자리는 『사기』 고조본기를, 초나라 노래는 항우본기를 따른다.
// 맵과 병력, 턴은 게임용 각색이다. 기록에서 노래는 싸움에 진 뒤의 밤에 들린다.
const guide = guideBy('hanxin');
const guards = ['chu-infantry-1', 'chu-infantry-2', 'chu-infantry-3', 'chu-archer-1', 'chu-archer-2', 'chu-cavalry', 'chu-cavalry-2', 'chu-cavalry-3', 'chu-infantry-4'];

export const gaixia = {
  title: '해하 전투',
  goal: '목표: 항우 부대 격파 · 유방이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    'mmmfmmmmmmfmmmm',
    'mf....f....f..m',
    '......f........',
    '...f.......f...',
    '..........cc...',
    '.....f...c..c..',
    '.........c..c..',
    '...f......cc...',
    '.......f.......',
    '......f....f...',
    'mf.........f.fm',
    'mmmfmmmfmmmmfmm',
  ],
  sides: ['han', 'chu'],
  units: [
    { officer: 'hanxin', side: 'han', x: 4, y: 5 },
    { id: 'kong', name: '공장군', officer: 'soldierInfantry', side: 'han', x: 4, y: 3, level: 4, troops: 1200 },
    { id: 'fei', name: '비장군', officer: 'soldierInfantry', side: 'han', x: 4, y: 8, level: 4, troops: 1200 },
    { officer: 'liubang', side: 'han', x: 2, y: 5, level: 5 },
    { officer: 'zhoubo', side: 'han', x: 1, y: 6, level: 4 },
    { officer: 'xiangyu', side: 'chu', x: 11, y: 5, level: 8, ai: 'hold' },
    { id: 'chu-infantry-1', officer: 'soldierInfantry', side: 'chu', x: 8, y: 4, level: 4, ai: 'hold' },
    { id: 'chu-infantry-2', officer: 'soldierInfantry', side: 'chu', x: 8, y: 7, level: 4, ai: 'hold' },
    { id: 'chu-infantry-3', officer: 'soldierInfantry', side: 'chu', x: 9, y: 5, level: 4, ai: 'hold' },
    { id: 'chu-archer-1', officer: 'soldierArcher', side: 'chu', x: 10, y: 4, level: 4, ai: 'hold' },
    { id: 'chu-archer-2', officer: 'soldierArcher', side: 'chu', x: 10, y: 7, level: 4, ai: 'hold' },
    { id: 'chu-cavalry', officer: 'soldierCavalry', side: 'chu', x: 11, y: 6, level: 5, ai: 'hold' },
    { id: 'chu-cavalry-2', officer: 'soldierCavalry', side: 'chu', x: 10, y: 3, level: 5, ai: 'hold' },
    { id: 'chu-cavalry-3', officer: 'soldierCavalry', side: 'chu', x: 10, y: 8, level: 5, ai: 'hold' },
    { id: 'chu-infantry-4', officer: 'soldierInfantry', side: 'chu', x: 9, y: 6, level: 4, ai: 'hold' },
  ],
  muster: {
    size: [6, 8],
    level: 4,
    spots: [[2, 7], [2, 4], [3, 6], [1, 4], [1, 5]],
    choose: ['guanying', 'fankuai', 'xiahouying', 'zhangliang', 'chenping', 'lishang', 'luwan'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'xiangyu' }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'within', turn: 7, text: '7턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [guide('항우의 군대는 영채 안에서 버티고 있습니다. 성에 있는 적은 피해를 적게 받고 병력도 조금씩 회복합니다.')],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', side: 'chu', rate: 0.8 }],
      talk: [
        record('항우본기', null, '밤에 한나라 군대가 사방에서 부르는 초나라 노래가 들렸다.'),
        record('항우본기', 'xiangyu', '한나라가 벌써 초나라 땅을 다 얻었단 말인가? 어찌 초나라 사람이 이리도 많은가!'),
        guide('초군의 사기가 꺾여 공격력과 방어력이 떨어졌습니다. 지금 조여 들어가십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['xiangyu', ...guards], ai: 'advance' }],
      talk: [adapted('xiangyu', '여기서 기다리지 않겠다. 나를 따라 포위를 뚫어라!')],
    },
  ],
  focus: 'liubang',
};
