import { D, F, G, K, LAST, SOUTH, X, come, fight, startle, weaken } from './kit.js';

// 500~509년 무렵. 디종에서 앙굴렘까지, 그리고 친척의 땅 캉브레

// 500년. 한 형제가 다른 형제 몰래 편을 바꾼 우슈 강가
export const dijon = fight('우슈강의 두 형제', 'burgund', `
  ..ccccccc....
  ..c.....c..f.
  ..cc...cc....
  .............
  .f.........f.
  .............
  ....f........
  rrrrr.rrrrrrr
  sssss.sssssss
  .............
  ..f......f...
  .............`, {
  me: [['clovis', 5, 10], ['godegiselCL', 11, 5]],
  foe: [['gundobadCL', 5, 2, 2, 'hold'], ['burgguardCL', 5, 4, 1], ['spear', 4, 5, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['infantry', 3, 5], ['infantry', 7, 5], ['cavalry', 1, 3], ['cavalry', 9, 3], ['spear', 5, 6]],
  size: [6, 8], spots: [[4, 9], [6, 9], [7, 9], [4, 10], [6, 10], [7, 10], [5, 11], [6, 11]], choose: SOUTH,
  win: 'gundobadCL burgguardCL',
  turns: [
    [1, [], F(null, '클로비스와 군도바트와 고데기셀, 세 군대가 디종이라는 성 앞으로 모였다. 군도바트는 아우가 자기를 도우러 온 줄 알았다.'), X('gundobadCL', '아우야, 왔구나! 이쪽으로 서라. 강을 함께 막자.'), X('godegiselCL', '…형님. 저는 여기 서겠습니다. 형님의 옆구리 쪽에.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('burgguardCL', '저 깃발은 우리 편인데 창이 이쪽을 보고 있습니다!')],
    [7, [weaken(0.84, 'gundobadCL', 'burgguardCL')], F(null, '그는 의심하지 않던 아우의 배신을 알고 등을 돌려 론강을 따라 달아났다.'), X('gundobadCL', '아비뇽까지 달린다. 가는 동안은 뒤를 돌아보지 않겠다. 거기 아우가 있을 테니.')],
  ],
});

// 507년. 푸아티에에서 열 번째 이정표, 서고트왕 알라리크 2세가 쓰러진 들
export const vouille = fight('열 번째 이정표', 'goth', `
  .f..........f.
  ......f.......
  ...f......f...
  ..............
  .f..........f.
  ..............
  .....f...f....
  ..............
  ..f........f..
  ..............
  .......f......
  .f............`, {
  name: '서고트',
  me: [['clovis', 6, 10], ['theudericCL', 4, 10], ['chlodericCL', 9, 10]],
  foe: [['alaricCL', 6, 1, 2, 'hold'], ['apollinarisCL', 9, 3, 1], ['lancesCL', 5, 3, 1], ['cavalry', 2, 3], ['cavalry', 3, 4], ['cavalry', 11, 4], ['archer', 5, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['spear', 6, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['infantry', 8, 4], ['infantry', 10, 3], ['horsearcher', 4, 2]],
  size: [7, 9], spots: [[5, 10], [7, 9], [8, 10], [5, 9], [6, 9], [8, 9], [6, 11], [7, 11], [4, 9]], choose: SOUTH,
  win: 'alaricCL lancesCL',
  turns: [
    [1, [], F(null, '두 왕은 푸아티에에서 열 번째 이정표가 선 부예의 들에서 만났다. 한쪽은 멀리서 싸우려 했고, 다른 쪽은 바짝 붙으려 했다.'), X('chlodericCL', '아버지는 다리가 불편하셔서 내가 왔소. 왕의 아들은 이런 일이나 하는 거지.'), X('theudericCL', '아버지, 저쪽은 활을 내렸다 들었다 합니다. 우리가 다가오길 기다리는군요.'), G('그러면 기다린 것보다 빨리 가자.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1', 'infantry-1', 'infantry-2', 'apollinarisCL')], X('apollinarisCL', '오베르뉴 사람들, 앞으로! 우리는 저 왕과 같은 믿음이지만, 오늘은 우리 집을 지키러 왔다!')],
    [7, [weaken(0.84, 'alaricCL', 'lancesCL')], F(null, '고트의 줄이 무너졌다. 그때 두 사람이 불쑥 나타나 양옆에서 창으로 클로비스를 찔렀다.'), X('lancesCL', '왼쪽은 네가, 오른쪽은 내가!'), G('갑옷이 버틴다! 말아, 달려라!')],
  ],
});

// 508년 봄. 성벽이 저절로 무너졌다고 전하는 앙굴렘
export const angouleme = fight('무너진 앙굴렘 성벽', 'goth', `
  ...f......mm.
  ..ccccccccc..
  ..c.......c..
  ..c.......c..
  ..c.......c..
  ..ccc...ccc..
  .............
  .f.........f.
  ....f........
  ssss.rrr.ssss
  .............
  .............`, {
  name: '서고트',
  me: [['clovis', 6, 11], ['wakoCL', 5, 10]],
  foe: [['castleCL', 6, 2, 2, 'hold'], ['breachCL', 6, 5, 1], ['spear', 5, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 5, 6], ['infantry', 7, 6], ['infantry', 5, 3], ['cavalry', 1, 5], ['cavalry', 11, 5]],
  size: [5, 7], spots: [[4, 10], [6, 10], [7, 10], [8, 10], [4, 11], [5, 11], [7, 11]], choose: SOUTH,
  win: 'castleCL breachCL',
  turns: [
    [1, [], F(null, '클로비스가 앙굴렘을 바라보자 성벽이 저절로 무너졌다. 그는 고트 사람들을 몰아내고 도시를 차지했다.'), D(null, '땅이 흔들렸거나, 오래되어 약해진 벽이 때맞춰 내려앉았으리라는 풀이가 있다. 무너진 자리에서 어떻게 싸웠는지는 전하지 않는다.'), X('wakoCL', '저는 아직 도끼도 안 들었습니다.')],
    [4, [startle('goth'), come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('breachCL', '돌로 메워라! 돌이 모자라면 수레라도 세워라!')],
    [7, [weaken(0.84, 'castleCL', 'breachCL')], X('castleCL', '벽이 우리를 버렸다. 그럼 우리도 벽을 버리자. 남쪽으로!')],
  ],
});

// 508년 뒤로 적힌 캉브레 싸움. 스무 해 전 함께 싸운 라그나카르와 그 아우
export const cambrai = fight('캉브레의 친척', 'salian', `
  ..f.......f..
  .............
  ..cc.....cc..
  ..c.......c..
  .............
  .f..f...f..f.
  .............
  ......f......
  rrrr.rrr.rrrr
  .............
  f...........f
  .............`, {
  me: [['clovis', 6, 11], ['leudoCL', 4, 10]],
  foe: [['ragnacharCL', 6, 1, 2, 'hold'], ['richarCL', 7, 3, 2], ['farroCL', 5, 2, 0, 'hold'], ['spear', 5, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['infantry', 4, 6], ['infantry', 6, 5], ['infantry', 8, 6], ['cavalry', 1, 4], ['cavalry', 11, 4]],
  size: [6, 8], spots: [[5, 10], [6, 10], [7, 10], [8, 10], [5, 11], [7, 11], [4, 11], [8, 11]], choose: LAST,
  win: 'ragnacharCL richarCL',
  turns: [
    [1, [], F(null, '라그나카르는 거듭 염탐꾼을 보내 적의 힘을 물었다. 돌아온 이들이 대답했다. “전하와 전하의 파로에게는 넉넉합니다.”'), K(null, '이 이야기는 노래로 불리던 것을 옮긴 듯하다. 싸운 해도 확실하지 않아, 젊은 날의 일로 당겨 보는 사람도 있다.'), X('leudoCL', '저쪽 사람들 팔에서 번쩍이는 게 보입니다. 우리가 보낸 팔찌입니다. …저 사람들이 정말 돌아설까요?')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2', 'infantry-3')], X('richarCL', '형님, 왼쪽이 움직이지 않습니다. 명령이 안 들리는 척합니다!')],
    [6, [startle('salian'), weaken(0.82, 'ragnacharCL', 'richarCL', 'farroCL')], X('ragnacharCL', '내 사람들이 왜 나를 보고 창을 드나? 클로비스, 수아송에서 네 옆에 선 게 누구였는지 잊었나!'), G('…잊지 않았소.')],
  ],
});
