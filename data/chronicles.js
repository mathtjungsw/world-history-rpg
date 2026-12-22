import { steps } from './scenario.js';
import { steps as alexanderSteps } from './scenario-alexander.js';
import { steps as caesarSteps } from './scenario-caesar.js';
import { steps as caocaoSteps } from './scenario-caocao.js';
import { steps as genghisSteps } from './scenario-genghis.js';
import { steps as hannibalSteps } from './scenario-hannibal.js';
import { steps as xiangyuSteps } from './scenario-xiangyu.js';
import { steps as yiseonggyeSteps } from './scenario-yiseonggye.js';
import { steps as yisunsinSteps } from './scenario-yisunsin.js';

// 열전 목록. steps가 없으면 아직 만들지 않은 열전이라 고를 수 없다.
// years는 태어나고 죽은 해, era는 시대, place는 배경이 되는 곳, about은 간단한 인물 설명이다. 열전을 고를 때 보여 준다.
// saveKey는 저장에 쓰므로 바꾸지 않는다. id는 주인공의 장수 이름이고, 끝까지 보면 그 장수를 얻는다.
export const chronicles = [
  {
    id: 'liubang',
    name: '유방',
    years: '기원전 256?~195년',
    era: '진나라 말~한나라 초',
    place: '중국 패현, 관중, 해하',
    about: '사람을 잘 쓰는 재주로 천하를 얻은 시골 정장. 한나라를 세웠다.',
    side: 'han',
    note: '작은 고을의 정장에서 한나라의 첫 황제까지, 유방의 한평생',
    saveKey: 'yeoljeon-liubang',
    steps,
  },
  {
    id: 'xiangyu',
    name: '항우',
    years: '기원전 232~202년',
    era: '진나라 말, 초한전쟁',
    place: '중국 강동, 거록, 팽성, 해하',
    about: '싸움마다 이겨 서초패왕이 된 천하장사. 마지막에 유방에게 졌다.',
    side: 'chu',
    note: '강동의 8천 명에서 서초패왕까지, 그리고 오강에 이르는 항우의 여덟 해',
    saveKey: 'yeoljeon-xiangyu',
    steps: xiangyuSteps,
  },
  {
    id: 'hannibal',
    name: '한니발',
    years: '기원전 247~183년 무렵',
    era: '제2차 포에니 전쟁',
    place: '에스파냐, 알프스, 이탈리아, 카르타고',
    about: '코끼리와 알프스를 넘어 로마를 뒤흔든 카르타고 장군.',
    side: 'carthage',
    note: '코끼리와 함께 알프스를 넘어 로마를 뒤흔든 카르타고의 장군, 한니발의 한평생',
    saveKey: 'yeoljeon-hannibal',
    steps: hannibalSteps,
  },
  {
    id: 'yisunsin',
    name: '이순신',
    years: '1545~1598년',
    era: '조선 선조 때, 임진왜란',
    place: '조선 북쪽 국경과 남해 바다',
    about: '모함과 백의종군을 견디고 바다를 지킨 조선의 수군 장수.',
    side: 'joseon',
    note: '북쪽 끝의 만호에서 삼도수군통제사까지, 거북선과 함께 바다를 지킨 이순신의 한평생',
    saveKey: 'yeoljeon-yisunsin',
    steps: yisunsinSteps,
  },
  {
    id: 'genghis',
    name: '칭기즈 칸',
    years: '1162?~1227년',
    era: '몽골 제국의 시작',
    place: '몽골 초원, 금나라, 중앙아시아',
    about: '버려진 소년에서 온 초원을 하나로 묶은 몽골의 대칸.',
    side: 'mongol',
    note: '그림자밖에 벗이 없던 소년에서 온 초원의 대칸까지, 말과 활로 세상을 달린 칭기즈 칸의 한평생',
    saveKey: 'yeoljeon-genghis',
    steps: genghisSteps,
  },
  {
    id: 'alexander',
    name: '알렉산드로스',
    years: '기원전 356~323년',
    era: '마케도니아의 동방 원정',
    place: '그리스, 페르시아, 이집트, 인도',
    about: '스무 살에 왕이 되어 페르시아 제국을 무너뜨린 정복자.',
    side: 'macedon',
    note: '그림자를 무서워한 말을 길들인 소년에서 온 세상 끝을 꿈꾼 왕까지, 알렉산드로스의 짧고 눈부신 한평생',
    saveKey: 'yeoljeon-alexander',
    steps: alexanderSteps,
  },
  {
    id: 'caesar',
    name: '카이사르',
    years: '기원전 100~44년',
    era: '로마 공화정 말기',
    place: '갈리아, 이탈리아, 그리스, 이집트',
    about: '루비콘강을 건너 내전에서 이긴 로마의 장군이자 정치가.',
    side: 'rome',
    note: '해적에게 몸값을 올려 부른 청년에서 루비콘강을 건넌 독재관까지, 그리고 3월의 이두스에 이르는 카이사르의 한평생',
    saveKey: 'yeoljeon-caesar',
    steps: caesarSteps,
  },
  {
    id: 'yiseonggye',
    name: '이성계',
    years: '1335~1408년',
    era: '고려 말~조선 초',
    place: '고려 동북면과 개경, 지리산, 한양',
    about: '왜구와 원나라 군대를 막아 내고 조선을 세운 활의 명수.',
    side: 'goryeo',
    note: '까마귀 다섯 마리를 떨어뜨린 북쪽 소년에서 위화도의 장군, 그리고 조선의 첫 임금까지, 이성계의 한평생',
    saveKey: 'yeoljeon-yiseonggye',
    steps: yiseonggyeSteps,
  },
  {
    id: 'caocao',
    name: '조조',
    years: '155~220년',
    era: '후한 말~삼국의 시작',
    place: '중국 허도와 관도, 적벽, 업성',
    about: '흩어진 북중국을 하나로 묶은 재상이자 시인. 위나라의 터를 닦았다.',
    side: 'wei',
    note: '풍 맞은 척하던 장난꾸러기에서 관도의 승리와 적벽의 패배를 지나 위왕에 이르기까지, 난세를 산 조조의 한평생',
    saveKey: 'yeoljeon-caocao',
    steps: caocaoSteps,
  },
];
