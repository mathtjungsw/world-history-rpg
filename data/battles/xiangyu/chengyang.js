import { adapted, guideBy } from '../lines.js';

// 성양에서 제나라 왕 전영과 싸우는 전투. 겨울에 성양에서 맞붙어 전영이 진 일은 『사기』 항우본기를 따른다.
// 눈 덮인 땅과 맵, 배치, 다른 장수의 활약은 게임용 각색이다.
const guide = guideBy('longju');

export const chengyang = {
  title: '성양 전투',
  theme: 'snow',
  goal: '목표: 전영 격파 · 항우가 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    'mmf....f....m',
    'mf...m....f..',
    '....fm.......',
    '..f......cc..',
    '.........c.c.',
    '...m......c..',
    '...mf........',
    '.f......f....',
    '.....f...m..f',
    'mf.......mf.m',
  ],
  sides: ['chu', 'qi'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 1, y: 4, level: 5 },
    { officer: 'longju', side: 'chu', x: 1, y: 5, level: 3 },
    { id: 'chu-infantry', officer: 'soldierInfantry', side: 'chu', x: 2, y: 6, level: 4 },
    { id: 'chu-archer', officer: 'soldierArcher', side: 'chu', x: 1, y: 6, level: 4 },
    { officer: 'tianrong', side: 'qi', x: 11, y: 4, level: 4, ai: 'hold' },
    { id: 'qi-infantry-1', officer: 'soldierInfantry', side: 'qi', x: 7, y: 3, level: 3, ai: 'hold' },
    { id: 'qi-infantry-2', officer: 'soldierInfantry', side: 'qi', x: 7, y: 5, level: 2, ai: 'hold' },
    { id: 'qi-cavalry-1', officer: 'soldierCavalry', side: 'qi', x: 7, y: 0, level: 3, ai: 'hold' },
    { id: 'qi-archer-1', officer: 'soldierArcher', side: 'qi', x: 9, y: 4, level: 3, ai: 'hold' },
    { id: 'qi-archer-2', officer: 'soldierArcher', side: 'qi', x: 10, y: 5, level: 3, ai: 'hold' },
    { id: 'qi-infantry-3', officer: 'soldierInfantry', side: 'qi', x: 9, y: 3, level: 2, ai: 'hold' },
  ],
  muster: {
    size: [4, 5],
    level: 3,
    spots: [[2, 4], [2, 3], [0, 4]],
    choose: ['zhonglimo', 'jibu', 'fanzeng', 'huanchu', 'xiangzhuang', 'xiangbo'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'tianrong' }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }],
  bonus: [{ type: 'within', turn: 7, text: '7턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('제군은 앞에 보병을 세우고 뒤에 진을 쳤습니다. 북쪽과 남쪽에는 기병이 숨어 있습니다.'),
        guide('가운데의 산에는 기병이 오르지 못합니다. 그 옆을 끼고 싸우면 한꺼번에 에워싸이지 않습니다.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['tianrong', 'qi-archer-1', 'qi-archer-2', 'qi-infantry-1', 'qi-infantry-2', 'qi-infantry-3', 'qi-cavalry-1'], ai: 'advance' }],
      talk: [adapted('tianrong', '항우가 천하를 제멋대로 나누었다. 제나라 땅은 제나라 사람의 것이다. 모두 나가라!')],
    },
  ],
  focus: 'xiangyu',
};
