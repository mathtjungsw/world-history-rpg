import { hanshui, yangping } from '../caocao/west.js';
import { G, J, N, S, X, come, fight, mirror, startle, weaken } from './kit.js';

// 215년부터 219년까지. 파군과 한중. 『삼국지』 선주전·장비전·황충전·황권전·이엄전·유봉전과 장합전·서황전·하후연전, 배송지 주의 조운별전을 따른다.

// 파군. 황권이 조조를 따른 두호와 박호를 쳤다.
export const bajun = fight('파군을 되찾다', 'wei', `
  mmmmf...fmmmm
  mmmf.....fmmm
  mmf...m...fmm
  mf...mm....fm
  f...........f
  .............
  .............
  f...........f
  mf...mm....fm
  mmf...m...fmm
  mmmf.....fmmm`, {
  name: '파군', me: [['huangquan', 1, 5]],
  foe: [['duhu', 9, 4, 3], ['pohu', 9, 7, 3], ['infantry', 6, 4], ['infantry', 6, 7], ['infantry', 7, 1], ['infantry', 7, 9], ['spear', 10, 5], ['archer', 10, 3], ['archer', 11, 6]],
  names: { infantry: '종족 전사' },
  size: [5, 6], spots: [[2, 5], [2, 6], [1, 6], [1, 4], [2, 4]], choose: 'zhuoying leitong wulan huojun yanyan liufeng',
  win: 'duhu pohu', bonus: 10,
  turns: [
    [1, [], S('황권전')('huangquan', '한중을 잃으면 세 파군이 흔들립니다. 이는 촉의 팔다리를 베이는 일입니다.'), S('황권전')(null, '유비는 황권을 호군으로 삼아 장로를 맞게 했으나 장로는 이미 조조에게 항복했다. 그러나 마침내 두호와 박호를 깨뜨렸다.')],
  ],
});

// 와구. 장비가 좁은 산길로 돌아 장합을 끊었다.
export const wakou = fight('좁은 산길의 장합', 'wei', `
  mmmmmmmmmmmmm
  mmmff...ffmmm
  mmf.......fmm
  mf..mmmmm..fm
  f..mmmmmmm..f
  .............
  .............
  f..mmmmmmm..f
  mf..mmmmm..fm
  mmf.......fmm
  mmmff...ffmmm`, {
  me: [['zhangfei', 1, 5]],
  foe: [['zhanghe', 10, 5, 5], ['spear', 4, 5], ['spear', 5, 6], ['infantry', 7, 5], ['infantry', 8, 6], ['archer', 6, 2], ['archer', 6, 9], ['cavalry', 11, 6], ['cavalry', 9, 2]],
  size: [5, 6], spots: [[2, 5], [2, 6], [1, 6], [1, 4], [1, 7]], choose: 'leitong yanyan weiyan wulan chendao huangquan',
  win: 'zhanghe',
  turns: [
    [1, [], S('장비전')(null, '장합이 따로 군사를 이끌고 파서로 내려와 백성을 한중으로 옮기려 했다. 탕거에 이르러 장비와 쉰 날 남짓 맞섰다.')],
    [4, [startle('wei')], S('장비전')(null, '장비는 날랜 군사 만여 명을 이끌고 다른 길로 장합을 맞아 쳤다. 산길이 좁아 앞뒤가 서로 구하지 못했다.')],
    [7, [weaken(0.88, 'zhanghe')], S('장비전')(null, '장합은 말을 버리고 산을 타고, 휘하 십여 명과 함께 샛길로 물러났다. 파 땅이 편안해졌다.')],
  ],
});

// 하변. 오란과 뇌동이 조홍에게 졌다.
export const xiabian = fight('돌아오지 못한 하변', 'wei', `
  mmmf......fmm
  mmf........fm
  mf....m.....f
  f....mm......
  .............
  .............
  f....mm......
  mf....m.....f
  mmf........fm
  mmmf......fmm`, {
  me: [['wulan', 2, 4], ['machao', 1, 5]],
  foe: [['caohong', 10, 4, 4], ['caoxiu', 9, 5, 4], ['cavalry', 8, 2], ['cavalry', 8, 7], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 9, 3], ['archer', 11, 4], ['archer', 11, 5]],
  size: [5, 6], spots: [[2, 5], [1, 4], [2, 3], [2, 6]], choose: 'leitong madai zhangfei chendao leiding',
  win: { hold: 8 },
  turns: [
    [1, [], J(null, '건안 23년, 유비가 장수들을 이끌고 한중으로 나아갔다. 장군 오란과 뇌동을 나누어 무도로 들여보냈으나 모두 조조군에게 죽었다.')],
    [4, [], S('조휴전')('caoxiu', '적이 정말 길을 끊으려 했다면 군사를 숨기고 갔을 것입니다. 먼저 소리를 내는 것은 할 수 없다는 뜻입니다. 모이기 전에 오란을 치십시오.')],
    [8, [], X('wulan', '맹기 장군은 물러나시오. 이 골짜기는 우리가 맡겠소.')],
  ],
});

// 마명각. 진식이 잔도를 끊으려다 서황에게 졌다.
export const mamingge = fight('마명각의 잔도', 'wei', `
  mmmmmmmmmmmmm
  mmmmmf.fmmmmm
  mmmf.....fmmm
  mf...mmm...fm
  ....mmmmm....
  .............
  ....rrrrr....
  mf...rrr...fm
  mmmf.....fmmm
  mmmmmf.fmmmmm`, {
  me: [['chenshi', 2, 5]],
  foe: [['xuhuang', 10, 5, 5], ['spear', 8, 5], ['infantry', 9, 4], ['infantry', 9, 6], ['cavalry', 11, 5], ['archer', 8, 2], ['archer', 8, 8]],
  size: [3, 4], spots: [[2, 4], [1, 5], [2, 6], [1, 4]], choose: 'gaoxiang zhuoying liufeng chendao',
  win: { hold: 7 },
  turns: [
    [1, [], S('서황전')(null, '유비가 진식 등 열 남짓한 영채를 보내 마명각의 길을 끊게 했다. 서황이 따로 쳐서 깨뜨리니, 스스로 산골짜기로 몸을 던져 죽은 이가 많았다.'), G('chenshi')('길은 하나뿐입니다. 저 좁은 목에 버티고 서면 여럿이 한꺼번에 덤비지 못합니다.')],
    [5, [], S('서황전')(null, '조조가 듣고 기뻐하며 말했다. “이 잔도는 한중의 목구멍이다. 장군이 한 번에 그 꾀를 꺾었으니 더없이 잘했다.”')],
  ],
});

// 광석. 정예 만여 명을 열 부대로 나누어 밤에 장합을 쳤다.
export const guangshi = fight('광석의 열 부대', 'wei', `
  mmmf.....fmmm
  mmf.......fmm
  mf.........fm
  f......cc...f
  ........c....
  ........c....
  f......cc...f
  mf.........fm
  mmf.......fmm
  mmmf.....fmmm`, {
  theme: 'night', me: [['liubei', 1, 4], ['fazheng', 2, 4]],
  foe: [['zhanghe', 9, 4, 6, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 6, 2], ['infantry', 6, 7], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 10, 5, 0, 'hold']],
  names: { cavalry: '장합의 친위기' },
  size: [6, 7], spots: [[2, 5], [1, 5], [2, 3], [2, 6], [1, 3]], choose: 'huangzhong weiyan zhaoyun chendao zhangzhu liufeng gaoxiang',
  win: { hold: 9 },
  turns: [
    [1, [], S('장합전')(null, '유비는 양평에, 장합은 광석에 머물렀다. 유비가 날랜 군사 만여 명을 열 부대로 나누어 밤에 급히 장합을 쳤다.')],
    [4, [come('zhanghe', 'cavalry-1')], S('장합전')(null, '장합이 친위병을 이끌고 맞붙어 싸우니 유비가 이기지 못했다.')],
    [9, [], X('fazheng', '장합은 쉽게 꺾이지 않습니다. 하후연을 먼저 끌어내시지요.')],
  ],
});

// 주마곡. 밤에 녹각을 태워 하후연을 불러냈다.
export const lujiao = fight('불타는 녹각', 'wei', mirror(yangping), {
  theme: 'night', me: [['liubei', 13, 5]],
  foe: [['zhanghe', 5, 3, 4], ['guohuai', 3, 5, 3, 'hold'], ['spear', 6, 4, 0, 'guard'], ['spear', 6, 7, 0, 'guard'], ['infantry', 6, 5, 0, 'guard'], ['infantry', 6, 6, 0, 'guard'], ['archer', 5, 2, 0, 'hold'], ['archer', 5, 9, 0, 'hold'], ['cavalry', 8, 2], ['cavalry', 8, 9]],
  size: [6, 7], spots: [[12, 4], [12, 5], [12, 6], [12, 7], [13, 4], [13, 6]], choose: 'huangzhong fazheng weiyan zhaoyun chendao zhangzhu liufeng gaoxiang',
  win: 'zhanghe', bonus: 11,
  turns: [
    [1, [], S('하후연전')(null, '건안 24년 정월, 유비가 밤에 영채를 둘러싼 녹각에 불을 질렀다. 하후연은 장합에게 동쪽을 지키게 하고 자신은 가벼운 군사로 남쪽을 지켰다.')],
    [4, [come('guohuai')], S('하후연전')(null, '유비가 장합을 끌어내 싸우니 장합의 군사가 불리했다. 하후연은 제 군사를 반으로 나누어 장합을 도왔다.')],
  ],
});

// 정군산. 황충이 하후연을 베었다.
export const dingjun = fight('정군산의 황충', 'wei', `
  mmmmmmmmfffmm
  mmmmmmf....fm
  mmmmf.......f
  mmmf.........
  mmf..........
  mf....m......
  f....mm......
  ......m......
  f...........f
  mf.........fm
  mmf......ffmm`, {
  me: [['huangzhong', 2, 7], ['liubei', 1, 7], ['fazheng', 1, 8]],
  foe: [['xiahouyuan', 9, 5, 5], ['zhaoyong', 11, 4, 3], ['cavalry', 7, 4], ['cavalry', 7, 8], ['spear', 8, 5], ['spear', 8, 7], ['infantry', 10, 6], ['archer', 10, 3], ['archer', 10, 8]],
  size: [7, 8], spots: [[3, 6], [2, 6], [3, 8], [2, 8], [3, 5]], choose: 'weiyan chendao zhangzhu zhaoyun liufeng gaoxiang huangquan',
  win: 'xiahouyuan',
  turns: [
    [1, [], J(null, '유비는 양평관에서 남쪽으로 면수를 건너, 산을 따라 조금씩 나아가 정군산에 영채를 세웠다. 하후연이 와서 그 땅을 다투었다.'), S('법정전')('fazheng', '칠 만합니다.')],
    [4, [startle('wei')], S('황충전')(null, '황충은 날카롭게 나아가며 군사를 북돋았다. 징과 북이 하늘을 흔들고 함성이 골짜기를 울렸다. 한 번 싸워 하후연을 베었다.')],
    [6, [], S('무제기')('xiahouyuan', '녹각이 터진 곳을 막아라! 이 문은 내가 지킨다!')],
  ],
});

// 한수. 조운의 빈 영채. 조조 편의 싸움을 맞은편에서 본다.
export const emptyCamp = fight('온몸이 담력', 'wei', mirror(hanshui), {
  me: [['zhaoyun', 4, 4], ['huangzhong', 5, 6]],
  foe: [['caocao', 12, 5, 5, 'hold'], ['xuhuang', 10, 4, 3], ['xuchu', 10, 5, 3], ['cavalry', 9, 2], ['cavalry', 9, 7], ['cavalry', 8, 4], ['spear', 11, 3], ['spear', 11, 6], ['archer', 12, 4], ['cavalry', 13, 4]],
  size: [5, 6], spots: [[3, 4], [3, 5], [4, 5], [4, 6]], choose: 'zhangzhu zhangyiBogong chendao weiyan liufeng',
  win: { hold: 9 },
  turns: [
    [1, [], S('조운별전')(null, '황충이 군량을 빼앗으러 갔다가 때가 지나도 돌아오지 않았다. 조운이 수십 기로 나갔다가 조조의 큰 군사를 만나, 싸우며 물러났다. 다친 장저를 되돌아가 맞아 왔다.')],
    [4, [], S('조운별전')(null, '장익은 문을 닫고 막으려 했으나, 조운은 영채에 들어가 문을 활짝 열고 깃발을 눕히고 북을 멈추게 했다.')],
    [6, [startle('wei')], S('조운별전')(null, '조조군이 복병을 의심하여 물러나자 북이 하늘을 울리고 쇠뇌가 뒤를 쏘았다. 서로 밟고 한수에 빠져 죽은 이가 매우 많았다.')],
    [9, [], S('조운별전')(null, '이튿날 유비가 와서 싸운 곳을 보고 말했다. “자룡은 온몸이 다 담력이로구나.”')],
  ],
});

// 한중. 험한 곳에서 버티니 조조가 물러났다.
export const arrowRain = fight('화살비 속의 한중', 'wei', `
  mmmmmf....fff
  mmmmf......ff
  mmmf........f
  mmf...m......
  mf...mm......
  m............
  m............
  mf...mm......
  mmf...m......
  mmmf........f
  mmmmf......ff
  mmmmmf....fff`, {
  me: [['liubei', 2, 5], ['fazheng', 2, 6]],
  foe: [['caocao', 11, 5, 5, 'hold'], ['zhanghe', 9, 4, 4], ['xuchu', 9, 7, 4], ['caozhang', 10, 9, 4], ['cavalry', 8, 2], ['cavalry', 8, 10], ['spear', 7, 5], ['spear', 7, 6], ['archer', 9, 5], ['archer', 9, 6]],
  size: [7, 8], spots: [[3, 5], [3, 6], [3, 4], [3, 7], [4, 5], [4, 6]], choose: 'huangzhong zhaoyun weiyan zhangfei machao chendao zhangzhu liufeng gaoxiang',
  win: { hold: 9 },
  turns: [
    [1, [], J('liubei', '조공이 비록 온다 해도 어쩌지 못할 것이다. 나는 반드시 한천을 가지리라.')],
    [4, [], S('주 법정전')(null, '화살이 비처럼 쏟아지는데 유비가 물러나려 하지 않으니 아무도 말리지 못했다. 법정이 유비의 앞을 막아섰다.'), S('주 법정전')('fazheng', '명공께서 몸소 화살과 돌을 맞으시는데 하물며 소인이겠습니까!'), S('주 법정전')('liubei', '효직, 내가 그대와 함께 물러나겠네.')],
    [9, [], J(null, '유비가 무리를 거두어 험한 곳을 막고 끝내 싸우지 않으니, 조조는 달을 넘겨도 이기지 못하고 달아나는 군사가 날로 늘었다. 여름에 조조가 군사를 이끌고 돌아가고 유비가 한중을 차지했다.')],
  ],
});

// 방릉. 맹달이 괴기를 쳤다.
export const fangling = fight('방릉으로 간 맹달', 'wei', `
  mmmmf....fmmm
  mmmf......fmm
  mmf....ccccfm
  mf.....c..c.f
  f......c..c..
  .............
  f......c..c..
  mf.....c..c.f
  mmf....ccccfm
  mmmf......fmm`, {
  name: '방릉', me: [['mengda', 1, 5]],
  foe: [['kuaiqi', 9, 5, 4, 'hold'], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 8, 5], ['archer', 8, 4, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 5, 2]],
  size: [3, 4], spots: [[2, 5], [2, 4], [2, 6], [1, 4]], choose: 'lifu chendao mifang xiahoulan',
  win: 'kuaiqi', bonus: 10,
  turns: [
    [1, [], S('유봉전')(null, '건안 24년, 맹달에게 자귀에서 북쪽으로 방릉을 치게 했다. 방릉태수 괴기가 맹달의 군사에게 죽었다.')],
    [5, [come('kuaiqi', 'archer-1', 'archer-2')]],
  ],
});

// 상용. 유봉이 면수를 타고 내려와 신탐의 항복을 받았다.
export const shangyong = fight('상용으로 간 유봉', 'wei', `
  mmmmf...fmmmm
  mmmf.....fmmm
  mmf.......fmm
  rrrr...ccc..f
  rrrrr..c.c...
  .............
  ...rr..c.c...
  rrrrr..ccc..f
  rrrr.......fm
  mmf.......fmm`, {
  name: '상용', me: [['liufeng', 1, 5], ['mengda', 2, 6]],
  foe: [['shentan', 10, 5, 4, 'hold'], ['shenyi', 8, 5, 3], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 6, 2], ['infantry', 6, 8], ['archer', 9, 2], ['archer', 9, 8]],
  size: [4, 5], spots: [[2, 5], [0, 5], [1, 6], [0, 6]], choose: 'lifu chendao xiahoulan zhangzhu',
  win: 'shenyi shentan',
  turns: [
    [1, [], S('유봉전')(null, '유비는 맹달 혼자 맡기 어려울까 걱정하여, 유봉에게 한중에서 면수를 타고 내려가 맹달의 군사를 거느리게 했다. 상용태수 신탐이 무리를 들어 항복했다.')],
    [4, [come('shentan')], X('mengda', '……도와주러 온 것인지, 지켜보러 온 것인지.')],
  ],
});

// 자중. 이엄이 군의 군사 5천만으로 도적을 평정했다.
export const zizhong = fight('5천으로 수만을', 'bandit', `
  fff......rrff
  f........rr.f
  .........rr..
  ....f........
  .............
  .............
  ....f........
  .........rr..
  f........rr.f
  fff......rrff`, {
  name: '도적', me: [['liyan', 1, 4]],
  foe: [['maqin', 9, 4, 4], ['gaosheng', 9, 5, 4], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 6, 4], ['spear', 6, 5], ['infantry', 8, 1], ['infantry', 8, 8], ['archer', 11, 4], ['archer', 11, 5]],
  size: [4, 5], spots: [[2, 4], [2, 5], [1, 5], [2, 3]], choose: 'yanghong feiguan wuyi zhangyi yanyan',
  win: 'maqin gaosheng', bonus: 10,
  turns: [
    [1, [], S('이엄전')(null, '도적 마진과 고승이 처에서 일어나 수만 명을 모아 자중현에 이르렀다. 유비가 한중에 있으니, 이엄은 군사를 더 청하지 않고 군의 군사 5천만으로 쳤다.')],
    [5, [weaken(0.88, 'maqin', 'gaosheng')], S('이엄전')(null, '마진과 고승의 머리를 베니 가지와 무리가 흩어져 모두 백성으로 돌아갔다.')],
  ],
});

// 신도현. 월수의 고정이 에워쌌다.
export const xindao = fight('신도현의 에움', 'tribe', `
  mmmf.....fmmm
  mmf.......fmm
  mf....ccc..fm
  f....c...c..f
  .....c...c...
  .............
  .....c...c...
  f....c...c..f
  mf....ccc..fm
  mmf.......fmm`, {
  name: '월수', me: [['liyan', 1, 5]],
  foe: [['gaoding', 9, 5, 5], ['infantry', 4, 3], ['infantry', 4, 7], ['infantry', 6, 5], ['infantry', 7, 1], ['infantry', 7, 9], ['infantry', 10, 3], ['infantry', 10, 7]],
  names: { infantry: '월수 전사' },
  size: [4, 5], spots: [[2, 5], [1, 4], [2, 4], [1, 6]], choose: 'yanghong feiguan wuyi zhangyi yanyan',
  win: 'gaoding', bonus: 9,
  turns: [
    [1, [], S('이엄전')(null, '월수의 우두머리 고정이 군사를 보내 신도현을 에워쌌다. 이엄이 말을 달려 구하러 가니 모두 깨져 달아났다.')],
  ],
});
