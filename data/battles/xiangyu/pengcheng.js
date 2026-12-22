import { adapted, guideBy, record } from '../lines.js';

// 항우 쪽에서 본 팽성 전투. 새벽에 서쪽 소현에서부터 친 일, 술잔치, 강으로 몰린 한군은 『사기』 항우본기를 따른다.
// 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jibu');
const guards = [
  'liubang', 'allied-cavalry-1', 'allied-infantry-3', 'allied-archer-2', 'xiahouying', 'allied-infantry-4', 'allied-infantry-5', 'han-archer', 'han-infantry',
];

export const pengcheng = {
  title: '팽성 전투',
  goal: '목표: 유방 부대 격파 · 항우가 퇴각하면 패배 · 도전: 8턴 안에 승리',
  sideNames: { han: '한과 제후군' },
  rows: [
    'mf....f....mfmm',
    'f.......f....fm',
    '...f......f....',
    '......f....cc..',
    '..f........ccc.',
    '.......f....cc.',
    '....f......c...',
    '.f.......f.....',
    '......f......f.',
    '...f.....f.....',
    'rrrrrrr..rrrrrr',
    'rrrrrrrrrrrrrrr',
  ],
  sides: ['chu', 'han'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 2, y: 5, level: 6 },
    { officer: 'jibu', side: 'chu', x: 2, y: 6, level: 4 },
    { id: 'chu-cavalry', name: '정예 기병', officer: 'soldierCavalry', side: 'chu', x: 3, y: 7, level: 6 },
    { id: 'chu-cavalry-2', name: '정예 기병', officer: 'soldierCavalry', side: 'chu', x: 3, y: 4, level: 6 },
    { officer: 'liubang', side: 'han', x: 12, y: 4, level: 5, ai: 'hold' },
    { officer: 'xiahouying', side: 'han', x: 12, y: 5, level: 4, ai: 'hold' },
    { officer: 'guanying', side: 'han', x: 9, y: 5, level: 4 },
    { id: 'allied-infantry-1', name: '제후군 보병', officer: 'soldierInfantry', side: 'han', x: 6, y: 3, level: 3 },
    { id: 'allied-infantry-2', name: '제후군 보병', officer: 'soldierInfantry', side: 'han', x: 6, y: 5, level: 3 },
    { id: 'allied-infantry-3', name: '제후군 보병', officer: 'soldierInfantry', side: 'han', x: 6, y: 7, level: 3, ai: 'hold' },
    { id: 'allied-archer-1', name: '제후군 궁병', officer: 'soldierArcher', side: 'han', x: 8, y: 4, level: 2 },
    { id: 'allied-archer-2', name: '제후군 궁병', officer: 'soldierArcher', side: 'han', x: 8, y: 6, level: 2, ai: 'hold' },
    { id: 'allied-cavalry-1', name: '제후군 기병', officer: 'soldierCavalry', side: 'han', x: 9, y: 2, level: 3, ai: 'hold' },
    { id: 'allied-infantry-4', name: '제후군 보병', officer: 'soldierInfantry', side: 'han', x: 11, y: 3, level: 2, ai: 'hold' },
    { id: 'allied-infantry-5', name: '제후군 보병', officer: 'soldierInfantry', side: 'han', x: 11, y: 6, level: 2, ai: 'hold' },
    { id: 'han-infantry', officer: 'soldierInfantry', side: 'han', x: 11, y: 4, level: 4, ai: 'hold' },
    { id: 'han-archer', officer: 'soldierArcher', side: 'han', x: 13, y: 4, level: 4, ai: 'hold' },
  ],
  muster: {
    size: [6, 7],
    level: 4,
    spots: [[2, 4], [3, 5], [3, 6], [1, 5], [2, 3]],
    choose: ['longju', 'zhonglimo', 'fanzeng', 'huanchu', 'xiangzhuang', 'dinggong', 'xiangbo'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'liubang' }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }],
  bonus: [{ type: 'within', turn: 8, text: '8턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'han' }],
      talk: [
        guide('새벽입니다. 한나라와 제후들의 군사는 어젯밤도 술잔치를 벌였습니다. 이번 차례에는 맞서지 못합니다.'),
        guide('적은 56만, 우리는 3만입니다. 흩어지지 말고 한 덩어리로 유방에게 곧장 나아가십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: guards, ai: 'advance' }],
      talk: [adapted('liubang', '항우가 벌써 왔단 말이냐! 제나라에 있다던 자가 어떻게…')],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', side: 'han', rate: 0.88 }],
      talk: [
        record('항우본기', null, '초군은 새벽부터 치기 시작해 한낮에 한군을 크게 무찔렀다. 한군은 모두 달아나 서로 따라 곡수와 사수에 뛰어들었다.'),
        guide('적의 줄이 무너져 공격력과 방어력이 떨어졌습니다. 유방을 놓치지 마십시오!'),
      ],
    },
  ],
  focus: 'xiangyu',
};
