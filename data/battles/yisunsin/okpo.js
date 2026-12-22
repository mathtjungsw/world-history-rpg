import { adapted, guideBy, record } from '../lines.js';

// 옥포. 포구에 늘어선 왜선과 채색한 휘장, "산처럼 무겁게 움직여라"라는 명령은 『이충무공전서』 권2 「옥포파왜병장」을 따른다.
// 장계에는 왜장의 이름이 없다. 도도 다카토라라는 것은 널리 알려진 설을 따랐다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jeongun');

export const okpo = {
  title: '옥포 해전',
  goal: '목표: 도도 다카토라 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmmmmmmmmmmmmmm',
    'mmmmfm..mmf.mmm',
    'mfsssss..c...fm',
    'ssssssss.cc..mm',
    'sssssssssss..fm',
    'ssssssssssss..m',
    'sssssssssssss.m',
    'ssssssssssss..f',
    'sssssssssss..mm',
    'sssssss.f.fmmmm',
    'sssfmmmmmmmmmmm',
  ],
  sides: ['joseon', 'wa'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 1, y: 6, level: 4 },
    { officer: 'jeongun', side: 'joseon', x: 2, y: 5, level: 4 },
    { officer: 'todo', side: 'wa', x: 11, y: 6, level: 9, ai: 'hold' },
    { id: 'seki-1', officer: 'soldierSeki', side: 'wa', x: 7, y: 4, level: 7 },
    { id: 'seki-2', officer: 'soldierSeki', side: 'wa', x: 8, y: 6, level: 7 },
    { id: 'seki-3', officer: 'soldierSeki', side: 'wa', x: 7, y: 8, level: 6 },
    { id: 'seki-4', officer: 'soldierSeki', side: 'wa', x: 9, y: 5, level: 7, ai: 'hold' },
    { id: 'seki-5', officer: 'soldierSeki', side: 'wa', x: 10, y: 7, level: 7, ai: 'hold' },
    { id: 'atake-1', officer: 'soldierAtake', side: 'wa', x: 10, y: 5, level: 7, ai: 'hold' },
    { id: 'atake-2', officer: 'soldierAtake', side: 'wa', x: 9, y: 7, level: 6, ai: 'hold' },
  ],
  muster: {
    size: [5, 6],
    level: 4,
    spots: [[3, 6], [2, 7], [1, 5], [1, 8]],
    choose: ['eoyeongdam', 'gwonjun', 'nadaeyong', 'songhuirip', 'yiunryong', 'wongyun'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'todo' }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'survive', side: 'joseon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('이순신 장계', 'yisunsin', '함부로 움직이지 마라. 산처럼 고요하고 무겁게 있으라.'),
        record('이순신 장계', null, '왜선 쉰 척 남짓이 옥포 선창에 나뉘어 있었다. 큰 배에는 온갖 무늬를 그린 휘장을 두르고, 붉고 흰 작은 깃발이 바람에 어지럽게 나부꼈다.'),
        guide('우리 판옥선은 두 칸 떨어진 적도 대포로 칩니다. 날렵한 세키부네가 옆에 붙으면 손해이니, 멀리서 먼저 치십시오!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['seki-4', 'seki-5', 'atake-1', 'atake-2'], ai: 'advance' }],
      talk: [
        record('이순신 장계', null, '적은 우리 배를 보고 엎어지고 허둥대며 저마다 배에 올라, 바다 가운데로는 나오지 못하고 기슭을 따라 배를 저었다.'),
        adapted('todo', '조선에 아직 수군이 남아 있었단 말이냐? 배를 내어라!'),
        guide('이제야 배를 풀어 나옵니다. 동쪽으로 치고 서쪽으로 에워쌉시다!'),
      ],
    },
  ],
  focus: 'yisunsin',
};
