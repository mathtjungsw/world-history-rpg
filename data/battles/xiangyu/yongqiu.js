import { adapted, guideBy } from '../lines.js';

// 옹구에서 이유와 싸우는 전투. 유방과 함께 싸워 이유를 벤 일은 『사기』 항우본기를 따른다.
// 맵과 배치, 병력, 턴, 다른 장수의 활약은 게임용 각색이다.
const guide = guideBy('huanchu');

export const yongqiu = {
  title: '옹구 전투',
  goal: '목표: 이유 격파 · 항우가 퇴각하면 패배 · 도전: 6턴 안에 승리',
  rows: [
    'mf...f....mmm',
    'f......f...fm',
    '....f........',
    '..f.......c..',
    '......f..ccc.',
    '.f........c..',
    '....f........',
    'f......f...f.',
    'mf...f....fmm',
  ],
  sides: ['chu', 'qin'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 1, y: 4, level: 4 },
    { officer: 'huanchu', side: 'chu', x: 2, y: 5, level: 1 },
    { id: 'peigong', name: '패공 부대', officer: 'soldierInfantry', side: 'chu', x: 3, y: 7, level: 3 },
    { id: 'chu-infantry', officer: 'soldierInfantry', side: 'chu', x: 3, y: 3, level: 2 },
    { officer: 'liyou', side: 'qin', x: 10, y: 4, level: 2, ai: 'hold' },
    { id: 'qin-infantry-1', officer: 'soldierInfantry', side: 'qin', x: 7, y: 3, level: 2 },
    { id: 'qin-infantry-2', officer: 'soldierInfantry', side: 'qin', x: 7, y: 5, level: 2, ai: 'hold' },
    { id: 'qin-cavalry', officer: 'soldierCavalry', side: 'qin', x: 8, y: 6, level: 1, ai: 'hold' },
    { id: 'qin-archer-1', officer: 'soldierArcher', side: 'qin', x: 9, y: 4, level: 1, ai: 'hold' },
    { id: 'qin-infantry-3', officer: 'soldierInfantry', side: 'qin', x: 10, y: 3, level: 1, ai: 'hold' },
  ],
  muster: {
    size: [3, 4],
    level: 1,
    spots: [[2, 4], [2, 3]],
    choose: ['longju', 'zhonglimo', 'xiangzhuang', 'xiangbo', 'jibu'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'liyou' }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }],
  bonus: [{ type: 'within', turn: 6, text: '6턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('장군의 기병은 멀리 달리고 궁병에게 강합니다. 다만 앞장서다 홀로 에워싸이지 않게 하십시오.'),
        guide('남쪽에는 패공의 부대가 함께 있습니다. 이 전투에서 우리 뜻대로 움직여 줄 것입니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['liyou', 'qin-archer-1', 'qin-infantry-2', 'qin-infantry-3', 'qin-cavalry'], ai: 'advance' }],
      talk: [adapted('liyou', '초나라 놈들이 여기까지 왔느냐. 성문을 열어라, 나가서 막는다!')],
    },
  ],
  focus: 'xiangyu',
};
