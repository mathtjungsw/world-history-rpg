// 규칙과 화면을 확인하는 임시 맵이다. 실제 전투의 지형이나 배치가 아니다.
// . 평지  f 숲  m 산  r 강  c 성
export const sampleBattle = {
  title: '시험 전투',
  rows: [
    'mmmf....r.fmmm',
    'mmf.....r..fmm',
    'mf...f..r...cc',
    'f...ff..rr..cc',
    '.........r....',
    '..f......r..f.',
    '.fff........ff',
    '..f......r..f.',
    '........rr....',
    'cc..f...r...fm',
    'cc.ff..rr..fmm',
    'f......r..fmmm',
  ],
  sides: ['han', 'chu'],
  units: [
    { officer: 'liubang', side: 'han', x: 3, y: 7 },
    { officer: 'fankuai', side: 'han', x: 5, y: 6 },
    { officer: 'xiahouying', side: 'han', x: 4, y: 8 },
    { officer: 'zhangliang', side: 'han', x: 2, y: 5 },
    { officer: 'xiangyu', side: 'chu', x: 10, y: 5 },
    { id: 'chu-infantry', officer: 'soldierInfantry', side: 'chu', x: 8, y: 6 },
    { id: 'chu-archer', officer: 'soldierArcher', side: 'chu', x: 11, y: 4, ai: 'hold' },
  ],
  win: [{ type: 'rout', side: 'chu' }],
  lose: [{ type: 'defeat', unit: 'liubang' }],
  goal: '목표: 초군을 모두 물리치기 · 유방이 퇴각하면 패배',
  focus: 'liubang',
};
