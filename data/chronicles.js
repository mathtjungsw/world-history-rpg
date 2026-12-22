import { steps } from './scenario.js';
import { steps as xiangyuSteps } from './scenario-xiangyu.js';

// 열전 목록. steps가 없으면 아직 만들지 않은 열전이라 고를 수 없다.
// saveKey는 저장에 쓰므로 바꾸지 않는다. rewards는 끝까지 보면 얻는 장수다.
export const chronicles = [
  {
    id: 'liubang',
    name: '유방',
    side: 'han',
    note: '작은 고을의 정장에서 한나라의 첫 황제까지, 유방의 한평생',
    saveKey: 'yeoljeon-liubang',
    steps,
    rewards: ['liubang', 'fankuai', 'xiahouying', 'zhangliang', 'zhoubo', 'caocan', 'luwan', 'guanying', 'hanxin', 'chenping', 'lishang'],
  },
  {
    id: 'xiangyu',
    name: '항우',
    side: 'chu',
    note: '강동의 8천 명에서 서초패왕까지, 그리고 오강에 이르는 항우의 여덟 해',
    saveKey: 'yeoljeon-xiangyu',
    steps: xiangyuSteps,
    rewards: ['xiangyu', 'huanchu', 'longju', 'zhonglimo', 'jibu', 'xiangzhuang', 'xiangbo', 'fanzeng', 'yingbu', 'pujiangjun', 'dinggong'],
  },
];
