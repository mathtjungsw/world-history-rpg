import { adapted, guideBy, record } from '../lines.js';

// 트라시메노호. 안개 낀 호숫가, 세 방향의 매복은 폴리비오스 『역사』 3권 83~84장, 두카리우스가 플라미니우스를 찌른 일은
// 리비우스 『로마사』 22권 6장을 따른다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('maharbal');

export const trasimene = {
  title: '트라시메노호 전투',
  goal: '목표: 플라미니우스 격파 · 한니발이 퇴각하면 패배 · 도전: 5턴 안에 승리',
  theme: 'fog',
  rows: [
    'mmfmmmmfmmmmmfm',
    'mf..fmm..fmm..f',
    'f....f....f....',
    '..f.........f..',
    '...............',
    '....f.....f....',
    '...............',
    'rrr.......f....',
    'rrrrrr...rrrrr.',
    'rrrrrrrrrrrrrrr',
  ],
  sides: ['carthage', 'rome'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 2, y: 4, level: 5 },
    { officer: 'maharbal', side: 'carthage', x: 13, y: 3, level: 5 },
    { officer: 'ducarius', side: 'carthage', x: 8, y: 1, level: 5 },
    { id: 'libyan-infantry', name: '리비아 보병', officer: 'soldierInfantry', side: 'carthage', x: 2, y: 5, level: 4 },
    { id: 'gaul-infantry', name: '갈리아 보병', officer: 'soldierInfantry', side: 'carthage', x: 7, y: 1, level: 4 },
    { id: 'numidian-cavalry', name: '누미디아 기병', officer: 'soldierCavalry', side: 'carthage', x: 13, y: 4, level: 4 },
    { officer: 'flaminius', side: 'rome', x: 8, y: 6, level: 7 },
    { id: 'rome-infantry-1', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 5, y: 4, level: 5 },
    { id: 'rome-infantry-2', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 5, y: 6, level: 5 },
    { id: 'rome-infantry-3', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 7, y: 4, level: 5 },
    { id: 'rome-infantry-4', name: '로마 군단병', officer: 'soldierInfantry', side: 'rome', x: 9, y: 4, level: 5 },
    { id: 'rome-infantry-5', name: '동맹 보병', officer: 'soldierInfantry', side: 'rome', x: 10, y: 6, level: 5 },
    { id: 'rome-archer-1', name: '로마 투창병', officer: 'soldierArcher', side: 'rome', x: 7, y: 5, level: 5 },
    { id: 'rome-archer-2', name: '로마 투창병', officer: 'soldierArcher', side: 'rome', x: 9, y: 5, level: 5 },
    { id: 'rome-cavalry-1', name: '로마 기병', officer: 'soldierCavalry', side: 'rome', x: 11, y: 4, level: 5 },
    { id: 'rome-cavalry-2', name: '로마 기병', officer: 'soldierCavalry', side: 'rome', x: 11, y: 5, level: 5 },
  ],
  muster: {
    size: [6, 7],
    level: 5,
    spots: [[3, 3], [2, 3], [9, 2], [3, 5]],
    choose: ['mago', 'magilus', 'himilco', 'synhalus', 'hanno', 'carthalo', 'hasdrubal'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'flaminius' }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'within', turn: 5, text: '5턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'rome' }],
      talk: [
        record('폴리비오스 역사 3권', null, '그날은 안개가 몹시 짙었다. 로마군의 대부분이 골짜기에 들어서자 한니발은 신호를 보내, 사방에서 한꺼번에 쳐 내려갔다.'),
        guide('안개 속이라 로마군은 이번 차례에 우리를 알아채지 못합니다. 언덕에서 내려가 치십시오!'),
      ],
    },
    {
      turn: 2,
      talk: [
        record('폴리비오스 역사 3권', null, '안개가 짙은 데다 적이 높은 곳 여기저기에서 달려 내려와, 로마의 장교들은 무슨 일이 일어나는지조차 알 수 없었다.'),
        adapted('flaminius', '어디냐! 적은 어디에 있느냐! 대열을 지켜라. 칼로 길을 열어라!'),
      ],
    },
    {
      turn: 3,
      talk: [
        record('리비우스 로마사 22권', 'ducarius', '저자가 우리 군단을 죽이고 우리 땅과 도시를 짓밟은 자다! 억울하게 죽은 우리 동포의 넋 앞에 저자를 제물로 바치겠다!'),
        guide('인수브레스 기병 두카리우스가 집정관의 얼굴을 알아보았습니다. 함께 몰아붙이십시오!'),
      ],
    },
  ],
  focus: 'hannibal',
};
