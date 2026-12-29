import { adapted, guideBy, record } from '../lines.js';

// 명량. 대장선만 앞에 나아가 버틴 일, 안위와 김응함을 부른 말, 준사가 알아본 마다시는 『이충무공전서』 권8 난중일기 정유년 9월 16일을,
// 물살이 바뀌는 것은 권13에 실린 『징비록』의 "밀물을 타고 물길을 따라 쳤다"를 바탕으로 게임에 맞게 고쳤다.
// 일기에 나오는 왜장은 마다시다. 구루시마 미치후사가 이 싸움에서 죽었다는 것은 널리 알려진 설이다. 맵과 배치, 병력, 턴은 각색이다.
const guide = guideBy('anwi');
const rear = ['atake-1', 'atake-2', 'seki-7', 'seki-8'];

export const myeongnyang = {
  title: '명량 대첩',
  goal: '목표: 구루시마 미치후사 격파 · 이순신이 퇴각하면 패배 · 도전: 안위 생존',
  sea: true,
  backdrop: { kind: 'strait', reverseTurn: 4 },
  rows: [
    'mmmmmmmmmmmmmmm',
    'mmfmmmmmmmmfmmm',
    'msssmmmmmmsssmm',
    'sssssmwwmssssss',
    'sssssswwwssssss',
    'ssssswwwwwsssss',
    'sssssswwwssssss',
    'sssssmwwwmsssss',
    'msssmmmwmmmssss',
    'mmsmmfmmmmmmssm',
    'mmmmmmmmfmmmmmm',
  ],
  sides: ['joseon', 'wa'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 4, y: 5, level: 24 },
    { officer: 'anwi', side: 'joseon', x: 1, y: 5, level: 24 },
    { officer: 'kurushima', side: 'wa', x: 11, y: 5, level: 28, ai: 'hold' },
    { id: 'seki-1', officer: 'soldierSeki', side: 'wa', x: 8, y: 5, level: 25 },
    { id: 'seki-2', officer: 'soldierSeki', side: 'wa', x: 8, y: 4, level: 25 },
    { id: 'seki-3', officer: 'soldierSeki', side: 'wa', x: 8, y: 6, level: 25 },
    { id: 'seki-4', officer: 'soldierSeki', side: 'wa', x: 10, y: 4, level: 25, ai: 'hold' },
    { id: 'seki-5', officer: 'soldierSeki', side: 'wa', x: 10, y: 6, level: 25, ai: 'hold' },
    { id: 'seki-6', officer: 'soldierSeki', side: 'wa', x: 12, y: 5, level: 25, ai: 'hold' },
    { id: 'seki-7', officer: 'soldierSeki', side: 'wa', x: 12, y: 3, level: 25, ai: 'hold' },
    { id: 'seki-8', officer: 'soldierSeki', side: 'wa', x: 12, y: 7, level: 25, ai: 'hold' },
    { id: 'atake-1', officer: 'soldierAtake', side: 'wa', x: 13, y: 4, level: 25, ai: 'hold' },
    { id: 'atake-2', officer: 'soldierAtake', side: 'wa', x: 13, y: 6, level: 25, ai: 'hold' },
  ],
  muster: {
    size: [5, 6],
    level: 24,
    spots: [[1, 4], [1, 6], [0, 5], [0, 3]],
    choose: ['songyeojong', 'songhuirip', 'yuhyeong', 'nadaeyong', 'gimeungham'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'kurushima' }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'survive', units: ['anwi'], text: '안위 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'joseon', except: ['yisunsin'] }],
      talk: [
        record('이충무공전서 수록 난중일기', null, '적선 삼백서른여 척이 우리 배를 에워쌌다. 여러 장수는 적은 수로 많은 적을 맞는 싸움임을 알고 피할 꾀만 내고 있었다. 김억추의 배는 벌써 아득히 물러나 있었다.'),
        record('난중일기', 'yisunsin', '적선이 천 척이라도 우리 배를 당해 내지 못한다. 조금도 마음 흔들리지 말고 힘을 다해 적을 쏘아라!'),
        record('난중일기', null, '이순신의 배만 홀로 앞으로 나아가 지자총통과 현자총통을 어지러이 쏘았다.'),
        guide('저희는 겁에 질려 이번 차례에 움직이지 못합니다. 장군, 물목이 좁아 적은 한꺼번에 덤비지 못할 겁니다. 버텨 주십시오!'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'order', units: ['seki-4', 'seki-5'], ai: 'advance' }],
      talk: [
        record('난중일기', 'yisunsin', '안위야, 군법에 죽고 싶으냐! 네가 군법에 죽고 싶으냐! 달아난다고 어디 가서 살 것이냐!'),
        record('난중일기', null, '안위가 황급히 적선 가운데로 뛰어들었다.'),
        guide('이제 저희도 싸우겠습니다! 거센 물살 위에서는 느려지고 더 크게 다치니, 적이 물살 위에 있을 때 치십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [
        { type: 'weaken', side: 'wa', rate: 0.85 },
        { type: 'order', units: ['kurushima', 'seki-6', ...rear], ai: 'advance' },
      ],
      talk: [
        record('징비록', null, '이순신은 열두 척의 배에 대포를 싣고 밀물을 타고 이르러, 물길을 따라 적을 공격했다.'),
        adapted('kurushima', '물살이 거꾸로 돈다! 배끼리 부딪히지 않게 해라!'),
        guide('물길이 바뀌었습니다! 적의 배들이 서로 부딪혀 힘을 쓰지 못합니다. 지금입니다!'),
      ],
    },
  ],
  focus: 'yisunsin',
};
