import { adapted, guideBy, record } from '../lines.js';

// 인더스강. 강을 등진 적을 활 모양으로 에워싼 일, 새벽부터 싸워 양 날개를 무너뜨린 일, 화살을 쏘지 못하게 한 일은 『신원사』 권3을 따른다.
// 『원조비사』에는 제베와 수부타이가 뒤를 쳤다고 나온다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('tolui');
const center = ['jalal', 'khwarezm-rider-3', 'khwarezm-rider-4', 'khwarezm-infantry-3'];

export const indus = {
  title: '인더스강 전투',
  goal: '목표: 잘랄 웃딘 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 10턴 안에 승리',
  rows: [
    '....f....mm.rrr',
    '..........mmrrr',
    '..f........rrr.',
    '......f....rrr.',
    '............rrr',
    '............rrr',
    '.f..........rrr',
    '......f....rrr.',
    '...........rrr.',
    '...f......f.rrr',
    '.........f..rrr',
    '.....f......rrr',
  ],
  sides: ['mongol', 'khwarezm'],
  units: [
    { officer: 'genghis', side: 'mongol', x: 2, y: 5, level: 31 },
    { officer: 'tolui', side: 'mongol', x: 3, y: 7, level: 31 },
    { officer: 'jalal', side: 'khwarezm', x: 11, y: 5, level: 35, ai: 'hold' },
    { officer: 'melik', side: 'khwarezm', x: 9, y: 8, level: 33 },
    { id: 'khwarezm-rider-1', name: '호라즘 기병', officer: 'soldierCavalry', side: 'khwarezm', x: 8, y: 3, level: 32 },
    { id: 'khwarezm-rider-2', name: '호라즘 기병', officer: 'soldierCavalry', side: 'khwarezm', x: 8, y: 7, level: 31 },
    { id: 'khwarezm-rider-3', name: '호라즘 근위 기병', officer: 'soldierCavalry', side: 'khwarezm', x: 11, y: 4, level: 32, ai: 'hold' },
    { id: 'khwarezm-rider-4', name: '호라즘 근위 기병', officer: 'soldierCavalry', side: 'khwarezm', x: 11, y: 6, level: 32, ai: 'hold' },
    { id: 'khwarezm-infantry-1', name: '호라즘 보병', officer: 'soldierInfantry', side: 'khwarezm', x: 9, y: 4, level: 32 },
    { id: 'khwarezm-infantry-2', name: '호라즘 보병', officer: 'soldierInfantry', side: 'khwarezm', x: 9, y: 6, level: 31 },
    { id: 'khwarezm-infantry-3', name: '호라즘 보병', officer: 'soldierInfantry', side: 'khwarezm', x: 10, y: 5, level: 32, ai: 'hold' },
    { id: 'khwarezm-archer-1', name: '호라즘 궁병', officer: 'soldierArcher', side: 'khwarezm', x: 10, y: 3, level: 32 },
    { id: 'khwarezm-archer-2', name: '호라즘 궁병', officer: 'soldierArcher', side: 'khwarezm', x: 10, y: 7, level: 32 },
    { id: 'khwarezm-horsearcher', name: '투르크 궁기병', officer: 'soldierHorsearcher', side: 'khwarezm', x: 9, y: 2, level: 31 },
  ],
  muster: {
    size: [7, 8],
    level: 31,
    spots: [[3, 4], [3, 6], [3, 3], [3, 5], [2, 7], [2, 3]],
    choose: ['subutai', 'jebe', 'boorchu', 'jurchedei', 'jelme', 'dodai', 'khubilai', 'chilaun', 'chucai', 'jafar'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'jalal' }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'within', turn: 10, text: '10턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('신원사 3권', null, '날이 저물자 칭기즈 칸은 강을 등진 잘랄 웃딘을 겹겹이 에워쌌다. 강가에는 군사를 숨겨 배에 오를 길을 끊었다. 새벽에 큰 싸움이 벌어졌다.'),
        guide('아버지, 적은 강을 등지고 있어 물러날 곳이 없습니다. 그만큼 죽기로 싸울 것입니다. 양쪽 날개부터 꺾읍시다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', units: ['melik', 'khwarezm-rider-1', 'khwarezm-rider-2', 'khwarezm-horsearcher'], rate: 0.9 }],
      talk: [
        record('원조비사 13권', null, '앞서 지나간 제베와 수부타이의 군대가 잘랄 웃딘의 등 뒤를 쳤다.'),
        guide('적의 양쪽 날개가 흔들립니다. 공격력과 방어력이 떨어졌습니다!'),
      ],
    },
    {
      turn: 5,
      effects: [{ type: 'order', units: center, ai: 'advance' }],
      talk: [
        record('신원사 3권', null, '잘랄 웃딘은 남은 칠백 명을 이끌고 포위를 뚫으려 했다. 칭기즈 칸은 그를 사로잡으려고 군중에 화살을 쏘지 말라고 명령했다.'),
        adapted('jalal', '나를 따르라! 강물이 칼보다 무서우냐?'),
      ],
    },
  ],
  focus: 'genghis',
};
