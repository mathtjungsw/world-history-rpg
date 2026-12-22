import { steps } from './scenario.js';

// 열전 목록. steps가 없으면 아직 만들지 않은 열전이라 고를 수 없다.
// saveKey는 저장에 쓰므로 바꾸지 않는다.
export const chronicles = [
  {
    id: 'liubang',
    name: '유방',
    side: 'han',
    note: '작은 고을의 정장에서 한나라의 첫 황제까지, 유방의 한평생',
    saveKey: 'yeoljeon-liubang',
    steps,
  },
  { id: 'xiangyu', name: '항우', side: 'chu' },
];
