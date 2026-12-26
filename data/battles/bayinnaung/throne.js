import { F, G, H, THRONE, X, come, fight, startle, weaken } from './kit.js';

// 1550~1552년. 왕이 죽고, 왕국 없는 왕이 나라를 되찾기까지

// 1550년 봄. 승복을 벗은 스밈 토를 쫓아 삼각주로
export const delta = fight('삼각주의 스밈 토', 'hanthawaddy', `
  rr..f...rrr...
  rr......rrr.f.
  ....f....r....
  ..............
  .rrr....f...rr
  rrrrr.......rr
  .rrr.....f....
  ..............
  .f....rr......
  .....rrrr..f..
  f....rrr......`, {
  me: [['bayinnaung', 3, 8], ['soaresBN', 4, 8]],
  foe: [['smimhtawBN', 11, 2, 5], ['dallaBN', 5, 1, 3], ['infantry', 6, 3], ['infantry', 9, 3], ['archer', 7, 2], ['archer', 12, 3], ['spear', 10, 4], ['spear', 7, 4], ['cavalry', 12, 7], ['infantry', 10, 6], ['archer', 5, 3]],
  size: [6, 8], spots: [[2, 8], [3, 7], [2, 7], [4, 7], [2, 9], [3, 9], [4, 9]], choose: THRONE,
  win: 'smimhtawBN',
  turns: [
    [1, [], H(null, '옛 페구 왕의 피를 이은 스님이 승복을 벗고 스밈 토라 일컬으며 다곤과 달라에서 일어났다. 바인나웅은 물길이 얽힌 삼각주로 그를 쫓아 들어갔다.'), G('여기서는 땅이 하루에 두 번 물이 된다. 마른 곳으로만 움직여라.')],
    [3, [come('spear-1', 'spear-2', 'infantry-2')], X('smimhtawBN', '나는 독경을 하던 사람이오. 그런데 우리 백성의 우는 소리가 목탁보다 컸소.')],
    [5, [come('dallaBN', 'infantry-1')], X('soaresBN', '전하, 저 스님은 저보다 칼을 잘 씁니다. 수도원을 잘못 골라 들어갔었나 봅니다.')],
    [7, [weaken(0.86, 'smimhtawBN', 'dallaBN')], H(null, '스밈 토는 물길 사이로 빠져나갔다. 그를 쫓는 동안, 뒤에 남은 왕에게 무서운 일이 다가오고 있었다.')],
  ],
});

// 1550년 말. 고향 따웅우를 에워쌌다. 성에는 아우가 있었다.
export const taungoo = fight('따웅우, 아우의 성', 'ava', `
  mm..cccccc..m
  m..cc....cc..
  ...c......c..
  ...c......c..
  ...cc....cc..
  ....cc..cc...
  .............
  .f.........f.
  .............
  ...f....f....
  rr.........rr`, {
  me: [['bayinnaung', 6, 8], ['dalaBN', 5, 9]],
  foe: [['minkhaungBN', 6, 2, 5, 'guard'], ['gateBN', 6, 5, 3, 'guard'], ['spear', 7, 5], ['spear', 5, 4], ['infantry', 4, 6], ['infantry', 9, 6], ['archer', 4, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['cavalry', 11, 5], ['elephant', 7, 3], ['musket', 6, 3]],
  size: [6, 8], spots: [[4, 9], [6, 9], [7, 9], [8, 9], [4, 8], [5, 8], [7, 8]], choose: THRONE,
  win: 'minkhaungBN', name: '밍카웅 편',
  turns: [
    [1, [], H(null, '따빈슈웨티가 죽자 아우들까지 저마다 왕이라 일컬었다. 바인나웅은 고향 따웅우로 갔다. 소문을 듣고 버마와 샨, 몬 사람들까지 진영에 모여들었다.'), G('저 성은 내가 걸음마를 배운 곳이다. 불은 놓지 마라. 문만 열면 된다.')],
    [3, [come('spear-1', 'infantry-1', 'infantry-2')], X('minkhaungBN', '형님은 늘 왕의 형이셨소. 나는 한 번쯤 왕이 되고 싶었소!')],
    [5, [], X('bayinnaung', '밍카웅아, 어머니가 담 너머로 다 듣고 계신다.')],
    [7, [weaken(0.82, 'minkhaungBN', 'gateBN'), startle('ava')], H(null, '성안 사람들이 무리를 지어 바인나웅에게 넘어왔다. 그는 성에 들어가 아우를 용서했다.')],
  ],
});

// 1551년 여름. 아우가 코끼리로 프롬의 문을 부수었다.
export const prome = fight('프롬의 성문', 'ava', `
  rr..cccccc...
  rr.cc....cc..
  rr.c......c..
  rr.c......c..
  rr.cc....cc..
  rr..ccc.cc...
  rr...........
  rr..f.....f..
  rr...........
  rr.....f.....
  rr..f.....f..`, {
  me: [['bayinnaung', 6, 8], ['tadoduBN', 7, 8]],
  foe: [['tadothuBN', 6, 2, 5, 'guard'], ['promeBN', 5, 3, 3], ['spear', 7, 5, 0, 'guard'], ['spear', 7, 4], ['infantry', 5, 6], ['infantry', 9, 6], ['archer', 4, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['elephant', 6, 3], ['cavalry', 11, 5], ['cannon', 7, 2, 0, 'hold']],
  size: [6, 8], spots: [[4, 9], [5, 9], [6, 9], [8, 9], [5, 8], [8, 8], [9, 9]], choose: `${THRONE} minkhaungBN`,
  win: 'tadothuBN', name: '프롬',
  turns: [
    [1, [], H(null, '따웅우의 왕이 된 바인나웅은 강을 따라 내려가 다시 프롬 앞에 섰다. 문은 이번에도 닫혀 있었다.'), X('tadoduBN', '형님, 이 문은 두드려서 열 게 아니라 들이받아서 열어야겠습니다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('tadothuBN', '왕이 죽었으니 나도 왕이다! 프롬 사람은 누구든 한 번은 왕을 해 본다더라.')],
    [5, [weaken(0.84, 'spear-1', 'spear-2', 'elephant-1'), startle('ava')], H(null, '바인나웅의 아우가 탄 코끼리가 성문을 들이받아 부수었다.')],
    [7, [weaken(0.88, 'tadothuBN')], G('문이 열렸다! 코끼리에게는 나중에 사탕수수를 두 묶음 주어라.')],
  ],
});

// 1552년. 페구의 성 앞에서 벌인 코끼리 결투
export const duel = fight('페구의 코끼리 결투', 'hanthawaddy', `
  ..cccc..cccc.
  ..c........c.
  .............
  ...f.....f...
  .............
  .............
  .............
  f...........f
  .............
  ...f.....f...
  .............`, {
  me: [['bayinnaung', 6, 8], ['kamaniBN', 5, 8]],
  foe: [['smimhtawBN', 6, 3, 6], ['dallaBN', 9, 2, 3], ['elephant', 5, 3], ['elephant', 7, 3], ['elephant', 4, 2], ['cavalry', 2, 4], ['cavalry', 11, 4], ['spear', 6, 4], ['infantry', 5, 5], ['infantry', 8, 5], ['archer', 8, 1], ['musket', 4, 1]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [4, 9], [5, 9], [6, 9], [7, 9]], choose: `${THRONE} mobyeBN minkhaungBN`,
  win: 'smimhtawBN',
  turns: [
    [1, [], H(null, '두 군대가 맞서기 전, 바인나웅은 금잔의 물을 땅에 부으며 옳은 쪽에 정의를 내려 달라고 빌었다. 대답처럼 하늘이 울고 번개가 쳤다.'), X('kamaniBN', '전하, 이 가마는 둘이 타기에는 좁습니다.'), X('bayinnaung', '좁아야 안 떨어지네. 꽉 잡게!')],
    [3, [come('smimhtawBN', 'elephant-1', 'elephant-2')], X('smimhtawBN', '군사들은 비켜라. 바인나웅, 코끼리와 코끼리로 가리자!')],
    [5, [weaken(0.8, 'smimhtawBN'), startle('hanthawaddy')], H(null, '바인나웅은 엉킨 코끼리를 뒤로 뺐다가 다시 들이받았다. 스밈 토의 코끼리는 엄니가 부러져 달아났고, 군사들도 모두 뒤를 따랐다.')],
  ],
});

// 1552년. 삼각주의 갯골에서 이어진 마지막 저항
export const lowTide = fight('썰물의 갯골', 'hanthawaddy', `
  ff..rrr...f.f
  f...rrr......
  ....rrr..f...
  ....r........
  .f.....rrr..f
  .......rrrr..
  rrr.....rr...
  rrrr........f
  .rr...f......
  ........f....
  f..f.......ff`, {
  me: [['bayinnaung', 5, 9], ['minsawBN', 6, 9]],
  foe: [['smimhtawBN', 10, 1, 6], ['dallaBN', 2, 2, 4], ['archer', 8, 2], ['archer', 3, 3], ['archer', 11, 3], ['infantry', 6, 4], ['infantry', 9, 3], ['spear', 10, 4], ['spear', 2, 4], ['cavalry', 11, 6], ['infantry', 5, 5], ['archer', 9, 0]],
  size: [6, 8], spots: [[4, 9], [7, 9], [3, 9], [4, 8], [5, 8], [6, 10], [7, 10]], choose: `${THRONE} mobyeBN minkhaungBN`,
  win: 'smimhtawBN dallaBN',
  turns: [
    [1, [], H(null, '페구가 떨어진 뒤에도 스밈 토는 삼각주에서 싸웠다. 썰물에 갯골에 걸린 버마 배를 덮치기도 하고, 외딴 진지를 치기도 했다.'), G('배가 바닥에 앉으면 배가 아니라 바구니다. 물이 차기 전에 뭍으로 올라가 싸워라!')],
    [3, [come('infantry-1', 'infantry-3', 'spear-2', 'archer-2')], X('smimhtawBN', '물때는 우리 할머니도 외우신다. 저 배들은 저녁까지 못 움직인다!')],
    [6, [weaken(0.84, 'smimhtawBN', 'dallaBN'), startle('hanthawaddy')], H(null, '달이 갈수록 쫓기는 사람의 자리는 좁아졌다. 스밈 토는 혼자 통나무배를 타고 바닷가를 따라 마르타반으로 달아났다.')],
  ],
});
