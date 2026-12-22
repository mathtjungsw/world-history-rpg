import { adapted, guideBy, record } from '../lines.js';

// 해하의 포위를 뚫고 남쪽으로 빠져나가는 전투. 밤에 800여 기로 뚫고 나간 일과 뒤쫓은 관영은 『사기』 항우본기를 따른다.
// 날이 밝아서야 한군이 알았다는 기록을 첫 턴에 적이 쉬는 것으로 옮겼다. 맵과 배치, 턴, 함께 나간 장수는 게임용 각색이다.
const guide = guideBy('jibu');
const ring = ['hanxin', 'kong', 'fei', 'han-infantry-1', 'han-infantry-2', 'han-infantry-3', 'han-archer-1', 'han-archer-2'];

export const gaixia = {
  title: '해하 탈출',
  victory: { title: '탈출 성공', verb: '탈출' },
  goal: '목표: 항우가 남쪽 끝 노란 칸으로 탈출 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmf...f...f..mm',
    'mf...c.cc....fm',
    '....c...c......',
    '..f.c.....f....',
    '....cc.cc...f..',
    '...............',
    '.f...f...f.....',
    'rrrr.rrrrr.rrrr',
    '..f....f.....f.',
    'm.....f....f..m',
    'mm...........mm',
    'mmmf.......fmmm',
  ],
  sides: ['chu', 'han'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 6, y: 2, level: 9 },
    { officer: 'jibu', side: 'chu', x: 6, y: 3, level: 7 },
    { id: 'chu-cavalry-1', name: '강동 기병', officer: 'soldierCavalry', side: 'chu', x: 5, y: 3, level: 7 },
    { id: 'chu-cavalry-2', name: '강동 기병', officer: 'soldierCavalry', side: 'chu', x: 7, y: 3, level: 7 },
    { officer: 'hanxin', side: 'han', x: 7, y: 9, level: 6, ai: 'hold' },
    { officer: 'guanying', side: 'han', x: 12, y: 3, level: 6, ai: 'hold' },
    { id: 'kong', name: '공장군', officer: 'soldierInfantry', side: 'han', x: 4, y: 7, level: 5, troops: 1200, ai: 'hold' },
    { id: 'fei', name: '비장군', officer: 'soldierInfantry', side: 'han', x: 10, y: 7, level: 5, troops: 1200, ai: 'hold' },
    { id: 'han-infantry-1', officer: 'soldierInfantry', side: 'han', x: 4, y: 8, level: 5, ai: 'hold' },
    { id: 'han-infantry-2', officer: 'soldierInfantry', side: 'han', x: 10, y: 8, level: 5, ai: 'hold' },
    { id: 'han-infantry-3', officer: 'soldierInfantry', side: 'han', x: 2, y: 4, level: 5, ai: 'hold' },
    { id: 'han-archer-1', officer: 'soldierArcher', side: 'han', x: 6, y: 8, level: 5, ai: 'hold' },
    { id: 'han-archer-2', officer: 'soldierArcher', side: 'han', x: 8, y: 8, level: 5, ai: 'hold' },
    { id: 'han-cavalry-1', officer: 'soldierCavalry', side: 'han', x: 12, y: 2, level: 6, ai: 'hold' },
    { id: 'han-cavalry-2', officer: 'soldierCavalry', side: 'han', x: 13, y: 4, level: 6, ai: 'hold' },
  ],
  muster: {
    size: [4, 5],
    level: 7,
    spots: [[7, 2], [5, 2], [6, 1]],
    choose: ['huanchu', 'zhonglimo', 'xiangzhuang', 'dinggong'].map((officer) => ({ officer })),
  },
  win: [{ type: 'reach', unit: 'xiangyu', cells: [[4, 11], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11]] }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }],
  bonus: [{ type: 'survive', side: 'chu', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'han' }],
      talk: [
        record('항우본기', null, '항우는 말에 올랐다. 휘하의 장사 가운데 말을 타고 따르는 사람이 800여 명이었다. 그날 밤 포위를 뚫고 남쪽으로 달렸다.'),
        guide('어둠 속이라 적은 이번 차례에 우리를 알아채지 못합니다. 대왕께서 남쪽 끝의 노란 칸에 이르시면 빠져나갈 수 있습니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: [...ring, 'guanying', 'han-cavalry-1', 'han-cavalry-2'], ai: 'advance' }],
      talk: [
        adapted('guanying', '항우가 빠져나간다! 기병은 나를 따르라. 놓치면 안 된다!'),
        guide('관영의 기병이 뒤쫓아 옵니다. 서두르십시오!'),
      ],
    },
  ],
  focus: 'xiangyu',
};
