import { adapted, guideBy, record } from '../lines.js';

// 자마. 나팔 소리에 놀란 코끼리, 뒤로 돌아온 마시니사와 라일리우스의 기병, 몇 기와 하드루메툼으로 빠져나간 한니발은
// 폴리비오스 『역사』 15권 11~15장을 따른다. 역사에서 한니발은 이 싸움에 졌고, 게임에서도 이기는 대신 살아서 빠져나간다.
// 맵과 배치, 병력, 턴, 함께 빠져나가는 장수는 게임용 각색이다.
const guide = guideBy('tychaeus');
const chasers = ['masinissa', 'laelius', 'numidian-rider-1', 'italian-rider', 'triarii-1'];

export const zama = {
  title: '자마 전투',
  victory: { title: '탈출 성공', verb: '탈출' },
  goal: '목표: 한니발이 동쪽 끝 노란 칸으로 탈출 · 한니발이 퇴각하면 패배 · 도전: 장수 전원 생존',
  rows: [
    'f....f.....f...',
    '...f......f....',
    '......f........',
    '.f.........f...',
    '........f......',
    '....f.......f..',
    '...............',
    '.f.......f.....',
    '.....f.......f.',
    '...f......f....',
    'f......f.....ff',
  ],
  sides: ['carthage', 'rome'],
  units: [
    { officer: 'hannibal', side: 'carthage', x: 2, y: 5, level: 9 },
    { officer: 'tychaeus', side: 'carthage', x: 2, y: 3, level: 8 },
    { id: 'elephant-1', officer: 'soldierElephant', side: 'carthage', x: 5, y: 3, level: 8 },
    { id: 'elephant-2', officer: 'soldierElephant', side: 'carthage', x: 5, y: 4, level: 8 },
    { id: 'elephant-3', officer: 'soldierElephant', side: 'carthage', x: 5, y: 7, level: 8 },
    { id: 'veteran-infantry', name: '이탈리아에서 온 노병', officer: 'soldierInfantry', side: 'carthage', x: 3, y: 5, level: 8 },
    { officer: 'scipio', side: 'rome', x: 10, y: 5, level: 9, ai: 'guard' },
    { officer: 'masinissa', side: 'rome', x: 13, y: 10, level: 8, ai: 'guard' },
    { officer: 'laelius', side: 'rome', x: 13, y: 0, level: 7, ai: 'guard' },
    { id: 'numidian-rider-1', name: '마시니사의 기병', officer: 'soldierCavalry', side: 'rome', x: 12, y: 10, level: 5, ai: 'guard' },
    { id: 'italian-rider', name: '라일리우스의 기병', officer: 'soldierCavalry', side: 'rome', x: 12, y: 0, level: 6, ai: 'guard' },
    { id: 'hastati-1', name: '하스타티', officer: 'soldierInfantry', side: 'rome', x: 8, y: 3, level: 7, ai: 'hold' },
    { id: 'hastati-2', name: '하스타티', officer: 'soldierInfantry', side: 'rome', x: 8, y: 5, level: 7, ai: 'hold' },
    { id: 'hastati-3', name: '하스타티', officer: 'soldierInfantry', side: 'rome', x: 8, y: 7, level: 7, ai: 'hold' },
    { id: 'triarii-1', name: '트리아리', officer: 'soldierInfantry', side: 'rome', x: 11, y: 4, level: 8, ai: 'hold' },
    { id: 'velites-1', name: '벨리테스', officer: 'soldierArcher', side: 'rome', x: 9, y: 4, level: 7, ai: 'hold' },
    { id: 'velites-2', name: '벨리테스', officer: 'soldierArcher', side: 'rome', x: 9, y: 6, level: 6, ai: 'hold' },
  ],
  muster: {
    size: [5, 6],
    level: 8,
    spots: [[3, 4], [3, 6], [2, 6], [2, 4]],
    choose: ['magilus', 'hanno', 'synhalus', 'hasdrubal', 'maharbal', 'himilco'].map((officer) => ({ officer })),
  },
  win: [{ type: 'reach', unit: 'hannibal', cells: [[14, 3], [14, 4], [14, 5], [14, 6], [14, 7]] }],
  lose: [{ type: 'defeat', unit: 'hannibal' }],
  bonus: [{ type: 'survive', side: 'carthage', generals: true, text: '장수 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('폴리비오스 역사 15권', null, '한니발은 여든 마리가 넘는 코끼리를 맨 앞에, 그 뒤에 용병과 카르타고 사람들을, 맨 뒤에 이탈리아에서 데려온 군사를 세웠다. 로마의 스키피오는 코끼리가 지나갈 길을 비워 두고 기다렸다.'),
        guide('기록에 남은 대로, 이 싸움은 이길 수 없습니다. 로마군의 줄을 뚫고 동쪽 끝의 노란 칸에 이르러 하드루메툼으로 빠져나가십시오.'),
      ],
    },
    {
      turn: 2,
      effects: [{ type: 'confuse', units: ['elephant-1', 'elephant-3'] }],
      talk: [
        record('폴리비오스 역사 15권', null, '사방에서 나팔 소리가 울리자 놀란 코끼리 몇 마리가 되돌아서 아군의 기병에게 달려들었다. 나머지는 로마군이 비워 둔 길로 그대로 빠져나가 버렸다.'),
        guide('코끼리 두 부대가 놀라 이번 차례에는 말을 듣지 않습니다. 기다리지 말고 나아가십시오!'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: chasers, ai: 'advance' }],
      talk: [
        record('폴리비오스 역사 15권', null, '두 보병의 싸움은 오래도록 승부가 나지 않았다. 바로 그때, 뒤쫓기를 마친 마시니사와 라일리우스의 기병이 돌아와 한니발의 뒤를 쳤다.'),
        adapted('scipio', '때맞춰 돌아왔구나. 한니발을 놓치지 마라!'),
        guide('적의 기병이 양쪽에서 돌아옵니다. 에워싸이기 전에 빠져나가십시오!'),
      ],
    },
  ],
  focus: 'hannibal',
};
