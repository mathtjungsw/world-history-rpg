import { adapted, guideBy, record } from './lines.js';

// 팽성에서 탈출하는 전투. 큰 바람과 두 아이, 하후영의 구출은 『사기』 항우본기를 따르고,
// 맵과 배치, 병력, 턴, 탈출하는 칸은 게임용 각색이다.
const guide = guideBy('zhangliang');

export const pengcheng = {
  title: '팽성 탈출',
  victory: { title: '탈출 성공', verb: '탈출' },
  goal: '목표: 유방이 서쪽 끝 노란 칸으로 탈출 · 유방이 퇴각하면 패배 · 도전: 하후영이 두 아이 구출',
  rows: [
    'mmfmmmfmmmmfmmm',
    'mf...fm...fm..m',
    '..........f....',
    '....f.......f..',
    '..f....f.......',
    '......f.....f.c',
    '.f.......f...cc',
    '....f.......f.c',
    '..f....f.......',
    '....f.....f....',
    'rrrrrr.rrrrrrrr',
    'rrrrrrrrrrrrrrr',
  ],
  sides: ['han', 'chu'],
  units: [
    { officer: 'liubang', side: 'han', x: 11, y: 5, level: 13 },
    { officer: 'xiahouying', side: 'han', x: 11, y: 6, level: 13 },
    { officer: 'zhangliang', side: 'han', x: 12, y: 6, level: 13 },
    { officer: 'xiangyu', side: 'chu', x: 3, y: 5, level: 20 },
    { id: 'chu-cavalry-1', officer: 'soldierCavalry', side: 'chu', x: 7, y: 1, level: 16 },
    { id: 'chu-cavalry-2', officer: 'soldierCavalry', side: 'chu', x: 8, y: 9, level: 16 },
    { id: 'chu-infantry-1', officer: 'soldierInfantry', side: 'chu', x: 5, y: 4, level: 15 },
    { id: 'chu-infantry-2', officer: 'soldierInfantry', side: 'chu', x: 6, y: 7, level: 16 },
    { id: 'chu-archer', officer: 'soldierArcher', side: 'chu', x: 4, y: 6, level: 15 },
    { id: 'west-infantry-1', name: '길목을 지키는 보병', officer: 'soldierInfantry', side: 'chu', x: 0, y: 3, level: 15, ai: 'guard' },
    { id: 'west-archer', name: '길목을 지키는 궁병', officer: 'soldierArcher', side: 'chu', x: 0, y: 4, level: 15, ai: 'guard' },
    { id: 'west-infantry-2', name: '길목을 지키는 보병', officer: 'soldierInfantry', side: 'chu', x: 0, y: 5, level: 16, ai: 'guard' },
  ],
  pickups: [{
    id: 'children',
    x: 6,
    y: 9,
    by: 'xiahouying',
    label: '구출',
    text: '두 아이 (하후영이 이 칸에서 행동을 마치면 태움)',
    talk: [adapted('xiahouying', '두 분, 제 수레를 꼭 붙드십시오. 절대 놓지 않겠습니다!')],
  }],
  muster: {
    size: [4, 5],
    level: 13,
    spots: [[10, 4], [12, 7]],
    choose: ['guanying', 'caocan', 'chenping', 'luwan'].map((officer) => ({ officer })),
    suggest: ['guanying', 'luwan'],
  },
  win: [{ type: 'reach', unit: 'liubang', cells: [[0, 3], [0, 4], [0, 5]] }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'rescue', pickup: 'children', text: '두 아이 구출' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('적을 모두 이길 수는 없습니다. 대왕께서 서쪽 끝의 노란 칸에서 행동을 마치시면 빠져나갈 수 있습니다.'),
        guide('남쪽 강가에 대왕의 두 아이가 있습니다. 하후영이 그 칸에서 행동을 마치면 아이들을 태웁니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'confuse', side: 'chu' }],
      talk: [
        record('항우본기', null, '큰 바람이 서북쪽에서 일어나 나무를 꺾고 지붕을 날렸다. 모래와 돌이 날려 낮인데도 캄캄했고, 바람은 초나라 군대를 마주 덮쳤다.'),
        guide('초군은 이번에 반격하지 못하고 다음 차례도 쉽니다. 지금 서쪽으로 달리십시오!'),
      ],
    },
  ],
  focus: 'liubang',
};
