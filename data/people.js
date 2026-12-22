import { officers } from './officers.js';

// 이야기에 나오는 사람. 전투에 나오는 장수는 officers.js의 이름을 쓴다.
const from = (id, side) => [id, { name: officers[id].name, side }];

export const people = {
  ...Object.fromEntries([
    from('liubang', 'han'), from('zhangliang', 'han'), from('fankuai', 'han'), from('xiahouying', 'han'), from('zhoubo', 'han'),
    from('hanxin', 'han'), from('guanying', 'han'), from('caocan', 'han'), from('chenping', 'han'),
    from('luwan', 'han'), from('lishang', 'han'),
    from('xiangyu', 'chu'), from('qinCaptain', 'qin'), from('sishuiPing', 'qin'), from('zhanghan', 'qin'),
    from('modu', 'xiongnu'), from('yingbu', 'chu'),
    ...['longju', 'zhonglimo', 'jibu', 'huanchu', 'xiangzhuang', 'xiangbo', 'fanzeng', 'pujiangjun', 'dinggong'].map((id) => from(id, 'chu')),
    from('liyou', 'qin'), from('wangli', 'qin'), from('tianrong', 'qi'), from('zhouke', 'han'),
  ]),
  xiaohe: { name: '소하', side: 'han' },
  jixin: { name: '기신', side: 'han' },
  liyiji: { name: '역이기', side: 'han' },
  liujing: { name: '유경', side: 'han' },
  lvhou: { name: '여후', side: 'han' },
  xiangliang: { name: '항량', side: 'chu' },
  songyi: { name: '송의', side: 'chu' },
  yuji: { name: '우미인', side: 'chu' },
};
