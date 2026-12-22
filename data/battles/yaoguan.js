// 요관 전투. 장량의 계책은 『사기』 유후세가를 따르고, 맵과 배치, 병력, 턴은 게임용 각색이다.
const guide = (text) => ({ by: 'zhangliang', text, from: ['안내'] });
const adapted = (by, text) => ({ by, text, from: ['각색'] });

export const yaoguan = {
  title: '요관 전투',
  // 유방은 아직 한나라 왕이 아니라 패공이다.
  sideNames: { han: '패공군', qin: '진군' },
  goal: '목표: 진나라 장수 격파 · 유방이 퇴각하면 패배 · 도전: 아군 전원 생존',
  rows: [
    'mmmmmmmmmmmmmm',
    'mmmfmmmmmmfmmm',
    'mmf..fmmmf.fmm',
    'mf....fmf...cc',
    '.......f....cc',
    '......f.......',
    '....f....f..cc',
    'mf.....f....cc',
    'mmf...fmmf.fmm',
    'mmmffmmmmmfmmm',
    'mmmmmmmmmmmmmm',
  ],
  sides: ['han', 'qin'],
  units: [
    { officer: 'liubang', side: 'han', x: 1, y: 5 },
    { officer: 'fankuai', side: 'han', x: 3, y: 5 },
    { officer: 'xiahouying', side: 'han', x: 2, y: 6 },
    { officer: 'zhoubo', side: 'han', x: 2, y: 4 },
    { officer: 'zhangliang', side: 'han', x: 1, y: 4 },
    { officer: 'qinCaptain', side: 'qin', x: 12, y: 5, ai: 'hold' },
    { id: 'qin-infantry-1', officer: 'soldierInfantry', side: 'qin', x: 8, y: 4, troops: 650, ai: 'hold' },
    { id: 'qin-infantry-2', officer: 'soldierInfantry', side: 'qin', x: 8, y: 6, troops: 650, ai: 'hold' },
    { id: 'qin-archer-1', officer: 'soldierArcher', side: 'qin', x: 10, y: 4, troops: 600, ai: 'hold' },
    { id: 'qin-archer-2', officer: 'soldierArcher', side: 'qin', x: 10, y: 6, troops: 600, ai: 'hold' },
    { id: 'qin-cavalry', officer: 'soldierCavalry', side: 'qin', x: 11, y: 5, troops: 700, ai: 'hold' },
  ],
  win: [{ type: 'defeat', unit: 'qinCaptain' }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  bonus: [{ type: 'survive', side: 'han', text: '아군 전원 생존' }],
  turns: [
    {
      turn: 1,
      talk: [
        guide('진나라 군대는 뇌물에 마음이 풀려 자리를 지키고만 있습니다. 천천히 다가가십시오.'),
        guide('부대를 누르고 파란 칸을 누르면 이동합니다. 다 움직였으면 ‘턴 종료’를 누르십시오.'),
      ],
    },
    {
      turn: 2,
      talk: [
        guide('기병은 궁병에게, 궁병은 보병에게, 보병은 기병에게 강합니다. 숲에 있으면 피해가 줄어듭니다.'),
        guide('적을 누르면 그 부대가 움직일 수 있는 범위가 보입니다. 주발의 활은 두 칸 떨어진 적도 쏠 수 있습니다.'),
      ],
    },
    {
      turn: 3,
      effects: [
        { type: 'flags', side: 'han', cells: [[4, 1], [7, 1], [6, 9], [9, 9], [8, 2]] },
        { type: 'confuse', side: 'qin' },
      ],
      talk: [
        adapted('zhangliang', '산마다 우리 깃발이 올랐습니다. 적은 군사가 몇 배로 늘어난 줄 알고 있습니다. 지금 치십시오!'),
        guide('진군은 이번에 반격하지 못하고 다음 차례도 쉽니다. 저는 화계와 혼란, 패공께서는 회복을 쓰실 수 있습니다.'),
      ],
    },
    {
      turn: 5,
      effects: [{ type: 'order', units: ['qin-infantry-1', 'qin-infantry-2', 'qin-archer-1', 'qin-archer-2', 'qin-cavalry'], ai: 'advance' }],
      talk: [adapted('qinCaptain', '속았구나! 깃발뿐이다. 모두 나가서 적을 막아라!')],
    },
  ],
  focus: 'liubang',
};
