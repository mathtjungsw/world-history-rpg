import { novel } from '../stories/lines.js';
import { adapted, guideBy } from './lines.js';

// 진창 전투. 옛길로 돌아 나와 장한을 친 일은 『사기』 고조본기를 따르고,
// 벼랑길을 고치는 척한 일은 소설 초한지를 따른다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('hanxin');

export const chencang = {
  title: '진창 전투',
  sideNames: { han: '한군', qin: '옹군' },
  goal: '목표: 장한 격파 · 유방이 퇴각하면 패배 · 도전: 아군 전원 생존',
  rows: [
    'mmmmmfmmmmmmmm',
    'mmmf...fmmf.mm',
    'mmf.......fmmm',
    'mf...f......cc',
    'm.......f...cc',
    'mf..f.......cc',
    'm.....f...f..m',
    'mmf.......rrrr',
    'mmmf..rrrrrrrr',
    'mfm.frrrmmfmmm',
    'mm..frmmmmmmmm',
    'mmf.mmmmmmmmmm',
  ],
  sides: ['han', 'qin'],
  units: [
    { officer: 'liubang', side: 'han', x: 3, y: 9, level: 2 },
    { officer: 'hanxin', side: 'han', x: 3, y: 7 },
    { officer: 'fankuai', side: 'han', x: 4, y: 7, level: 2 },
    { officer: 'caocan', side: 'han', x: 4, y: 8, level: 2 },
    { officer: 'zhoubo', side: 'han', x: 3, y: 8, level: 2 },
    { officer: 'xiahouying', side: 'han', x: 3, y: 10, level: 2 },
    { officer: 'zhanghan', side: 'qin', x: 12, y: 4, level: 5, ai: 'hold' },
    { id: 'yong-infantry-1', officer: 'soldierInfantry', side: 'qin', x: 7, y: 3, level: 2, ai: 'hold' },
    { id: 'yong-infantry-2', officer: 'soldierInfantry', side: 'qin', x: 8, y: 6, level: 2, ai: 'hold' },
    { id: 'yong-infantry-3', officer: 'soldierInfantry', side: 'qin', x: 10, y: 4, level: 2, ai: 'hold' },
    { id: 'yong-archer-1', officer: 'soldierArcher', side: 'qin', x: 9, y: 4, level: 2, ai: 'hold' },
    { id: 'yong-archer-2', officer: 'soldierArcher', side: 'qin', x: 12, y: 5, level: 2, ai: 'hold' },
    { id: 'yong-cavalry', officer: 'soldierCavalry', side: 'qin', x: 11, y: 3, level: 2, ai: 'hold' },
  ],
  win: [{ type: 'defeat', unit: 'zhanghan' }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'survive', side: 'han', text: '아군 전원 생존' }],
  turns: [
    {
      turn: 1,
      effects: [{ type: 'confuse', side: 'qin' }],
      talk: [
        novel(null, '벼랑길만 지켜보던 장한은 한나라 군대가 진창에 나타났다는 말을 믿지 못했다.'),
        guide('적은 놀라서 첫 차례를 쉽니다. 산과 강은 지나기 어려우니 가운데 들판으로 나아가십시오.'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['yong-infantry-1', 'yong-infantry-2', 'yong-infantry-3', 'yong-archer-1', 'yong-archer-2', 'yong-cavalry'], ai: 'advance' }],
      talk: [
        adapted('zhanghan', '겨우 정신을 차렸다. 전군은 나가 적을 산길로 밀어 넣어라!'),
        guide('성에 있는 적은 피해를 적게 받고 조금씩 회복합니다. 밖으로 나온 부대부터 물리치십시오.'),
      ],
    },
  ],
  focus: 'liubang',
};
