import { steps } from './scenario.js';

// 열전 목록. steps가 없으면 아직 만들지 않은 열전이라 고를 수 없다.
// saveKey는 저장에 쓰므로 바꾸지 않는다.
export const chronicles = [
  {
    id: 'liubang',
    name: '유방',
    side: 'han',
    note: '기원전 207년, 진나라의 마지막 관문 앞에 선 패공 유방의 이야기',
    saveKey: 'yeoljeon-liubang',
    steps,
  },
  { id: 'xiangyu', name: '항우', side: 'chu' },
];
