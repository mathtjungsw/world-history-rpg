import { adapted, guideBy, record } from '../lines.js';

// 트레비아. 마고의 매복, 아침을 굶고 언 강을 건넌 로마군, 양 날개의 코끼리는 폴리비오스 『역사』 3권 71~74장과
// 리비우스 『로마사』 21권 54~56장을 따른다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('mago');
const ambush = ['mago', 'ambush-infantry', 'ambush-cavalry'];

export const trebia = {
  title: '트레비아 전투',
  goal: '목표: 셈프로니우스 격파 · 한니발이 퇴각하면 패배 · 도전: 9턴 안에 승리',
  theme: 'snow',
  rows: [
    '.f......f...rrr',
    '..........f.rrr',
    'f...f......rrr.',
    '...........rrr.',
    '..........rrr..',
    '.f........rrr..',
    '.......f...rrr.',
    '...........rrr.',
    'f...f.......rrr',
    '......ff..f.rrr',
    '..f...ffff...rr',
  ],
  sides: ['carthage', 'rome'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 1, y: 4, level: 4 },
    { officer: 'mago', side: 'carthage', x: 7, y: 9, level: 4, ai: 'guard' },
    { id: 'ambush-infantry', name: '숨은 보병', officer: 'soldierInfantry', side: 'carthage', x: 6, y: 10, level: 3, ai: 'guard' },
    { id: 'ambush-cavalry', name: '숨은 기병', officer: 'soldierCavalry', side: 'carthage', x: 8, y: 10, level: 3, ai: 'guard' },
    { id: 'elephant-1', officer: 'soldierElephant', side: 'carthage', x: 3, y: 1, level: 3 },
    { id: 'elephant-2', officer: 'soldierElephant', side: 'carthage', x: 3, y: 7, level: 3 },
    { officer: 'sempronius', side: 'rome', x: 13, y: 4, level: 5, ai: 'hold' },
    { id: 'rome-infantry-1', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 8, y: 2, level: 3 },
    { id: 'rome-infantry-2', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 8, y: 4, level: 3 },
    { id: 'rome-infantry-3', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 8, y: 5, level: 3 },
    { id: 'rome-infantry-4', name: '동맹 보병', officer: 'soldierInfantry', side: 'rome', x: 12, y: 3, level: 4, ai: 'hold' },
    { id: 'rome-infantry-5', name: '동맹 보병', officer: 'soldierInfantry', side: 'rome', x: 12, y: 5, level: 3, ai: 'hold' },
    { id: 'rome-archer-1', name: '로마 투창병', officer: 'soldierArcher', side: 'rome', x: 9, y: 3, level: 3 },
    { id: 'rome-archer-2', name: '로마 투창병', officer: 'soldierArcher', side: 'rome', x: 10, y: 5, level: 3 },
    { id: 'rome-cavalry-1', name: '로마 기병', officer: 'soldierCavalry', side: 'rome', x: 7, y: 1, level: 3 },
    { id: 'rome-cavalry-2', name: '로마 기병', officer: 'soldierCavalry', side: 'rome', x: 8, y: 6, level: 3 },
  ],
  muster: {
    size: [5, 6],
    level: 4,
    spots: [[3, 4], [3, 3], [2, 5], [2, 3]],
    choose: ['maharbal', 'surus', 'hanno', 'himilco', 'magilus', 'hasdrubal', 'synhalus'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'sempronius' }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'within', turn: 9, text: '9턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'weaken', side: 'rome', rate: 0.92 }],
      talk: [
        record('폴리비오스 역사 3권', null, '한겨울의 눈 내리는 날이었다. 로마군은 아침도 먹지 못하고 나와, 비로 불어난 강을 가슴까지 잠기며 건넜다. 카르타고군은 밥을 먹고 불 가에서 몸에 기름을 바르고 있었다.'),
        guide('형님, 저는 시냇가 덤불에 숨었습니다. 언 몸으로 나온 로마군은 공격력과 방어력이 떨어졌습니다. 앞에서 버텨 주십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'confuse', side: 'rome' }, { type: 'order', units: ambush, ai: 'advance' }],
      talk: [
        record('폴리비오스 역사 3권', null, '바로 그때 숨어 있던 군사들이 뛰어나와 로마군의 한가운데 뒤쪽을 쳤다. 로마군 전체가 크게 놀라 어지러워졌다.'),
        guide('지금입니다! 로마군이 놀라 이번 차례에는 움직이지 못합니다.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['sempronius', 'rome-infantry-4', 'rome-infantry-5'], ai: 'advance' }],
      talk: [adapted('sempronius', '물러서지 마라! 새 집정관이 오기 전에, 내 손으로 이 전쟁을 끝낼 것이다!')],
    },
  ],
  focus: 'hannibal',
};
