import { G, H, M, SIAM, X, come, fight, startle, weaken } from './kit.js';

// 1547~1549년. 서쪽 바다의 아라칸과 동쪽 산 너머의 시암

// 1547년. 저수지의 물로 성을 지킨 왕
export const mrohaung = fight('므라욱우의 물', 'arakan', `
  mmm.ccccc.mmm
  mm.cc...cc.mm
  m..c.....c..m
  ...cc...cc...
  rrrrr...rrrrr
  rrrrr...rrrrr
  .............
  ..f.......f..
  .............
  f....f......f
  ..f.....f....`, {
  me: [['bayinnaung', 6, 8], ['tabinBN', 5, 8]],
  foe: [['minbinBN', 6, 2, 6, 'guard'], ['arakanBN', 5, 3, 3], ['captainBN', 7, 3, 3], ['spear', 5, 4], ['spear', 6, 4], ['spear', 7, 4], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['cannon', 5, 1, 0, 'hold'], ['musket', 7, 2], ['infantry', 6, 5]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9]], choose: SIAM,
  win: { hold: 7 },
  turns: [
    [1, [], H(null, '1546년 겨울, 바인나웅은 군사를 이끌고 산에 길을 내며 서쪽으로 넘어갔다. 바닷길로 온 왕과 만나 아라칸의 서울 므라욱우 앞에 진을 쳤다.'), G('이 성의 왕은 미리 벽을 고쳐 두었다. 이런 성은 오래 두드려도 손만 아프다. 물러날 때까지 진을 지키자.')],
    [3, [come('spear-1', 'spear-2', 'spear-3', 'infantry-1')], X('minbinBN', '저수지의 문을 열어라. 이 성은 물이 지킨다!')],
    [5, [come('arakanBN', 'captainBN')], X('tabinBN', '형, 어제 여기가 땅이었던 것 같은데?')],
    [7, [], H(null, '성은 끝내 열리지 않았다. 스님들이 두 진영을 오가며 말렸고, 두 왕은 만나 다정하게 이야기를 나누었다. 마침 시암이 다웨를 넘보았다는 소식도 와 있었다.')],
  ],
});

// 1549년 초. 왼쪽 숲의 매복과 두 왕의 코끼리
export const yazathein = fight('야자테인의 숲', 'ayutthaya', `
  .f...ff....ff
  ....f......ff
  .............
  ..f......f...
  .............
  .............
  f...........f
  ff....f......
  fff......f...
  ffff.........
  fff....f...f.`, {
  me: [['bayinnaung', 6, 8], ['tabinBN', 7, 9]],
  foe: [['chakkraBN', 7, 1, 6], ['ramesuanBN', 9, 2, 4], ['elephant', 6, 2], ['elephant', 8, 2], ['cavalry', 4, 2], ['cavalry', 11, 3], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 5, 4], ['infantry', 9, 4], ['archer', 7, 2], ['musket', 10, 1]],
  size: [6, 8], spots: [[1, 7], [2, 8], [3, 9], [5, 9], [8, 9], [9, 9], [6, 9]], choose: SIAM,
  win: 'ramesuanBN chakkraBN',
  turns: [
    [1, [], M(null, '1548년 겨울, 버마군은 배다리로 살윈강을 건너고 산 고개를 넘어 시암으로 들어갔다. 아유타야로 가는 들판의 왼쪽 숲에 군사를 숨기고, 기병이 거짓으로 져서 적을 끌어냈다.'), G('기병이 달아나면 따라오고 싶어진다. 따라오면 왼쪽 숲이 일어선다.')],
    [3, [come('elephant-1', 'elephant-2', 'cavalry-1', 'infantry-1')], X('ramesuanBN', '버마 기병이 달아난다! 아버지, 제가 쫓겠습니다!')],
    [5, [come('chakkraBN'), startle('ayutthaya')], H(null, '시암의 왕이 몸소 싸움 한가운데로 들어왔다가 위태로워졌다. 왕비가 코끼리를 몰아 그 앞을 막았다.')],
    [7, [weaken(0.84, 'chakkraBN', 'ramesuanBN')], M(null, '시암의 왕자와 왕의 아우가 붙잡혔다. 왕은 성으로 물러나 문을 닫았다.')],
  ],
});

// 1549년. 깜팽펫을 지나 물러나는 길에 뒤쫓는 군대와 싸웠다.
export const lakeElephant = fight('못에 들어간 코끼리', 'ayutthaya', `
  mm...f....f..m
  m............f
  ...rrr....f...
  ..rrrrr.......
  ...rrr........
  ........f.....
  .f............
  ..........rr..
  ....f....rrr..
  ..........r...
  mm....f......m`, {
  me: [['bayinnaung', 6, 8], ['nandaBN', 7, 8]],
  foe: [['thammaBN', 7, 2, 5], ['tokarotBN', 10, 3, 3], ['elephant', 8, 3], ['elephant', 7, 4], ['cavalry', 11, 5], ['cavalry', 9, 2], ['spear', 8, 5], ['infantry', 9, 4], ['infantry', 1, 4], ['archer', 10, 1], ['cavalry', 1, 2], ['musket', 12, 4]],
  size: [6, 8], spots: [[5, 8], [4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [3, 8]], choose: SIAM,
  win: 'thammaBN',
  turns: [
    [1, [], M(null, '물러나는 길에 시암군이 뒤따라 붙었다. 왕은 “내가 갈 때까지 싸우지 말라”고 명했는데, 그 명령이 바인나웅에게만 전해졌다. 왼쪽과 오른쪽은 벌써 싸우고 있었다.'), M('bayinnaung', '기다리면 겁쟁이가 되고, 싸우면 명을 어긴다. 겁쟁이보다는 죄인이 낫겠다. 나아가라!')],
    [3, [come('elephant-1', 'elephant-2', 'infantry-2')], M('nandaBN', '아버지, 저도 코끼리를 몰 수 있습니다!'), X('bayinnaung', '열세 살이면 떨어지는 법부터 배워야지. …내 옆에 붙어라.')],
    [6, [weaken(0.82, 'thammaBN', 'tokarotBN'), startle('ayutthaya')], M(null, '달아나던 시암 왕의 사위는 코끼리가 못에 들어가 나오려 하지 않는 바람에, 못을 에워싼 버마군에게 붙잡혔다.'), X('thammaBN', '나는 싸울 생각이었는데 이놈이 목욕할 생각이었소.')],
  ],
});
