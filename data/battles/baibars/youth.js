import { G, J, K, L, X, YOUTH, come, fight, startle, weaken } from './kit.js';

// 1250~1257년. 나일강 가의 병영에서 자란 젊은 바흐리 맘루크

// 1250년 2월 8일. 술탄도 총대장도 없는 도시의 골목에서.
export const mansurah = fight('만수라의 골목', 'crusader', `
  .f...........f
  ..............
  cc.ccc..ccc.cc
  cc.ccc..ccc.cc
  ..............
  cc.cc.cc.cc.cc
  cc.cc.cc.cc.cc
  ..............
  .cc.cccccc.cc.
  ..............
  f....cc.....f.`, {
  me: [['baibars', 6, 9], ['aktayBB', 8, 9]],
  foe: [['artoisBB', 7, 4, 4], ['sonnacBB', 5, 4, 2], ['longswordBB', 9, 4, 2], ['cavalry', 2, 4], ['cavalry', 11, 4], ['cavalry', 7, 2], ['cavalry', 6, 1], ['horsearcher', 8, 1], ['horsearcher', 4, 1]],
  size: [4, 6], spots: [[5, 9], [7, 9], [4, 9], [9, 9], [5, 7], [8, 7]], choose: YOUTH,
  build: 'islam', win: 'artoisBB',
  turns: [
    [1, [], L(null, '1250년 2월 8일, 만수라. 새벽 여울을 건넌 프랑스의 기사들이 진영을 휩쓸고 도시 안까지 달려왔다. 총대장은 목욕하다 뛰쳐나와 죽었고, 술탄은 석 달 전에 이미 죽고 없었다.'), L(null, '흩어진 군대 가운데 바흐리 맘루크가 궁전 가까이에서 다시 모였다. 석궁지기 바이바르스가 돌격을 이끌었다.'), G('들판에서는 저 말들이 이긴다. 그러니 골목에서 만나자. 골목에서는 큰 말이 큰 짐이다.')],
    [3, [come('cavalry-1', 'cavalry-2')], J(null, '아르투아 백작은 도시를 지나 반대편 들판까지 쫓아갔다. 돌아오려 하자 좁은 골목으로 들보와 나무토막이 쏟아졌다.'), X('aktayBB', '지붕마다 할머니들이 물동이를 들고 섰네. 저 부대는 내가 훈련시킨 적이 없는데 제일 무섭군!')],
    [6, [weaken(0.86, 'artoisBB'), startle('crusader')], J(null, '기사 삼백 명과 성전기사 이백팔십 명이 골목에서 돌아오지 못했다. 성전기사단장은 한쪽 눈을 잃었다.')],
  ],
});

// 1250년 4월 6일. 병든 군대가 강을 따라 물러나던 새벽부터.
export const fariskur = fight('파리스쿠르로 가는 길', 'crusader', `
  rr..f....f....
  rrr...........
  rrr..cc.cc..f.
  rr...cc.cc....
  rr............
  rrr.f......f..
  rrr...........
  rr....f...f...
  rr............
  rrr...........
  rrr..f.....f..`, {
  me: [['baibars', 7, 9], ['qalawunBB', 9, 9]],
  foe: [['chatillonBB', 7, 3, 4], ['sarginesBB', 7, 1, 3], ['spear', 5, 4], ['infantry', 9, 4], ['archer', 4, 3], ['archer', 10, 3], ['cavalry', 11, 5], ['cavalry', 4, 6], ['infantry', 7, 5]],
  size: [4, 6], spots: [[6, 9], [8, 9], [10, 9], [5, 9], [7, 8], [9, 8]], choose: YOUTH,
  build: 'islam', win: 'chatillonBB',
  turns: [
    [1, [], J(null, '1250년 4월, 병이 돌고 먹을 것이 끊긴 프랑스군이 다미에타로 물러나기 시작했다. 왕은 제 부대를 떠나 맨 뒤를 지키는 고셰 드 샤티용의 부대에 섰다. 병이 깊어 말 위에서 몇 번이나 정신을 잃었다.'), G('저들은 졌다. 하지만 진 사람이 제일 위험하다. 갈 곳이 없으니까.')],
    [3, [come('cavalry-1', 'cavalry-2')], J(null, '조프루아 드 사르진은 왕에게 다가오는 사람을 창으로 쫓았다. 훌륭한 하인이 주인의 술잔에서 파리를 쫓듯이.'), X('qalawunBB', '저 기사는 창으로 파리를 쫓는데, 우리가 그 파리 맞지? 기분이 좀 그렇군.')],
    [5, [], J('chatillonBB', '샤티용이다! 기사들이여, 샤티용이다! 내 좋은 사람들은 어디 있는가!')],
    [7, [weaken(0.86, 'chatillonBB'), startle('crusader')], J(null, '고셰는 마을의 한 줄기 길에서 칼을 빼 들고 세 번을 쫓아냈다. 등에 꽂힌 화살을 뽑고는 등자를 딛고 일어섰다.')],
  ],
});

// 1257년. 카이로를 치겠다고 나선 떠돌이들의 첫 원정.
export const salihiyya = fight('살리히야의 모래', 'cairo', `
  f...........f
  .............
  ..c.......c..
  .............
  ....f...f....
  .............
  .............
  .f....c....f.
  ......c......
  .............
  f..f.....f..f`, {
  me: [['baibars', 6, 8], ['qalawunBB', 5, 7], ['balabanBB', 7, 7]],
  foe: [['qutuzBB', 6, 1, 3], ['sandBB', 9, 2, 2], ['cavalry', 3, 2], ['cavalry', 10, 3], ['horsearcher', 4, 3], ['horsearcher', 8, 3], ['spear', 6, 3], ['cavalry', 1, 4], ['cavalry', 11, 5], ['archer', 5, 2]],
  size: [5, 7], spots: [[6, 9], [4, 8], [8, 8], [5, 9], [7, 9], [4, 7]], choose: YOUTH,
  build: 'islam', theme: 'sand', win: { hold: 9 },
  turns: [
    [1, [], K(null, '1257년, 카이로에서 쫓겨난 바흐리들은 카락의 왕 무기스를 부추겨 이집트로 쳐들어갔다. 살리히야의 모래벌판에 카이로의 군대가 기다리고 있었다.'), G('세 해를 떠돌았다. 이겨서 들어가면 좋고, 지면… 다 같이 나가는 거다. 한 사람도 놓고 가지 마라.')],
    [4, [come('qutuzBB', 'cavalry-1', 'cavalry-2')], X('qutuzBB', '바이바르스! 돌아와서 용서를 빌면 될 일을, 꼭 군대를 끌고 와서 인사하나!'), X('balabanBB', '저 사람, 말은 얄미운데 진은 잘 짰습니다. 그게 더 얄밉네요.')],
    [7, [come('cavalry-3', 'cavalry-4'), startle('cairo')], K(null, '바흐리는 졌다. 칼라운과 발라반이 붙잡혔고, 바이바르스는 빠져나와 다시 카락으로 달아났다.'), G('카락까지만 가면 된다. 거기서 다시 세자. 몇이 남았는지, 며칠이 남았는지.')],
  ],
});
