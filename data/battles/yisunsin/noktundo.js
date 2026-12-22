import { guideBy, record } from '../lines.js';

// 녹둔도. 짙은 안개, 추수하러 나가 비어 있던 목책, 마니응개가 해자를 뛰어넘다 이몽서의 화살에 맞은 일, 이순신과 이경록의 추격은
// 『이충무공전서』 권13에 실린 『징비록』과 『제승방략』을, 이순신이 화살을 몰래 뽑은 일과 이운룡의 추격은 권9 행록을 따른다.
// 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('yigyeongrok');

export const noktundo = {
  title: '녹둔도 전투',
  goal: '목표: 마니응개 격파 · 이순신이 퇴각하면 패배 · 도전: 장수 전원 생존',
  theme: 'fog',
  rows: [
    'rrrrrrrrrrrrrrr',
    '.f...f....rrrrr',
    '.......f.....f.',
    '..f.........f..',
    '.......f.......',
    '.cccc......f...',
    '.c..c..........',
    '....c....f.....',
    '.cccc.......f..',
    '..f.....f......',
    'f....f......f.f',
  ],
  sides: ['joseon', 'jurchen'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 3, y: 6 },
    { officer: 'yigyeongrok', side: 'joseon', x: 4, y: 7 },
    { officer: 'niungeuggae', side: 'jurchen', x: 11, y: 6, level: 3, ai: 'hold' },
    { id: 'rider-1', name: '여진 기병', officer: 'soldierCavalry', side: 'jurchen', x: 8, y: 5, level: 2 },
    { id: 'rider-2', name: '여진 기병', officer: 'soldierCavalry', side: 'jurchen', x: 9, y: 8, level: 1 },
    { id: 'rider-3', name: '여진 기병', officer: 'soldierCavalry', side: 'jurchen', x: 10, y: 4, level: 1, ai: 'hold' },
    { id: 'archer-1', name: '여진 궁병', officer: 'soldierArcher', side: 'jurchen', x: 8, y: 7, level: 2 },
    { id: 'archer-2', name: '여진 궁병', officer: 'soldierArcher', side: 'jurchen', x: 11, y: 7, level: 2, ai: 'hold' },
  ],
  muster: {
    size: [3, 4],
    level: 1,
    spots: [[4, 5], [4, 8]],
    choose: ['yiunryong', 'yimongseo', 'imgyeongbeon'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'niungeuggae' }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'survive', side: 'joseon', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('징비록', null, '하루는 안개가 짙게 끼었다. 군사들은 모두 벼를 거두러 나가고 목책 안에는 겨우 열 사람 남짓뿐이었다. 갑자기 말을 탄 적이 사방에서 모여들었다.'),
        guide('목책에 기대어 막읍시다. 목책은 성처럼 피해를 줄여 주고, 턴마다 병력도 조금씩 돌아옵니다.'),
      ],
    },
    {
      turn: 3,
      effects: [
        { type: 'hurt', unit: 'yisunsin', rate: 0.1 },
        { type: 'order', units: ['niungeuggae', 'rider-3', 'archer-2'], ai: 'advance' },
      ],
      talk: [
        record('이충무공전서 행록', null, '이순신도 화살에 맞아 왼쪽 다리를 다쳤다. 그러나 군사들이 놀랄까 염려하여 몰래 화살을 뽑아 버렸을 뿐이다.'),
        record('제승방략', null, '추장 마니응개가 해자를 뛰어넘어 들어와 목책에 오르려 했다.'),
        guide('적의 추장이 직접 나섭니다. 저자를 쓰러뜨리면 나머지는 물러갈 것이오!'),
      ],
    },
  ],
  focus: 'yisunsin',
};
