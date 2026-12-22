import { adapted, guideBy, record } from './lines.js';

// 경포와 회추에서 싸운 전투. 항우와 같은 진과 유방이 화살에 맞은 일은 『사기』 경포열전과 고조본기를 따른다.
// 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('caocan');
const guards = ['huai-infantry-1', 'huai-infantry-2', 'huai-archer-1', 'huai-archer-2', 'huai-cavalry-1', 'huai-cavalry-2'];

export const yingbu = {
  title: '회추 전투',
  sideNames: { han: '한군', chu: '회남군' },
  goal: '목표: 경포 격파 · 유방이 퇴각하면 패배 · 도전: 8턴 안에 승리',
  rows: [
    'mmfmmf...fmmfmm',
    'mf....f.....fmm',
    '...f........f..',
    '.cc...f..f.....',
    '.cc........f...',
    '.cc..f.........',
    '........f...f..',
    '...f......f....',
    'f......f.....fr',
    '....f......frrr',
    'f......frrrrrrr',
    'rrrrrrrrrrrrrrr',
  ],
  sides: ['han', 'chu'],
  units: [
    { officer: 'liubang', side: 'han', x: 2, y: 4, level: 6 },
    { officer: 'caocan', side: 'han', x: 4, y: 4, level: 6 },
    { id: 'han-infantry', officer: 'soldierInfantry', side: 'han', x: 4, y: 5, level: 8 },
    { id: 'han-archer', officer: 'soldierArcher', side: 'han', x: 3, y: 4, level: 8 },
    { officer: 'yingbu', side: 'chu', x: 12, y: 5, level: 8, ai: 'hold' },
    { id: 'huai-infantry-1', officer: 'soldierInfantry', side: 'chu', x: 9, y: 4, level: 5, ai: 'hold' },
    { id: 'huai-infantry-2', officer: 'soldierInfantry', side: 'chu', x: 9, y: 5, level: 5, ai: 'hold' },
    { id: 'huai-archer-1', officer: 'soldierArcher', side: 'chu', x: 10, y: 4, level: 5, ai: 'hold' },
    { id: 'huai-archer-2', officer: 'soldierArcher', side: 'chu', x: 10, y: 6, level: 5, ai: 'hold' },
    { id: 'huai-cavalry-1', officer: 'soldierCavalry', side: 'chu', x: 11, y: 2, level: 5, ai: 'hold' },
    { id: 'huai-cavalry-2', officer: 'soldierCavalry', side: 'chu', x: 12, y: 8, level: 5, ai: 'hold' },
  ],
  muster: {
    size: [4, 5],
    level: 6,
    spots: [[4, 7], [4, 2], [3, 6]],
    choose: ['guanying', 'xiahouying', 'lishang', 'chenping'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'yingbu' }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'within', turn: 8, text: '8턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('경포의 군대는 매우 날쌔고, 진을 친 모습이 항우의 군대와 같습니다. 폐하께서는 성을 등지고 싸우십시오.'),
      ],
    },
    {
      turn: 3,
      effects: [
        { type: 'hurt', unit: 'liubang', rate: 0.15 },
        { type: 'order', units: ['yingbu', ...guards], ai: 'advance' },
      ],
      talk: [
        adapted('yingbu', '유방만 쓰러뜨리면 천하는 내 것이다. 모두 나아가라!'),
        record('고조본기', null, '유방은 경포와 싸우다가 날아온 화살에 맞았다.'),
        guide('폐하의 병력이 줄었습니다. 성에서 상처를 돌보시고, 앞은 저희에게 맡기십시오.'),
      ],
    },
  ],
  focus: 'liubang',
};
