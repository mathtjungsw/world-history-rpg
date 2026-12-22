import { adapted, guideBy, record } from '../lines.js';

// 안골포. 물이 얕고 좁은 포구, 꾀어도 나오지 않은 왜선, 번갈아 드나들며 싸운 일은 『이충무공전서』 권2 「견내량파왜병장」을,
// 쇠와 젖은 솜으로 감싼 배는 권9 행록을, 정운이 더 싸우자고 한 일은 권13에 실린 『선묘중흥지』를 따른다.
// 왜장 두 사람의 이름은 우리 기록에 없어 널리 알려진 설을 따랐다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jeongun');

export const angolpo = {
  title: '안골포 해전',
  goal: '목표: 구키 요시타카와 가토 요시아키를 모두 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  sea: true,
  rows: [
    'mmmmmmmmmmmmmmm',
    'mm...c.c...mmmm',
    'mf.ssssssss.fmm',
    'm..sssssssss.mm',
    'mm.sssssssss.mm',
    'mmm.sssssss.mmm',
    'mmfmssssssmfmmm',
    'mmmsssssssssmmm',
    'msssssssssssssm',
    'sssssssssssssss',
    'sssssssssssssss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 7, y: 10, level: 17 },
    { officer: 'jeongun', side: 'joseon', x: 7, y: 8, level: 17 },
    { officer: 'kuki', side: 'wa', x: 6, y: 2, level: 21, ai: 'guard' },
    { officer: 'katoyoshiaki', side: 'wa', x: 9, y: 3, level: 21, ai: 'hold' },
    { id: 'atake-1', officer: 'soldierAtake', side: 'wa', x: 5, y: 4, level: 19, ai: 'hold' },
    { id: 'atake-2', officer: 'soldierAtake', side: 'wa', x: 8, y: 4, level: 19, ai: 'hold' },
    { id: 'seki-1', officer: 'soldierSeki', side: 'wa', x: 5, y: 6, level: 19, ai: 'hold' },
    { id: 'seki-2', officer: 'soldierSeki', side: 'wa', x: 8, y: 6, level: 19, ai: 'hold' },
    { id: 'seki-3', officer: 'soldierSeki', side: 'wa', x: 6, y: 4, level: 18, ai: 'hold' },
    { id: 'seki-4', officer: 'soldierSeki', side: 'wa', x: 4, y: 3, level: 18, ai: 'hold' },
    { id: 'shore-1', name: '기슭의 조총병', officer: 'soldierArcher', side: 'wa', x: 3, y: 5, level: 19, ai: 'guard', ashore: true },
    { id: 'shore-2', name: '기슭의 조총병', officer: 'soldierArcher', side: 'wa', x: 11, y: 5, level: 19, ai: 'guard', ashore: true },
  ],
  muster: {
    size: [5, 6],
    level: 17,
    spots: [[6, 8], [8, 8], [5, 9], [9, 9]],
    choose: ['yieonryang', 'gwonjun', 'eoyeongdam', 'yieokgi', 'nadaeyong', 'songhuirip'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeatAll', units: ['kuki', 'katoyoshiaki'] }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'survive', side: 'joseon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('이순신 장계', null, '포구는 좁고 물이 얕아 썰물이 되면 뭍이 드러났다. 여러 번 꾀어냈으나 적은 한산도 바다에서 쉰아홉 척이 모두 불타 버린 것을 알고 겁을 먹어 나오지 않았다.'),
        guide('적은 포구 안에서 버틸 생각입니다. 한 척씩 닿는 데까지 다가가 치고 빠집시다. 기슭의 조총도 조심하십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['seki-1', 'seki-2', 'seki-3', 'katoyoshiaki'], ai: 'advance' }],
      talk: [
        record('선묘중흥지', 'jeongun', '아직 해가 높고 싸움은 한창인데 어찌 물러나겠습니까!'),
        record('이순신 장계', null, '이순신은 장수들을 번갈아 드나들게 하며 총통과 화살을 비처럼 쏟았다. 뒤에 숨어 있던 이억기의 배들도 달려와 함께 쳤다.'),
        adapted('katoyoshiaki', '이대로 갇혀 있을 수는 없다. 나가서 길을 연다!'),
      ],
    },
  ],
  focus: 'yisunsin',
};
