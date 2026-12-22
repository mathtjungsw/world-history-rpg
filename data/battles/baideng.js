import { adapted, guideBy, record } from './lines.js';

// 백등산에서 버티는 전투. 이레 동안의 포위와 방향마다 다른 말의 색, 연지에게 보낸 선물은 『사기』 흉노열전을 따른다.
// 맵과 배치, 병력은 게임용 각색이며, 한 턴을 하루로 친다.
const guide = guideBy('chenping');

export const baideng = {
  title: '백등산 포위',
  theme: 'snow',
  victory: { title: '포위를 벗어남', report: '끝까지 버티고 탈출' },
  goal: '목표: 7턴이 끝날 때까지 버티기 · 유방이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    '..f.....f....',
    '.......f...f.',
    'f...f........',
    '....mfm.m..f.',
    '...mmffmm....',
    '.f..f..fm....',
    '...mf..fmm...',
    '....mmfm..f..',
    '.f....f......',
    '...f.....f...',
    'f......f....f',
  ],
  sides: ['han', 'xiongnu'],
  units: [
    { officer: 'liubang', side: 'han', x: 5, y: 5, level: 5, ai: 'guard' },
    { officer: 'chenping', side: 'han', x: 6, y: 5, level: 5, ai: 'guard' },
    { id: 'han-infantry-1', officer: 'soldierInfantry', side: 'han', x: 4, y: 5, level: 6, ai: 'guard' },
    { id: 'han-infantry-2', officer: 'soldierInfantry', side: 'han', x: 6, y: 7, level: 6, ai: 'guard' },
    { officer: 'modu', side: 'xiongnu', x: 11, y: 5, level: 7 },
    { id: 'white-1', name: '흰말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 0, y: 4, level: 5 },
    { id: 'white-2', name: '흰말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 0, y: 6, level: 5 },
    { id: 'white-3', name: '흰말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 0, y: 5, level: 5 },
    { id: 'blue-1', name: '푸른말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 12, y: 3, level: 5 },
    { id: 'blue-2', name: '푸른말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 12, y: 7, level: 5 },
    { id: 'black-1', name: '검은말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 5, y: 0, level: 5 },
    { id: 'black-2', name: '검은말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 7, y: 0, level: 5 },
    { id: 'red-3', name: '붉은말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 7, y: 10, level: 5 },
    { id: 'red-1', name: '붉은말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 6, y: 10, level: 5 },
    { id: 'red-2', name: '붉은말 기병', officer: 'soldierCavalry', side: 'xiongnu', x: 8, y: 10, level: 5 },
  ],
  muster: {
    size: [5, 7],
    level: 5,
    ai: 'guard',
    spots: [[6, 6], [5, 4], [7, 5], [6, 4], [4, 6]],
    choose: ['xiahouying', 'guanying', 'zhoubo', 'fankuai', 'zhangliang', 'lishang'].map((officer) => ({ officer })),
  },
  win: [{ type: 'after', turn: 7 }, { type: 'rout', side: 'xiongnu' }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'survive', side: 'han', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('흉노열전', null, '흉노의 기병은 서쪽이 모두 흰말, 동쪽이 푸른말, 북쪽이 검은말, 남쪽이 붉은말이었다.'),
        guide('흉노를 모두 이길 필요는 없습니다. 이레를 버티면 길이 열립니다. 한 턴이 하루입니다.'),
        guide('기병은 산에 오르지 못합니다. 산과 숲을 끼고 모여 서서, 폐하께서 바깥에 서시지 않게 하십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', side: 'han', rate: 0.93 }],
      talk: [
        record('흉노열전', null, '산 위의 한나라 군대와 밖의 군대는 서로 돕지도, 식량을 보내지도 못했다.'),
        guide('추위와 굶주림으로 우리 군사의 공격력과 방어력이 조금 떨어졌습니다.'),
      ],
    },
    {
      turn: 6,
      effects: [{ type: 'weaken', side: 'xiongnu', rate: 0.85 }],
      talk: [
        record('흉노열전', null, '유방은 몰래 사신을 보내 묵돌의 아내 연지에게 후한 선물을 주었다.'),
        adapted('modu', '한왕 신의 군사는 왜 아직 오지 않는가? 설마 한나라와 통하는 것인가…'),
        guide('흉노가 머뭇거려 힘이 떨어졌습니다. 이틀만 더 버티십시오.'),
      ],
    },
  ],
  focus: 'liubang',
};
