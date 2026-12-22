import { adapted, guideBy, record } from '../lines.js';

// 거용관. 제베가 거짓으로 물러나 관문 밖으로 꾀어낸 일과 칭기즈 칸의 본대가 뒤따라 친 일은 『원조비사』 권13을 따른다.
// 『원사』는 관문을 지키던 장수가 달아났다고 적었다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jebe');
const gate = ['jin-infantry-1', 'jin-infantry-2', 'jin-infantry-3', 'jin-cavalry-1', 'jin-cavalry-2', 'jin-archer-1', 'jin-archer-2'];
const inside = ['jinGeneral', 'jin-infantry-4', 'jin-archer-3', 'jin-cavalry-3'];

export const juyong = {
  title: '거용관 전투',
  goal: '목표: 금나라 장수 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'mmmm.....mmmmmm',
    'mm........mcccm',
    'm...f.....c...c',
    '..........c....',
    '....f.....c....',
    '..........c....',
    '..........c....',
    '.....f....c...c',
    'm.........mcccm',
    'mm..f....mmmmmm',
    'mmmm....mmmmmmm',
  ],
  sides: ['mongol', 'jin'],
  units: [
    { officer: 'genghis', side: 'mongol', x: 1, y: 5, level: 25 },
    { officer: 'jebe', side: 'mongol', x: 5, y: 5, level: 25 },
    { officer: 'jinGeneral', side: 'jin', x: 13, y: 5, level: 32, ai: 'hold' },
    { id: 'jin-infantry-1', name: '금나라 보병', officer: 'soldierInfantry', side: 'jin', x: 9, y: 3, level: 29, ai: 'hold' },
    { id: 'jin-infantry-2', name: '금나라 보병', officer: 'soldierInfantry', side: 'jin', x: 9, y: 5, level: 29, ai: 'hold' },
    { id: 'jin-infantry-3', name: '금나라 보병', officer: 'soldierInfantry', side: 'jin', x: 10, y: 6, level: 29, ai: 'hold' },
    { id: 'jin-infantry-4', name: '금나라 보병', officer: 'soldierInfantry', side: 'jin', x: 12, y: 4, level: 30, ai: 'hold' },
    { id: 'jin-cavalry-1', name: '금나라 기병', officer: 'soldierCavalry', side: 'jin', x: 11, y: 3, level: 29, ai: 'hold' },
    { id: 'jin-cavalry-2', name: '금나라 기병', officer: 'soldierCavalry', side: 'jin', x: 11, y: 7, level: 29, ai: 'hold' },
    { id: 'jin-cavalry-3', name: '금나라 기병', officer: 'soldierCavalry', side: 'jin', x: 13, y: 3, level: 29, ai: 'hold' },
    { id: 'jin-archer-1', name: '금나라 궁병', officer: 'soldierArcher', side: 'jin', x: 10, y: 4, level: 30, ai: 'hold' },
    { id: 'jin-archer-2', name: '금나라 궁병', officer: 'soldierArcher', side: 'jin', x: 10, y: 2, level: 29, ai: 'hold' },
    { id: 'jin-archer-3', name: '금나라 궁병', officer: 'soldierArcher', side: 'jin', x: 12, y: 6, level: 29, ai: 'hold' },
  ],
  muster: {
    size: [7, 8],
    level: 25,
    spots: [[2, 4], [2, 6], [2, 5], [1, 4], [1, 6], [2, 3]],
    choose: ['mukhali', 'jurchedei', 'boorchu', 'khubilai', 'jelme', 'chilaun', 'khasar', 'subutai', 'tolui', 'jafar', 'dodai'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'jinGeneral' }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'survive', side: 'mongol', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('원조비사 13권', null, '제베가 거용관에 이르러 보니 지키는 힘이 굳셌다. 제베가 말했다. “꾀어내어 싸워야겠다.” 그러고는 군사를 돌려 물러나는 척했다.'),
        guide('적은 성벽에 붙어 있으면 상하지 않습니다. 이번 차례는 저와 함께 물러나 주십시오. 저들이 쫓아 나오면 그때 돌아서서 치겠습니다.'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'order', units: gate, ai: 'advance' }],
      talk: [
        adapted('jinGeneral', '몽골군이 겁을 먹고 달아난다! 성문을 열어라. 한 놈도 놓치지 마라!'),
        guide('걸려들었습니다! 성벽에서 멀리 떨어질 때까지 기다리십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', units: gate, rate: 0.9 }, { type: 'order', units: inside, ai: 'advance' }],
      talk: [
        record('원조비사 13권', null, '금나라 군대가 산모퉁이까지 쫓아오자 제베가 말머리를 돌려 들이쳤다. 뒤이어 칭기즈 칸의 본대가 도착했다.'),
        guide('쫓아오느라 길게 늘어진 적은 공격력과 방어력이 떨어졌습니다. 지금 돌아서십시오!'),
      ],
    },
  ],
  focus: 'genghis',
};
