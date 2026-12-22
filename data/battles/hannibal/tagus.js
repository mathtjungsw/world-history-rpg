import { adapted, guideBy, record } from '../lines.js';

// 타구스강. 한 발 물러나 강을 사이에 두고, 건너오는 적을 기병과 코끼리로 친 일은 폴리비오스 『역사』 3권 14장과
// 리비우스 『로마사』 21권 5장을 따른다. 맵과 배치, 병력, 턴, 족장과 장수들의 활약은 게임용 각색이다.
const guide = guideBy('mago');

export const tagus = {
  title: '타구스강 전투',
  goal: '목표: 카르페타니 족장 격파 · 한니발이 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { tribe: '카르페타니 부족' },
  rows: [
    'f..f...rr..f..m',
    '....f..rr....ff',
    '......rr...f...',
    'f.....rr.......',
    '.....rr...f....',
    '..f..rr......f.',
    '.....rr..f.....',
    '......rr.....f.',
    'f.f...rr...f...',
    'm..f...rr....fm',
  ],
  sides: ['carthage', 'tribe'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 2, y: 4, level: 1 },
    { officer: 'mago', side: 'carthage', x: 3, y: 6, level: 1 },
    { id: 'elephant-1', officer: 'soldierElephant', side: 'carthage', x: 4, y: 3, level: 1 },
    { id: 'elephant-2', officer: 'soldierElephant', side: 'carthage', x: 4, y: 7, level: 1 },
    { id: 'numidian-cavalry', name: '누미디아 기병', officer: 'soldierCavalry', side: 'carthage', x: 2, y: 5, level: 2 },
    { officer: 'carpetaniChief', side: 'tribe', x: 11, y: 5, level: 1, ai: 'hold' },
    { id: 'tribe-infantry-1', name: '카르페타니 전사', officer: 'soldierInfantry', side: 'tribe', x: 8, y: 4, level: 1 },
    { id: 'tribe-infantry-2', name: '카르페타니 전사', officer: 'soldierInfantry', side: 'tribe', x: 8, y: 6, level: 1 },
    { id: 'tribe-infantry-4', name: '바카이이 전사', officer: 'soldierInfantry', side: 'tribe', x: 9, y: 8, level: 1, ai: 'hold' },
    { id: 'tribe-cavalry', name: '카르페타니 기병', officer: 'soldierCavalry', side: 'tribe', x: 10, y: 3, level: 1, ai: 'hold' },
    { id: 'tribe-archer', name: '투창병', officer: 'soldierArcher', side: 'tribe', x: 10, y: 6, level: 1, ai: 'hold' },
  ],
  muster: {
    size: [3, 4],
    level: 1,
    spots: [[3, 5], [3, 3], [2, 6]],
    choose: ['surus', 'maharbal', 'hanno', 'himilco', 'hasdrubal', 'synhalus'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'carpetaniChief' }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'within', turn: 9, text: '9턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('폴리비오스 역사 3권', null, '한니발은 침착하게 천천히 물러나 자기와 적 사이에 타구스강을 두고, 강을 건너는 곳에서 싸웠다. 코끼리 마흔 마리쯤도 함께 있었다.'),
        guide('강 위에 선 부대는 방어력이 떨어집니다. 적이 물에 들어왔을 때 치십시오.'),
        guide('코끼리는 병력이 많고 기병에게 강하지만, 화살과 투창에는 약합니다. 산과 강에는 들어가지 못하니 강가에 세워 두십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['carpetaniChief', 'tribe-infantry-4', 'tribe-archer', 'tribe-cavalry'], ai: 'advance' }],
      talk: [
        adapted('carpetaniChief', '저놈들은 겁이 나서 물러난 것이다! 강만 건너면 우리 것이다. 모두 뛰어들어라!'),
        record('폴리비오스 역사 3권', null, '코끼리들은 강가를 오르내리며, 물에서 막 나오는 적을 붙잡아 쓰러뜨렸다.'),
        guide('족장이 나옵니다. 그를 꺾으면 이깁니다.'),
      ],
    },
  ],
  focus: 'hannibal',
};
