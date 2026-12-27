import { adapted, guideBy, record } from '../lines.js';

// 한산도. 좁고 암초가 많은 견내량, 대여섯 척으로 꾀어낸 일, 학익진은 『이충무공전서』 권2 「견내량파왜병장」을 따른다.
// 장계에는 왜장의 이름이 없다. 와키자카 야스하루라는 것은 널리 알려진 설을 따랐다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('eoyeongdam');
const rear = ['wakizaka', 'atake-1', 'atake-2', 'atake-3', 'seki-6', 'seki-7'];

export const hansando = {
  title: '한산도 대첩',
  goal: '목표: 와키자카 야스하루 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  backdrop: { kind: 'islands' },
  rows: [
    'mmmmmsssssmmmmm',
    'mmfmmsssssmmfmm',
    'mmmmmsssssmmmmm',
    'mfmmssssssssmmm',
    'mmsssssssssssmm',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'ssssssssssmfsss',
    'fmssssssssmmfss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 7, y: 10, level: 13 },
    { officer: 'eoyeongdam', side: 'joseon', x: 6, y: 10, level: 13 },
    { officer: 'wakizaka', side: 'wa', x: 7, y: 2, level: 21, ai: 'hold' },
    { id: 'atake-1', officer: 'soldierAtake', side: 'wa', x: 6, y: 3, level: 18, ai: 'hold' },
    { id: 'atake-2', officer: 'soldierAtake', side: 'wa', x: 8, y: 3, level: 18, ai: 'hold' },
    { id: 'atake-3', officer: 'soldierAtake', side: 'wa', x: 7, y: 1, level: 18, ai: 'hold' },
    { id: 'seki-1', officer: 'soldierSeki', side: 'wa', x: 7, y: 5, level: 19 },
    { id: 'seki-2', officer: 'soldierSeki', side: 'wa', x: 5, y: 5, level: 18 },
    { id: 'seki-3', officer: 'soldierSeki', side: 'wa', x: 9, y: 5, level: 18 },
    { id: 'seki-4', officer: 'soldierSeki', side: 'wa', x: 4, y: 4, level: 18 },
    { id: 'seki-5', officer: 'soldierSeki', side: 'wa', x: 10, y: 4, level: 19 },
    { id: 'seki-6', officer: 'soldierSeki', side: 'wa', x: 6, y: 1, level: 18, ai: 'hold' },
    { id: 'seki-7', officer: 'soldierSeki', side: 'wa', x: 8, y: 1, level: 18, ai: 'hold' },
  ],
  muster: {
    size: [7, 8],
    level: 13,
    spots: [[6, 9], [8, 9], [4, 8], [10, 8], [3, 7], [11, 7]],
    choose: ['yieonryang', 'gwonjun', 'jeongun', 'yieokgi', 'nadaeyong', 'songhuirip', 'wongyun', 'yiunryong'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'wakizaka' }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'survive', side: 'joseon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('이순신 장계', 'yisunsin', '견내량은 좁고 암초가 많아 판옥선끼리 부딪히니 싸우기 어렵다. 적은 불리하면 뭍으로 올라갈 것이다. 한산도 앞바다로 끌어내자.'),
        guide('물길은 제가 잘 압니다. 먼저 간 배들이 쫓겨 오는 척하고 있으니, 넓은 바다에서 날개를 펴고 기다리십시오.'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'confuse', side: 'wa' }],
      talk: [
        record('이순신 장계', null, '적의 배들이 한꺼번에 돛을 달고 쫓아왔다. 바다 가운데로 나오자, 이순신은 모든 장수에게 학이 날개를 편 모양으로 진을 벌여 일제히 나아가게 했다.'),
        adapted('yisunsin', '돌아서라! 학익진을 펴라. 총통을 한꺼번에 놓아라!'),
        guide('갑자기 돌아선 우리를 보고 적이 얼이 빠졌습니다. 이번 차례에 적은 움직이지 못합니다!'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: rear, ai: 'advance' }],
      talk: [
        record('이순신 장계', null, '먼저 두세 척을 깨뜨리자 적은 기가 꺾여 달아나려 했다. 장수와 군사들이 이긴 기세를 타고 앞다투어 뛰어들었다.'),
        adapted('wakizaka', '물러서지 마라! 조선 수군만 꺾으면 바닷길이 모두 열린다!'),
      ],
    },
  ],
  focus: 'yisunsin',
};
