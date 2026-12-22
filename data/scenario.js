import { gaixia } from './battles/gaixia.js';
import { pengcheng } from './battles/pengcheng.js';
import { yaoguan } from './battles/yaoguan.js';
import { epilogue } from './stories/epilogue.js';
import { gaixiaAfter, gaixiaBefore } from './stories/gaixia.js';
import { hongmen } from './stories/hongmen.js';
import { pengchengAfter, pengchengBefore } from './stories/pengcheng.js';
import { yaoguanAfter, yaoguanBefore } from './stories/yaoguan.js';

// 유방 편의 순서. id는 저장에 쓰므로 바꾸지 않는다.
export const steps = [
  { id: 'yaoguan-before', name: '요관 앞에서', lines: yaoguanBefore },
  { id: 'yaoguan', name: '요관 전투', battle: yaoguan },
  { id: 'yaoguan-after', name: '함양으로', lines: yaoguanAfter },
  { id: 'hongmen', name: '홍문연', lines: hongmen },
  { id: 'pengcheng-before', name: '팽성으로', lines: pengchengBefore },
  { id: 'pengcheng', name: '팽성 탈출', battle: pengcheng },
  { id: 'pengcheng-after', name: '다시 형양으로', lines: pengchengAfter },
  { id: 'gaixia-before', name: '해하로', lines: gaixiaBefore },
  { id: 'gaixia', name: '해하 전투', battle: gaixia },
  { id: 'gaixia-after', name: '오강', lines: gaixiaAfter },
  { id: 'epilogue', name: '에필로그', lines: epilogue },
];
