// 1단계 확인용 임시 맵이다. 실제 전투의 지형이나 배치가 아니다.
// . 평지  f 숲  m 산  r 강  c 성
export const sampleBattle = {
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
  units: [
    { id: 'liubang', name: '유방', side: 'han', type: 'infantry', x: 3, y: 7 },
    { id: 'fankuai', name: '번쾌', side: 'han', type: 'infantry', x: 5, y: 6 },
    { id: 'xiahouying', name: '하후영', side: 'han', type: 'cavalry', x: 4, y: 8 },
    { id: 'han-archer', name: '궁병대', side: 'han', type: 'archer', x: 2, y: 5 },
    { id: 'xiangyu', name: '항우', side: 'chu', type: 'cavalry', x: 10, y: 5 },
    { id: 'chu-infantry', name: '보병대', side: 'chu', type: 'infantry', x: 8, y: 6 },
    { id: 'chu-archer', name: '궁병대', side: 'chu', type: 'archer', x: 11, y: 4 },
  ],
  focus: 'liubang',
};
