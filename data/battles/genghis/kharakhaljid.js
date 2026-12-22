import { adapted, guideBy, record } from '../lines.js';

// 카라칼지드 사막. 옹 칸이 차례로 내보낸 부대, 먼저 나서겠다고 한 후일다르, 셍굼의 뺨을 맞힌 주르체데이는 『원조비사』 권7을 따른다.
// 카사르는 이때 떨어져 있었으므로 고를 수 없다. 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = guideBy('jurchedei');
const guards = ['shiremun-rider-1', 'shiremun-rider-2', 'dongkhaid-infantry'];

export const kharakhaljid = {
  title: '카라칼지드 사막 전투',
  goal: '목표: 셍굼 격파 · 칭기즈 칸이 퇴각하면 패배 · 도전: 9턴 안에 승리',
  sideNames: { steppe: '케레이트' },
  theme: 'sand',
  rows: [
    '....f.......m..',
    '.f........f....',
    '......f........',
    '...............',
    '..f.......f....',
    '...............',
    '......f........',
    '............f..',
    '.f......f......',
    '...........f...',
    '....f..........',
    '.......f....m..',
  ],
  sides: ['mongol', 'steppe'],
  units: [
    { officer: 'genghis', side: 'mongol', x: 1, y: 5, level: 10 },
    { officer: 'jurchedei', side: 'mongol', x: 3, y: 4, level: 10 },
    { officer: 'huildar', side: 'mongol', x: 3, y: 6, level: 10 },
    { officer: 'khadagji', side: 'steppe', x: 8, y: 5, level: 13 },
    { officer: 'senggum', side: 'steppe', x: 12, y: 6, level: 13, ai: 'hold' },
    { officer: 'toghril', side: 'steppe', x: 14, y: 5, level: 13, ai: 'guard' },
    { id: 'jirgin-rider-1', name: '지르긴 용사', officer: 'soldierCavalry', side: 'steppe', x: 8, y: 3, level: 11 },
    { id: 'jirgin-rider-2', name: '지르긴 용사', officer: 'soldierCavalry', side: 'steppe', x: 8, y: 7, level: 12 },
    { id: 'tubegen-horsearcher', name: '투베겐 궁기병', officer: 'soldierHorsearcher', side: 'steppe', x: 10, y: 4, level: 11 },
    { id: 'tubegen-archer', name: '투베겐 궁병', officer: 'soldierArcher', side: 'steppe', x: 10, y: 6, level: 11 },
    { id: 'dongkhaid-infantry', name: '동카이드 보병', officer: 'soldierInfantry', side: 'steppe', x: 11, y: 5, level: 11, ai: 'hold' },
    { id: 'shiremun-rider-1', name: '실레문의 호위병', officer: 'soldierCavalry', side: 'steppe', x: 12, y: 4, level: 12, ai: 'hold' },
    { id: 'shiremun-rider-2', name: '실레문의 호위병', officer: 'soldierCavalry', side: 'steppe', x: 12, y: 8, level: 11, ai: 'hold' },
  ],
  muster: {
    size: [5, 6],
    level: 10,
    spots: [[2, 3], [2, 7], [1, 4]],
    choose: ['boorchu', 'jelme', 'chilaun', 'mukhali', 'borokhul', 'subutai', 'khubilai', 'belgutei', 'jebe', 'dodai'].map((officer) => ({ officer })),
  },
  win: [{ type: 'defeat', unit: 'senggum' }],
  lose: [{ type: 'defeat', unit: 'genghis' }],
  bonus: [{ type: 'within', turn: 9, text: '9턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        record('원조비사 7권', 'huildar', '제가 앞장서겠습니다. 뒷날 홀로 남을 제 아이들을 돌보아 주십시오.'),
        record('원조비사 7권', 'jurchedei', '칸 앞에서 우리 우루우드와 망구드가 선봉이 되어 싸우겠습니다!'),
        guide('적은 지르긴, 투베겐, 동카이드, 천 명의 호위병 순서로 밀려올 것입니다. 저 네 겹을 뚫어야 셍굼에게 닿습니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: guards, ai: 'advance' }],
      talk: [
        record('원조비사 7권', null, '후일다르가 화살과 창을 무릅쓰고 뛰어들었다. 망구드의 군사들은 말에서 떨어진 그를 에워싸고 지켰다. 주르체데이가 우루우드를 이끌고 다시 쳐들어갔다.'),
        guide('호위병까지 나왔습니다. 셍굼의 앞이 비어 갑니다!'),
      ],
    },
    {
      turn: 4,
      effects: [{ type: 'order', units: ['senggum'], ai: 'advance' }],
      talk: [
        record('원조비사 7권', null, '셍굼은 아버지에게 알리지도 않고 직접 달려 나왔다.'),
        adapted('senggum', '모두 비켜라! 저 건방진 놈을 내 손으로 잡겠다!'),
      ],
    },
  ],
  focus: 'genghis',
};
