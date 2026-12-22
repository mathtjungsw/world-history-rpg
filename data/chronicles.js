import { steps } from './scenario.js';
import { steps as alexanderSteps } from './scenario-alexander.js';
import { steps as caesarSteps } from './scenario-caesar.js';
import { steps as genghisSteps } from './scenario-genghis.js';
import { steps as hannibalSteps } from './scenario-hannibal.js';
import { steps as xiangyuSteps } from './scenario-xiangyu.js';
import { steps as yisunsinSteps } from './scenario-yisunsin.js';

// 열전 목록. steps가 없으면 아직 만들지 않은 열전이라 고를 수 없다.
// saveKey는 저장에 쓰므로 바꾸지 않는다. id는 주인공의 장수 이름이고, 끝까지 보면 그 장수를 얻는다.
export const chronicles = [
  {
    id: 'liubang',
    name: '유방',
    side: 'han',
    note: '작은 고을의 정장에서 한나라의 첫 황제까지, 유방의 한평생',
    saveKey: 'yeoljeon-liubang',
    steps,
  },
  {
    id: 'xiangyu',
    name: '항우',
    side: 'chu',
    note: '강동의 8천 명에서 서초패왕까지, 그리고 오강에 이르는 항우의 여덟 해',
    saveKey: 'yeoljeon-xiangyu',
    steps: xiangyuSteps,
  },
  {
    id: 'hannibal',
    name: '한니발',
    side: 'carthage',
    note: '코끼리와 함께 알프스를 넘어 로마를 뒤흔든 카르타고의 장군, 한니발의 한평생',
    saveKey: 'yeoljeon-hannibal',
    steps: hannibalSteps,
  },
  {
    id: 'yisunsin',
    name: '이순신',
    side: 'joseon',
    note: '북쪽 끝의 만호에서 삼도수군통제사까지, 거북선과 함께 바다를 지킨 이순신의 한평생',
    saveKey: 'yeoljeon-yisunsin',
    steps: yisunsinSteps,
  },
  {
    id: 'genghis',
    name: '칭기즈 칸',
    side: 'mongol',
    note: '그림자밖에 벗이 없던 소년에서 온 초원의 대칸까지, 말과 활로 세상을 달린 칭기즈 칸의 한평생',
    saveKey: 'yeoljeon-genghis',
    steps: genghisSteps,
  },
  {
    id: 'alexander',
    name: '알렉산드로스',
    side: 'macedon',
    note: '그림자를 무서워한 말을 길들인 소년에서 온 세상 끝을 꿈꾼 왕까지, 알렉산드로스의 짧고 눈부신 한평생',
    saveKey: 'yeoljeon-alexander',
    steps: alexanderSteps,
  },
  {
    id: 'caesar',
    name: '카이사르',
    side: 'rome',
    note: '해적에게 몸값을 올려 부른 청년에서 루비콘강을 건넌 독재관까지, 그리고 3월의 이두스에 이르는 카이사르의 한평생',
    saveKey: 'yeoljeon-caesar',
    steps: caesarSteps,
  },
];
