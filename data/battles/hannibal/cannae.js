import { adapted, guideBy, record } from '../lines.js';

// 칸나이. 초승달처럼 내민 가운데, 양 끝의 리비아 보병, 뒤로 돌아온 기병, 두 집정관의 자리는 폴리비오스 『역사』 3권 113~116장,
// 오른쪽 기병을 맡은 마하르발은 리비우스 『로마사』 22권 46장을 따른다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('mago');
const rear = ['paullus', 'varro', 'rome-infantry-4', 'rome-infantry-5', 'rome-infantry-6', 'rome-archer-2', 'rome-cavalry-2'];

export const cannae = {
  title: '칸나이 전투',
  goal: '목표: 파울루스와 바로를 모두 격파 · 한니발이 퇴각하면 패배 · 도전: 8턴 안에 승리',
  rows: [
    'rrrrrrrrrrrrrrr',
    '....rrr....rrrr',
    '.........f.....',
    '...f...........',
    '...............',
    '...............',
    '...............',
    '...f...........',
    '..........f....',
    '.f.............',
    '....f....f...f.',
    'ff..........fff',
  ],
  sides: ['carthage', 'rome'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 2, y: 5, level: 7 },
    { officer: 'mago', side: 'carthage', x: 3, y: 6, level: 7 },
    { officer: 'maharbal', side: 'carthage', x: 3, y: 10, level: 7 },
    { id: 'libyan-infantry-1', name: '리비아 보병', officer: 'soldierInfantry', side: 'carthage', x: 3, y: 4, level: 6 },
    { id: 'libyan-infantry-2', name: '리비아 보병', officer: 'soldierInfantry', side: 'carthage', x: 3, y: 8, level: 6 },
    { id: 'numidian-cavalry', name: '누미디아 기병', officer: 'soldierCavalry', side: 'carthage', x: 2, y: 9, level: 6 },
    { officer: 'paullus', side: 'rome', x: 13, y: 5, level: 8, ai: 'hold' },
    { officer: 'varro', side: 'rome', x: 13, y: 8, level: 8, ai: 'hold' },
    { id: 'rome-infantry-1', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 8, y: 5, level: 6 },
    { id: 'rome-infantry-2', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 8, y: 6, level: 6 },
    { id: 'rome-infantry-3', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 8, y: 7, level: 6 },
    { id: 'rome-infantry-4', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 10, y: 5, level: 6, ai: 'hold' },
    { id: 'rome-infantry-5', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 10, y: 6, level: 6, ai: 'hold' },
    { id: 'rome-infantry-6', name: '동맹 보병', officer: 'soldierInfantry', side: 'rome', x: 10, y: 7, level: 6, ai: 'hold' },
    { id: 'rome-archer-1', name: '로마 투창병', officer: 'soldierArcher', side: 'rome', x: 9, y: 6, level: 6 },
    { id: 'rome-archer-2', name: '로마 투창병', officer: 'soldierArcher', side: 'rome', x: 11, y: 6, level: 6, ai: 'hold' },
    { id: 'rome-cavalry-1', name: '로마 기병', officer: 'soldierCavalry', side: 'rome', x: 9, y: 3, level: 6 },
    { id: 'rome-cavalry-2', name: '동맹 기병', officer: 'soldierCavalry', side: 'rome', x: 11, y: 9, level: 6, ai: 'hold' },
  ],
  muster: {
    size: [7, 8],
    level: 7,
    spots: [[4, 5], [4, 3], [4, 7], [2, 6], [3, 3]],
    choose: ['hasdrubal', 'hanno', 'carthalo', 'magilus', 'himilco', 'ducarius', 'synhalus'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeatAll', units: ['paullus', 'varro'] }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'within', turn: 8, text: '8턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('폴리비오스 역사 3권', null, '한니발은 이베리아와 갈리아 보병이 선 가운데를 앞으로 내밀어, 대열 전체를 초승달 모양으로 세웠다. 양 끝에는 로마군에게서 빼앗은 갑옷을 입은 리비아 보병을 두었다.'),
        guide('로마군은 우리의 두 배에 가깝습니다. 가운데는 밀리는 척하고, 양쪽 끝에서 감싸 안으십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'weaken', side: 'rome', rate: 0.88 }, { type: 'order', units: rear, ai: 'advance' }],
      talk: [
        record('폴리비오스 역사 3권', null, '물러나는 갈리아 보병을 좇아 로마군은 가운데로 몰려들었다. 너무 깊이 들어온 나머지, 양쪽의 리비아 보병이 옆을 치게 되었다.'),
        guide('빽빽이 몰린 로마군은 칼을 휘두르기도 어렵습니다. 공격력과 방어력이 떨어졌습니다!'),
        adapted('varro', '적이 무너진다! 뒤쪽 부대도 모두 앞으로 나와라. 오늘 끝을 낸다!'),
      ],
    },
    {
      turn: 4,
      talk: [
        record('폴리비오스 역사 3권', null, '강가의 기병을 물리친 하스드루발이 로마 군단의 뒤로 돌아와, 여러 곳에서 거듭 들이쳤다. 로마군은 이제 사방이 막혔다.'),
      ],
    },
  ],
  focus: 'hannibal',
};
