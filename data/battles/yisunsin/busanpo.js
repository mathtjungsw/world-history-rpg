import { adapted, guideBy, record } from '../lines.js';

// 부산포. 선창에 늘어선 배 오백여 척, 초량목의 선봉 네 척, 여섯 곳에 나뉘어 산 위에서 쏜 왜군, 정운과 거북선의 돌격은
// 『이충무공전서』 권2 「부산파왜병장」을, 날이 저물기 전에 치자는 정운의 말은 권13에 실린 『선묘중흥지』를 따른다.
// 실제로는 정운이 이 싸움에서 전사했다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jeongun');
const moored = ['waCaptain', 'moored-1', 'moored-2', 'moored-3'];

export const busanpo = {
  title: '부산포 해전',
  goal: '목표: 선창에 묶인 배 네 척을 모두 격파 · 이순신이 퇴각하면 패배 · 도전: 정운 생존',
  sea: true,
  rows: [
    'mmmmmmmmmmfmmmm',
    'mf.cc...f..mfmm',
    'm..cc.......fmm',
    'm............mm',
    'sssssssssssss.m',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'sssssssssssssss',
    'ssssssssfmmssss',
    'sssssssmmmfmsss',
  ],
  sides: ['joseon', 'wa'],
  units: [
    { officer: 'yisunsin', side: 'joseon', x: 2, y: 10, level: 20 },
    { officer: 'jeongun', side: 'joseon', x: 4, y: 9, level: 20 },
    { officer: 'waCaptain', name: '부산의 왜장', side: 'wa', x: 9, y: 4, level: 27, ai: 'guard' },
    { id: 'moored-1', name: '묶인 아타케부네', officer: 'soldierAtake', side: 'wa', x: 3, y: 4, level: 25, ai: 'guard' },
    { id: 'moored-2', name: '묶인 아타케부네', officer: 'soldierAtake', side: 'wa', x: 6, y: 4, level: 25, ai: 'guard' },
    { id: 'moored-3', name: '묶인 아타케부네', officer: 'soldierAtake', side: 'wa', x: 11, y: 4, level: 24, ai: 'guard' },
    { id: 'van-1', name: '선봉 세키부네', officer: 'soldierSeki', side: 'wa', x: 6, y: 7, level: 25 },
    { id: 'van-2', name: '선봉 세키부네', officer: 'soldierSeki', side: 'wa', x: 7, y: 6, level: 25 },
    { id: 'van-3', name: '선봉 세키부네', officer: 'soldierSeki', side: 'wa', x: 8, y: 8, level: 25 },
    { id: 'van-4', name: '선봉 세키부네', officer: 'soldierSeki', side: 'wa', x: 9, y: 7, level: 24 },
    { id: 'seki-1', officer: 'soldierSeki', side: 'wa', x: 12, y: 6, level: 25, ai: 'hold' },
    { id: 'seki-2', officer: 'soldierSeki', side: 'wa', x: 5, y: 5, level: 25, ai: 'hold' },
    { id: 'hill-1', name: '언덕의 조총병', officer: 'soldierArcher', side: 'wa', x: 4, y: 3, level: 25, ai: 'guard', ashore: true },
    { id: 'hill-2', name: '언덕의 조총병', officer: 'soldierArcher', side: 'wa', x: 7, y: 3, level: 24, ai: 'guard', ashore: true },
    { id: 'hill-3', name: '언덕의 조총병', officer: 'soldierArcher', side: 'wa', x: 10, y: 3, level: 25, ai: 'guard', ashore: true },
  ],
  muster: {
    size: [7, 8],
    level: 20,
    spots: [[4, 8], [3, 8], [2, 8], [3, 10], [1, 9], [5, 10]],
    choose: ['yieonryang', 'gwonjun', 'uineung', 'eoyeongdam', 'yieokgi', 'nadaeyong', 'songhuirip', 'yiunryong'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeatAll', units: moored }],
  lose: [{ type: 'defeat', unit: 'yisunsin' }],
  bonus: [{ type: 'survive', units: ['jeongun'], text: '정운 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('이순신 장계', null, '적선은 모두 오백여 척으로 선창 동쪽 산기슭 아래 늘어서 있었고, 앞장선 큰 배 네 척이 초량목으로 나오고 있었다.'),
        record('이순신 장계', 'yisunsin', '우리의 위세로 지금 치지 않고 돌아가면 적은 반드시 우리를 업신여길 것이다. 깃발을 올려라!'),
        guide('제가 앞장서겠습니다. 언덕 위에서도 총을 쏘아 대니, 묶인 배만 깨뜨리고 오래 머물지 마십시오.'),
      ],
    },
    {
      turn: 2,
      talk: [
        record('선묘중흥지', null, '정걸이 정운에게 날이 저물고 적의 기세가 세니 쉬었다가 내일 싸우자고 했다.'),
        record('선묘중흥지', 'jeongun', '나는 적과 함께 살지 않기로 맹세했소. 어찌 내일을 기다리겠소!'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['seki-1', 'seki-2'], ai: 'advance' }, { type: 'hurt', unit: 'jeongun', rate: 0.2 }],
      talk: [
        record('이순신 장계', null, '적은 모두 산으로 올라가 여섯 곳에 나뉘어 총과 화살을 우박처럼 쏘았다. 모과만 한 쇠 탄환과 사발만 한 돌덩이가 우리 배에 떨어졌다.'),
        adapted('yisunsin', '정 만호, 너무 깊이 들어갔소! 배를 물려 다치지 않게 하시오.'),
      ],
    },
  ],
  focus: 'yisunsin',
};
