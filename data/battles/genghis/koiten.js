import { adapted, guideBy, record } from '../lines.js';

// 쿠이텐. 적의 주술사가 부른 비바람이 거꾸로 돌아선 일과 골짜기에 떨어진 군사는 『원조비사』 권5를, 눈이 골짜기를 메웠다는 것은 『원사』 권1을 따른다.
// 자무카가 물러난 뒤 타이치우드의 아우추와 싸워 목을 다친 일까지 한 전투에 담았다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jelme');
const reserve = ['jamukha', 'naiman-rider', 'tatar-infantry', 'tatar-archer'];

export const koiten = {
  title: '쿠이텐 전투',
  goal: '목표: 자무카와 아우추를 모두 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 10턴 안에 승리',
  sideNames: { steppe: '자무카 연합' },
  theme: 'snow',
  rows: [
    'm....f......rmm',
    '..........f..rm',
    '...f.........r.',
    '............rr.',
    '.....f.......r.',
    '..............r',
    'f..........f..r',
    '....f........r.',
    '............r..',
    '..f......f...r.',
    '............rr.',
    'm...f......rmm.',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    { officer: 'genghis', side: 'mongol', x: 2, y: 5, level: 7 },
    { officer: 'jelme', side: 'mongol', x: 1, y: 6, level: 7 },
    { officer: 'jamukha', side: 'steppe', x: 11, y: 3, level: 10, ai: 'hold' },
    { officer: 'auchu', side: 'steppe', x: 11, y: 8, level: 9, ai: 'hold' },
    { id: 'taichiud-rider-1', name: '타이치우드 기병', officer: 'soldierCavalry', side: 'steppe', x: 8, y: 7, level: 7 },
    { id: 'taichiud-horsearcher-1', name: '타이치우드 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 9, y: 8, level: 7 },
    { id: 'taichiud-infantry', name: '타이치우드 보병', officer: 'soldierInfantry', side: 'steppe', x: 10, y: 9, level: 8, ai: 'hold' },
    { id: 'jadaran-rider', name: '자다란 기병', officer: 'soldierCavalry', side: 'steppe', x: 8, y: 3, level: 8 },
    { id: 'jadaran-horsearcher', name: '자다란 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 9, y: 4, level: 7 },
    { id: 'naiman-rider', name: '나이만 기병', officer: 'soldierCavalry', side: 'steppe', x: 12, y: 5, level: 7, ai: 'hold' },
    { id: 'tatar-infantry', name: '타타르 보병', officer: 'soldierInfantry', side: 'steppe', x: 10, y: 2, level: 8, ai: 'hold' },
    { id: 'tatar-archer', name: '타타르 궁병', officer: 'soldierArcher', side: 'steppe', x: 10, y: 5, level: 8, ai: 'hold' },
  ],
  muster: {
    size: [5, 6],
    level: 7,
    spots: [[3, 4], [3, 6], [2, 4], [2, 7]],
    choose: ['boorchu', 'khasar', 'mukhali', 'jurchedei', 'subutai', 'belgutei', 'huildar', 'khubilai', 'dodai'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeatAll', units: ['jamukha', 'auchu'] }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'within', turn: 10, text: '10턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('원조비사 5권', null, '자무카의 군대에는 비바람을 부르는 술법을 안다는 두 사람이 있었다. 그들은 폭풍을 일으켜 칭기즈 칸의 군대를 덮치려 했다.'),
        guide('하늘이 심상치 않습니다. 너무 앞서 나가지 말고 바람이 어디로 부는지 지켜보십시오. 다치시면 제가 바로 돌보겠습니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'confuse', side: 'steppe' }, { type: 'weaken', side: 'steppe', rate: 0.92 }],
      talk: [
        record('원조비사 5권', null, '뜻밖에 비바람이 거꾸로 돌아섰다. 하늘과 땅이 캄캄해져 자무카의 군대는 나아가지 못하고 골짜기로 떨어졌다.'),
        record('원조비사 5권', 'jamukha', '하늘이 우리를 돕지 않는구나. 그래서 이렇게 된 것이다!'),
        guide('폭풍이 적을 덮쳤습니다! 적은 이번 차례에 움직이지 못하고, 공격력과 방어력도 떨어졌습니다.'),
      ],
    },
    {
      turn: 5,
      effects: [{ type: 'hurt', unit: 'genghis', rate: 0.15 }, { type: 'order', units: [...reserve, 'auchu', 'taichiud-infantry'], ai: 'advance' }],
      talk: [
        record('원조비사 5권', null, '고개 위에서 날아온 화살 한 대가 칭기즈 칸이 탄 말의 목뼈를 부러뜨렸다. 타이치우드와 하루 종일 싸우던 중에 칭기즈 칸도 목을 다쳤다.'),
        guide('칸! 피가 너무 많이 납니다. 적이 몰려오니 제 뒤로 오십시오!'),
      ],
    },
  ],
  focus: 'genghis',
};
