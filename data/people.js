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
    ...['hannibal', 'mago', 'maharbal', 'hanno', 'hasdrubal', 'himilco', 'carthalo', 'magilus', 'ducarius', 'synhalus', 'surus', 'tychaeus'].map((id) => from(id, 'carthage')),
    ...['carpetaniChief', 'volcaeChief', 'allobrogesChief'].map((id) => from(id, 'tribe')),
    ...['sempronius', 'flaminius', 'fabius', 'paullus', 'varro', 'scipio', 'laelius', 'masinissa'].map((id) => from(id, 'rome')),
    ...['yisunsin', 'yigyeongrok', 'yiunryong', 'yimongseo', 'eoyeongdam', 'jeongun', 'gwonjun', 'nadaeyong', 'yieonryang', 'yieokgi', 'wongyun',
      'songhuirip', 'uineung', 'anwi', 'gimeungham', 'songyeojong', 'yuhyeong', 'jinrin', 'deungjaryong'].map((id) => from(id, 'joseon')),
    from('niungeuggae', 'jurchen'),
    ...['waCaptain', 'todo', 'wakizaka', 'kuki', 'katoyoshiaki', 'kurushima', 'shimazu'].map((id) => from(id, 'wa')),
  ]),
  xiaohe: { name: '소하', side: 'han' },
  jixin: { name: '기신', side: 'han' },
  liyiji: { name: '역이기', side: 'han' },
  liujing: { name: '유경', side: 'han' },
  lvhou: { name: '여후', side: 'han' },
  xiangliang: { name: '항량', side: 'chu' },
  songyi: { name: '송의', side: 'chu' },
  hamilcar: { name: '하밀카르', side: 'carthage' },
  hasdrubalBarca: { name: '동생 하스드루발', side: 'carthage' },
  scipioElder: { name: '아버지 스키피오', side: 'rome' },
  antiochus: { name: '안티오코스', side: 'qi' },
  yuseongryong: { name: '류성룡', side: 'joseon' },
  yihoe: { name: '이회', side: 'joseon' },
  junsa: { name: '준사', side: 'joseon' },
  konishi: { name: '고니시 유키나가', side: 'wa' },
  yuji: { name: '우미인', side: 'chu' },
};
