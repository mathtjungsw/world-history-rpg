import { at } from './battles/army.js';
import { chengyang } from './battles/xiangyu/chengyang.js';
import { dongcheng } from './battles/xiangyu/dongcheng.js';
import { gaixia } from './battles/xiangyu/gaixia.js';
import { guling } from './battles/xiangyu/guling.js';
import { julu } from './battles/xiangyu/julu.js';
import {
  chenggao, donga, guangwu, hangu, kuaiji, waihuang, wujiangLast, wushui, xiangcheng, xingyangEast, yinling,
} from './battles/xiangyu/more.js';
import { pengcheng } from './battles/xiangyu/pengcheng.js';
import { xingyang } from './battles/xiangyu/xingyang.js';
import { yongqiu } from './battles/xiangyu/yongqiu.js';
import { boy, guangwuBefore, hongou, longjuEnd, xingyangAfter, xingyangBefore } from './stories/xiangyu/decline.js';
import { dongchengBefore, epilogue, gaixiaBefore, huai, last, wujiang } from './stories/xiangyu/fall.js';
import { chengyangAfter, division, hongmen, pengchengAfter, pengchengBefore } from './stories/xiangyu/hegemon.js';
import { jiangdong, juluAfter, juluBefore, surrender, together, uprising, xue, yongqiuAfter, youth } from './stories/xiangyu/rise.js';

// 항우 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'youth', name: '만 사람을 상대하는 법', lines: youth },
  { id: 'uprising', name: '회계 군수의 부름', lines: uprising },
  { id: 'kuaiji', name: '회계 관아', battle: at(kuaiji, 1, 2.25) },
  { id: 'jiangdong', name: '강동의 8천 명', lines: jiangdong },
  { id: 'xiangcheng', name: '양성 공성전', battle: at(xiangcheng, 3, 4, 'xiangbo zhonglimo jibu xiangzhuang') },
  { id: 'xue', name: '다시 선 초나라', lines: xue },
  { id: 'donga', name: '동아 전투', battle: at(donga, 7, 8.75, 'zhonglimo jibu xiangzhuang xiangbo longju huanchu pujiangjun fanzeng') },
  { id: 'together', name: '항우와 유방', lines: together },
  { id: 'yongqiu', name: '옹구 전투', battle: at(yongqiu, 9, 9.25) },
  { id: 'yongqiu-after', name: '항량의 죽음', lines: yongqiuAfter },
  { id: 'julu-before', name: '솥을 깨고 배를 가라앉히다', lines: juluBefore },
  { id: 'julu', name: '거록 전투', battle: at(julu, 13, 11.75, 'longju fanzeng huanchu jibu xiangbo zhonglimo xiangzhuang') },
  { id: 'julu-after', name: '제후들의 상장군', lines: juluAfter },
  { id: 'wushui', name: '오수 전투', battle: at(wushui, 18, 20.5, 'zhonglimo huanchu xiangzhuang fanzeng xiangbo longju jibu') },
  { id: 'surrender', name: '장한의 눈물', lines: surrender },
  { id: 'hangu', name: '함곡관 돌파', battle: at(hangu, 22, 23.25) },
  { id: 'hongmen', name: '홍문연', lines: hongmen },
  { id: 'division', name: '서초패왕', lines: division },
  { id: 'chengyang', name: '성양 전투', battle: at(chengyang, 26, 19.75, 'fanzeng huanchu xiangbo zhonglimo jibu xiangzhuang') },
  { id: 'chengyang-after', name: '돌아서는 제나라', lines: chengyangAfter },
  { id: 'pengcheng-before', name: '3만과 56만', lines: pengchengBefore },
  { id: 'pengcheng', name: '팽성 전투', battle: at(pengcheng, 30, 23.25) },
  { id: 'pengcheng-after', name: '큰 바람', lines: pengchengAfter },
  { id: 'xingyang-before', name: '떠나는 범증', lines: xingyangBefore },
  { id: 'xingyang', name: '형양 공성', battle: at(xingyang, 36, 23.5) },
  { id: 'xingyang-after', name: '주가의 대답', lines: xingyangAfter },
  { id: 'chenggao', name: '성고 공성전', battle: at(chenggao, 40, 41.25) },
  { id: 'guangwu-before', name: '광무에서 맞서다', lines: guangwuBefore },
  { id: 'guangwu', name: '광무의 활잡이', battle: at(guangwu, 45, 42, 'jibu huanchu xiangbo xiangzhuang dinggong') },
  { id: 'longju-end', name: '유수의 큰물', lines: longjuEnd },
  { id: 'waihuang', name: '외황 전투', battle: at(waihuang, 46, 46.5, 'huanchu xiangzhuang xiangbo dinggong') },
  { id: 'boy', name: '열세 살 아이', lines: boy },
  { id: 'xingyang-east', name: '종리매 구원', battle: at(xingyangEast, 50, 47, 'jibu huanchu xiangzhuang xiangbo dinggong') },
  { id: 'hongou', name: '홍구의 약속', lines: hongou },
  { id: 'guling', name: '고릉 전투', battle: at(guling, 52, 34.5) },
  { id: 'gaixia-before', name: '사방의 초나라 노래', lines: gaixiaBefore },
  { id: 'gaixia', name: '해하 탈출', battle: at(gaixia, 53, 39.25, 'huanchu zhonglimo dinggong xiangzhuang') },
  { id: 'huai', name: '회수를 건너', lines: huai },
  { id: 'yinling', name: '음릉의 늪', battle: at(yinling, 58, 61.25) },
  { id: 'dongcheng-before', name: '스물여덟 기', lines: dongchengBefore },
  { id: 'dongcheng', name: '동성 전투', battle: at(dongcheng, 63, 45.25, 'xiangzhuang huanchu zhonglimo jibu') },
  { id: 'wujiang', name: '오강', lines: wujiang },
  { id: 'wujiang-last', name: '오강의 마지막 싸움', battle: at(wujiangLast, 68, 69) },
  { id: 'last', name: '옛 친구의 얼굴', lines: last },
  { id: 'epilogue', name: '패왕이 떠난 뒤', lines: epilogue },
];
