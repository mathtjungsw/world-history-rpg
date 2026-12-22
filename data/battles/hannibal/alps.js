import { adapted, guideBy, record } from '../lines.js';

// 알프스의 좁은 길. 밤에 높은 곳을 먼저 차지한 일, 짐 실은 짐승들이 습격당한 일, 한니발이 위에서 내려가 친 일은
// 폴리비오스 『역사』 3권 50~53장을 따른다. 맵과 배치, 병력, 턴, 마길루스의 활약은 게임용 각색이다.
const guide = guideBy('magilus');

export const alps = {
  title: '알프스의 좁은 길',
  goal: '목표: 알로브로게스 족장 격파 · 한니발이 퇴각하면 패배 · 도전: 짐 나르는 부대 생존',
  sideNames: { tribe: '알로브로게스 부족' },
  theme: 'snow',
  rows: [
    'mmmm.f.mmmmmmmm',
    'mm.....fmm....m',
    'm..f......f...m',
    '.....mm.......m',
    '...mmmmm..f...m',
    '..f.mm......mmm',
    '......f...mmmmm',
    'f........f.f..m',
    'mm..f.........m',
    'mmmm...mm...f.m',
    'mmmmmmmmmmmmmmm',
  ],
  sides: ['carthage', 'tribe'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 3, y: 2, level: 3 },
    { officer: 'magilus', side: 'carthage', x: 3, y: 6, level: 3 },
    { id: 'baggage', name: '짐 나르는 부대', officer: 'soldierInfantry', side: 'carthage', x: 1, y: 6, level: 1, ai: 'guard' },
    { id: 'alps-elephant', officer: 'soldierElephant', side: 'carthage', x: 2, y: 7, level: 3 },
    { officer: 'allobrogesChief', side: 'tribe', x: 11, y: 3, level: 4, ai: 'hold' },
    { id: 'allobroges-infantry-1', name: '알로브로게스 전사', officer: 'soldierInfantry', side: 'tribe', x: 6, y: 3, level: 2 },
    { id: 'allobroges-infantry-2', name: '알로브로게스 전사', officer: 'soldierInfantry', side: 'tribe', x: 7, y: 6, level: 2 },
    { id: 'allobroges-infantry-3', name: '알로브로게스 전사', officer: 'soldierInfantry', side: 'tribe', x: 9, y: 4, level: 3, ai: 'hold' },
    { id: 'allobroges-infantry-4', name: '알로브로게스 전사', officer: 'soldierInfantry', side: 'tribe', x: 11, y: 8, level: 2, ai: 'hold' },
    { id: 'allobroges-archer-1', name: '돌을 던지는 전사', officer: 'soldierArcher', side: 'tribe', x: 5, y: 5, level: 2, ai: 'hold' },
    { id: 'allobroges-archer-2', name: '돌을 던지는 전사', officer: 'soldierArcher', side: 'tribe', x: 8, y: 0, level: 2, ai: 'hold' },
    { id: 'allobroges-archer-3', name: '돌을 던지는 전사', officer: 'soldierArcher', side: 'tribe', x: 12, y: 4, level: 2, ai: 'hold' },
  ],
  muster: {
    size: [4, 5],
    level: 3,
    spots: [[4, 3], [2, 5], [3, 3]],
    choose: ['mago', 'surus', 'hasdrubal', 'maharbal', 'hanno', 'himilco', 'synhalus'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'allobrogesChief' }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'survive', units: ['baggage'], text: '짐 나르는 부대 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('폴리비오스 역사 3권', null, '적이 낮에는 높은 곳을 지키다가 밤이면 마을로 돌아간다는 것을 알아내자, 한니발은 불을 피워 둔 채 날랜 군사만 골라 밤에 그곳을 먼저 차지했다.'),
        guide('날이 밝자 저들이 길게 늘어선 짐 행렬을 노립니다. 짐을 잃으면 산을 넘을 수 없습니다.'),
        guide('산에는 기병과 코끼리가 오르지 못합니다. 산 위의 적은 보병과 활로 치십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['allobroges-infantry-4', 'allobroges-archer-1', 'allobroges-archer-2'], ai: 'advance' }],
      talk: [
        record('폴리비오스 역사 3권', null, '길은 좁고 거칠고 양옆은 낭떠러지였다. 상처 입은 말들이 날뛰어 행렬을 들이받자, 짐승들이 짐을 진 채 수없이 떨어졌다.'),
        adapted('allobrogesChief', '여기는 우리 산이다. 저 짐과 말을 모두 빼앗아라!'),
      ],
    },
    {
      turn: 5,
      effects: [
        { type: 'weaken', side: 'tribe', rate: 0.9 },
        { type: 'order', units: ['allobrogesChief', 'allobroges-infantry-3', 'allobroges-archer-3'], ai: 'advance' },
      ],
      talk: [
        record('폴리비오스 역사 3권', null, '코끼리가 가장 큰 힘이 되었다. 코끼리가 있는 곳에는 적이 다가오지 못했다. 그 낯선 모습이 두려웠기 때문이다.'),
        guide('저들이 코끼리를 보고 겁을 먹었습니다. 공격력과 방어력이 떨어졌습니다!'),
      ],
    },
  ],
  focus: 'hannibal',
};
