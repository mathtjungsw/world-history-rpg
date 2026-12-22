import { adapted, guideBy, record } from '../lines.js';

// 론강 도하. 보밀카르의 아들 한노가 상류로 돌아 먼저 건넌 일, 연기 신호, 적의 천막을 태운 일은 폴리비오스 『역사』 3권 42~43장,
// 강 건너에서 맞선 볼카이족은 리비우스 『로마사』 21권 26장을 따른다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('hanno');
const camp = ['volcaeChief', 'volcae-infantry-3', 'volcae-infantry-4', 'volcae-archer-2'];

export const rhone = {
  title: '론강 도하',
  goal: '목표: 볼카이 족장 격파 · 한니발이 퇴각하면 패배 · 도전: 7턴 안에 승리',
  sideNames: { tribe: '볼카이 부족' },
  rows: [
    'f...rrr...f.ff.',
    '...rrr......f..',
    '.f..rrr..f.....',
    '....rrr........',
    '...rrr....f....',
    '...rrr.......f.',
    'f..rrr...f.....',
    '....rrr........',
    '..f.rrr....f...',
    '....rrrr..f...f',
    'f....rrr....fff',
  ],
  sides: ['carthage', 'tribe'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 2, y: 5, level: 2 },
    { officer: 'hanno', side: 'carthage', x: 12, y: 1, level: 2, ai: 'hold' },
    { id: 'hanno-infantry', name: '한노의 별동대', officer: 'soldierInfantry', side: 'carthage', x: 13, y: 1, level: 2, ai: 'hold' },
    { id: 'hanno-cavalry', name: '한노의 별동대', officer: 'soldierCavalry', side: 'carthage', x: 13, y: 2, level: 2, ai: 'hold' },
    { id: 'boat-cavalry', name: '나룻배의 기병', officer: 'soldierCavalry', side: 'carthage', x: 2, y: 3, level: 3 },
    { officer: 'volcaeChief', side: 'tribe', x: 11, y: 6, level: 2, ai: 'hold' },
    { id: 'volcae-infantry-1', name: '볼카이 전사', officer: 'soldierInfantry', side: 'tribe', x: 7, y: 4, level: 1, ai: 'hold' },
    { id: 'volcae-infantry-2', name: '볼카이 전사', officer: 'soldierInfantry', side: 'tribe', x: 7, y: 6, level: 1, ai: 'hold' },
    { id: 'volcae-infantry-3', name: '볼카이 전사', officer: 'soldierInfantry', side: 'tribe', x: 10, y: 5, level: 2, ai: 'hold' },
    { id: 'volcae-infantry-4', name: '볼카이 전사', officer: 'soldierInfantry', side: 'tribe', x: 10, y: 7, level: 2, ai: 'hold' },
    { id: 'volcae-archer-1', name: '볼카이 투창병', officer: 'soldierArcher', side: 'tribe', x: 8, y: 5, level: 1, ai: 'hold' },
    { id: 'volcae-archer-2', name: '볼카이 투창병', officer: 'soldierArcher', side: 'tribe', x: 12, y: 7, level: 1, ai: 'hold' },
    { id: 'volcae-cavalry', name: '볼카이 기병', officer: 'soldierCavalry', side: 'tribe', x: 9, y: 3, level: 2, ai: 'hold' },
  ],
  muster: {
    size: [4, 5],
    level: 2,
    spots: [[2, 4], [2, 6], [1, 5]],
    choose: ['maharbal', 'mago', 'himilco', 'hasdrubal', 'synhalus'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'volcaeChief' }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'within', turn: 7, text: '7턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('폴리비오스 역사 3권', null, '한니발은 셋째 날 밤에 보밀카르의 아들 한노에게 군사를 주어 상류로 보냈다. 그들은 뗏목을 엮어 몰래 강을 건넌 뒤, 강 건너 적의 뒤쪽으로 내려왔다.'),
        guide('장군, 저희는 벌써 강 건너에 와 있습니다. 약속대로 연기를 올리면 함께 치십시오.'),
      ],
    },
    {
      turn: 2,
      effects: [
        { type: 'confuse', side: 'tribe' },
        { type: 'order', units: ['hanno', 'hanno-infantry', 'hanno-cavalry'], ai: 'advance' },
      ],
      talk: [
        record('폴리비오스 역사 3권', null, '약속한 신호인 연기가 오르자 한니발은 모두 배에 오르게 했다. 배를 젓는 군사들은 앞을 다투어 함성을 지르며 물살과 싸웠다.'),
        record('폴리비오스 역사 3권', null, '한노의 군사들이 뜻밖에 나타나 적의 천막에 불을 질렀다. 놀란 적은 천막을 구하러 달려가기도 하고, 되돌아서 막기도 했다.'),
        guide('적이 놀라 이번 차례에는 움직이지 못합니다. 지금 건너십시오!'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: [...camp, 'volcae-infantry-1', 'volcae-infantry-2', 'volcae-archer-1', 'volcae-cavalry'], ai: 'advance' }],
      talk: [adapted('volcaeChief', '뒤에도 적이라니! 흩어지지 마라. 강으로 도로 밀어 넣어라!')],
    },
  ],
  focus: 'hannibal',
};
