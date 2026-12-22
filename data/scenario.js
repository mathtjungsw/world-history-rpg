import { at } from './battles/army.js';
import { baideng } from './battles/baideng.js';
import { chencang } from './battles/chencang.js';
import { feng } from './battles/feng.js';
import { gaixia } from './battles/gaixia.js';
import { dongyuan, liji, tongdi, zangtu } from './battles/liubang/empire.js';
import { changyi, chou, dang, fengAgain, lantian, puyang, quyu, wuguan } from './battles/liubang/rise.js';
import { feiqiu, guling, haozhi, jingsuo, sishui } from './battles/liubang/war.js';
import { pengcheng } from './battles/pengcheng.js';
import { xingyang } from './battles/xingyang.js';
import { yaoguan } from './battles/yaoguan.js';
import { yingbu } from './battles/yingbu.js';
import { baidengAfter, baidengBefore, court, northward, throne, yingbuAfter, yingbuBefore } from './stories/empire.js';
import { epilogue } from './stories/epilogue.js';
import { gaixiaAfter, gaixiaBefore, hongou } from './stories/gaixia.js';
import { hanzhong } from './stories/hanzhong.js';
import { hongmen } from './stories/hongmen.js';
import { pengchengAfter, pengchengBefore } from './stories/pengcheng.js';
import { guangwu, xingyangAfter, xingyangBefore } from './stories/xingyang.js';
import { yaoguanAfter, yaoguanBefore } from './stories/yaoguan.js';
import { fengAfter, nanyang, promise, uprising, westward, youth } from './stories/youth.js';

// 유방 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'youth', name: '패현의 젊은이', lines: youth },
  { id: 'uprising', name: '패공이 되다', lines: uprising },
  { id: 'feng', name: '풍읍 전투', battle: at(feng, 1, 0.75) },
  { id: 'feng-after', name: '고향을 잃다', lines: fengAfter },
  { id: 'dang', name: '탕현 공성전', battle: at(dang, 5, 7) },
  { id: 'feng-again', name: '풍읍 탈환전', battle: at(fengAgain, 8, 10.5, 'fankuai zhoubo luwan xiahouying') },
  { id: 'puyang', name: '복양 동쪽 전투', battle: at(puyang, 11, 16) },
  { id: 'promise', name: '먼저 들어가는 사람이 왕', lines: promise },
  { id: 'changyi', name: '창읍의 후퇴', battle: at(changyi, 16, 20.25) },
  { id: 'westward', name: '서쪽으로', lines: westward },
  { id: 'quyu', name: '곡우 전투', battle: at(quyu, 20, 24.25, 'zhoubo xiahouying zhangliang luwan fankuai caocan guanying') },
  { id: 'chou', name: '주현 동쪽 전투', battle: at(chou, 24, 29.5) },
  { id: 'nanyang', name: '세 겹으로 에워싼 완성', lines: nanyang },
  { id: 'wuguan', name: '무관 습격', battle: at(wuguan, 30, 32) },
  { id: 'yaoguan-before', name: '요관 앞에서', lines: yaoguanBefore },
  { id: 'yaoguan', name: '요관 전투', battle: at(yaoguan, 33, 47.25) },
  { id: 'lantian', name: '남전 전투', battle: at(lantian, 36, 42.75) },
  { id: 'yaoguan-after', name: '함양으로', lines: yaoguanAfter },
  { id: 'hongmen', name: '홍문연', lines: hongmen },
  { id: 'hanzhong', name: '한중의 대장군', lines: hanzhong },
  { id: 'chencang', name: '진창 전투', battle: at(chencang, 43, 37.25) },
  { id: 'haozhi', name: '호치 전투', battle: at(haozhi, 47, 50.5) },
  { id: 'pengcheng-before', name: '팽성으로', lines: pengchengBefore },
  { id: 'pengcheng', name: '팽성 탈출', battle: at(pengcheng, 52, 40) },
  { id: 'pengcheng-after', name: '다시 형양으로', lines: pengchengAfter },
  { id: 'jingsuo', name: '경현·삭정 전투', battle: at(jingsuo, 55, 59.75, 'lishang zhoubo chenping zhangliang fankuai caocan xiahouying') },
  { id: 'feiqiu', name: '폐구 수공', battle: at(feiqiu, 60, 65, 'caocan zhoubo zhangliang luwan guanying xiahouying') },
  { id: 'xingyang-before', name: '에워싸인 형양', lines: xingyangBefore },
  { id: 'xingyang', name: '형양 탈출', battle: at(xingyang, 63, 49.5) },
  { id: 'xingyang-after', name: '기신의 최후', lines: xingyangAfter },
  { id: 'sishui', name: '사수 전투', battle: at(sishui, 69, 75.25, 'fankuai zhoubo chenping luwan guanying xiahouying') },
  { id: 'guangwu', name: '광무에서 맞서다', lines: guangwu },
  { id: 'hongou', name: '홍구의 약속', lines: hongou },
  { id: 'guling', name: '고릉의 벽', battle: at(guling, 72, 80, 'fankuai zhoubo chenping luwan guanying xiahouying') },
  { id: 'gaixia-before', name: '해하로', lines: gaixiaBefore },
  { id: 'gaixia', name: '해하 전투', battle: at(gaixia, 76, 58.75) },
  { id: 'gaixia-after', name: '오강', lines: gaixiaAfter },
  { id: 'throne', name: '황제가 되다', lines: throne },
  { id: 'zangtu', name: '연왕 장도 토벌', battle: at(zangtu, 84, 89.25, 'guanying lishang xiahouying chenping fankuai zhoubo') },
  { id: 'liji', name: '이기의 반란', battle: at(liji, 89, 92.25) },
  { id: 'court', name: '토끼가 죽으면', lines: court },
  { id: 'baideng-before', name: '한왕 신의 배반', lines: baidengBefore },
  { id: 'tongdi', name: '동제 전투', battle: at(tongdi, 92, 97.5) },
  { id: 'northward', name: '눈 덮인 북쪽으로', lines: northward },
  { id: 'baideng', name: '백등산 포위', battle: at(baideng, 98, 77.5) },
  { id: 'baideng-after', name: '안개 속으로', lines: baidengAfter },
  { id: 'dongyuan', name: '동원 공성전', battle: at(dongyuan, 103, 104, 'lishang caocan xiahouying zhoubo chenping guanying') },
  { id: 'yingbu-before', name: '경포의 반란', lines: yingbuBefore },
  { id: 'yingbu', name: '회추 전투', battle: at(yingbu, 106, 79.25, 'guanying lishang chenping xiahouying') },
  { id: 'yingbu-after', name: '큰 바람의 노래', lines: yingbuAfter },
  { id: 'epilogue', name: '하늘에 달린 목숨', lines: epilogue },
];
