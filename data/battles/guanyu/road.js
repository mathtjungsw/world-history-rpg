import { N, S, X, come, fight, startle, weaken } from '../liubei/kit.js';

// 200년. 백마에서 유비에게 돌아가기까지. 『삼국지』 관우전은 안량을 벤 일과, 편지를 남기고 유비에게 달려간 일만 적었다.
// 문추를 벤 일과 다섯 관문의 여섯 장수, 고성의 북소리는 『삼국지연의』 제26~28회의 이야기다. 함께 가는 사람은 게임에서 더했다.
const ROAD = 'liaohua sunqian huhua zhoucang';

// 연진. 정사에는 문추를 누가 베었는지 적지 않았다.
export const yanjinBlade = fight('황하 기슭의 문추', 'hebei', `
  rrrrrrrrrrrrr
  rr.rrrrr.rrrr
  ...........rr
  .............
  ....f........
  .............
  .............
  mm......f....
  mmm..........
  mmmf.......ff`, {
  ours: '조조군', me: [['guanyu', 1, 5]],
  foe: [['wenchou', 9, 4, 5], ['cavalry', 6, 3], ['cavalry', 6, 6], ['cavalry', 8, 7], ['horsearcher', 9, 6], ['horsearcher', 10, 3], ['spear', 8, 5], ['infantry', 7, 4]],
  names: { horsearcher: '원소군 궁기병' },
  size: [4, 5], spots: [[1, 4], [2, 6], [1, 6], [2, 4]], choose: 'zhangliao xuhuang xunyou caocao yujin',
  win: 'wenchou', bonus: 9,
  turns: [
    [1, [], S('무제기')(null, '원소의 기병대장 문추가 유비와 함께 5~6천 기를 이끌고 왔다. 조조는 길에 짐을 버려두고 기다리다가 쳐서 문추를 베었다. 벤 사람의 이름은 적혀 있지 않다.')],
    [3, [], N(26)(null, '장료가 화살에 말을 잃고 서황도 물러섰다. 그때 열 남짓한 기병이 깃발을 날리며 달려왔다.'), N(26)('guanyu', '적장은 달아나지 마라!')],
    [6, [weaken(0.88, 'wenchou')], N(26)(null, '문추는 겁이 나 말을 돌려 물가를 따라 달아났다. 그러나 관우의 말이 더 빨랐다.')],
  ],
});

// 첫째 관문. 통행 문서가 없었다.
export const donglingPass = fight('첫째 관문, 동령관', 'wei', `
  mmmmm...mmmm
  mmmm....fmmm
  mmccc..cccmm
  mm........mm
  m..........m
  m...f......m
  mf........fm
  m..........m
  mm...f....mm
  mmf......fmm`, {
  me: [['guanyu', 5, 8]],
  foe: [['kongxiu', 6, 4, 4], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 4, 4], ['infantry', 8, 4], ['archer', 5, 1, 0, 'hold']],
  names: { spear: '관문 창병', infantry: '관문 보병', archer: '관문 궁병' },
  size: [3, 4], spots: [[6, 8], [4, 7], [7, 7]], choose: ROAD,
  win: 'kongxiu', bonus: 8,
  turns: [
    [1, [], N(27)('kongxiu', '하북의 원소는 승상의 적이오. 가시려면 승상의 문서가 있어야 하오. 문서를 받아 올 때까지 식구들을 여기 맡기시오.'), N(27)('guanyu', '갈 길이 바빠 미처 얻지 못했소. 정말 보내 주지 않겠소?')],
    [4, [], X('guanyu', '두 분이 탄 수레를 뒤로 물려라. 여기부터는 내가 앞에 선다.')],
    [7, [], N(27)('guanyu', '군사들은 달아나지 마라. 너희와는 아무 원한이 없다. 조 승상께 내 말이나 전해 다오.')],
  ],
});

// 둘째 관문. 지는 척 끌어내고 화살을 쏘았다.
export const luoyangArrow = fight('둘째 관문, 낙양의 화살', 'wei', `
  rrrrr...rrrr
  rrrr....rrrr
  ..cccc.cccc.
  ..c.......c.
  ..c.......c.
  ............
  ....f..f....
  f..........f
  ............
  ff........ff`, {
  me: [['guanyu', 5, 8]],
  foe: [['hanfuLuo', 6, 3, 3, 'hold'], ['mengtan', 6, 5, 3], ['cavalry', 4, 5], ['cavalry', 8, 5], ['spear', 5, 4], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold']],
  names: { spear: '낙양 창병', cavalry: '낙양 기병', archer: '낙양 궁병' },
  size: [3, 4], spots: [[6, 8], [4, 8], [7, 8]], choose: ROAD,
  win: 'mengtan hanfuLuo', bonus: 9,
  turns: [
    [1, [], N(27)('mengtan', '관우는 힘으로 못 이깁니다. 제가 지는 척 끌고 올 테니 태수께서 숨어 활을 쏘십시오.')],
    [4, [come('hanfuLuo')], N(27)(null, '맹탄은 달아나는 척만 하려 했으나 관우의 말이 너무 빨랐다. 문 뒤에 숨은 한복이 힘껏 활을 당겼다.')],
    [6, [], N(27)(null, '화살이 관우의 왼팔에 박혔다. 관우는 입으로 화살을 뽑아 버리고, 피가 멎지 않는 팔로 곧장 한복에게 말을 몰았다.')],
  ],
});

// 셋째 관문. 절에 칼잡이 이백 명이 숨어 있었다.
export const templeAmbush = fight('셋째 관문, 휘장 뒤의 칼', 'wei', `
  ccccccccccccc
  c...........c
  c..f.....f..c
  c...........c
  c...........c
  cc.........cc
  cc.........cc
  c...........c
  c..f.....f..c
  c...........c
  ccccc...ccccc`, {
  me: [['guanyu', 6, 7]],
  foe: [['bianxi', 6, 2, 4], ['infantry', 2, 4], ['infantry', 10, 4], ['infantry', 2, 8], ['infantry', 10, 8], ['spear', 5, 3], ['spear', 7, 3], ['archer', 4, 1, 0, 'hold']],
  names: { infantry: '숨은 칼잡이', spear: '사수관 창병', archer: '사수관 궁병' },
  size: [3, 4], spots: [[6, 8], [5, 7], [7, 7]], choose: 'pujing liaohua sunqian huhua zhoucang',
  win: 'bianxi', bonus: 8,
  turns: [
    [1, [], N(27)('guanyu', '변희, 나를 부른 것은 좋은 뜻이냐, 나쁜 뜻이냐? 휘장 뒤에 칼 든 자들이 보인다!'), N(27)('bianxi', '들켰구나. 모두 나와라!')],
    [4, [], N(27)(null, '변희는 유성추를 잘 썼다. 회랑을 돌아 달아나며 몰래 추를 던졌으나, 관우가 칼로 쳐냈다.')],
  ],
});

// 넷째 관문. 한밤에 역관을 불태우려 했다.
export const stationFire = fight('넷째 관문, 형양의 불', 'wei', `
  ccccc....ffff
  c...c......ff
  c...........f
  c...c........
  ccccc........
  .............
  ....f........
  ..........f..
  f............
  ff........fff`, {
  theme: 'night', me: [['guanyu', 9, 4]],
  foe: [['wangzhi', 2, 5, 4], ['cavalry', 4, 6], ['cavalry', 5, 3], ['spear', 3, 6], ['infantry', 5, 5], ['infantry', 5, 8], ['archer', 3, 7]],
  names: { infantry: '횃불 든 군사', spear: '형양 창병', cavalry: '형양 기병', archer: '형양 궁병' },
  size: [3, 4], spots: [[10, 4], [9, 5], [9, 3]], choose: 'huban pujing liaohua sunqian huhua zhoucang',
  win: 'wangzhi', bonus: 9,
  turns: [
    [1, [], N(27)(null, '왕식은 천 명에게 횃불을 하나씩 들려 역관을 에워쌌다. 종사 호반이 먼저 알려 준 덕에, 관우 일행은 성문을 빠져나왔다.'), N(27)('wangzhi', '관우는 멈춰라!')],
    [4, [], N(27)('guanyu', '나와 너는 원수진 일이 없다. 어찌 사람을 시켜 나를 불태우려 했느냐!')],
  ],
});

// 다섯째 관문. 황하 나루.
export const yellowFerry = fight('다섯째 관문, 황하 나루', 'wei', `
  ssssssssssss
  ssssssssssss
  ss..sss..sss
  ............
  ............
  f....f....f.
  ............
  ............
  f..........f
  ff...f....ff`, {
  me: [['guanyu', 5, 7]],
  foe: [['qinqi', 6, 4, 5], ['cavalry', 4, 4], ['cavalry', 8, 4], ['spear', 5, 3], ['spear', 7, 3], ['archer', 3, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold']],
  names: { spear: '나루 창병', cavalry: '나루 기병', archer: '나루 궁병' },
  size: [3, 4], spots: [[6, 7], [4, 7], [7, 7]], choose: 'huban pujing liaohua sunqian huhua zhoucang',
  win: 'qinqi', bonus: 8,
  turns: [
    [1, [], N(27)('qinqi', '나는 하후 장군의 영을 받아 나루를 지킨다. 날개가 돋아도 여기는 못 건넌다!'), N(27)('guanyu', '길을 막은 자들이 어찌 되었는지 듣지 못했느냐?')],
    [4, [startle('wei')], N(27)('guanyu', '네가 안량, 문추보다 나으냐?')],
    [6, [], N(27)(null, '맞선 자가 쓰러지자 관우는 남은 군사에게 놀라 달아날 것 없다고 말하고, 배를 대게 했다.')],
  ],
});

// 고성. 장비가 성벽에서 북을 쳤다. 정사에서 채양은 여남에서 유비와 싸우다 죽었다.
export const threeDrums = fight('북소리 세 번', 'wei', `
  ccccc......ff
  c...c.......f
  c............
  c...c........
  ccccc........
  .............
  .............
  ....f....f...
  f............
  fff.......fff`, {
  me: [['guanyu', 5, 5]],
  foe: [['caiyang', 11, 4, 5], ['cavalry', 9, 3], ['cavalry', 9, 6], ['spear', 10, 3], ['spear', 10, 5], ['infantry', 9, 5], ['infantry', 9, 4], ['archer', 11, 6]],
  size: [4, 5], spots: [[5, 6], [4, 5], [5, 4], [4, 6]], choose: 'zhoucang sunqian liaohua mizhu mifang',
  win: 'caiyang', bonus: 9,
  turns: [
    [1, [], N(28)('caiyang', '네가 내 조카 진기를 죽이고 여기까지 달아났구나! 승상의 영을 받들어 너를 잡으러 왔다!'), N(28)('zhangfei', '북을 세 번 울리겠소. 그 안에 저 장수를 베어 보이시오!')],
    [3, [weaken(0.9, 'caiyang')], X('zhangfei', '(둥, 둥!) 하나요!')],
    [6, [], X('zhangfei', '(둥, 둥, 둥!) 둘이오! ……형님, 서두르시오!')],
    [9, [], X('zhangfei', '(북채가 부러졌다.) 북이 울다 말았으니 아직 셋이 아니오!')],
  ],
});
