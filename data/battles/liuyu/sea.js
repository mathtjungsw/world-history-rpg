import { COAST, EAST, G, L, S, T, X, B, come, fight, sail, startle, weaken } from './kit.js';

// 399년 12월, 오 땅의 길. 수십 명으로 적을 살피러 나갔다가 수천 명을 만났다.
export const cliffScout = fight('벼랑 아래의 긴 칼', 'wudou', `
  ..f......mmm
  ........mmmm
  ...f....mm..
  ............
  ....rrr.....
  ...rrrrr....
  ..rrrrrrr.f.
  .....rr.....
  .f..........
  ........f..m`, {
  me: [['liuyu', 6, 8]],
  foe: [['wuRoadChief', 6, 2, 1, 'guard'], ['infantry', 5, 3], ['infantry', 8, 4], ['spear', 7, 3], ['archer', 4, 3], ['infantry', 10, 5]],
  size: [2, 3], spots: [[5, 8], [7, 8], [4, 8]], choose: EAST,
  win: 'wuRoadChief',
  turns: [
    [1, [], S(null, '유뢰지가 유유에게 수십 명을 주어 적이 멀리 있는지 가까이 있는지 살피게 했다. 마침 적 수천 명과 마주치자, 유유는 바로 나아가 싸웠다.'), G('등 뒤는 물이고 앞은 벼랑이다. 달아날 곳이 없으니 오히려 편하구나.')],
    [4, [weaken(0.9, 'infantry-1', 'spear-1')], T(null, '따르던 이가 모두 죽고 유유는 언덕 아래로 떨어졌다. 적이 내려오려 하자 긴 칼을 쳐들어 여럿을 베고, 다시 올라와 크게 외치며 쫓았다.')],
    [7, [startle('wudou'), weaken(0.86, 'wuRoadChief')], X('wuRoadChief', '한 사람이다! 한 사람이라고! 그런데 왜 다들 이쪽으로 뛰어오느냐!')],
  ],
});

// 군대가 산음으로 밀고 나아가 되찾았다.
export const shanyinRoad = fight('산음을 되찾다', 'wudou', `
  mmm.cccc.mmm
  mm..c..c..mm
  m...c..c...m
  ....c..c....
  ..f.cc.c....
  .........f..
  rrrr..rrrrrr
  rrrr..rrrrrr
  .f..........
  .........f..`, {
  me: [['liuyu', 5, 8], ['liulaozhi', 6, 9]],
  foe: [['shanyinChief', 6, 2, 1, 'guard'], ['infantry', 5, 5], ['spear', 6, 4, 0, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['infantry', 8, 5], ['infantry', 3, 5]],
  size: [3, 4], spots: [[4, 8], [6, 8], [4, 9], [7, 8]], choose: EAST,
  win: 'shanyinChief',
  turns: [
    [1, [], S(null, '날카로운 기세로 나아가 산음을 평정하니, 손은은 달아나 바다로 돌아갔다.'), G('다리가 하나뿐이다. 먼저 건너는 쪽이 이긴다.')],
    [4, [come('infantry-1', 'infantry-2')], X('shanyinChief', '교주님이 배에서 기다리신다. 금과 비단을 길에 뿌려라. 관군은 그것부터 줍는다!')],
    [7, [startle('wudou'), weaken(0.86, 'shanyinChief')], X('liulaozhi', '저 신참은 비단을 밟고 지나가는구나. …이름이 유유라고 했나?')],
  ],
});

// 400년 11월부터 이듬해 봄까지. 작은 구장성을 지켰다.
export const gouzhang = fight('작은 성 구장', 'wudou', `
  mmmm........
  mm..........
  m..cccc....s
  ...c..c...ss
  ...c..c..sss
  ...cc.c..sss
  .........sss
  ..f.......ss
  ......f...ss
  mm.........s`, {
  build: 'stockade', me: [['liuyu', 5, 5]],
  foe: [['gouzhangChief', 9, 3, 1], ['infantry', 8, 5], ['infantry', 7, 7], ['spear', 8, 2], ['archer', 8, 6], ['infantry', 4, 8], ['archer', 7, 1]],
  size: [3, 4], spots: [[4, 4], [5, 4], [4, 3], [5, 3]], choose: COAST,
  win: 'gouzhangChief',
  turns: [
    [1, [], S(null, '구장성은 낮고 작아 싸울 군사가 수백 명도 되지 않았다. 유유는 늘 갑옷을 입고 무기를 들어 군사들보다 앞장섰다.'), B('우구진')(null, '수십 일을 에워싸여 하루도 싸우지 않은 날이 없었다.')],
    [4, [come('infantry-3', 'archer-2')], G('담이 낮다고 투덜대지 마라. 낮으면 뛰어내리기 좋다. 나가서 싸우자.')],
    [7, [startle('wudou'), weaken(0.86, 'gouzhangChief')], S(null, '싸울 때마다 앞을 꺾고 진을 무너뜨리니, 적은 절강구로 물러났다.')],
  ],
});

// 401년 봄, 여요의 하포에서 장표를 깨뜨렸다.
export const yuyaoReeds = fight('여요의 갈대밭', 'wudou', `
  rrrr....ffrr
  rrr......frr
  rr...f....rr
  r..........r
  ...ff....f..
  ....f.......
  ........rr..
  ..rr...rrrr.
  .rrrr.......
  ..rr....f...`, {
  me: [['liuyu', 1, 5], ['kuaien', 0, 4]],
  foe: [['zhangpiao', 9, 3, 1, 'guard'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 8, 4], ['archer', 8, 2], ['archer', 9, 5], ['infantry', 5, 8]],
  size: [3, 4], spots: [[1, 4], [2, 5], [2, 3], [1, 6]], choose: COAST,
  win: 'zhangpiao', bonus: 10,
  turns: [
    [1, [], B('우구진')(null, '여요의 하포에 이르러 적 장표를 깨뜨리고, 해염의 옛 고을과 누현까지 쫓았다.'), G('갈대가 바람과 반대로 눕는 곳이 있다. 거기 사람이 있다.')],
    [4, [come('infantry-3')], X('zhangpiao', '구장에 처박혀 있어야 할 놈들이 왜 여기까지 나왔느냐!')],
    [7, [startle('wudou'), weaken(0.86, 'zhangpiao')], X('kuaien', '말먹이 풀을 베던 솜씨가 있습니다. 갈대쯤은 금방 눕힙니다.')],
  ],
});

// 401년 3월, 해염. 갑옷을 벗은 결사대 수백 명.
export const haiyanSortie = fight('갑옷을 벗은 결사대', 'wudou', `
  ssss........
  sss.........
  ss...cccc...
  ss...c..c...
  s....c..c...
  s....cc.c...
  ss..........
  ss..f.......
  sss......f..
  ssss.......m`, {
  build: 'stockade', me: [['liuyu', 7, 5]],
  foe: [['yaosheng', 4, 6, 1], ['spear', 3, 5], ['infantry', 5, 7], ['infantry', 7, 7], ['archer', 3, 3], ['archer', 4, 8], ['infantry', 9, 7], ['spear', 3, 7]],
  size: [4, 5], spots: [[6, 4], [7, 4], [6, 3], [7, 3], [8, 5]], choose: COAST,
  win: 'yaosheng',
  turns: [
    [1, [], S(null, '성안의 군사가 매우 약했다. 유유는 죽음을 무릅쓸 군사 수백 명을 뽑아 모두 갑옷을 벗기고 짧은 무기를 들려, 북을 치고 소리치며 나아가게 했다.'), G('무거운 것은 다 벗어라. 살 생각도 벗어 놓고 나간다.')],
    [4, [weaken(0.88, 'infantry-1', 'spear-1')], S(null, '적은 떨며 넋을 잃었다. 두려워하는 틈을 타 몰아치니 모두 갑옷을 버리고 흩어졌다.')],
    [7, [startle('wudou'), weaken(0.86, 'yaosheng')], X('yaosheng', '맨몸으로 뛰어드는 놈들을 무슨 수로 막나! 물러서지 마라, 물러서지…!')],
  ],
});

// 이튿날 새벽, 깃발을 눕히고 병든 이 몇을 성에 세웠다.
export const emptyWall = fight('병든 이 몇 사람', 'wudou', `
  ssss........
  sss.........
  ss...cccc...
  ss...c..c...
  s....c..c...
  s....cc.c...
  ss..........
  ss..f.......
  sss......f..
  ssss.......m`, {
  build: 'stockade', theme: 'night', me: [['liuyu', 7, 4]],
  foe: [['infantry', 5, 6, 0], ['infantry', 6, 7], ['haiyanChief', 5, 8, 1], ['spear', 4, 6], ['archer', 3, 6], ['infantry', 8, 7], ['archer', 7, 9], ['spear', 7, 8]],
  size: [4, 5], spots: [[6, 4], [6, 3], [7, 3], [7, 5], [6, 5]], choose: COAST,
  win: 'haiyanChief', bonus: 9,
  turns: [
    [1, [], S(null, '밤에 깃발을 눕히고 군사를 숨겨 달아난 것처럼 꾸몄다. 새벽에 문을 열고 병든 이 몇 사람만 성에 오르게 했다. 적이 멀리서 유유가 있는 곳을 묻자, “밤에 이미 달아났소.” 했다.'), G('아직이다. 저들이 웃기 시작할 때까지 기다린다.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2', 'spear-1')], S(null, '적이 그 말을 믿고 크게 몰려 올라오자, 게으른 틈을 타 떨쳐 일어나 크게 깨뜨렸다.')],
    [7, [startle('wudou'), weaken(0.86, 'haiyanChief')], X('haiyanChief', '달아났다며! 저 병자 놈이 분명히 달아났다고 했다!')],
  ],
});

// 호독으로 쫓다가 앞장선 포사지가 죽고 거의 다 잃었다. 복병을 둔 곳까지 물러나면 이긴다.
export const deadMensClothes = fight('죽은 이의 옷', 'wudou', `
  rrr......f..
  rr..........
  ...f.....f..
  ............
  .f.......ff.
  ............
  ....f.......
  ..........f.
  rr....f.....
  rrr......mmm`, {
  me: [['liuyu', 7, 3], ['baosizhi', 9, 3]],
  foe: [['sunen', 10, 2, 1, 'guard'], ['infantry', 9, 1], ['infantry', 10, 4], ['spear', 8, 1], ['spear', 9, 5], ['archer', 11, 3], ['infantry', 7, 1], ['cavalry', 10, 6], ['archer', 8, 6]],
  names: { cavalry: '손은군 기마' },
  size: [4, 5], spots: [[6, 3], [6, 4], [7, 4], [5, 3], [6, 2]], choose: COAST,
  win: { reach: [[0, 5], [0, 6], [1, 6]], to: '복병을 둔 자리' },
  turns: [
    [1, [], S('liuyu', '적의 군사는 매우 날쌔고 오 땅 사람은 싸움에 익숙하지 않소. 앞장섰다가 지면 우리 군이 무너지니 뒤에서 소리로 도와주시오.'), X('baosizhi', '제 고향입니다. 제가 앞장서지 않으면 누가 섭니까!')],
    [3, [come('infantry-3', 'cavalry-1')], S(null, '숨은 군사들이 깃발을 들고 북을 울리자 적은 사방에 군사가 있는 줄 알고 물러났다. 그러나 포사지는 쫓아가다가 죽고, 유유의 군사도 거의 다 죽거나 다쳤다.'), G('왼쪽 끝, 아까 복병을 두었던 자리까지만 간다. 뛰지 마라. 뛰면 죽는다.')],
    [6, [startle('wudou')], S(null, '유유는 복병이 있던 곳에 이르러 멈추고, 좌우에 시켜 죽은 이의 옷을 벗기게 했다. 적은 달아나야 할 사람이 멈춘 것을 보고 아직 복병이 있는 줄 의심했다.')],
  ],
});

// 5월, 누현. 괴은이 왼쪽 눈에 화살을 맞았다.
export const louxianArrow = fight('누현의 화살', 'wudou', `
  rrrrr....rrr
  rrr.......rr
  rr..ccc....r
  r...c.c.....
  ....c.c..f..
  ............
  .f..........
  .......rrr..
  ....f.rrrrr.
  mm.....rrr..`, {
  me: [['liuyu', 10, 5], ['kuaien', 11, 6]],
  foe: [['louxianChief', 5, 3, 1, 'guard'], ['archer', 4, 5, 0, 'hold'], ['archer', 6, 5, 0, 'hold'], ['infantry', 7, 4], ['spear', 5, 5, 0, 'guard'], ['infantry', 7, 6], ['infantry', 3, 5], ['archer', 7, 2]],
  size: [4, 5], spots: [[10, 4], [11, 5], [10, 6], [9, 5], [11, 4]], choose: COAST,
  win: 'louxianChief', bonus: 10,
  turns: [
    [1, [], S(null, '손은이 호독을 깨뜨리고 오나라 내사 원산송을 죽이니 죽은 이가 사천 명이었다. 이 달에 유유가 다시 누현에서 적을 깨뜨렸다.'), G('사천 명이 죽었다. 울 시간은 없다. 활부터 떨어뜨려라.')],
    [4, [come('infantry-1', 'infantry-2')], B('괴은')(null, '괴은은 늘 먼저 올라 머리를 많이 베었다. 누현의 싸움에서 화살이 왼쪽 눈에 맞았다.')],
    [7, [startle('wudou'), weaken(0.86, 'louxianChief')], X('kuaien', '괜찮습니다! 활을 당길 때는 어차피 한쪽 눈을 감습니다!')],
  ],
});

// 401년 6월, 단도의 산산. 십만이라 한 적이 북을 울리며 산에 올랐다.
export const garlicHill = fight('산산의 벼랑', 'wudou', `
  ssssssssssss
  ssss....ssss
  ss..mmmm..ss
  s..mm..mm..s
  ...m....m...
  .........m..
  ..f.........
  .........f..
  ....f.......
  ............`, {
  me: [['liuyu', 5, 9]],
  foe: [['sunen', 6, 3, 1, 'guard'], ['infantry', 5, 4], ['infantry', 6, 5], ['spear', 7, 5], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 4], ['infantry', 2, 5], ['infantry', 10, 5], ['spear', 3, 5]],
  size: [5, 6], spots: [[4, 9], [6, 9], [5, 8], [6, 8], [3, 9], [7, 9]], choose: COAST,
  win: 'sunen',
  turns: [
    [1, [], S(null, '손은이 바다로 갑자기 단도에 이르니 싸울 군사가 십여만이라 했다. 유유는 두 배로 길을 재촉해 적과 함께 닿았다. 군사는 적고 먼 길에 지쳤으며, 단도를 지키던 군사는 싸울 마음이 없었다.'), X('sunen', '경구 사람들이 짐을 지고 서 있구나. 산에 올라 북을 쳐라. 북소리만으로 무너진다!')],
    [4, [come('infantry-3', 'infantry-4')], G('저기 짐을 진 이들이 내 이웃이다. 어릴 때 저 산에서 갈대를 벴다. 길은 내가 안다.')],
    [7, [startle('wudou'), weaken(0.86, 'sunen')], S(null, '거느린 군사로 달려가 쳐서 크게 깨뜨리니, 벼랑에서 뛰어내리고 물에 빠져 죽은 이가 매우 많았다. 손은은 방패를 타고 떠서 겨우 배로 돌아갔다.')],
  ],
});

// 8월, 욱주. 수군을 거느리고 섬까지 쫓았다.
export const yuzhouIsle = sail('욱주의 섬', 'wudou', `
  sssssssssmmm
  sssssssss.mm
  ssssssssss.m
  ssswwsssssss
  sswwwwssssss
  ssswwsssssss
  ssssssssssss
  mmssssssssss
  mmmsssssssss
  mmmmssssssss`, {
  me: [['liuyu', 4, 8], ['seaPilot', 4, 9]],
  foe: [['yuzhouChief', 9, 2, 1, 'guard'], ['nuseon', 8, 3], ['kwaeseon', 7, 2], ['kwaeseon', 8, 5], ['nuseon', 10, 4], ['kwaeseon', 6, 3], ['kwaeseon', 10, 6]],
  size: [5, 6], spots: [[5, 8], [5, 9], [6, 9], [3, 7], [4, 7], [6, 8]], choose: COAST,
  win: 'yuzhouChief',
  turns: [
    [1, [], S(null, '8월, 유유는 건무장군 하비태수가 되어 수군을 거느리고 욱주까지 쫓아가 다시 손은을 크게 깨뜨렸다.'), X('seaPilot', '저 희끗한 물은 물살이 셉니다. 배가 옆으로 눕습니다. 돌아가시지요.')],
    [4, [come('kwaeseon-1', 'kwaeseon-2')], G('뭍에서 배운 대로 하면 된다. 먼저 붙는 쪽이 이긴다.')],
    [7, [startle('wudou'), weaken(0.86, 'yuzhouChief')], X('yuzhouChief', '큰 배는 버려라! 바람이 남쪽이다. 남으로 간다!')],
  ],
});

// 11월, 다시 호독.
export const huduReturn = fight('다시 호독으로', 'wudou', `
  rrrrr..rrrrr
  rrr......rrr
  rr..cccc..rr
  r...c..c...r
  ....cc.c....
  ............
  ..f......f..
  ............
  .....f......
  mm........mm`, {
  build: 'stockade', me: [['liuyu', 5, 9]],
  foe: [['huduChief', 6, 3, 1, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 5, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['infantry', 4, 5], ['infantry', 8, 5], ['infantry', 2, 5], ['spear', 9, 4]],
  size: [5, 6], spots: [[4, 9], [6, 9], [5, 8], [4, 8], [6, 8], [7, 9]], choose: COAST,
  win: 'huduChief', bonus: 10,
  turns: [
    [1, [], S(null, '11월, 유유는 호독과 해염으로 손은을 쫓아가 다시 깨뜨렸다. 세 번 싸워 모두 크게 이겼다.'), G('봄에 여기서 포사지를 잃었다. 오늘은 앞사람과 뒷사람이 떨어지지 마라.')],
    [4, [come('infantry-1', 'infantry-2')], X('huduChief', '저 깃발 아래 그자가 있다. 봄에 시체 옷을 벗기던 그 귀신 같은 놈!')],
    [7, [startle('wudou'), weaken(0.86, 'huduChief')], S(null, '손은은 이때부터 굶주리고 병이 돌아 무리의 태반이 죽었다.')],
  ],
});

// 해염에서 마지막으로 손은을 깨뜨렸다.
export const haiyanLast = sail('해염 앞바다', 'wudou', `
  mmm......mmm
  mm........mm
  ssss....ssss
  ssssssssssss
  ssssssssssss
  sswwssssssss
  ssswwsssswws
  ssssssssssws
  ssssssssssss
  ssssssssssss`, {
  me: [['liuyu', 5, 8]],
  foe: [['sunen', 6, 3, 1, 'guard'], ['nuseon', 5, 4], ['nuseon', 8, 4], ['kwaeseon', 3, 4], ['kwaeseon', 7, 5], ['kwaeseon', 9, 3], ['nuseon', 4, 3], ['kwaeseon', 2, 3]],
  size: [5, 6], spots: [[4, 8], [6, 8], [5, 9], [6, 9], [7, 8], [3, 8]], choose: COAST,
  win: 'sunen',
  turns: [
    [1, [], T(null, '11월, 유유가 손은을 호독과 해염까지 쫓아 다시 깨뜨리니, 베고 사로잡은 이가 만을 헤아렸다. 손은은 절강구에서 멀리 바다로 달아났다.'), G('배에 여자와 아이가 많이 보인다. 붙잡혀 온 사람들이다. 불은 쓰지 마라.')],
    [4, [come('kwaeseon-1', 'kwaeseon-2')], X('sunen', '물속에 신선의 나라가 있다. 두려워할 것이 무엇이냐. 앞으로!')],
    [7, [startle('wudou'), weaken(0.86, 'sunen')], L(null, '손은은 이듬해 임해에서 지고 바다에 몸을 던졌다. 무리는 그를 ‘물의 신선’이라 부르며 따라 뛰어드니 백 명을 헤아렸다.')],
  ],
});

// 403년 1월, 동양. 노순의 매형 서도복과 싸웠다.
export const dongyangHills = fight('동양의 서도복', 'wudou', `
  mmmmm..mmmmm
  mmm......mmm
  mm..ff....mm
  m..........m
  ....rr......
  ...rrrr..f..
  ....rr......
  .f..........
  .......f....
  mm........mm`, {
  name: '노순군', me: [['liuyu', 5, 9]],
  foe: [['xudaofu', 6, 2, 1, 'guard'], ['infantry', 5, 3], ['infantry', 7, 4], ['spear', 6, 3], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 3], ['infantry', 9, 4], ['spear', 2, 4]],
  size: [5, 6], spots: [[4, 9], [6, 9], [5, 8], [4, 8], [6, 8], [7, 9]], choose: COAST,
  win: 'xudaofu',
  turns: [
    [1, [], B('우구진')(null, '다시 유유를 따라 동양에 이르러 서도복을 깨뜨렸다.'), G('저쪽 장수는 산을 볼 줄 안다. 쉬운 길은 모두 함정으로 여겨라.')],
    [4, [come('infantry-1', 'infantry-2')], X('xudaofu', '유유. 자네가 저쪽에 있는 것이 우리 불행이야. 우리에게는 머뭇거리는 분이 계시거든.')],
    [7, [startle('wudou'), weaken(0.86, 'xudaofu')], X('xudaofu', '오늘은 자네가 이겼네. 산이 이렇게 많은데, 다시 못 만날 리가 있겠나.')],
  ],
});

// 영가. 큰 장수 장사도를 베었다.
export const yongjiaRiver = fight('영가의 강가', 'wudou', `
  mmm....mmmmm
  mm..cccc.mmm
  m...c..c..mm
  ....c..c....
  ....cc.c....
  .........f..
  rrrr..rrrrrr
  rrr..rrrrrrr
  ..f.........
  .......f....`, {
  name: '노순군', me: [['liuyu', 5, 9], ['sunjigao', 7, 8]],
  foe: [['zhangshidao', 6, 4, 1, 'guard'], ['spear', 5, 5, 0, 'guard'], ['infantry', 7, 5], ['archer', 4, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['infantry', 3, 5], ['infantry', 9, 4], ['spear', 6, 2, 0, 'guard']],
  size: [5, 6], spots: [[4, 9], [6, 9], [4, 8], [5, 8], [3, 9], [6, 8]], choose: COAST,
  win: 'zhangshidao', bonus: 10,
  turns: [
    [1, [], S(null, '노순이 영가로 달아나자 다시 쫓아가 깨뜨리고, 큰 장수 장사도를 베었다.'), G('노순은 배에 짐을 싣고 있을 것이다. 장사도가 시간을 버는 사이에 뚫는다.')],
    [4, [come('infantry-1', 'infantry-2')], X('zhangshidao', '이 다리 위에서 하루만 버티면 된다. 하루면 배가 뜬다!')],
    [7, [startle('wudou'), weaken(0.86, 'zhangshidao')], X('sunjigao', '바다 냄새가 나네요. 늦었습니다. 돛이 벌써 세 개나 섰습니다.')],
  ],
});

// 진안까지 바다로 쫓았다.
export const jinanSea = sail('진안의 먼바다', 'wudou', `
  mmmmssssssss
  mmmsssssssss
  mmssssssswws
  msssssssswws
  ssssswwsssss
  sssswwssssss
  mmssssssssss
  mmmsssssssss
  mmmsssssssss
  mmmmssssssss`, {
  name: '노순군', me: [['liuyu', 4, 1], ['seaPilot', 6, 0]],
  foe: [['luxunHai', 8, 8, 1, 'guard'], ['nuseon', 7, 6], ['nuseon', 9, 7], ['kwaeseon', 6, 5], ['kwaeseon', 5, 7], ['kwaeseon', 9, 5], ['nuseon', 6, 8], ['kwaeseon', 10, 8]],
  size: [5, 6], spots: [[5, 1], [5, 0], [4, 0], [6, 1], [3, 1], [5, 2]], choose: COAST,
  win: 'luxunHai',
  turns: [
    [1, [], S(null, '진안까지 쫓으니 노순은 바다에 떠서 남쪽으로 달아났다.'), X('seaPilot', '여기서 더 가면 저도 처음 보는 물입니다. 저 사람은 길을 아는 것 같습니다만.')],
    [4, [come('kwaeseon-1', 'kwaeseon-2')], L(null, '노순은 두 눈이 맑게 빛나고 글씨와 바둑에 뛰어났다. 손은이 사람을 해칠 때마다 말려서 목숨을 건진 이가 많았다.')],
    [7, [startle('wudou'), weaken(0.86, 'luxunHai')], X('luxunHai', '바둑으로 치면 여기서 돌을 놓을 때지요. 하지만 판이 넓습니다. 남쪽 귀퉁이가 비었어요.')],
  ],
});
