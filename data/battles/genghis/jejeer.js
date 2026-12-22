import { adapted, guideBy, record } from '../lines.js';

// 제제에르 운두르. 카사르의 거짓 항복, 금빛 천막의 잔치, 밤낮없이 달려가 골짜기를 에워싼 일, 사흘을 버틴 카다크는 『원조비사』 권7을 따른다.
// 옹 칸과 셍굼은 이미 달아난 뒤라 나오지 않는다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('khasar');
const camp = ['hadagh', 'kereit-rider-3', 'kereit-infantry-2', 'kereit-archer-2', 'kereit-horsearcher-2'];

export const jejeer = {
  title: '제제에르 산의 기습',
  goal: '목표: 카다크 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sideNames: { steppe: '케레이트' },
  theme: 'night',
  rows: [
    'mmmmmmmmmmmmmmm',
    'mm...f....mmmmm',
    'm...........fmm',
    '..........f...m',
    '....f.........m',
    '........f.....m',
    '..f...........m',
    '..........f...m',
    'm....f.......mm',
    'mm.......f.mmmm',
    'mmmmmmmmmmmmmmm',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    { officer: 'genghis', side: 'mongol', x: 1, y: 4, level: 14 },
    { officer: 'khasar', side: 'mongol', x: 1, y: 6, level: 14 },
    { officer: 'hadagh', side: 'steppe', x: 11, y: 5, level: 21, ai: 'hold' },
    { id: 'kereit-rider-1', name: '케레이트 기병', officer: 'soldierCavalry', side: 'steppe', x: 7, y: 3, level: 19 },
    { id: 'kereit-rider-2', name: '케레이트 기병', officer: 'soldierCavalry', side: 'steppe', x: 7, y: 7, level: 18 },
    { id: 'kereit-rider-3', name: '케레이트 기병', officer: 'soldierCavalry', side: 'steppe', x: 12, y: 3, level: 18, ai: 'hold' },
    { id: 'kereit-infantry-1', name: '케레이트 보병', officer: 'soldierInfantry', side: 'steppe', x: 8, y: 4, level: 19 },
    { id: 'kereit-infantry-2', name: '케레이트 보병', officer: 'soldierInfantry', side: 'steppe', x: 10, y: 6, level: 19, ai: 'hold' },
    { id: 'kereit-archer-1', name: '케레이트 궁병', officer: 'soldierArcher', side: 'steppe', x: 9, y: 5, level: 18 },
    { id: 'kereit-archer-2', name: '케레이트 궁병', officer: 'soldierArcher', side: 'steppe', x: 11, y: 7, level: 18, ai: 'hold' },
    { id: 'kereit-horsearcher-1', name: '케레이트 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 8, y: 6, level: 19 },
    { id: 'kereit-horsearcher-2', name: '케레이트 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 12, y: 6, level: 19, ai: 'hold' },
  ],
  muster: {
    size: [5, 6],
    level: 14,
    spots: [[2, 4], [2, 5], [2, 3], [1, 5]],
    choose: ['jurchedei', 'mukhali', 'boorchu', 'subutai', 'borokhul', 'jelme', 'khubilai', 'jebe', 'chilaun', 'belgutei', 'dodai'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'hadagh' }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'survive', side: 'mongol', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'steppe' }],
      talk: [
        record('원조비사 7권', null, '옹 칸은 아무 방비 없이 금빛 천막을 세우고 잔치를 벌이고 있었다. 칭기즈 칸의 군대는 밤낮으로 달려가 제제에르 산의 골짜기를 에워쌌다.'),
        guide('형님, 제 거짓 항복에 옹 칸이 감쪽같이 속았습니다. 술에 취한 적은 이번 차례에 움직이지 못합니다!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: camp, ai: 'advance' }],
      talk: [
        adapted('hadagh', '칸께서 멀리 가실 때까지 한 걸음도 물러서지 마라! 내가 여기 있다!'),
        guide('카다크가 온 힘을 다해 막아섭니다. 저 사람을 쓰러뜨려야 싸움이 끝납니다.'),
      ],
    },
  ],
  focus: 'genghis',
};
