import { G, H, LAST, M, X, come, fight, sail, startle, weaken } from './kit.js';

// 1569~1576년. 아유타야의 토산에서 북쪽의 눈 산까지

// 1569년. 성벽보다 높은 흙산
export const mound = fight('성벽보다 높은 흙산', 'ayutthaya', `
  .ccccccccccc.
  .c.........c.
  .c.........c.
  .cccc...cccc.
  rrrrr...rrrrr
  rrrrr...rrrrr
  .............
  ..m.......m..
  .............
  ....f...f....
  .............`, {
  me: [['bayinnaung', 6, 8], ['kamaniBN', 5, 8]],
  foe: [['oyaramBN', 6, 2, 7, 'guard'], ['mahinBN', 8, 1, 4, 'guard'], ['spear', 5, 3, 0, 'guard'], ['spear', 6, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['cannon', 4, 2, 0, 'hold'], ['cannon', 9, 2, 0, 'hold'], ['musket', 5, 2], ['musket', 7, 2], ['infantry', 5, 5], ['infantry', 7, 5], ['elephant', 6, 1]],
  size: [7, 9], spots: [[4, 8], [7, 8], [8, 8], [4, 10], [5, 9], [6, 9], [7, 9], [8, 10]], choose: `${LAST} thammaBN`,
  win: { hold: 8 },
  turns: [
    [1, [], H(null, '1568년 겨울에 시작한 두 번째 포위. 버마군은 성벽보다 높은 흙산을 쌓아 대포를 올렸지만, 성은 꿈쩍도 하지 않았다. 밤마다 오야 람이 문을 열고 나와 흙산을 허물었다.'), G('오늘은 이기는 날이 아니라 버티는 날이다. 흙산을 지켜라.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-2')], X('oyaramBN', '산을 쌓아 주니 고맙군. 우리 도시는 평평해서 산이 하나 있었으면 했거든!')],
    [5, [come('oyaramBN', 'spear-1', 'spear-3', 'elephant-1')], X('kamaniBN', '전하, 군사들이 지쳤습니다. 칼을 뽑아 등을 떠밀어서는 벽이 무너지지 않습니다.')],
    [8, [], H(null, '흙산은 지켰지만 벽은 그대로였다. 군사들은 쓰러진 동료들 뒤에 몸을 숨겼고, 왕의 얼굴은 날로 굳어 갔다.')],
  ],
});

// 1569년 5월. 란상의 왕이 도우러 왔다.
export const bends = fight('굽은 길의 란상군', 'lanxang', `
  mm...f..f..mmm
  m............m
  ...ff....ff...
  ..f........f..
  ..............
  mm..........mm
  mmf..f..f..fmm
  mm..........mm
  ..............
  ..f........f..
  ..............`, {
  me: [['bayinnaung', 6, 9], ['minsawBN', 3, 8]],
  foe: [['setthaBN', 7, 1, 7], ['lagunBN', 9, 2, 5], ['elephant', 6, 2], ['elephant', 8, 2], ['elephant', 7, 3], ['cavalry', 4, 3], ['cavalry', 10, 3], ['spear', 6, 4], ['spear', 8, 4], ['infantry', 5, 4], ['archer', 7, 2], ['archer', 3, 4]],
  size: [6, 8], spots: [[4, 8], [2, 8], [5, 9], [7, 9], [8, 9], [9, 8], [10, 8]], choose: `${LAST} thammaBN`,
  win: 'setthaBN lagunBN',
  turns: [
    [1, [], M(null, '란상의 왕 세타티랏이 아유타야를 구하러 왔다. 바인나웅은 붙잡은 오야 람의 이름으로 “버마군은 지쳤으니 서둘러 오라”는 편지를 쓰게 하고, 굽은 길에 아바 왕을 숨겼다.'), G('곧은 길에서는 많은 쪽이 이긴다. 굽은 길에서는 먼저 온 쪽이 이긴다.')],
    [3, [come('elephant-1', 'elephant-2', 'elephant-3', 'cavalry-1')], X('setthaBN', '오야 람의 글씨가 맞다. 그런데 이 사람이 언제부터 나를 형제라고 불렀지?')],
    [5, [weaken(0.84, 'lagunBN', 'elephant-1', 'elephant-2'), startle('lanxang')], M(null, '아바 왕의 군사가 길 양쪽에서 일어나 란상군의 허리를 끊었다. 바인나웅은 지름길로 달려가 앞을 막았다.')],
    [7, [weaken(0.86, 'setthaBN')], X('minsawBN', '형님, 저쪽 대숲으로 달아납니다!')],
  ],
});

// 1569년 8월 30일. 밤에 열린 문
export const openGate = fight('밤에 열린 문', 'ayutthaya', `
  .ccccccccccc.
  .c...c.c...c.
  .c.........c.
  .c...c.c...c.
  .ccccc.ccccc.
  rrrrrr.rrrrrr
  rrrrrr.rrrrrr
  .............
  .............
  ...f.....f...
  .............`, {
  me: [['bayinnaung', 6, 8], ['setkiBN', 6, 7], ['thammaBN', 5, 8]],
  foe: [['mahinBN', 6, 1, 7, 'guard'], ['yothaBN', 6, 3, 5, 'guard'], ['spear', 6, 4, 0, 'guard'], ['spear', 5, 2], ['spear', 7, 2], ['musket', 4, 3, 0, 'hold'], ['musket', 8, 3, 0, 'hold'], ['musket', 3, 1], ['infantry', 9, 1], ['infantry', 4, 2], ['elephant', 6, 2], ['archer', 8, 2]],
  size: [7, 9], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9]], choose: LAST, theme: 'night',
  win: 'mahinBN',
  turns: [
    [1, [], M(null, '볼모로 잡혀 있던 아욱뱌 셋키는 사슬을 찬 채 성 앞으로 달아나는 척했다. 반갑게 맞은 마힌은 그에게 성벽을 맡겼다. 1569년 8월 30일 밤, 그가 문을 열었다.'), X('setkiBN', '문은 열었소. 이제 내 이름은 양쪽 책에 다 나쁘게 적히겠군.')],
    [3, [come('spear-2', 'spear-3', 'infantry-2')], X('mahinBN', '문지기는 어디 갔느냐? 누가 문을… 셋키, 그대였나?')],
    [5, [], X('thammaBN', '처남, 칼을 내려놓게. 이 도시는 내가 불타지 않게 하겠네.')],
    [7, [weaken(0.84, 'mahinBN', 'yothaBN'), startle('ayutthaya')], M(null, '열 달을 버틴 아유타야가 하룻밤에 떨어졌다. 하비는 그 밤이 아니었다면 곧 온 홍수 때문에 끝내 떨어지지 않았으리라고 적었다.')],
  ],
});

// 1570년 초. 스무하루 만에 지은 배로 메콩을 건넜다.
export const mekong = sail('메콩의 배 오백 척', 'lanxang', `
  .ssssssssssss.
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  .ssssssssssss.
  ff..ssssss..ff`, {
  me: [['bayinnaung', 2, 6], ['kyandawBN', 3, 6]],
  foe: [['lawaBN', 11, 2, 7], ['lagunBN', 10, 5, 4], ['kwaeseon', 8, 2], ['kwaeseon', 9, 3], ['kwaeseon', 8, 4], ['kwaeseon', 7, 5], ['kwaeseon', 11, 4], ['kwaeseon', 12, 1], ['nuseon', 12, 3, 1], ['kwaeseon', 9, 6]],
  size: [6, 8], spots: [[2, 5], [2, 7], [1, 6], [1, 5], [1, 7], [3, 7], [3, 5]], choose: `${LAST} thammaBN`,
  win: 'lawaBN', names: { kwaeseon: '란상의 싸움배', nuseon: '빈냐 롸의 큰 배' },
  turns: [
    [1, [], M(null, '도망친 란상의 왕을 쫓아 메콩강에 닿았지만 배가 없었다. 난다바인의 생각으로 온 군대가 나무를 베어, 세 주 만에 싸움배 삼백 척과 왕의 배 이백 척을 지었다.'), X('kyandawBN', '칠이 덜 말랐습니다. 싸우다가 노에 손이 붙으면 끝까지 젓는 수밖에요.')],
    [3, [come('kwaeseon-1', 'kwaeseon-2', 'kwaeseon-3')], X('lawaBN', '어제까지 숲이던 것이 오늘은 배가 되어 떠 있다니, 내가 꿈을 꾸는가?')],
    [6, [weaken(0.84, 'lawaBN', 'lagunBN'), startle('lanxang')], M(null, '빈냐 짠도가 빈냐 롸의 배들을 깨뜨리자, 바인나웅은 배를 이어 다리를 놓고 비엔티안으로 건너갔다. 성은 텅 비어 있었다.')],
  ],
});

// 1575년 겨울. 예순에 다시 오른 북쪽의 눈 산
export const lastSnow = fight('예순에 오른 눈 산', 'shan', `
  mmm...mm..mmm
  mm.........mm
  m..cc.cc....m
  m..c...c.f..m
  ...c...c.....
  mm.cc.cc...mm
  mm.........mm
  m...f...f...m
  m...........m
  mm.........mm
  mmm..f.f..mmm`, {
  me: [['bayinnaung', 6, 8], ['nandaBN', 5, 8]],
  foe: [['mogaungBN', 5, 3, 7, 'guard'], ['mohnyinBN', 9, 2, 6], ['cavalry', 9, 4], ['cavalry', 10, 5], ['horsearcher', 8, 1], ['horsearcher', 11, 4], ['spear', 5, 5, 0, 'guard'], ['spear', 6, 6], ['infantry', 4, 6], ['infantry', 8, 5], ['archer', 4, 4, 0, 'hold'], ['archer', 6, 4, 0, 'hold']],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9]], choose: LAST, theme: 'snow', build: 'timber',
  win: 'mogaungBN mohnyinBN',
  turns: [
    [1, [], H(null, '모가웅과 모닌은 잠잠하다가도 다시 일어섰다. 1575년, 예순이 된 바인나웅은 또 한 번 북쪽의 눈 산으로 올라갔다.'), X('nandaBN', '아버지, 이번에는 제가 앞에 서겠습니다. 아버지는 뒤에서…'), G('뒤에서는 눈이 더 많이 보일 뿐이다. 같이 가자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1', 'spear-2')], X('mohnyinBN', '늙은 사자가 산에 또 올라왔구나. 이 산은 늙지 않는다!')],
    [6, [weaken(0.84, 'mogaungBN', 'mohnyinBN'), startle('shan')], H(null, '모닌의 성주는 쓰러지고 모가웅의 성주는 눈 속으로 달아났다. 굶주린 그는 이듬해 붙잡혀 내려왔다.')],
  ],
});
