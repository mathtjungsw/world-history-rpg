import { yanjin } from '../caocao/guandu.js';
import { changban } from '../caocao/jing.js';
import { G, J, N, S, X, come, fight, mirror, sail, startle, weaken } from './kit.js';

// 200년부터 209년까지. 관도의 옆자리, 여남과 신야, 장판과 적벽, 형주 남쪽의 네 군.
// 『삼국지』 선주전·관우전·장비전·조운전, 배송지 주의 조운별전과 삼보결록주를 따르고, 채양과 한현의 싸움에는 『삼국지연의』를 더했다.

// 백마. 조조에게 잡혀 있던 관우가 안량을 베었다.
export const baimaYan = fight('만 군사 속의 안량', 'hebei', `
  ff.........fff
  f....f......ff
  .............f
  .........cc...
  ..f.......c...
  ..........c...
  .........cc...
  .............f
  f....f......ff
  ff.........fff`, {
  ours: '조조군', me: [['guanyu', 1, 4]],
  foe: [['yanliang', 9, 5, 4, 'hold'], ['spear', 6, 3], ['spear', 6, 6], ['cavalry', 7, 1], ['cavalry', 7, 8], ['infantry', 8, 4], ['infantry', 8, 6], ['archer', 9, 2]],
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4]], choose: 'zhangliao xuhuang xunyou yujin yuejin',
  win: 'yanliang', bonus: 9,
  turns: [
    [1, [], S('관우전')(null, '원소가 대장 안량을 보내 백마에서 동군태수 유연을 치게 했다. 조조는 장료와 관우를 앞세워 맞섰다.'), X('guanyu', '형님이 원소의 진영에 계신다는 소문이 있다. 그러나 이 은혜는 갚고 떠나야 한다.')],
    [5, [come('yanliang')], S('관우전')(null, '관우는 안량의 깃발과 수레 덮개를 바라보고 말을 채찍질하여, 만 군사 가운데서 안량을 찌르고 머리를 베어 돌아왔다. 원소의 장수들이 아무도 막지 못했다.')],
  ],
});

// 연진. 유비는 원소의 편에서 문추와 함께 조조를 쫓았다.
export const yanjinLiu = fight('연진의 맞은편', 'wei', mirror(yanjin), {
  ours: '원소군', me: [['liubei', 1, 5], ['wenchou', 3, 4]],
  foe: [['caocao', 10, 5, 4, 'hold'], ['xuhuang', 9, 4, 2], ['zhangliao', 9, 6, 2], ['cavalry', 7, 2], ['cavalry', 7, 6], ['cavalry', 8, 4], ['spear', 10, 4, 0, 'hold'], ['spear', 10, 6, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [2, 4], [1, 4], [1, 6]], choose: 'zhaoyun zhangfei chendao sunqian jianyong mizhu',
  win: { hold: 8 },
  turns: [
    [1, [], S('무제기')(null, '원소의 기병대장 문추가 유비와 함께 5~6천 기를 이끌고 앞뒤로 이르렀다. 조조는 길에 짐을 버려두고 기다렸다.'), X('liubei', '저 짐수레는 미끼다. 줄을 흩지 말라!')],
    [4, [weaken(0.88, 'wenchou')], X('wenchou', '다들 짐을 줍느라 대열이 없구나. 돌아와라, 돌아와!')],
    [8, [], S('무제기')(null, '원소군은 크게 깨지고 문추는 죽었다. 유비는 남은 군사와 함께 물러났다.')],
  ],
});

// 은강. 여남에서 유벽을 도와 허도 남쪽을 흔들다 조인에게 졌다.
export const yinqiang = fight('허도 남쪽의 조인', 'wei', `
  ff...f....fff
  f..........ff
  ....rr......f
  ....rr.......
  .............
  .......f.....
  .............
  ....rr.......
  ....rr......f
  f..........ff
  ff...f....fff`, {
  me: [['liubei', 2, 5], ['liupi', 2, 4]],
  foe: [['caoren', 10, 5, 4], ['cavalry', 8, 3], ['cavalry', 8, 7], ['cavalry', 9, 4], ['cavalry', 9, 6], ['horsearcher', 10, 2], ['horsearcher', 10, 8], ['spear', 7, 5]],
  size: [5, 6], spots: [[2, 6], [1, 4], [1, 6], [3, 5]], choose: 'zhangfei zhaoyun chendao guanyu sunqian jianyong mizhu',
  win: { hold: 8 },
  turns: [
    [1, [], J(null, '여남의 황건 유벽이 조조를 배반하고 원소에게 응했다. 원소가 유비를 보내니 유벽과 함께 허도 아래를 휩쓸었다.')],
    [3, [], S('조인전')('caoren', '유비는 갓 원소의 군사를 거느려 아직 제 손처럼 부리지 못한다. 치면 깨뜨릴 수 있다.')],
    [8, [], J(null, '조조가 조인을 보내 치니 유비는 원소의 군영으로 돌아갔다. 속으로는 원소를 떠나려 했다.')],
  ],
});

// 여남. 채양을 베었다.
export const caiyangFord = fight('여남의 채양', 'wei', `
  ffmm.....rrff
  f.m......rr.f
  .........rr..
  .............
  ....f........
  .............
  ....f....rr..
  .........rr..
  f.m......rr.f
  ffmm.....rrff`, {
  me: [['liubei', 1, 4], ['guanyu', 2, 5], ['zhangfei', 2, 4]],
  foe: [['caiyang', 11, 4, 3, 'hold'], ['spear', 7, 3], ['spear', 7, 6], ['infantry', 8, 4], ['infantry', 8, 5], ['cavalry', 10, 3], ['cavalry', 10, 5], ['archer', 11, 2], ['archer', 11, 7]],
  size: [6, 7], spots: [[1, 5], [2, 3], [1, 3], [2, 6]], choose: 'zhaoyun gongdu chendao sunqian mizhu jianyong',
  win: 'caiyang', bonus: 10,
  turns: [
    [1, [], J(null, '원소는 유비를 다시 여남으로 보냈다. 도적 공도 들과 합쳐 무리가 수천이 되었다. 조조가 채양을 보내 쳤으나 유비가 죽였다.')],
    [4, [come('caiyang')], N(28)('zhangfei', '형님이 참으로 돌아온 것이라면, 북을 세 번 치는 동안 저 장수를 베어 보이시오!')],
  ],
});

// 여남. 원소를 이긴 조조가 손수 남쪽으로 왔다.
export const runanFlight = fight('조조가 남쪽으로 오다', 'wei', `
  ffff......ccc
  ff........c.c
  f...........c
  ....f........
  .............
  ..f....f.....
  .............
  ....f........
  f............
  ff....f.....f
  ffff.......ff`, {
  me: [['liubei', 9, 3], ['guanyu', 8, 3]],
  foe: [['caocao', 11, 7, 4], ['yujin', 9, 8, 2], ['cavalry', 7, 1], ['cavalry', 7, 8], ['spear', 6, 5], ['cavalry', 11, 5], ['archer', 10, 8], ['infantry', 1, 4, 0, 'guard'], ['infantry', 1, 6, 0, 'guard']],
  size: [5, 6], spots: [[9, 4], [8, 4], [9, 2], [8, 2]], choose: 'zhangfei zhaoyun gongdu chendao sunqian mizhu jianyong',
  win: { reach: [[0, 4], [0, 5], [0, 6]], to: '형주로 가는 길' },
  turns: [
    [1, [], J(null, '조조는 원소를 깨뜨린 뒤 남쪽으로 유비를 쳤다. 유비는 미축과 손건을 유표에게 보내 뜻을 알렸다.'), S('무제기')(null, '유비는 조조가 손수 온다는 말을 듣고 유표에게 달아났고, 공도 들은 모두 흩어졌다.')],
    [4, [], X('guanyu', '유표는 종실의 어른입니다. 형주까지만 가면 숨을 돌릴 수 있습니다.')],
  ],
});

// 박망. 제 영채를 태우고 물러나는 척하여 하후돈을 끌어들였다.
export const bowang = fight('박망파의 거짓 불', 'wei', `
  ffffff....fff
  fffff......ff
  ffff.......f.
  ff...........
  .............
  .............
  ff...........
  ffff.......f.
  fffff......ff
  ffffff....fff`, {
  me: [['liubei', 3, 4], ['zhaoyun', 3, 5]],
  foe: [['xiahoudun', 9, 4, 4], ['yujin', 9, 5, 2], ['xiahoulan', 7, 3, 1], ['cavalry', 7, 6], ['cavalry', 8, 2], ['spear', 8, 5], ['spear', 10, 3], ['archer', 11, 4], ['lidian', 12, 6, 3, 'guard']],
  size: [6, 7], spots: [[4, 2], [4, 7], [2, 4], [2, 5], [4, 4]], choose: 'guanyu zhangfei chendao sunqian jianyong mizhu yiji',
  win: 'xiahoudun yujin',
  turns: [
    [1, [], J(null, '유표가 유비에게 하후돈과 우금을 박망에서 막게 했다. 유비는 오래 버티다 복병을 두고, 어느 날 제 영채를 스스로 태우며 거짓으로 달아났다.')],
    [3, [startle('wei')], J(null, '하후돈 들이 쫓아오다 복병에게 깨졌다.'), X('liubei', '들어왔다. 양쪽 숲에서 나아가라!')],
    [5, [], S('조운별전')('zhaoyun', '하후란은 저와 같은 고을 사람입니다. 법에 밝으니 살려서 쓰십시오.')],
    [7, [], S('이전전')('lidian', '좁은 길에 풀과 나무가 깊어 뒤쫓지 말라 했거늘. 어서 구하러 가라!')],
  ],
});

// 당양의 장판. 조운이 아두를 품고 돌아왔다.
export const adou = fight('품에 안은 아두', 'wei', changban.rows.join('\n'), {
  me: [['zhaoyun', 3, 5]],
  foe: [['caochun', 7, 5, 4, 'hold'], ['chunyudao', 6, 3, 1], ['cavalry', 5, 2], ['cavalry', 5, 7], ['cavalry', 8, 2], ['cavalry', 8, 8], ['spear', 9, 4, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['horsearcher', 1, 3], ['horsearcher', 1, 7]],
  names: { cavalry: '호표기', horsearcher: '호표기 궁수' },
  size: [3, 4], spots: [[3, 4], [3, 6], [2, 5]], choose: 'mizhu jianyong chendao yiji',
  win: { reach: [[13, 4], [13, 5]], to: '장판교' },
  turns: [
    [1, [], J(null, '백성 십여만이 따르니 하루에 십여 리밖에 가지 못했다. 조조는 정예 기병 5천으로 하루 밤낮에 3백여 리를 달려 당양의 장판에서 따라잡았다.'), S('조운전')(null, '유비가 처자를 버리고 남쪽으로 달아나자, 조운은 몸소 어린 아들을 안고 감부인을 지켜 모두 벗어나게 했다.')],
    [3, [], S('조운별전')(null, '누가 조운이 북쪽으로 갔다고 하자, 유비는 손창을 던지며 말했다. “자룡은 나를 버리고 달아나지 않는다.”')],
    [5, [], X('zhaoyun', '공자는 품에서 잠들었습니다. 다리가 보입니다. 부인, 조금만 더 견디십시오!')],
  ],
});

// 장판교. 장비가 스무 기로 물가를 막고 다리를 끊었다.
export const zhangfeiBridge = fight('다리 위의 장비', 'wei', `
  fff...rr.....f
  ff....rr......
  f.....rr......
  ......rr......
  ..............
  ..............
  ......rr......
  f.....rr......
  ff....rr......
  fff...rr.....f`, {
  me: [['zhangfei', 5, 4]],
  foe: [['caochun', 11, 4, 4, 'hold'], ['wenpin', 11, 5, 3, 'guard'], ['cavalry', 9, 4], ['cavalry', 9, 5], ['cavalry', 9, 3], ['spear', 10, 6], ['spear', 10, 3], ['archer', 9, 2], ['archer', 9, 7, 0, 'guard']],
  names: { cavalry: '호표기' },
  size: [3, 4], spots: [[5, 5], [4, 4], [4, 5]], choose: 'chendao mifang jianyong liufeng',
  win: { hold: 8 },
  turns: [
    [1, [], S('장비전')(null, '유비는 장비에게 스무 기로 뒤를 막게 했다. 장비는 물을 의지해 다리를 끊고, 눈을 부릅뜨고 창을 비껴들었다.'), S('장비전')('zhangfei', '내가 바로 장익덕이다. 와서 함께 죽기를 겨루자!')],
    [4, [startle('wei')], S('장비전')(null, '적이 모두 감히 가까이 오지 못했다. 그래서 벗어날 수 있었다.')],
  ],
});

// 적벽. 강 위에서 주유와 함께 조조를 막았다.
export const redCliff = sail('적벽의 동남풍', 'wei', `
  mmmssssssss...
  mmsssssssssf..
  mssssssssss...
  sssssssssss..c
  sssssssssss..c
  sssssssssss..c
  sssssssssss..c
  mssssssssss...
  mmsssssssssf..
  mmmssssssss...`, {
  theme: 'night', ours: '유비와 손권', me: [['liubei', 1, 5], ['zhouyu', 2, 4], ['zhugeliang', 2, 5]],
  foe: [['caocao', 10, 4, 4, 'hold'], ['caimao', 8, 4, 3], ['nuseon', 7, 3], ['nuseon', 7, 6], ['nuseon', 9, 2], ['nuseon', 9, 7], ['kwaeseon', 6, 2], ['kwaeseon', 6, 7], ['nuseon', 9, 4, 0, 'hold'], ['nuseon', 9, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 6], [1, 4], [2, 3], [3, 5], [1, 6]], choose: 'huanggai guanyu zhangfei zhaoyun ganning liuqi lusu',
  win: 'caimao', bonus: 9,
  turns: [
    [1, [], J(null, '손권이 주유와 정보 들 수군 수만을 보내 유비와 힘을 합치게 했다. 조조와 적벽에서 싸워 크게 깨뜨리고 그 배를 태웠다.')],
    [3, [weaken(0.86, 'caimao', 'nuseon-1', 'nuseon-2', 'nuseon-5', 'nuseon-6'), startle('wei')], S('주유전')(null, '황개가 마른풀과 기름을 실은 배 수십 척에 거짓 항복을 알리고 불을 놓았다. 바람이 세차 언덕 위의 영채까지 번졌다.')],
    [6, [], N(49)('zhugeliang', '바람이 바뀌었습니다. 이제 언덕에서 기다릴 때입니다.')],
  ],
});
// 화용도. 유비는 뒤늦게 불을 놓았다.
export const huarongChase = fight('한발 늦은 화용도', 'wei', `
  mmmm.....mmmm
  mmf.......fmm
  mm..........m
  mf...mm.mm..m
  m....m...m...
  .............
  .............
  m....m...m...
  mf...mm.mm..m
  mm..........m
  mmf.......fmm
  mmmm.....mmmm`, {
  me: [['liubei', 1, 5]],
  foe: [['caocao', 9, 5, 4], ['xuchu', 8, 6, 3], ['zhangliao', 7, 4, 2], ['cavalry', 6, 5], ['cavalry', 6, 6], ['spear', 7, 2], ['spear', 7, 9], ['archer', 10, 4], ['archer', 10, 7]],
  size: [6, 7], spots: [[2, 5], [2, 6], [1, 6], [2, 4], [2, 7], [1, 7]], choose: 'zhangfei zhaoyun guanyu zhugeliang chendao liufeng mifang jianyong',
  win: 'zhangliao xuchu', bonus: 11,
  turns: [
    [1, [], S('주 산양공재기')(null, '조조는 배를 태우고 화용도로 걸어 돌아갔다. 진창에 길이 막히고 바람이 크게 불어, 여윈 군사들에게 풀을 져다 메우게 한 뒤 기병이 지나갔다.')],
    [4, [weaken(0.88, 'caocao', 'xuchu', 'zhangliao')], S('주 산양공재기')('caocao', '유비는 나와 맞먹는 사람이다. 다만 꾀를 내는 것이 조금 늦다. 일찍 불을 놓았으면 우리는 남지 못했을 것이다.')],
  ],
});

// 강릉의 북쪽 길. 관우가 길을 끊고 이통이 뚫으러 왔다.
export const cutRoad = fight('끊어진 북쪽 길', 'wei', `
  mmf......fmmm
  mf........fmm
  f..........fm
  ....c........
  ....c........
  .............
  ....c........
  ....c........
  f..........fm
  mf........fmm
  mmf......fmmm`, {
  me: [['guanyu', 3, 5]],
  foe: [['litong', 9, 5, 4], ['manchong', 11, 4, 2, 'hold'], ['cavalry', 7, 4], ['cavalry', 7, 6], ['infantry', 8, 3], ['infantry', 8, 7], ['spear', 7, 5], ['archer', 10, 3], ['archer', 10, 7]],
  names: { infantry: '여남 보병', cavalry: '여남 기병' },
  size: [4, 5], spots: [[3, 4], [3, 6], [2, 5], [2, 4]], choose: 'guanping mifang chendao jianyong liufeng',
  win: { hold: 8 },
  turns: [
    [1, [], S('이통전')(null, '유비와 주유가 강릉에서 조인을 에워싸고, 따로 관우를 보내 북쪽 길을 끊었다. 이통이 무리를 이끌고 쳤다.')],
    [4, [], S('이통전')(null, '이통은 말에서 내려 울타리를 뽑으며 에움에 들어가, 싸우며 나아가 조인의 군사를 맞았다. 용맹이 장수들 가운데 으뜸이었다.')],
    [8, [], X('guanyu', '길을 뚫은 저 장수는 이름이 무엇이냐. 적이지만 장하다.')],
  ],
});

// 강릉. 장비가 주유를 도와 천 명으로 성 뒤를 쳤다.
export const jianglingRear = fight('강릉성 뒤편', 'wei', `
  ff.........ff
  f...ccccccc.f
  ....c.....c..
  ....c.....c..
  .............
  .......c.....
  .............
  ....c.....c..
  ....c.....c..
  f...ccccccc.f
  rrrrrrrrrrrrr`, {
  ours: '유비와 손권', me: [['zhangfei', 1, 5], ['zhouyu', 1, 4]],
  foe: [['caoren', 8, 5, 4, 'hold'], ['niujin', 5, 4, 2], ['spear', 5, 5, 0, 'guard'], ['spear', 5, 6, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 7], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 8, 0, 'hold'], ['cavalry', 9, 3], ['cavalry', 9, 7]],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 6], [1, 6], [2, 3]], choose: 'ganning zhoutai chendao liufeng lusu zhaolei lingtong',
  win: 'caoren niujin',
  turns: [
    [1, [], S('주유전 주 오록')(null, '유비가 주유에게 말했다. “장익덕에게 천 명을 거느리고 그대를 따르게 하겠소. 그대는 2천 명을 나누어 주시오. 하수로 들어가 조인의 뒤를 끊으면 달아날 것이오.”')],
    [5, [come('caoren', 'archer-1', 'archer-2')], S('조인전')('caoren', '우금이 에워싸였다. 말을 가져오너라. 내가 간다!')],
  ],
});

// 형주 남쪽의 네 군
export const wuling = fight('무릉의 금선', 'warlord', `
  mmmf.....rrr
  mmf.......rr
  mf......ccc.
  f......cc.c.
  .......c....
  ............
  f......c....
  mf.....cc.c.
  mmf.....ccc.
  mmmf.....rrr`, {
  name: '무릉', me: [['liubei', 1, 4]],
  foe: [['jinxuan', 10, 4, 3, 'hold'], ['spear', 7, 5, 0, 'guard'], ['spear', 6, 4], ['infantry', 6, 6], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['infantry', 4, 1, 0, 'advance', '무릉 산사람'], ['infantry', 4, 8, 0, 'advance', '무릉 산사람'], ['infantry', 9, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [1, 5], [2, 5], [2, 3], [2, 6]], choose: 'zhangfei guanyu zhugeliang zhaoyun liufeng mifang chendao',
  win: 'jinxuan', bonus: 11,
  turns: [
    [1, [], J(null, '유비는 유기를 형주자사로 올리고 남쪽의 네 군을 치러 갔다. 무릉태수 금선, 장사태수 한현, 계양태수 조범, 영릉태수 유도가 모두 항복했다.'), S('주 삼보결록주')(null, '금선은 유비에게 공격을 받아 죽었다.')],
  ],
});

export const changshaGate = fight('장사의 늙은 활', 'warlord', `
  rrr......ccccc
  rr.......c...c
  r........c...c
  ....f.........
  ..............
  ..............
  ....f.........
  r........c...c
  rr.......c...c
  rrr......ccccc`, {
  name: '장사', me: [['guanyu', 1, 4]],
  foe: [['hanxuan', 11, 4, 2, 'hold'], ['huangzhong', 8, 4, 4], ['yangling', 6, 5, 2], ['infantry', 6, 3], ['spear', 9, 3, 0, 'guard'], ['spear', 9, 6, 0, 'guard'], ['archer', 10, 2, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['cavalry', 7, 6]],
  size: [5, 6], spots: [[2, 4], [1, 5], [2, 5], [2, 3], [2, 6]], choose: 'guanping liufeng chendao mifang jianyong yiji liaohua',
  win: 'yangling hanxuan',
  turns: [
    [1, [], S('황충전')(null, '황충은 유표의 중랑장으로 장사의 유현을 지키다 한현에게 딸렸다. 유비가 남쪽의 군들을 평정하자 마침내 따랐다.'), N(53)(null, '연의에서는 관우가 5백 명으로 장사를 치고, 예순에 가까운 황충과 겨룬다.')],
    [4, [], N(53)('huangzhong', '어제 말이 넘어졌을 때 나를 베지 않은 은혜가 있다. 화살은 투구 끈에 쏘겠다.')],
    [6, [weaken(0.85, 'huangzhong')], N(53)(null, '한현이 황충을 의심하자 위연이 성문을 열었다.')],
  ],
});

export const guiyang = fight('계양의 조범', 'warlord', `
  mmmmf...fmmmm
  mmmf.....fmmm
  mmf.......fmm
  mf...ccc...fm
  f....c.c....f
  .............
  .............
  f...........f
  mf....f....fm
  mmf.......fmm`, {
  name: '계양', me: [['zhaoyun', 1, 6]],
  foe: [['zhaofan', 6, 4, 2, 'hold'], ['chenying', 7, 6, 2], ['baolong', 5, 7, 2], ['spear', 4, 4], ['spear', 8, 4], ['infantry', 8, 6], ['archer', 6, 2, 0, 'hold'], ['cavalry', 10, 5], ['cavalry', 10, 7]],
  size: [5, 6], spots: [[2, 6], [1, 5], [2, 5], [2, 7], [3, 6]], choose: 'liufeng chendao jianyong mifang yiji xiahoulan',
  win: 'chenying baolong zhaofan',
  turns: [
    [1, [], S('조운별전')(null, '조운은 강남을 평정하는 데 따라가 편장군으로 계양태수를 맡아 조범을 대신했다.'), N(52)(null, '연의에서는 조범의 장수 진응과 포륭이 맞서 싸운다.')],
    [5, [], S('조운별전')('zhaoyun', '조범은 몰려서 항복했으니 그 마음을 알 수 없습니다. 천하에 여자가 적지 않습니다.')],
  ],
});

export const lingling = fight('영릉의 유도', 'warlord', `
  ff...mm.....f
  f....mm......
  .......f.....
  ..........cc.
  ..........c..
  .............
  ..........c..
  ..........cc.
  .......f.....
  f....mm......
  ff...mm.....f`, {
  name: '영릉', me: [['liubei', 1, 5], ['zhugeliang', 2, 5]],
  foe: [['liudu', 11, 5, 2, 'hold'], ['xingdaorong', 7, 5, 4], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 8, 3], ['infantry', 8, 7], ['cavalry', 9, 1], ['cavalry', 9, 9], ['archer', 11, 4, 0, 'hold'], ['archer', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [1, 6], [2, 4], [2, 6]], choose: 'zhangfei zhaoyun huangzhong liufeng weiyan chendao',
  win: 'xingdaorong liudu', bonus: 11,
  turns: [
    [1, [], J(null, '영릉태수 유도도 항복하니 남쪽의 네 군이 모두 유비의 땅이 되었다.'), N(52)('xingdaorong', '나는 영릉의 상장 형도영이다. 만 명도 당해 내지 못할 도끼가 여기 있다!')],
    [4, [], N(52)('zhugeliang', '저 장수는 힘만 믿는군요. 수레를 물려 진 안으로 끌어들입시다.')],
  ],
});
