import { officers } from './officers.js';

// 이야기에 나오는 사람. 전투에 나오는 장수는 officers.js의 이름을 쓴다.
const from = (id, side) => [id, { name: officers[id].name, side }];

export const people = {
  ...Object.fromEntries([
    from('liubang', 'han'), from('zhangliang', 'han'), from('fankuai', 'han'), from('xiahouying', 'han'), from('zhoubo', 'han'),
    from('hanxin', 'han'), from('guanying', 'han'),
    from('xiangyu', 'chu'), from('qinCaptain', 'qin'),
  ]),
  xiangbo: { name: '항백', side: 'chu' },
  xiangzhuang: { name: '항장', side: 'chu' },
  fanzeng: { name: '범증', side: 'chu' },
};
