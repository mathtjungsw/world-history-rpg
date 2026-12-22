import { baideng } from './battles/baideng.js';
import { chencang } from './battles/chencang.js';
import { feng } from './battles/feng.js';
import { gaixia } from './battles/gaixia.js';
import { pengcheng } from './battles/pengcheng.js';
import { xingyang } from './battles/xingyang.js';
import { yaoguan } from './battles/yaoguan.js';
import { yingbu } from './battles/yingbu.js';
import { baidengAfter, baidengBefore, court, throne, yingbuAfter, yingbuBefore } from './stories/empire.js';
import { epilogue } from './stories/epilogue.js';
import { gaixiaAfter, gaixiaBefore } from './stories/gaixia.js';
import { hanzhong } from './stories/hanzhong.js';
import { hongmen } from './stories/hongmen.js';
import { pengchengAfter, pengchengBefore } from './stories/pengcheng.js';
import { xingyangAfter, xingyangBefore } from './stories/xingyang.js';
import { yaoguanAfter, yaoguanBefore } from './stories/yaoguan.js';
import { fengAfter, uprising, westward, youth } from './stories/youth.js';

// 유방 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'youth', name: '패현의 젊은이', lines: youth },
  { id: 'uprising', name: '패공이 되다', lines: uprising },
  { id: 'feng', name: '풍읍 전투', battle: feng },
  { id: 'feng-after', name: '먼저 들어가는 사람이 왕', lines: fengAfter },
  { id: 'westward', name: '서쪽으로', lines: westward },
  { id: 'yaoguan-before', name: '요관 앞에서', lines: yaoguanBefore },
  { id: 'yaoguan', name: '요관 전투', battle: yaoguan },
  { id: 'yaoguan-after', name: '함양으로', lines: yaoguanAfter },
  { id: 'hongmen', name: '홍문연', lines: hongmen },
  { id: 'hanzhong', name: '한중의 대장군', lines: hanzhong },
  { id: 'chencang', name: '진창 전투', battle: chencang },
  { id: 'pengcheng-before', name: '팽성으로', lines: pengchengBefore },
  { id: 'pengcheng', name: '팽성 탈출', battle: pengcheng },
  { id: 'pengcheng-after', name: '다시 형양으로', lines: pengchengAfter },
  { id: 'xingyang-before', name: '에워싸인 형양', lines: xingyangBefore },
  { id: 'xingyang', name: '형양 탈출', battle: xingyang },
  { id: 'xingyang-after', name: '광무에서 맞서다', lines: xingyangAfter },
  { id: 'gaixia-before', name: '해하로', lines: gaixiaBefore },
  { id: 'gaixia', name: '해하 전투', battle: gaixia },
  { id: 'gaixia-after', name: '오강', lines: gaixiaAfter },
  { id: 'throne', name: '황제가 되다', lines: throne },
  { id: 'court', name: '토끼가 죽으면', lines: court },
  { id: 'baideng-before', name: '눈 덮인 북쪽으로', lines: baidengBefore },
  { id: 'baideng', name: '백등산 포위', battle: baideng },
  { id: 'baideng-after', name: '안개 속으로', lines: baidengAfter },
  { id: 'yingbu-before', name: '경포의 반란', lines: yingbuBefore },
  { id: 'yingbu', name: '회추 전투', battle: yingbu },
  { id: 'yingbu-after', name: '큰 바람의 노래', lines: yingbuAfter },
  { id: 'epilogue', name: '하늘에 달린 목숨', lines: epilogue },
];
