import { ELEPHANT, G, H, M, X, come, fight, sail, startle, weaken } from './kit.js';

// 1563~1565년. 흰 코끼리에서 시작한 싸움과 불탄 페구

// 1563년 겨울. 북쪽 도시부터 차례로
export const kamphaeng = fight('깜팽펫의 붉은 흙벽', 'ayutthaya', `
  mm..ccccc..mm
  m..cc...cc..m
  ...c.....c...
  ...cc...cc...
  ....cc.cc....
  .............
  .f.........f.
  .............
  ...f.....f...
  rrr.......rrr
  rrrr.....rrrr`, {
  me: [['bayinnaung', 6, 8], ['nandaBN', 5, 8]],
  foe: [['kamphaengBN', 6, 1, 6, 'guard'], ['tokarotBN', 9, 5, 4], ['spear', 6, 4, 0, 'guard'], ['elephant', 6, 3], ['musket', 4, 2, 0, 'hold'], ['musket', 8, 2, 0, 'hold'], ['cannon', 5, 1, 0, 'hold'], ['infantry', 4, 5], ['infantry', 8, 6], ['cavalry', 11, 5], ['archer', 7, 2]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9]], choose: ELEPHANT,
  win: 'kamphaengBN',
  turns: [
    [1, [], M(null, '1563년 겨울, 다섯 군단이 페구를 떠나 서른이틀 만에 깜팽펫에 닿았다. 바인나웅은 아유타야로 바로 가지 않고 북쪽 도시부터 얻기로 했다.'), X('nandaBN', '아버지, 이 길은 제가 열세 살에 지나간 길입니다. 그때는 못에 빠진 코끼리가 있었지요.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('kamphaengBN', '열네 해 전에도 이 벽은 못 넘었다! 젖은 가죽이라도 뒤집어써 보시지!')],
    [6, [weaken(0.84, 'kamphaengBN', 'tokarotBN'), startle('ayutthaya')], M(null, '깜팽펫이 떨어지고, 수코타이와 사왕칼록이 차례로 고개를 숙였다.')],
  ],
});

// 1563년. 엿새째에 총공격
export const phitsanulok = fight('핏사눌록의 엿새', 'ayutthaya', `
  .cccc.rr.cccc.
  .c..c.rr.c..c.
  .c....rr....c.
  .c............
  .cc.c.rr.c.cc.
  ......rr......
  .f....rr....f.
  ..............
  ......rr......
  ..f...rr...f..
  ......rr......`, {
  me: [['bayinnaung', 4, 8], ['minsawBN', 9, 8]],
  foe: [['thammaBN', 3, 2, 6, 'guard'], ['tokarotBN', 10, 3, 4, 'guard'], ['spear', 3, 4, 0, 'guard'], ['spear', 10, 4, 0, 'guard'], ['musket', 2, 3], ['musket', 11, 3], ['infantry', 4, 5], ['infantry', 9, 5], ['elephant', 5, 3], ['cavalry', 12, 5], ['cannon', 11, 2, 0, 'hold'], ['archer', 8, 3]],
  size: [6, 8], spots: [[3, 8], [5, 8], [4, 9], [3, 9], [8, 8], [10, 8], [9, 9]], choose: ELEPHANT,
  win: 'thammaBN',
  turns: [
    [1, [], M(null, '강이 가운데를 흐르는 핏사눌록. 성주 마하 탐마라차는 못에서 붙잡혔던 바로 그 사람이었다. 엿새째 되는 날 바인나웅은 네 방향에서 한꺼번에 치게 했다.'), G('저 사람은 싸움을 싫어하지 않는다. 다만 지는 싸움을 싫어하지. 빨리 지게 해 주자.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('thammaBN', '아유타야에서는 원군이 온다고만 하는구나. 온다는 말로 벌써 성을 세 채는 지었겠다.')],
    [6, [weaken(0.82, 'thammaBN', 'tokarotBN'), startle('ayutthaya')], M(null, '성이 떨어졌다. 마하 탐마라차는 바인나웅의 편에 서서 함께 아유타야로 내려갔다.')],
  ],
});

// 1564년 초. 왕자 마힌의 전선 삼백 척
export const warBoats = sail('마힌의 싸움배', 'ayutthaya', `
  f..ssssssss..f
  ..ssssssssss..
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ..ssssssssss..
  f..ssssssss..f`, {
  me: [['bayinnaung', 2, 4], ['tadoduBN', 1, 5]],
  foe: [['mahinBN', 11, 4, 6], ['kwaeseon', 9, 3], ['kwaeseon', 9, 5], ['kwaeseon', 8, 2], ['kwaeseon', 8, 6], ['kwaeseon', 10, 7], ['kwaeseon', 10, 2], ['nuseon', 12, 3, 1], ['nuseon', 12, 6, 1], ['kwaeseon', 7, 4]],
  size: [6, 8], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [2, 6], [1, 6], [3, 4]], choose: `${ELEPHANT} thammaBN`,
  win: 'mahinBN', names: { kwaeseon: '시암의 싸움배', nuseon: '포르투갈 대포를 실은 배' },
  turns: [
    [1, [], M(null, '왕자 마힌이 포르투갈 대포를 실은 싸움배 삼백 척으로 강을 막았다. 강가를 달리던 버마 기병은 포탄에 크게 다쳤다. 그때 프롬 왕의 배들이 강을 따라 내려왔다.'), X('tadoduBN', '형님, 기병은 강에서 물러나게 하십시오. 말은 노를 못 젓습니다.')],
    [3, [come('kwaeseon-1', 'kwaeseon-2', 'kwaeseon-7')], X('mahinBN', '강은 우리 집 마당이다. 마당에서 지는 집이 어디 있느냐!')],
    [6, [weaken(0.84, 'mahinBN', 'nuseon-1', 'nuseon-2'), startle('ayutthaya')], M(null, '싸움이 뒤집혔다. 마힌의 배들은 흩어져 성으로 물러났다.')],
  ],
});

// 1564년 2월. 아유타야 앞의 목책
export const longkali = fight('롱깔리의 목책', 'ayutthaya', `
  sssssssssssss
  ssssssssssss.
  .ccc.ccc.ccc.
  .c.......c.c.
  .c.........c.
  .cc.cc.ccc.c.
  .............
  .f....f....f.
  .............
  ...f.....f...
  .............`, {
  me: [['bayinnaung', 6, 8], ['guardBN', 7, 9]],
  foe: [['mahinBN', 6, 3, 6, 'guard'], ['setkiBN', 3, 4, 4, 'guard'], ['musket', 3, 5, 0, 'hold'], ['musket', 6, 5, 0, 'guard'], ['musket', 10, 5, 0, 'guard'], ['cannon', 5, 3, 0, 'hold'], ['cannon', 8, 3, 0, 'hold'], ['spear', 6, 4], ['infantry', 4, 6], ['infantry', 9, 6], ['cavalry', 11, 6], ['elephant', 7, 4]],
  size: [6, 8], spots: [[4, 9], [5, 9], [6, 9], [8, 9], [5, 8], [7, 8], [8, 8]], choose: `${ELEPHANT} thammaBN`,
  win: 'mahinBN setkiBN',
  turns: [
    [1, [], M(null, '1564년 2월, 아유타야로 들어가는 길목 롱깔리. 강을 등진 목책과 포르투갈 배 세 척이 마지막으로 앞을 막았다.'), X('guardBN', '전하, 저쪽 포수들도 제 고향 말로 욕을 합니다. 옮겨 드리지는 않겠습니다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], G('대포는 소리로 먼저 때린다. 소리에 놀라지 마라. 우리 대포 소리가 더 크다.')],
    [6, [weaken(0.84, 'mahinBN', 'setkiBN', 'cannon-1'), startle('ayutthaya')], H(null, '목책과 배들이 떨어졌다. 성안 사람들은 대포의 무서운 소리에 질렸고, 왕은 이야기를 하자며 사람을 보냈다.')],
  ],
});

// 1565년 여름. 불탄 페구를 지나쳐 걸어서 달라로
export const dalla = fight('보석 신발의 왕', 'hanthawaddy', `
  ff..rr....f.f
  f...rr.cccc..
  ....rr.c..c..
  .......c..c..
  ....rr.cc.c..
  .f..rr.......
  ...........f.
  .............
  ..f....f.....
  .............
  f.........f.f`, {
  me: [['bayinnaung', 5, 8], ['sithuBN', 6, 8]],
  foe: [['kyinBN', 8, 2, 6, 'guard'], ['captiveBN', 3, 3, 4], ['infantry', 9, 5], ['infantry', 7, 5], ['infantry', 2, 4], ['spear', 9, 4, 0, 'guard'], ['spear', 6, 3], ['archer', 9, 2, 0, 'hold'], ['archer', 3, 1], ['cavalry', 11, 5], ['infantry', 10, 7], ['spear', 2, 6]],
  size: [6, 8], spots: [[3, 9], [4, 9], [5, 9], [6, 9], [7, 9], [4, 8], [7, 8]], choose: ELEPHANT,
  win: 'kyinBN', name: '반란군', names: { infantry: '낫을 든 농부', spear: '몬 창병', archer: '붙잡혀 온 샨 궁병', cavalry: '붙잡혀 온 시암 기병' },
  turns: [
    [1, [], H(null, '1564년 말부터 이듬해까지 이어진 치앙마이 원정 중에 붙잡혀 온 샨과 시암 사람, 몬 농부들이 들고일어나 페구를 불태웠다. 급히 돌아온 바인나웅은 성에 들르지도 않고, 보석 박힌 신을 신은 채 군사들과 함께 걸어갔다.'), X('bayinnaung', '저들을 잡기 전에는 성문 안에 발을 들이지 않겠다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'spear-3')], X('kyinBN', '벼를 심어야 할 때마다 끌려갔다! 우리가 심지 못한 벼로 저 황금 지붕을 덮었다!')],
    [5, [], X('sithuBN', '장수들이 왕실을 피난시키자고 할 때 시투쪼틴 나리가 말렸답니다. 저들은 낫밖에 없다고요.')],
    [7, [weaken(0.84, 'kyinBN', 'captiveBN'), startle('hanthawaddy')], H(null, '달라에서 반란이 무너지고 수천 명이 붙잡혔다. 왕의 화는 아직 식지 않았다.')],
  ],
});
