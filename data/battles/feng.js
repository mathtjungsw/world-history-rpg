import { adapted, guideBy } from './lines.js';

// 풍읍 전투. 평이 풍읍을 에워싸고 이틀 뒤 유방이 나가 싸워 이긴 일은 『사기』 고조본기를 따른다.
// 맵과 배치, 병력, 턴은 게임용 각색이다. 첫 전투라 조작 방법을 함께 알려 준다.
const guide = guideBy('xiaohe');

export const feng = {
  title: '풍읍 전투',
  sideNames: { han: '패공군', qin: '진군' },
  goal: '목표: 진나라 감찰관 평 격파 · 유방이 퇴각하면 패배 · 도전: 5턴 안에 승리',
  rows: [
    'mmfmmmfmmmfmm',
    'mf....f...f.f',
    'f..........f.',
    '.cc...f......',
    '.cc......f...',
    '.cc..f.......',
    '......f...f..',
    'f...........f',
    'mf...f..f..fm',
    'mmfmmmfmmmfmm',
  ],
  sides: ['han', 'qin'],
  units: [
    { officer: 'liubang', side: 'han', x: 2, y: 4, level: 1 },
    { officer: 'fankuai', side: 'han', x: 3, y: 4, level: 1 },
    { officer: 'sishuiPing', side: 'qin', x: 12, y: 4, level: 6, ai: 'hold' },
    { id: 'qin-infantry-1', officer: 'soldierInfantry', side: 'qin', x: 7, y: 3, level: 5, ai: 'hold' },
    { id: 'qin-infantry-2', officer: 'soldierInfantry', side: 'qin', x: 7, y: 6, level: 5, ai: 'hold' },
    { id: 'qin-archer', officer: 'soldierArcher', side: 'qin', x: 9, y: 5, level: 4, ai: 'hold' },
    { id: 'qin-cavalry', officer: 'soldierCavalry', side: 'qin', x: 10, y: 3, level: 5, ai: 'hold' },
  ],
  muster: {
    size: [3, 4],
    level: 1,
    spots: [[3, 5], [2, 3]],
    choose: [{ officer: 'caocan' }, { officer: 'zhoubo' }, { officer: 'xiahouying' }, { officer: 'luwan' }],
  },
  win: [{ type: 'defeat', unit: 'sishuiPing' }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'within', turn: 5, text: '5턴 안에 승리' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('부대를 누르면 옆에 행동 메뉴가 뜹니다. 파란 칸을 누르면 이동하고, 붉게 표시된 적을 누르면 다가가 공격합니다.'),
        guide('다 움직였으면 ‘턴 종료’를 누르십시오. ‘자동 전투’를 누르면 부대가 알아서 싸우지만, 직접 움직이는 편이 훨씬 유리합니다.'),
        guide('적이 우리보다 강합니다. 지더라도 얻은 경험치는 남으니, 힘을 길러 다시 싸우면 됩니다.'),
      ],
    },
    {
      turn: 2,
      talk: [
        guide('기병은 궁병에게, 궁병은 보병에게, 보병은 기병에게 강합니다. 숲이나 성에 있으면 피해가 줄어듭니다.'),
        guide('적의 바로 옆 칸에 들어서면 멈춰야 하고, 적도 마찬가지입니다. 앞줄로 길을 막아 뒤의 부대를 지키십시오.'),
        guide('적을 누르면 그 부대가 움직일 수 있는 범위가 보입니다. 궁병은 두 칸 떨어진 적도 쏠 수 있습니다.'),
      ],
    },
    {
      turn: 3,
      effects: [{ type: 'order', units: ['qin-infantry-1', 'qin-infantry-2', 'qin-archer', 'qin-cavalry', 'sishuiPing'], ai: 'advance' }],
      talk: [
        adapted('sishuiPing', '고작 시골 정장의 무리다. 모두 나아가 성을 빼앗아라!'),
        adapted('fankuai', '제 발로 오는구나! 형님은 뒤에 계시오!'),
      ],
    },
  ],
  focus: 'liubang',
};
