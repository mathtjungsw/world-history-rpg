import { adapted, guideBy } from '../lines.js';

// 뒤쫓아 온 유방을 고릉에서 돌아서 친 전투. 한신과 팽월이 오지 않아 유방이 크게 진 일은 『사기』 항우본기를 따른다.
// 맵과 배치, 병력, 다른 장수의 활약은 게임용 각색이다.
const guide = guideBy('zhonglimo');

export const guling = {
  title: '고릉 전투',
  goal: '목표: 유방 부대 격파 · 항우가 퇴각하면 패배 · 도전: 7턴 안에 승리',
  rows: [
    'mf....f...fm',
    'f...f......f',
    '.......f....',
    '..f......c..',
    '.....f..c.c.',
    '..........c.',
    '....f....c..',
    'f......f....',
    'mf...f....fm',
  ],
  sides: ['chu', 'han'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 1, y: 4, level: 17 },
    { officer: 'zhonglimo', side: 'chu', x: 1, y: 5, level: 17 },
    { officer: 'liubang', side: 'han', x: 10, y: 4, level: 17, ai: 'hold' },
    { officer: 'fankuai', side: 'han', x: 7, y: 4, level: 15, ai: 'hold' },
    { id: 'han-infantry-1', officer: 'soldierInfantry', side: 'han', x: 6, y: 3, level: 15, ai: 'hold' },
    { id: 'han-cavalry', officer: 'soldierCavalry', side: 'han', x: 8, y: 1, level: 15, ai: 'hold' },
    { id: 'han-archer-1', officer: 'soldierArcher', side: 'han', x: 9, y: 3, level: 16, ai: 'hold' },
  ],
  muster: {
    size: [3, 4],
    level: 17,
    spots: [[1, 3], [2, 4]],
    choose: ['jibu', 'huanchu', 'xiangzhuang', 'dinggong'].map((officer) => ({ officer })),
    suggest: ['xiangzhuang', 'dinggong'],
  },
  win: [{ type: 'defeat', unit: 'liubang' }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }],
  bonus: [{ type: 'within', turn: 7, text: '7턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('한왕이 한신과 팽월을 기다리고 있지만, 그들의 군사는 보이지 않습니다. 치려면 지금입니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['liubang', 'fankuai', 'han-infantry-1', 'han-cavalry', 'han-archer-1'], ai: 'advance' }],
      talk: [adapted('liubang', '한신은 어디 있느냐! 팽월은! 어찌 아무도 오지 않는단 말이냐!')],
    },
  ],
  focus: 'xiangyu',
};
