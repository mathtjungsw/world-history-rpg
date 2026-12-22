import { adapted, guideBy, record } from '../lines.js';

// 거록 전투. 배를 가라앉히고 솥을 깬 일, 사흘 치 식량, 용도를 끊은 일과 적장의 이름은 『사기』 항우본기를 따른다.
// 영포와 포장군이 먼저 강을 건넌 일도 기록에 있다. 맵과 배치, 턴 제한은 게임용 각색이다.
const guide = guideBy('yingbu');
const guards = ['wangli', 'qin-cavalry-2', 'shejian', 'qin-cavalry-1', 'qin-infantry-3', 'sujiao', 'qin-archer-2', 'qin-infantry-4', 'qin-cavalry-3'];

export const julu = {
  title: '거록 전투',
  goal: '목표: 10턴 안에 왕리 격파 · 항우가 퇴각하거나 10턴이 지나면 패배 · 도전: 6턴 안에 승리',
  rows: [
    'rrf...f.....fmm',
    'rr......f....fm',
    'rr..f......c...',
    '.r.......cccc..',
    '.....f....cc...',
    'r...........f..',
    'rr....f........',
    'rr.f......f....',
    'rr......f......',
    'rrr..f.......f.',
    'rrrf.....f..fmm',
  ],
  sides: ['chu', 'qin'],
  units: [
    { officer: 'xiangyu', side: 'chu', x: 2, y: 5, level: 4 },
    { officer: 'yingbu', side: 'chu', x: 4, y: 4, level: 3 },
    { officer: 'pujiangjun', side: 'chu', x: 3, y: 6, level: 2 },
    { id: 'chu-infantry', officer: 'soldierInfantry', side: 'chu', x: 4, y: 6, level: 3 },
    { id: 'chu-infantry-2', officer: 'soldierInfantry', side: 'chu', x: 4, y: 8, level: 3 },
    { id: 'chu-cavalry', officer: 'soldierCavalry', side: 'chu', x: 3, y: 3, level: 3 },
    { officer: 'wangli', side: 'qin', x: 11, y: 5, level: 3, ai: 'hold' },
    { id: 'sujiao', name: '소각', officer: 'soldierInfantry', side: 'qin', x: 10, y: 6, level: 3, troops: 900, ai: 'hold' },
    { id: 'shejian', name: '섭간', officer: 'soldierCavalry', side: 'qin', x: 9, y: 8, level: 3, troops: 950, ai: 'hold' },
    { id: 'qin-infantry-1', officer: 'soldierInfantry', side: 'qin', x: 7, y: 4, level: 2 },
    { id: 'qin-infantry-3', officer: 'soldierInfantry', side: 'qin', x: 7, y: 8, level: 1, ai: 'hold' },
    { id: 'qin-cavalry-1', officer: 'soldierCavalry', side: 'qin', x: 8, y: 2, level: 1, ai: 'hold' },
    { id: 'qin-cavalry-2', officer: 'soldierCavalry', side: 'qin', x: 8, y: 9, level: 2, ai: 'hold' },
    { id: 'qin-archer-1', officer: 'soldierArcher', side: 'qin', x: 8, y: 5, level: 1 },
    { id: 'qin-archer-2', officer: 'soldierArcher', side: 'qin', x: 11, y: 6, level: 2, ai: 'hold' },
    { id: 'qin-infantry-4', officer: 'soldierInfantry', side: 'qin', x: 10, y: 4, level: 2, ai: 'hold' },
    { id: 'qin-cavalry-3', officer: 'soldierCavalry', side: 'qin', x: 12, y: 7, level: 2, ai: 'hold' },
  ],
  muster: {
    size: [6, 8],
    level: 2,
    spots: [[4, 3], [4, 5], [4, 7], [3, 4], [3, 8]],
    choose: ['longju', 'fanzeng', 'zhonglimo', 'huanchu', 'jibu', 'xiangzhuang', 'xiangbo'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'wangli' }],
  lose: [{ type: 'defeat', unit: 'xiangyu' }, { type: 'after', turn: 10 }],
  bonus: [{ type: 'within', turn: 6, text: '6턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('항우본기', null, '항우는 강을 건넌 뒤 배를 모두 가라앉히고 솥과 시루를 깨고 막사를 불태웠다. 사흘 치 식량만 지니게 해, 죽기로 싸우고 물러설 마음이 없음을 보였다.'),
        guide('식량이 얼마 없습니다. 열 턴 안에 왕리를 꺾지 못하면 우리가 집니다.'),
        guide('진군은 여러 겹으로 서 있습니다. 앞줄을 먼저 무너뜨리고 함께 나아가십시오.'),
      ],
    },
    {
      turn: 3,
      talk: [
        record('항우본기', null, '거록을 구하러 온 제후들의 진영은 열 곳이 넘었지만, 아무도 감히 군사를 내지 못했다. 장수들은 모두 벽 위에서 구경만 했다.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'weaken', side: 'qin', rate: 0.88 }, { type: 'order', units: guards, ai: 'advance' }],
      talk: [
        record('항우본기', null, '초군은 진군과 아홉 번 싸워 식량을 나르는 길을 끊었다. 초나라 군사는 한 사람이 열 사람을 당해 내지 않는 이가 없었고, 함성이 하늘을 흔들었다.'),
        guide('보급이 끊겨 진군의 공격력과 방어력이 떨어졌습니다. 왕리가 나옵니다!'),
        adapted('wangli', '할아버지 왕전은 초나라를 무너뜨리셨다. 내가 여기서 물러설 수는 없다!'),
      ],
    },
  ],
  focus: 'xiangyu',
};
