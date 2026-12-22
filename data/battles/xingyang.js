import { adapted, guideBy, record } from './lines.js';

// 형양에서 탈출하는 전투. 기신이 동문으로 나가 속이고 유방이 서문으로 빠져나간 일은 『사기』 항우본기를 따른다.
// 맵과 배치, 병력, 턴, 탈출하는 칸은 게임용 각색이다.
const guide = guideBy('chenping');
const chu = ['chu-infantry-1', 'chu-infantry-2', 'chu-infantry-3', 'chu-archer-1', 'chu-cavalry-1', 'chu-cavalry-2', 'xiangyu'];

export const xingyang = {
  title: '형양 탈출',
  victory: { title: '탈출 성공', verb: '탈출' },
  goal: '목표: 유방이 서쪽 끝 노란 칸으로 탈출 · 유방이 퇴각하면 패배 · 도전: 7턴 안에 탈출',
  rows: [
    'rrrrrrrrrrrrrrr',
    'frrr.rrrrrrrrrr',
    '.f....f....f...',
    '....f....ccc...',
    '.........ccc.f.',
    '..f...f..ccc...',
    '.........ccc...',
    '....f....ccc.f.',
    '.f.....f.......',
    'f....f....f....',
    'mmfm...fmm..fmm',
    'mmmmmfmmmmmfmmm',
  ],
  sides: ['han', 'chu'],
  units: [
    { officer: 'liubang', side: 'han', x: 10, y: 5, level: 16 },
    { officer: 'chenping', side: 'han', x: 10, y: 6, level: 16 },
    { officer: 'xiangyu', side: 'chu', x: 14, y: 5, level: 21, ai: 'hold' },
    { id: 'chu-cavalry-1', officer: 'soldierCavalry', side: 'chu', x: 13, y: 3, level: 18, ai: 'hold' },
    { id: 'chu-cavalry-2', officer: 'soldierCavalry', side: 'chu', x: 13, y: 8, level: 18, ai: 'hold' },
    { id: 'chu-infantry-1', officer: 'soldierInfantry', side: 'chu', x: 6, y: 4, level: 18, ai: 'hold' },
    { id: 'chu-infantry-2', officer: 'soldierInfantry', side: 'chu', x: 6, y: 6, level: 18, ai: 'hold' },
    { id: 'chu-infantry-3', officer: 'soldierInfantry', side: 'chu', x: 3, y: 5, level: 17, ai: 'hold' },
    { id: 'chu-archer-1', officer: 'soldierArcher', side: 'chu', x: 2, y: 3, level: 18, ai: 'hold' },
    { id: 'west-infantry-1', name: '길목을 지키는 보병', officer: 'soldierInfantry', side: 'chu', x: 0, y: 4, level: 18, ai: 'guard' },
    { id: 'west-archer', name: '길목을 지키는 궁병', officer: 'soldierArcher', side: 'chu', x: 0, y: 5, level: 18, ai: 'guard' },
    { id: 'west-infantry-2', name: '길목을 지키는 보병', officer: 'soldierInfantry', side: 'chu', x: 0, y: 6, level: 18, ai: 'guard' },
  ],
  muster: {
    size: [3, 4],
    level: 16,
    spots: [[9, 5], [9, 4]],
    choose: ['xiahouying', 'fankuai', 'zhangliang', 'luwan'].map((officer) => ({ officer })),
  },
  win: [{ type: 'reach', unit: 'liubang', cells: [[0, 4], [0, 5], [0, 6]] }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'within', turn: 7, text: '7턴 안에 탈출' }],
  turns: [
    {
      turn: 1,
      effects: [
        { type: 'flags', side: 'han', cells: [[12, 4], [12, 5], [12, 6]] },
        { type: 'confuse', side: 'chu' },
      ],
      talk: [
        record('항우본기', null, '밤에 갑옷을 입힌 여자 2천 명이 형양의 동문으로 나오자, 초나라 군대가 사방에서 달려들었다. 기신은 왕의 수레를 타고 나갔다.'),
        record('항우본기', 'jixin', '성안에 먹을 것이 떨어져 한왕이 항복한다!'),
        record('고조본기', null, '초나라 군사들은 모두 만세를 부르며 동쪽으로 구경하러 갔다.'),
        guide('초군은 이번 차례를 쉽니다. 서쪽 끝의 노란 칸에서 대왕께서 행동을 마치시면 빠져나갈 수 있습니다.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: chu, ai: 'advance' }],
      talk: [
        adapted('xiangyu', '속았다! 저 수레에 탄 자는 한왕이 아니다. 어서 뒤쫓아라!'),
        guide('이제 초군이 모두 쫓아옵니다. 제 혼란으로 길을 막은 적을 한 차례 쉬게 할 수 있습니다.'),
      ],
    },
  ],
  focus: 'liubang',
};
