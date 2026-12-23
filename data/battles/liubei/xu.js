import { xiaopei, xiapiGuan } from '../caocao/guandu.js';
import { tandong } from '../caocao/yan.js';
import { G, J, S, X, come, fight, mirror, startle, weaken } from './kit.js';

// 194년부터 200년까지. 서주를 얻고 잃은 이야기. 『삼국지』 선주전과 관우전, 배송지 주의 영웅기, 위서, 헌제춘추를 따른다.
const H = S('주 영웅기');

// 담현 동쪽. 도겸을 도우러 가서 조조를 처음 막았다. 조조 편의 ‘담현의 유비’를 맞은편에서 본다.
export const tanEast = fight('도겸을 도우러 간 담현', 'wei', mirror(tandong), {
  ours: '서주군', me: [['liubei', 2, 7], ['caobao', 4, 3]],
  foe: [['caocao', 12, 5, 3], ['caoren', 9, 4, 2], ['yujin', 9, 6, 2], ['spear', 8, 3], ['spear', 8, 7], ['cavalry', 10, 1], ['cavalry', 10, 9], ['archer', 11, 3], ['archer', 11, 7]],
  size: [6, 7], spots: [[3, 7], [2, 6], [4, 5], [5, 5], [3, 4]], choose: 'zhangfei guanyu zhaoyun jianyong taoqian tiankai mizhu',
  win: { hold: 8 },
  turns: [
    [1, [], J(null, '조조가 서주를 치자 도겸이 전해에게 급함을 알렸다. 유비는 제 군사 천여 명과 유주의 오환 기병, 굶주린 백성 수천을 데리고 함께 구원하러 갔다.'), G('liubei')('이기지 못해도 됩니다. 조조가 돌아갈 때까지 서주 사람들이 달아날 길을 지키면 됩니다.')],
    [4, [come('caocao', 'archer-1', 'archer-2')], S('무제기')(null, '조조는 담현 동쪽에서 도겸의 장수 조표와 유비를 깨뜨렸다.')],
    [8, [], J(null, '도겸은 단양 군사 4천을 유비에게 더해 주었다. 유비는 전해를 떠나 도겸에게로 갔다.')],
  ],
});

// 우이. 원술의 장수 기령과 한 달을 맞섰다.
export const xuyi = fight('우이의 한 달', 'warlord', `
  ff..rr.....ff
  f...rr......f
  ....rr..f....
  .............
  .....r.......
  .....r..f....
  .............
  ....rr.......
  ....rr..f....
  f...rr......f
  ff..rr.....ff`, {
  name: '원술', me: [['liubei', 1, 5]],
  foe: [['jiling', 10, 5, 3, 'hold'], ['spear', 7, 3], ['spear', 7, 6], ['infantry', 8, 4], ['cavalry', 9, 1], ['cavalry', 9, 9], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['infantry', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: 'guanyu mizhu chendao sunqian xiahoubo jianyong chendeng',
  win: 'jiling', bonus: 11,
  turns: [
    [1, [], J(null, '원술이 서주를 치러 오니, 유비는 우이와 회음에서 막았다. 한 달이 지나도록 서로 버티었다.')],
    [4, [come('jiling', 'archer-1', 'archer-2', 'infantry-2')], S('주 영웅기')(null, '유비는 장비를 남겨 하비를 지키게 하고 군사를 이끌고 나왔다. 이기기도 하고 지기도 했다.')],
  ],
});

// 회음 석정. 하비를 잃기 바로 앞의 싸움
export const shiting = fight('회음의 돌정자', 'warlord', `
  fff......rrrr
  f.........rrr
  .....f.....rr
  ............r
  ...f.........
  ......cc.....
  ...f.........
  ............r
  .....f.....rr
  f.........rrr
  fff......rrrr`, {
  name: '원술', me: [['liubei', 1, 5]],
  foe: [['yuanshu', 11, 5, 3, 'hold'], ['jiling', 8, 4, 2], ['spear', 7, 3], ['spear', 7, 7], ['infantry', 7, 5], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 10, 4, 0, 'hold'], ['archer', 10, 6, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 5]], choose: 'guanyu chendao mizhu sunqian xiahoubo jianyong mifang',
  win: 'jiling yuanshu',
  turns: [
    [1, [], H(null, '유비는 회음의 석정에서 원술과 싸웠다. 서로 이기고 졌다.'), X('liubei', '무덤 속의 마른 뼈라던 원공로도 군사는 많구나. 하비는 익덕이 지키고 있으니 앞만 보자.')],
    [5, [come('yuanshu', 'archer-1', 'archer-2')], X('yuanshu', '내 평생 천하에 유비라는 이름은 들어 보지 못했다!')],
  ],
});

// 하비의 밤. 조표가 여포를 불러들였다.
export const xiapiNight = fight('장비가 잃은 하비', 'lu', `
  ....ccccccc...
  ...cc.....cc..
  ...c.......c..
  ...c..ccc..c..
  ......ccc.....
  ..............
  ...c.......c..
  ...c..f.f..c..
  ...cc.....cc..
  ....ccc.ccc...
  f............f
  ff..........ff`, {
  ours: '서주군', theme: 'night', me: [['zhangfei', 7, 2]],
  foe: [['caobao', 7, 5, 1], ['lvbu', 2, 5, 3], ['cavalry', 3, 4], ['cavalry', 3, 5], ['spear', 6, 8], ['spear', 8, 8], ['infantry', 12, 4], ['infantry', 12, 5], ['archer', 5, 6], ['cavalry', 1, 6]],
  names: { infantry: '단양 보병', spear: '단양 창병' },
  size: [5, 6], spots: [[6, 2], [8, 2], [5, 2], [9, 2], [9, 3]], choose: 'mizhu mifang chendeng jianyong chendao xiahoubo',
  win: { reach: [[13, 4], [13, 5], [13, 6]], to: '동쪽 성문 밖' },
  turns: [
    [1, [], H(null, '도겸의 옛 장수 조표가 하비에 있었는데 장비가 죽이려 했다. 조표는 영채를 굳게 지키며 사람을 보내 여포를 불렀다.'), G('zhangfei')('큰형님 볼 낯이 없구나. 여포까지 다 상대할 수는 없다. 동문을 뚫고 나간다!')],
    [3, [], X('lvbu', '성문이 절로 열리는구나. 서주는 이제 내 것이다!')],
    [5, [], H(null, '여포가 하비를 빼앗고 장비는 져서 달아났다. 유비의 처자가 사로잡혔다.')],
  ],
});

// 광릉. 흩어진 군사를 모아 원술과 다시 싸웠으나 또 졌다.
export const guangling = fight('굶주린 광릉', 'warlord', `
  ssss......fff
  sss........ff
  ss....f.....f
  s............
  ....cc.......
  ....c....f...
  ....cc.......
  s............
  ss....f.....f
  sss........ff
  ssss......fff`, {
  name: '원술', me: [['liubei', 3, 5]],
  foe: [['jiling', 9, 4, 3], ['infantry', 8, 3], ['infantry', 8, 7], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 10, 1], ['cavalry', 10, 9], ['archer', 9, 6], ['archer', 11, 5]],
  size: [5, 6], spots: [[2, 5], [3, 4], [3, 6], [5, 5], [2, 4]], choose: 'guanyu zhangfei mizhu chendao sunqian jianyong mifang xiahoubo',
  win: { hold: 8 },
  turns: [
    [1, [], H(null, '유비는 소식을 듣고 돌아왔으나 하비에 닿을 무렵 군사가 흩어졌다. 남은 이들을 모아 동쪽 광릉을 차지하고 원술과 싸웠으나 또 졌다.')],
    [4, [], S('미축전')(null, '미축은 누이를 유비에게 시집보내고, 종 2천 명과 금은을 내어 군사를 도왔다. 다 떨어진 때에 이 덕으로 다시 일어섰다.')],
    [8, [], X('liubei', '더는 버틸 수 없다. 여포에게 화해를 청하자. 부끄러움은 내가 지겠다.')],
  ],
});

// 서주 길. 떠돌며 노략질하던 양봉과 한섬을 쳤다.
export const yangfengRoad = fight('떠돌이 장군들', 'warlord', `
  ff....f...fff
  f..........ff
  .....f......f
  .............
  ..f.....f....
  .............
  ..f.....f....
  .............
  .....f......f
  f..........ff
  ff....f...fff`, {
  name: '양봉', me: [['liubei', 1, 5], ['zhangfei', 2, 4]],
  foe: [['yangfeng', 9, 4, 3], ['hanxian', 9, 6, 3], ['cavalry', 7, 3], ['cavalry', 7, 7], ['infantry', 7, 5], ['spear', 10, 3], ['spear', 10, 7], ['archer', 11, 5]],
  size: [5, 6], spots: [[2, 6], [1, 4], [1, 6], [2, 5]], choose: 'guanyu mizhu chendao sunqian jianyong xiahoubo',
  win: 'yangfeng hanxian', bonus: 10,
  turns: [
    [1, [], J(null, '한때 천자를 지키던 양봉과 한섬이 서주와 양주 사이에서 노략질했다. 유비가 길목에서 맞아 쳤다.')],
    [4, [], X('yangfeng', '천자를 모시던 장군이다. 군량을 내놓아라!'), X('zhangfei', '천자를 모시던 놈이 백성의 솥은 왜 떼어 가느냐!')],
  ],
});

// 소패. 군사가 만여 명으로 늘자 여포가 손수 왔다.
export const xiaopeiWall = fight('여포가 싫어한 만 명', 'lu', `
  fff.......ccc.
  f.........c...
  .....f....c...
  ..........c...
  ..............
  .......f......
  ..............
  ..........c...
  .....f....c...
  f.........c...
  fff.......ccc.`, {
  me: [['liubei', 11, 5], ['guanyu', 10, 4]],
  foe: [['lvbu', 5, 5, 4], ['chenglian', 6, 3, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 4, 2], ['cavalry', 4, 8], ['spear', 5, 4], ['archer', 3, 5], ['infantry', 5, 7]],
  size: [6, 7], spots: [[10, 6], [11, 4], [11, 6], [12, 5], [11, 3]], choose: 'zhangfei mizhu chendao sunqian jianyong xiahoubo mifang',
  win: { hold: 8 },
  turns: [
    [1, [], J(null, '유비는 소패로 돌아와 다시 만여 명을 모았다. 여포가 이를 싫어하여 손수 군사를 내어 쳤다.'), X('lvbu', '지난번에는 화극을 쏘아 너를 살렸다. 이번에는 네 차례다!')],
    [5, [weaken(0.9, 'lvbu')], X('guanyu', '성은 작고 군사는 갓 모았습니다. 서쪽 길이 끊기기 전에 떠나시지요.')],
    [8, [], J(null, '유비는 져서 조조에게 갔다. 조조는 두텁게 대하며 예주목으로 삼고, 군량과 군사를 보태 다시 여포를 치게 했다.')],
  ],
});

// 다시 소패. 고순과 장료가 에워쌌고, 도우러 온 하후돈도 졌다.
export const gaoshunSiege = fight('함진영이 온 소패', 'lu', `
  .ccccccc.....f
  .c.....c......
  .c.....c..f...
  .c............
  .c............
  .c.....c......
  .c.....c..f...
  .ccccccc......
  .........f...f
  f...........ff`, {
  me: [['liubei', 4, 3], ['xiahoudun', 10, 9]],
  foe: [['gaoshun', 9, 4, 4], ['zhangliao', 10, 3, 3], ['infantry', 9, 3], ['infantry', 9, 5], ['spear', 8, 2], ['spear', 8, 6], ['cavalry', 12, 5], ['cavalry', 12, 7], ['archer', 11, 4], ['cavalry', 0, 5]],
  names: { infantry: '함진영 보병' },
  size: [6, 7], spots: [[5, 3], [5, 4], [4, 4], [6, 3], [3, 4]], choose: 'zhangfei guanyu mizhu chendao sunqian jianyong xiahoubo mifang',
  win: { hold: 9 },
  turns: [
    [1, [], H(null, '건안 3년 봄, 여포가 말을 사 오게 한 금을 유비의 군사가 빼앗았다. 여포는 고순과 장료를 보내 유비를 쳤다.'), J(null, '조조가 하후돈을 보내 도왔으나 구하지 못하고 고순에게 졌다.')],
    [5, [], X('gaoshun', '우리가 치는 곳은 무너지지 않은 적이 없다. 줄을 맞추어 나아가라.')],
    [9, [], H(null, '9월에 끝내 소패성이 깨졌다. 유비는 홀로 몸을 빼 달아났고 처자는 또 사로잡혔다. 양나라 땅에서 조조를 만나 함께 동쪽으로 갔다.')],
  ],
});

// 하비. 조조와 함께 여포를 에워쌌다.
export const xiapiFlood = fight('물에 갇힌 여포', 'lu', `
  rrrr......rrrr
  rr..........rr
  r..cccccccc..r
  ...c......c...
  ...c.cccc.c...
  ..............
  ..............
  ...c.cccc.c...
  ...c......c...
  r..cccccccc..r
  rr..........rr
  rrrr......rrrr`, {
  ours: '조조와 유비', me: [['liubei', 0, 5], ['caocao', 0, 6], ['guanyu', 1, 5]],
  foe: [['lvbu', 9, 5, 4, 'hold'], ['gaoshun', 5, 5, 3, 'guard'], ['chengong', 9, 6, 2, 'hold'], ['spear', 3, 5, 0, 'guard'], ['spear', 3, 6, 0, 'guard'], ['infantry', 5, 6, 0, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 4, 7, 0, 'hold'], ['cavalry', 7, 1], ['cavalry', 7, 10]],
  size: [7, 8], spots: [[1, 6], [1, 4], [1, 7], [2, 5], [2, 6]], choose: 'zhangfei guojia xuchu mizhu xuhuang chendao sunqian xiahoudun chendeng',
  win: 'lvbu chengong gaoshun',
  turns: [
    [1, [], J(null, '조조가 손수 동쪽으로 와서 유비를 도와 하비에서 여포를 에워쌌다.'), S('주 촉기')('guanyu', '여포가 진의록을 보내 구원을 청했습니다. 성을 깨뜨리거든 그 아내를 얻게 해 주십시오.')],
    [5, [weaken(0.88, 'lvbu', 'gaoshun', 'chengong')], S('무제기')(null, '기수와 사수의 물을 끌어 성에 대었다. 한 달이 넘자 여포의 장수들이 진궁을 묶어 항복했다.')],
    [7, [come('lvbu', 'chengong')], X('liubei', '갇힌 처자가 저 안에 있다. 성안의 백성을 다치게 하지 마라!')],
  ],
});

// 다시 하비. 서주자사 차주를 쳐서 조조와 갈라섰다. 관우가 성을 맡았다.
export const chezhouGate = fight('차주의 성문', 'wei', `
  fff......ccccc
  f........c...c
  ....f....c...c
  .........c....
  ..............
  .......f......
  .........c....
  ....f....c...c
  f........c...c
  fff......ccccc`, {
  me: [['guanyu', 1, 4], ['liubei', 1, 5]],
  foe: [['chezhou', 11, 4, 3, 'hold'], ['spear', 8, 3], ['spear', 8, 6], ['infantry', 9, 4], ['infantry', 9, 5], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['cavalry', 6, 1], ['cavalry', 6, 8]],
  names: { infantry: '서주 보병', spear: '서주 창병', archer: '서주 궁병', cavalry: '서주 기병' },
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: 'zhangfei mizhu chendao sunqian jianyong xiahoubo chendeng',
  win: 'chezhou', bonus: 10,
  turns: [
    [1, [], J(null, '원술을 막으러 나온 유비는 허도로 돌아가지 않았다. 주령과 노초가 돌아가자 서주자사 차주를 죽이고, 관우를 남겨 하비를 지키게 했다.'), X('guanyu', '이제 조공의 손님 노릇도 끝입니다. 문은 제가 열겠습니다.')],
    [5, [come('chezhou', 'archer-1', 'archer-2')], X('chezhou', '좌장군이 어찌 조공을 저버린단 말이오!')],
  ],
});

// 패국. 조조가 보낸 유대와 왕충을 물리쳤다.
export const daiZhong = fight('백 명이 와도', 'wei', `
  ff......rr..ff
  f.......rr...f
  .....f........
  ..............
  .........rr...
  ..f......rr...
  ..............
  .....f........
  f.......rr...f
  ff......rr..ff`, {
  me: [['liubei', 1, 4]],
  foe: [['liudaiCao', 11, 3, 3], ['wangzhong', 11, 6, 3], ['spear', 8, 3], ['spear', 8, 6], ['cavalry', 10, 2], ['cavalry', 10, 7], ['infantry', 7, 4], ['archer', 12, 3], ['archer', 12, 6]],
  size: [5, 6], spots: [[2, 4], [1, 5], [2, 3], [2, 6], [1, 3]], choose: 'zhangfei mizhu chendao sunqian xiahoubo jianyong mifang',
  win: 'liudaiCao wangzhong', bonus: 10,
  turns: [
    [1, [], J(null, '동해의 창희가 배반하고 많은 고을이 조조를 버리고 유비를 따르니 무리가 수만이 되었다. 조조가 유대와 왕충을 보냈으나 이기지 못했다.')],
    [5, [], S('주 헌제춘추')('liubei', '너희 같은 이가 백 명이 와도 나를 어쩌지 못한다. 조공이 손수 온다면 그때는 알 수 없지만.')],
  ],
});

// 소패. 조조의 깃발을 보고 달아났다. 조조 편의 ‘소패의 유비’를 맞은편에서 본다.
export const xiaopeiFlag = fight('조조의 깃발', 'wei', mirror(xiaopei), {
  me: [['liubei', 6, 5]],
  foe: [['caocao', 12, 5, 4], ['xiahouyuan', 9, 2, 2], ['zhangliao', 9, 8, 2], ['cavalry', 9, 4], ['cavalry', 9, 6], ['infantry', 10, 5], ['spear', 3, 1], ['spear', 3, 9], ['cavalry', 0, 6, 0, 'guard'], ['archer', 11, 4], ['cavalry', 1, 4, 0, 'guard']],
  size: [5, 6], spots: [[5, 5], [6, 4], [6, 6], [5, 4], [5, 6]], choose: 'zhangfei mizhu chendao sunqian jianyong xiahoubo mifang',
  win: { reach: [[0, 4], [0, 5], [0, 6]], to: '서쪽 길' },
  turns: [
    [1, [], S('주 위서')(null, '유비는 조조가 원소를 맞느라 올 수 없다고 여겼다. 척후가 조조가 왔다고 하자 놀라면서도 믿지 않고, 손수 수십 기로 나가 보았다. 조조의 깃발이 있었다.'), G('liubei')('성으로 돌아갈 틈이 없다. 오던 길로 물러나면 청주로 갈 수 있다.')],
    [4, [startle('shu')], S('주 위서')(null, '유비는 무리를 버리고 달아났다. 조조는 그 군사와 유비의 처자를 거두었다.')],
  ],
});

// 하비. 관우가 홀로 남았다. 조조 편의 ‘하비의 관우’를 맞은편에서 본다.
export const xiapiHill = fight('하비에 홀로 남은 관우', 'wei', mirror(xiapiGuan), {
  me: [['guanyu', 4, 4]],
  foe: [['caocao', 10, 4, 4], ['zhangliao', 9, 5, 3], ['xuhuang', 9, 3, 2], ['spear', 7, 3], ['spear', 7, 6], ['cavalry', 1, 1], ['cavalry', 1, 8], ['infantry', 8, 4], ['archer', 10, 3]],
  size: [3, 4], spots: [[4, 5], [3, 4], [3, 5], [4, 3]], choose: 'mizhu guanping xiahoubo chendeng',
  win: { hold: 8 },
  turns: [
    [1, [], J(null, '조조는 소패를 깨뜨린 뒤 하비의 관우를 에워쌌다.'), X('guanyu', '형님의 두 부인이 성안에 계시다. 내가 쓰러지면 아무도 지키지 못한다.')],
    [5, [], X('zhangliao', '운장, 죽는 것은 쉽소. 그러나 유 사군이 어디 계신지 아직 아무도 모르오.')],
    [8, [], S('관우전')(null, '조조는 관우를 사로잡아 돌아와 편장군으로 삼고 매우 두텁게 대했다.')],
  ],
});
