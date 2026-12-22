import { chengyang } from './battles/xiangyu/chengyang.js';
import { dongcheng } from './battles/xiangyu/dongcheng.js';
import { gaixia } from './battles/xiangyu/gaixia.js';
import { guling } from './battles/xiangyu/guling.js';
import { julu } from './battles/xiangyu/julu.js';
import { pengcheng } from './battles/xiangyu/pengcheng.js';
import { xingyang } from './battles/xiangyu/xingyang.js';
import { yongqiu } from './battles/xiangyu/yongqiu.js';
import { hongou, xingyangAfter, xingyangBefore } from './stories/xiangyu/decline.js';
import { dongchengBefore, epilogue, gaixiaBefore, wujiang } from './stories/xiangyu/fall.js';
import { chengyangAfter, division, hongmen, pengchengAfter, pengchengBefore } from './stories/xiangyu/hegemon.js';
import { juluAfter, juluBefore, uprising, yongqiuAfter, youth } from './stories/xiangyu/rise.js';

// 항우 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'youth', name: '만 사람을 상대하는 법', lines: youth },
  { id: 'uprising', name: '강동의 8천 명', lines: uprising },
  { id: 'yongqiu', name: '옹구 전투', battle: yongqiu },
  { id: 'yongqiu-after', name: '항량의 죽음', lines: yongqiuAfter },
  { id: 'julu-before', name: '솥을 깨고 배를 가라앉히다', lines: juluBefore },
  { id: 'julu', name: '거록 전투', battle: julu },
  { id: 'julu-after', name: '제후들의 상장군', lines: juluAfter },
  { id: 'hongmen', name: '홍문연', lines: hongmen },
  { id: 'division', name: '서초패왕', lines: division },
  { id: 'chengyang', name: '성양 전투', battle: chengyang },
  { id: 'chengyang-after', name: '돌아서는 제나라', lines: chengyangAfter },
  { id: 'pengcheng-before', name: '3만과 56만', lines: pengchengBefore },
  { id: 'pengcheng', name: '팽성 전투', battle: pengcheng },
  { id: 'pengcheng-after', name: '큰 바람', lines: pengchengAfter },
  { id: 'xingyang-before', name: '떠나는 범증', lines: xingyangBefore },
  { id: 'xingyang', name: '형양 공성', battle: xingyang },
  { id: 'xingyang-after', name: '광무에서 맞서다', lines: xingyangAfter },
  { id: 'hongou', name: '홍구의 약속', lines: hongou },
  { id: 'guling', name: '고릉 전투', battle: guling },
  { id: 'gaixia-before', name: '사방의 초나라 노래', lines: gaixiaBefore },
  { id: 'gaixia', name: '해하 탈출', battle: gaixia },
  { id: 'dongcheng-before', name: '스물여덟 기', lines: dongchengBefore },
  { id: 'dongcheng', name: '동성 전투', battle: dongcheng },
  { id: 'wujiang', name: '오강', lines: wujiang },
  { id: 'epilogue', name: '패왕이 떠난 뒤', lines: epilogue },
];
