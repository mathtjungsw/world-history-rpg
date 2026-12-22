import { adapted, guideBy, record } from '../lines.js';

// 노량. 한밤의 기습, 불붙인 땔나무를 던진 일, 관음포로 몰린 왜선, 서로를 구한 이순신과 진린은
// 『이충무공전서』 권13에 실린 『선묘중흥지』와 권9 행록을 따른다. 이순신이 이 싸움에서 전사한 일은 전투 뒤의 이야기로 옮겼다.
// 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jinrin');
const rear = ['shimazu', 'atake-2', 'atake-3', 'seki-7', 'seki-8'];

export const noryang = {
  title: '노량 해전',
  goal: '목표: 시마즈 요시히로 격파 · 이순신이 퇴각하면 패배 · 도전: 진린 생존',
  theme: 'night',
  sea: true,
  rows: [
    'mmmmmmmmmmmmmmm',
    'mmfmmmmmmfmmmmm',
    'sssssmmmsssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssmmss',
    'ssmmsssssmmfmss',
    'smfmmsssmmmmmms',
    'mmmmmmsmmfmmmmm',
  ],
  sides: ['joseon', 'wa'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 2, y: 6, level: 27 },
    { officer: 'jinrin', side: 'joseon', x: 3, y: 4, level: 27 },
    { officer: 'shimazu', side: 'wa', x: 12, y: 5, level: 37, ai: 'hold' },
    { id: 'atake-1', officer: 'soldierAtake', side: 'wa', x: 9, y: 5, level: 34 },
    { id: 'atake-2', officer: 'soldierAtake', side: 'wa', x: 11, y: 4, level: 34, ai: 'hold' },
    { id: 'atake-3', officer: 'soldierAtake', side: 'wa', x: 11, y: 7, level: 33, ai: 'hold' },
    { id: 'seki-1', officer: 'soldierSeki', side: 'wa', x: 7, y: 4, level: 34 },
    { id: 'seki-2', officer: 'soldierSeki', side: 'wa', x: 7, y: 6, level: 34 },
    { id: 'seki-3', officer: 'soldierSeki', side: 'wa', x: 8, y: 5, level: 34 },
    { id: 'seki-4', officer: 'soldierSeki', side: 'wa', x: 8, y: 3, level: 33 },
    { id: 'seki-5', officer: 'soldierSeki', side: 'wa', x: 8, y: 7, level: 34 },
    { id: 'seki-6', officer: 'soldierSeki', side: 'wa', x: 10, y: 6, level: 34 },
    { id: 'seki-7', officer: 'soldierSeki', side: 'wa', x: 13, y: 4, level: 34, ai: 'hold' },
    { id: 'seki-8', officer: 'soldierSeki', side: 'wa', x: 13, y: 6, level: 33, ai: 'hold' },
  ],
  muster: {
    size: [7, 8],
    level: 27,
    spots: [[4, 5], [4, 6], [4, 3], [2, 3], [2, 5], [3, 7]],
    choose: ['deungjaryong', 'yuhyeong', 'songhuirip', 'uineung', 'songyeojong', 'anwi', 'gimeungham', 'nadaeyong'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'shimazu' }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'survive', units: ['jinrin'], text: '진린 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'wa' }],
      talk: [
        record('선묘중흥지', null, '두 나라의 수군은 좌우로 나뉘어 섬 사이에 숨어 기다렸다. 한밤중에 적선 오백여 척이 노량에 이르자, 양쪽에서 갑자기 튀어나갔다.'),
        guide('어둠 속에서 갑자기 나타났으니, 적은 이번 차례에 움직이지 못할 것이오. 이야, 함께 갑시다!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', side: 'wa', rate: 0.9 }],
      talk: [
        record('선묘중흥지', null, '두 나라의 군사가 불붙인 땔나무를 어지러이 던지니 불이 적선으로 번졌다. 적은 견디지 못하고 관음포 안으로 물러났다.'),
        adapted('yisunsin', '바람이 우리 편이다. 불을 던져라! 한 척도 돌려보내지 마라!'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: rear, ai: 'advance' }],
      talk: [
        record('선묘중흥지', null, '포구에 들어간 적은 돌아갈 길이 없자 뱃머리를 돌려 죽기로 싸웠다. 적이 이순신을 에워싸면 진린이 뛰어들어 구하고, 적이 다시 진린을 에워싸면 이순신이 뚫고 나아갔다.'),
        adapted('shimazu', '여기서 죽을 수는 없다. 저 두 대장선을 뚫어야 집으로 돌아간다!'),
        guide('적이 이쪽으로 몰려오는구려. 서로 떨어지지 맙시다!'),
      ],
    },
  ],
  focus: 'yisunsin',
};
