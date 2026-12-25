import { FAR, G, R, S, SOUTH, T, X, come, fight, sail, startle, weaken } from './kit.js';

// 590년, 진릉
export const jinlingGovernors = fight('스스로 태수라 부른 사람', 'jiangnan', `
  m....rr.....m
  ....rrr..f...
  .....r.......
  ..c.c...c.c..
  ..c..ccc..c..
  .............
  ...f.....f...
  .....r.......
  ....rrr......
  .............
  mm.........mm`, {
  build: 'stockade', me: [['yangsu', 6, 9], ['maitiezhang', 7, 9]],
  foe: [['gushixing', 6, 3, 2, 'guard'], ['baoqian', 5, 5, 1], ['infantry', 7, 5], ['infantry', 4, 5], ['spear', 8, 5], ['spear', 3, 4], ['cavalry', 10, 5], ['cavalry', 2, 5], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['spear', 9, 4]],
  size: [6, 8], spots: [[5, 9], [4, 9], [8, 9], [7, 8], [8, 8], [9, 9]], choose: SOUTH,
  win: 'gushixing baoqian',
  turns: [
    [1, [], S(null, '진릉의 고세흥이 스스로 태수라 부르고, 도독 포천과 함께 다시 나와 막아 싸웠다.'), X('gushixing', '다섯 가지 가르침을 외우라 했지. 오늘은 우리가 하나 가르쳐 주마. 빼앗긴 사람은 돌아온다!')],
    [4, [come('baoqian', 'cavalry-1', 'cavalry-2')], G('저들은 어제까지 논을 매던 사람들이다. 우두머리만 쳐라. …내 군법은 도망치는 우리 편에게나 쓰는 것이다.')],
    [7, [weaken(0.84, 'gushixing', 'baoqian')], S(null, '양소가 맞받아쳐 깨뜨리고 포천을 잡았다. 사로잡은 이가 삼천이 넘었다.')],
  ],
});

export const wuxiYelve = fight('무석의 엽략', 'jiangnan', `
  rrrr.....mmmm
  rrr...f...mmm
  rr.........mm
  ....c.c.c....
  ....c...c....
  ....cc.cc....
  .............
  ..f.......rr.
  .........rrr.
  m...........m`, {
  build: 'stockade', me: [['yangsu', 6, 8]],
  foe: [['yelve', 6, 4, 2, 'guard'], ['infantry', 6, 5], ['infantry', 5, 6], ['infantry', 7, 6], ['spear', 5, 4], ['spear', 7, 4], ['spear', 3, 5], ['cavalry', 9, 4], ['cavalry', 2, 4], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold']],
  size: [6, 8], spots: [[5, 8], [7, 8], [4, 8], [5, 7], [6, 7], [7, 7], [6, 9]], choose: SOUTH,
  win: 'yelve', bonus: 11,
  turns: [
    [1, [], S(null, '나아가 무석의 우두머리 엽략을 쳤다.'), G('하루에 한 고을씩이다. 소식이 우리보다 먼저 가지 못하게 하라.')],
    [4, [come('infantry-2', 'infantry-3', 'cavalry-1', 'cavalry-2')], X('yelve', '어제 진릉이 무너졌다더니 오늘 여기라고? 말도 안 된다! 북은 왜 벌써 울리느냐!')],
    [7, [weaken(0.84, 'yelve')], S(null, '엽략을 또 평정했다.')],
  ],
});

// 590년, 소주. 에워싸인 황보적을 구했다.
export const suzhouRelief = fight('여덟 달 버틴 자사', 'jiangnan', `
  ....ccccc....
  ....c...c....
  ....c...c....
  rr..cc.cc..rr
  rr.........rr
  .............
  ..rr.....rr..
  ..rr.....rr..
  .............
  .............
  m...........m`, {
  me: [['yangsu', 6, 9], ['huangfuji', 6, 2]],
  foe: [['shenxuankuai', 6, 5, 2], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 4, 5], ['infantry', 8, 5], ['infantry', 6, 4], ['cavalry', 3, 5], ['cavalry', 9, 5], ['archer', 5, 4, 0], ['archer', 7, 4, 0], ['infantry', 5, 6], ['spear', 7, 6]],
  size: [6, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [7, 8], [4, 9], [8, 9]], choose: SOUTH,
  win: 'shenxuankuai',
  turns: [
    [1, [], S(null, '오군의 심현쾌와 심걸 들이 소주자사 황보적을 에워쌌다. 황보적은 거듭 싸웠으나 이롭지 못했다.'), X('huangfuji', '여덟 달을 버텼소! 쌀은 이틀 치, 활줄은 하루 치 남았소. 월국공, 마침 잘 오셨소!')],
    [4, [come('spear-1', 'spear-2', 'cavalry-1', 'cavalry-2')], G('성안에서 나오지 마시오! 문은 우리가 열겠소!')],
    [7, [weaken(0.84, 'shenxuankuai')], S(null, '심현쾌가 형세가 급해지자 달아나 남사의 우두머리 육맹손에게 갔다.')],
  ],
});

// 590년, 송강
export const songjiangGreat = fight('송강의 큰 싸움', 'jiangnan', `
  mm.........mm
  ....f...f....
  .............
  ..c.c...c.c..
  .............
  rrrr..r..rrrr
  rrrr..r..rrrr
  .............
  ...f.....f...
  .............
  m...........m`, {
  build: 'stockade', me: [['yangsu', 6, 9]],
  foe: [['lumengsun', 6, 3, 2], ['shenxuankuai', 3, 3, 1], ['infantry', 5, 4], ['infantry', 7, 4], ['infantry', 4, 4], ['spear', 8, 4], ['spear', 9, 4], ['cavalry', 10, 3], ['cavalry', 1, 3], ['archer', 5, 3], ['archer', 7, 3], ['infantry', 6, 2]],
  size: [6, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 8], [6, 8], [7, 8]], choose: SOUTH,
  win: 'lumengsun shenxuankuai',
  turns: [
    [1, [], S(null, '양소가 송강에서 육맹손을 쳐서 크게 깨뜨렸다.'), G('강 하나를 두고 두 무리가 만났다. 하나는 싸움을 좋아하고 하나는 이미 한 번 졌다. 진 쪽부터 흔들어라.')],
    [4, [come('shenxuankuai', 'cavalry-1', 'cavalry-2')], X('lumengsun', '강을 건너는 놈부터 물에 처넣어라! 여기서는 물이 우리 편이다!')],
    [8, [weaken(0.84, 'lumengsun', 'shenxuankuai')], S(null, '육맹손과 심현쾌를 사로잡았다.')],
  ],
});

// 590년, 이흡의 산
export const yisheStockade = fight('이흡의 목책', 'jiangnan', `
  mmmmm.mmmmmm
  mmm..c..mmmm
  mm.c...c.mmm
  mm.c.f.c..mm
  mm.cc.cc...m
  m..........m
  m.f....f...m
  mm.......mmm
  mm........mm
  mmm.....mmmm`, {
  build: 'stockade', me: [['yangsu', 5, 8], ['duyanSui', 6, 8]],
  foe: [['shenxue', 5, 2, 2, 'guard'], ['shenneng', 4, 3, 1, 'hold'], ['infantry', 5, 4], ['infantry', 4, 5], ['infantry', 6, 5], ['spear', 5, 5], ['spear', 6, 2], ['spear', 6, 3], ['archer', 7, 3, 0, 'hold'], ['archer', 3, 3, 0, 'hold'], ['infantry', 8, 4], ['archer', 4, 2, 0, 'hold']],
  size: [6, 8], spots: [[4, 8], [7, 8], [4, 7], [5, 7], [6, 7], [5, 9], [6, 9]], choose: SOUTH,
  win: 'shenxue shenneng',
  turns: [
    [1, [], S(null, '이흡의 우두머리 심설과 심능이 목책을 치고 굳게 지키니 또 쳐서 떨어뜨렸다.'), X('duyanSui', '길이 하나뿐입니다. 하나뿐인 길에는 늘 두 가지가 있지요. 함정과, 함정이 아닌 척하는 함정.')],
    [4, [come('infantry-2', 'infantry-3', 'infantry-4')], X('shenxue', '이 산은 왕조가 넷이나 바뀌는 동안 세금 말고는 아무것도 보지 못했다. 너희도 보지 못하고 돌아가라!')],
    [7, [weaken(0.84, 'shenxue', 'shenneng')], G('목책을 태우지 마라. 겨울이다. 산사람들이 땔감으로 쓸 것이다.')],
  ],
});

// 590년, 절강. 새벽부터 저녁 무렵까지 싸웠다. 내호아가 가벼운 배로 뒤를 태웠다.
export const zhejiangSmoke = sail('절강을 메운 배', 'jiangnan', `
  mssssssssssm
  ssssssssssss
  ssssssssssss
  sssswwssssss
  ssswwwwsssss
  ssssswwsssss
  ssssssssssss
  ssssssssssss
  ssssssssssss
  mmssssssssmm`, {
  theme: 'fog', me: [['yangsu', 6, 8], ['laihuer', 9, 7]],
  foe: [['gaozhihui', 6, 1, 2, 'guard'], ['nuseon', 5, 2], ['nuseon', 7, 2], ['nuseon', 3, 2], ['nuseon', 9, 1], ['kwaeseon', 4, 3], ['kwaeseon', 7, 3], ['kwaeseon', 2, 3], ['kwaeseon', 10, 3], ['kwaeseon', 8, 4], ['kwaeseon', 5, 1]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [6, 7], [7, 7], [4, 8], [8, 8]], choose: 'badan wuyaPilot shiwansui maitiezhang duyanSui yangxuangan fengdeyi junyiSui',
  win: 'gaozhihui',
  turns: [
    [1, [], T(null, '고지혜가 절강 동쪽 언덕에 진영을 벌였는데 백여 리에 걸쳤다. 배가 강을 덮고 북을 울리며 나아왔다.'), T('laihuer', '오나라 사람은 날래고 배에 능합니다. 죽을 각오를 한 적과 맞서기는 어렵습니다. 공께서는 진을 엄하게 하고 칼을 섞지 마십시오. 저에게 군사 수천을 주시면 몰래 강을 건너 저들의 성채를 덮치겠습니다. 물러나도 돌아갈 데가 없고 나아가도 싸울 수 없게 되니, 한신이 조나라를 깨뜨린 꾀입니다.')],
    [5, [come('kwaeseon-1', 'kwaeseon-2', 'kwaeseon-3', 'kwaeseon-4')], T(null, '내호아가 가벼운 배 수백 척으로 곧바로 강 언덕에 올라 진영을 덮쳐 깨뜨리고 불을 놓으니, 연기와 불꽃이 하늘을 덮었다.')],
    [8, [startle('jiangnan'), weaken(0.82, 'gaozhihui')], T(null, '적이 뒤를 돌아보고 두려워하자 양소가 군사를 풀어 힘껏 쳐서 크게 깨뜨렸다.'), S(null, '새벽부터 해가 기울 때까지 괴롭게 싸워 이겼다. 고지혜는 바다로 달아났다.')],
  ],
});

// 590년, 여요에서 바다로 나가 영가까지 쫓았다.
export const yongjiaSea = sail('영가 앞바다', 'jiangnan', `
  mmmssssssssm
  mmssssssssss
  msssssmsssss
  ssssssssssss
  sswwwsssssss
  ssswwsssssss
  sssssssswwss
  ssssssssssss
  ssssssssssss
  mmssssssssss`, {
  me: [['yangsu', 6, 8], ['laihuer', 7, 8]],
  foe: [['gaozhihui', 5, 1, 2, 'guard'], ['nuseon', 4, 2], ['nuseon', 7, 1], ['kwaeseon', 3, 3], ['kwaeseon', 5, 3], ['kwaeseon', 8, 3], ['nuseon', 9, 2], ['kwaeseon', 10, 4], ['kwaeseon', 7, 3]],
  size: [6, 8], spots: [[5, 8], [8, 8], [5, 7], [6, 7], [7, 7], [6, 9], [7, 9]], choose: SOUTH,
  win: 'gaozhihui',
  turns: [
    [1, [], S(null, '고지혜가 바다로 달아나자 양소가 뒤를 밟아 여요에서 바다에 배를 띄워 영가로 향했다.'), G('화음에서 난 사람이 바다까지 왔다. 물이 짜다는 말이 정말이구나.')],
    [4, [come('kwaeseon-1', 'kwaeseon-2', 'kwaeseon-4')], X('gaozhihui', '산이 막히면 바다로, 바다가 막히면 섬으로 간다. 너는 어디까지 따라올 테냐!')],
    [7, [weaken(0.84, 'gaozhihui')], S(null, '고지혜가 와서 막아 싸웠으나 쳐서 달아나게 하고 수천 명을 사로잡았다.')],
  ],
});

// 590년, 낙안과 동양
export const leanValley = fight('사공의 산속 고을', 'jiangnan', `
  mmmm....mmmm
  mmm..c...mmm
  mm..ccc...mm
  m...c......m
  ..f.....f...
  ............
  m.....f....m
  mm........mm
  m..........m
  mmm......mmm`, {
  build: 'stockade', me: [['yangsu', 6, 8]],
  foe: [['caidaoren', 6, 1, 2, 'guard'], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 6, 4], ['infantry', 4, 4], ['infantry', 3, 3], ['archer', 5, 2, 0, 'hold'], ['archer', 6, 2, 0, 'hold'], ['spear', 9, 3], ['infantry', 8, 5], ['archer', 7, 1, 0, 'hold']],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [6, 7], [7, 7], [4, 8], [8, 8]], choose: SOUTH,
  win: 'caidaoren', bonus: 11,
  turns: [
    [1, [], S(null, '왕문진이 스스로 천자라 부르며 동양을 차지하고, 채도인을 사공으로 삼아 낙안을 지키게 했다.'), G('사공이라. 산골 고을 하나를 지키는 사공이면 나라가 얼마나 작은지 알 만하다.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3', 'spear-3')], X('caidaoren', '작다고 웃지 마라! 큰 나라의 재상이 작은 고을까지 몸소 왔지 않으냐!')],
    [7, [weaken(0.84, 'caidaoren')], S(null, '나아가 쳐서 모두 평정했다.')],
  ],
});

export const dongyangEmperor = fight('동양의 천자', 'jiangnan', `
  m..ccccccc..m
  ...c.....c...
  ...c..c..c...
  ...c.....c...
  ...ccc.ccc...
  .............
  .rr.......rr.
  .rr..f....rr.
  .............
  .............
  mm.........mm`, {
  me: [['yangsu', 6, 9], ['shiwansui', 5, 9]],
  foe: [['wangwenjin', 6, 1, 2, 'guard'], ['infantry', 6, 4], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 5, 3], ['spear', 7, 3], ['cavalry', 9, 5], ['cavalry', 3, 5], ['cavalry', 11, 5], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['spear', 6, 5]],
  size: [6, 8], spots: [[4, 9], [7, 9], [8, 9], [4, 8], [6, 8], [7, 8]], choose: FAR,
  win: 'wangwenjin',
  turns: [
    [1, [], T(null, '무주의 왕문진, 월주의 고지혜, 소주의 심현쾌가 모두 군사를 일으켜 스스로 천자라 부르고 백관을 두었다.'), X('shiwansui', '천자가 셋이나 되니 하나쯤은 제가 맡아도 되겠지요. 여기가 끝나면 산길로 가겠습니다. 이천이면 넉넉합니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], X('wangwenjin', '짐이 여기 있다! …짐이라 하니 아직도 혀가 어색하구나. 쳐라!')],
    [8, [weaken(0.84, 'wangwenjin')], R('사만세')(null, '사만세는 군사 이천을 이끌고 동양에서 따로 길을 잡아 재를 넘고 바다를 건넜다.')],
  ],
});

// 590년, 온주
export const wenzhouXiaoche = fight('온주의 심효철', 'jiangnan', `
  mmmmrrrr.mmm
  mmm.rrr...mm
  mm...cccc..m
  m....c..c..m
  .....c..c...
  .....c.cc...
  ............
  ..f......f..
  ............
  m..........m`, {
  me: [['yangsu', 6, 8], ['laihuer', 7, 8]],
  foe: [['shenxiaoche', 6, 3, 2, 'guard'], ['spear', 6, 5], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 7, 4], ['infantry', 4, 4], ['infantry', 9, 4], ['cavalry', 10, 5], ['cavalry', 2, 5], ['archer', 7, 3, 0, 'hold'], ['archer', 6, 4, 0, 'hold'], ['infantry', 3, 5]],
  size: [6, 8], spots: [[5, 8], [8, 8], [4, 8], [5, 7], [6, 7], [7, 7]], choose: FAR,
  win: 'shenxiaoche',
  turns: [
    [1, [], T(null, '행군총관 사만세가 동양에서 떠난 뒤 소식이 없었다. 양소는 다시 온주의 심효철을 깨뜨렸다.'), G('사만세의 이천 명은 어디쯤 있느냐? …아무도 모른다고. 그럼 우리가 가는 길에서 만나기를 바라자.')],
    [4, [come('spear-2', 'spear-3', 'cavalry-1', 'cavalry-2')], X('shenxiaoche', '섬에도 산에도 우리 사람이 있다. 하나를 끄면 둘이 켜진다!')],
    [7, [weaken(0.84, 'shenxiaoche')], S(null, '심효철을 깨뜨리고 뭍길로 천태를 향해 임해군으로 나아갔다.')],
  ],
});

// 590년, 천태에서 임해로 가는 산길. 앞뒤로 백여 번 싸웠다.
export const tiantaiTrail = fight('백 번의 산길', 'jiangnan', `
  mmmmmm...mmm
  mmmm......mm
  mmm..f...mmm
  mm......mmmm
  mm..mm..f.mm
  m...mmm....m
  m.f..mmm..mm
  mm......f.mm
  mm..f.....mm
  mmm.....mmmm
  mmm......mmm`, {
  theme: 'fog', me: [['yangsu', 5, 10]],
  foe: [['linhaiChief', 7, 1, 2, 'guard'], ['infantry', 6, 2], ['spear', 5, 3], ['spear', 7, 3], ['archer', 3, 4, 0, 'hold'], ['archer', 8, 4, 0, 'hold'], ['infantry', 2, 5], ['infantry', 9, 6], ['infantry', 8, 7], ['archer', 4, 2, 0, 'hold'], ['spear', 6, 1], ['infantry', 4, 6]],
  size: [6, 8], spots: [[4, 10], [6, 10], [4, 9], [5, 9], [6, 9], [7, 10], [5, 8]], choose: FAR,
  win: { reach: [[6, 0], [7, 0], [8, 0]], to: '임해로 내려가는 고개' },
  turns: [
    [1, [], S(null, '뭍길로 천태를 향하고 임해군을 가리켜 흩어진 무리를 쫓아 잡으니 앞뒤로 백여 번 싸웠다.'), G('안개가 걷히기를 기다리면 안개만 걷히고 길은 그대로 막혀 있을 것이다. 가자.')],
    [4, [come('infantry-2', 'infantry-3', 'infantry-4')], X('linhaiChief', '발소리만 들리지? 너희는 우리를 보지 못하고 우리는 너희가 센 숫자까지 들었다!')],
    [8, [startle('jiangnan')], S(null, '고지혜는 물러나 민월에 숨었다. 황제가 양소가 오래 밖에서 고생했다 하여 역마로 불러들였으나, 양소는 남은 적이 뒷날의 걱정이 된다며 다시 가기를 스스로 청했다.')],
  ],
});

// 590년, 천주. 바다로 덮쳤다.
export const quanzhouSurprise = fight('북쪽 사람의 바닷길', 'jiangnan', `
  mm..ccccc..mm
  m...c...c...m
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  .............
  rrr.......rrr
  rrrrr...rrrrr`, {
  me: [['yangsu', 6, 7], ['laihuer', 7, 7]],
  foe: [['wangguoqing', 6, 1, 2, 'guard'], ['infantry', 6, 3], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 5, 2], ['spear', 7, 2], ['spear', 3, 3], ['cavalry', 9, 4], ['cavalry', 2, 4], ['archer', 5, 1, 0, 'hold'], ['archer', 7, 1, 0, 'hold'], ['infantry', 10, 3]],
  size: [6, 8], spots: [[5, 7], [4, 7], [8, 7], [5, 8], [6, 8], [7, 8]], choose: FAR,
  win: 'wangguoqing', bonus: 11,
  turns: [
    [1, [], S(null, '천주 사람 왕국경은 남안의 큰 집안이다. 자사 유홍을 죽이고 고을을 차지하니 도망친 이들이 모두 그에게 갔다. 그는 바닷길이 험해 북쪽 사람이 익숙하지 않으리라 여겨 방비하지 않았다.'), X('laihuer', '저 사람들 아침밥 짓는 연기가 그대로 있습니다. 정말 모르는 모양입니다.')],
    [4, [come('infantry-2', 'infantry-3', 'cavalry-1', 'cavalry-2')], X('wangguoqing', '배라고? 북쪽 놈들이 배를 타고? 꿈을 꾸는 게 아니냐!')],
    [7, [startle('jiangnan'), weaken(0.84, 'wangguoqing')], S(null, '양소가 바다에 배를 띄워 갑자기 이르니, 왕국경은 어쩔 줄 모르고 고을을 버리고 달아났다. 남은 무리는 섬이나 산골로 흩어졌다.')],
  ],
});
