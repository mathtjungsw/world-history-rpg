import { adapted, guideBy, record } from '../lines.js';

// 사천. 산 위에 진을 친 왜군과 그 아래 누각 배, 물러나는 척한 꾀, 밀물, 거북선의 첫 돌격, 이순신의 어깨에 박힌 총알은
// 『이충무공전서』 권2 「당포파왜병장」과 권5 난중일기를 따른다. 거북선을 탄 돌격장 이언량은 권2 「부산파왜병장」의 기록이고, 사천에서도 그랬다는 것은 각색이다.
// 왜장의 이름은 전하지 않는다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('yieonryang');

export const sacheon = {
  title: '사천 해전',
  goal: '목표: 왜장 격파 · 이순신이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sea: true,
  rows: [
    'mmfmmmmmfmmmmmm',
    'mm.m.mmm.m.mfmm',
    'm....f....f..mm',
    'm............fm',
    'mss.........ssm',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'ssssssssssssmss',
    'smfssssssssmmfs',
  ],
  sides: ['joseon', 'wa'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 6, y: 10, level: 8 },
    { officer: 'yieonryang', side: 'joseon', x: 7, y: 8, level: 8 },
    { officer: 'waCaptain', side: 'wa', x: 7, y: 5, level: 14, ai: 'hold' },
    { id: 'atake-1', officer: 'soldierAtake', side: 'wa', x: 5, y: 5, level: 11, ai: 'hold' },
    { id: 'atake-2', officer: 'soldierAtake', side: 'wa', x: 9, y: 5, level: 11, ai: 'hold' },
    { id: 'seki-1', officer: 'soldierSeki', side: 'wa', x: 4, y: 6, level: 11 },
    { id: 'seki-2', officer: 'soldierSeki', side: 'wa', x: 10, y: 6, level: 12 },
    { id: 'seki-3', officer: 'soldierSeki', side: 'wa', x: 3, y: 5, level: 11, ai: 'hold' },
    { id: 'seki-4', officer: 'soldierSeki', side: 'wa', x: 11, y: 5, level: 11, ai: 'hold' },
    { id: 'hill-1', name: '언덕의 조총병', officer: 'soldierArcher', side: 'wa', x: 5, y: 4, level: 11, ai: 'guard', ashore: true },
    { id: 'hill-2', name: '언덕의 조총병', officer: 'soldierArcher', side: 'wa', x: 8, y: 4, level: 12, ai: 'guard', ashore: true },
  ],
  muster: {
    size: [5, 6],
    level: 8,
    spots: [[6, 8], [8, 8], [5, 9], [8, 9]],
    choose: ['gwonjun', 'eoyeongdam', 'jeongun', 'nadaeyong', 'songhuirip', 'yiunryong'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'waCaptain' }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'within', turn: 7, text: '7턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('이순신 장계', null, '왜적 사백여 명이 험한 산 위에 긴 뱀처럼 진을 치고, 붉고 흰 깃발을 어지럽게 꽂았다. 그 아래에는 누각을 올린 배 열두 척이 늘어서 있었다.'),
        record('이순신 장계', 'yisunsin', '저들이 우리를 몹시 깔보고 있다. 우리가 물러나는 척하면 반드시 배를 타고 쫓아올 것이다. 넓은 바다로 끌어내어 치는 것이 좋다.'),
        guide('제가 탄 거북선은 옆에 붙은 세키부네를 잘 부숩니다. 언덕 위의 조총은 두 칸까지 닿으니, 뱃사람들이 다치지 않게 조심하십시오.'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'order', units: ['seki-3', 'seki-4'], ai: 'advance' }],
      talk: [
        record('이순신 장계', null, '마침 저녁 밀물이 들어와 큰 배도 다닐 수 있게 되었다. 이순신은 먼저 거북선에게 적선 사이로 뚫고 들어가 천, 지, 현, 황 총통을 쏘게 했다.'),
        adapted('yieonryang', '물이 찼다! 노를 저어라. 용머리로 저 누각 배를 들이받아라!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'hurt', unit: 'yisunsin', rate: 0.15 }],
      talk: [
        record('이충무공전서 행록', null, '이날 이순신도 총에 맞았다. 총알은 왼쪽 어깨를 뚫고 등까지 나갔고 피가 발꿈치까지 흘렀다. 그는 활을 놓지 않고 끝까지 싸움을 지휘했다.'),
        guide('장군께서 다치셨습니다. 앞에 나서지 않게 하시고, 저희가 서둘러 끝내겠습니다!'),
      ],
    },
  ],
  focus: 'yisunsin',
};
