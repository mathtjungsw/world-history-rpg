import { guideBy, record } from '../lines.js';

// 동성에서 벌인 마지막 싸움. 스물여덟 기, 세 번 이기겠다는 말, 벤 장수와 도위, 놀라 물러난 적천후는 『사기』 항우본기를 따른다.
// 함께한 기병의 이름은 전하지 않으며 장수들이 함께하는 것은 각색이다. 맵과 배치, 병력도 게임용 각색이다.
const guide = guideBy(null);

export const dongcheng = {
  title: '동성 전투',
  goal: '목표: 한군 장수와 한군 도위를 모두 격파 · 항우가 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'f...........f',
    '...f.....f...',
    '.....f.......',
    '....fffff....',
    '...f.fff.....',
    '....ffff.f...',
    '.....ff......',
    '..f.......f..',
    '......f......',
    'f...........f',
  ],
  sides: ['chu', 'han'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 6, y: 4, level: 20 },
    { id: 'han-general', name: '한군 장수', officer: 'soldierCavalry', side: 'han', x: 11, y: 4, level: 23, troops: 1150, ai: 'hold' },
    { id: 'han-colonel', name: '한군 도위', officer: 'soldierInfantry', side: 'han', x: 1, y: 5, level: 23, troops: 1150, ai: 'hold' },
    { id: 'han-cavalry-1', officer: 'soldierCavalry', side: 'han', x: 10, y: 2, level: 20 },
    { id: 'han-cavalry-2', officer: 'soldierCavalry', side: 'han', x: 11, y: 7, level: 20 },
    { id: 'han-cavalry-3', officer: 'soldierCavalry', side: 'han', x: 2, y: 2, level: 21 },
    { id: 'han-cavalry-4', officer: 'soldierCavalry', side: 'han', x: 2, y: 8, level: 21 },
    { id: 'han-infantry-1', officer: 'soldierInfantry', side: 'han', x: 6, y: 0, level: 20 },
    { id: 'han-infantry-2', officer: 'soldierInfantry', side: 'han', x: 6, y: 9, level: 20 },
    { id: 'han-archer-1', officer: 'soldierArcher', side: 'han', x: 10, y: 5, level: 21, ai: 'hold' },
    { id: 'han-archer-2', officer: 'soldierArcher', side: 'han', x: 2, y: 5, level: 21, ai: 'hold' },
  ],
  muster: {
    size: [3, 4],
    level: 20,
    spots: [[6, 5], [5, 4], [7, 4]],
    choose: ['xiangzhuang', 'jibu', 'huanchu', 'zhonglimo'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeatAll', units: ['han-general', 'han-colonel'] }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }],
  bonus: [{ type: 'survive', side: 'chu', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('항우본기', 'xiangyu', '오늘은 참으로 죽기를 각오했다. 그대들을 위해 통쾌하게 싸워 반드시 세 번 이기겠다. 포위를 뚫고, 장수를 베고, 깃발을 쓰러뜨려 보이겠다.'),
        guide('한군 장수는 오른쪽에, 한군 도위는 왼쪽에 있다. 두 사람을 모두 물리치면 이긴다. 숲에 서면 피해를 적게 받는다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'confuse', side: 'han' }],
      talk: [
        record('항우본기', null, '적천후 양희가 뒤쫓아 오자 항우가 눈을 부릅뜨고 꾸짖었다. 양희는 사람과 말이 함께 놀라 몇 리를 물러났다.'),
        guide('한군이 놀라 이번에는 반격하지 못하고 다음 차례도 쉰다.'),
      ],
    },
  ],
  focus: 'xiangyu',
};
