import { adapted, guideBy, record } from '../lines.js';

// 유방이 빠져나간 뒤 형양성을 치는 전투. 주가와 종공이 성을 지킨 일은 『사기』 항우본기를 따른다.
// 맵과 배치, 턴, 식량이 떨어져 약해지는 때는 게임용 각색이다.
const guide = guideBy('zhonglimo');

export const xingyang = {
  title: '형양 공성',
  goal: '목표: 주가 격파 · 항우가 퇴각하면 패배 · 도전: 9턴 안에 승리',
  rows: [
    'mmf....f..fmm',
    'f....f.....fm',
    '......cc.cc..',
    '..f...c...c..',
    '......c.c.c..',
    '...f....cc...',
    '......c.c.c..',
    '.f....c...c..',
    '......cc.cc..',
    'f...f......f.',
    'mf.....f..fmm',
  ],
  sides: ['chu', 'han'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 2, y: 5, level: 7 },
    { officer: 'zhonglimo', side: 'chu', x: 1, y: 6, level: 5 },
    { id: 'chu-infantry-1', officer: 'soldierInfantry', side: 'chu', x: 3, y: 4, level: 5 },
    { id: 'chu-archer', officer: 'soldierArcher', side: 'chu', x: 1, y: 4, level: 5 },
    { officer: 'zhouke', side: 'han', x: 9, y: 5, level: 6, ai: 'hold' },
    { id: 'conggong', name: '종공', officer: 'soldierArcher', side: 'han', x: 8, y: 5, level: 6, troops: 950, ai: 'hold' },
    { id: 'han-infantry-1', officer: 'soldierInfantry', side: 'han', x: 6, y: 4, level: 4, ai: 'hold' },
    { id: 'han-infantry-2', officer: 'soldierInfantry', side: 'han', x: 6, y: 6, level: 4, ai: 'hold' },
    { id: 'han-infantry-3', officer: 'soldierInfantry', side: 'han', x: 5, y: 5, level: 4, ai: 'hold' },
    { id: 'han-archer-1', officer: 'soldierArcher', side: 'han', x: 6, y: 3, level: 4, ai: 'hold' },
    { id: 'han-archer-2', officer: 'soldierArcher', side: 'han', x: 6, y: 7, level: 4, ai: 'hold' },
    { id: 'han-cavalry-1', officer: 'soldierCavalry', side: 'han', x: 8, y: 1, level: 5 },
    { id: 'han-cavalry-2', officer: 'soldierCavalry', side: 'han', x: 8, y: 9, level: 5 },
  ],
  muster: {
    size: [5, 6],
    level: 5,
    spots: [[2, 4], [2, 6], [3, 6], [2, 3]],
    choose: ['longju', 'jibu', 'huanchu', 'xiangzhuang', 'dinggong', 'xiangbo'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'zhouke' }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }],
  bonus: [{ type: 'within', turn: 9, text: '9턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('성벽 위의 적은 피해를 적게 받고 병력도 조금씩 회복합니다. 한 부대씩 힘을 모아 치십시오.'),
        guide('성벽은 우리도 쓸 수 있습니다. 빼앗은 칸에 올라서면 우리가 유리해집니다.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', side: 'han', rate: 0.88 }],
      talk: [
        record('항우본기', null, '항우가 식량을 나르는 길을 거듭 끊어, 한나라 군대는 먹을 것이 모자랐다.'),
        guide('성안의 식량이 바닥났습니다. 적의 공격력과 방어력이 떨어졌습니다.'),
        adapted('zhouke', '굶어 쓰러지더라도 성문은 열지 않는다. 자리를 지켜라!'),
      ],
    },
  ],
  focus: 'xiangyu',
};
