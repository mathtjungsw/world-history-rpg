import { COAST, F, G, H, RISE, X, come, fight, sail, startle, weaken } from './kit.js';

// 1535~1544년. 페구의 강에서 프롬의 강까지, 따빈슈웨티와 함께 싸운 때

// 1535년부터 페구로 내려갔다. 몬의 싸움배와 마침 항구에 있던 포르투갈 배가 막아섰다.
export const peguRiver = sail('페구의 강', 'hanthawaddy', `
  ff.ssssssss.ff
  f.ssssssssss.f
  .ssssssssssss.
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  .ssssssssssss.
  f.ssssssssss.f
  ff.ssssssss.ff`, {
  me: [['bayinnaung', 3, 7], ['tabinBN', 2, 6]],
  foe: [['kyanBN', 10, 2, 4], ['lawBN', 11, 4, 2], ['kwaeseon', 8, 3], ['kwaeseon', 9, 5], ['kwaeseon', 7, 2], ['kwaeseon', 11, 6], ['nuseon', 9, 1, 1, 'guard', '포르투갈 상선'], ['kwaeseon', 6, 4]],
  size: [6, 8], spots: [[4, 8], [3, 6], [2, 5], [4, 7], [5, 8], [1, 5], [1, 6]], choose: RISE,
  win: 'kyanBN', names: { kwaeseon: '몬의 싸움배' },
  turns: [
    [1, [], H(null, '1535년, 따빈슈웨티는 남쪽으로 내려가 바세인과 먀웅먀를 얻고 페구로 나아갔다. 강에는 몬 사람들의 싸움배와, 장사하러 왔다가 휘말린 포르투갈 배가 있었다.'), G('배를 모는 솜씨는 저쪽이 낫다. 그러니 솜씨를 부리기 전에 옆구리에 붙자!')],
    [3, [come('kwaeseon-1', 'kwaeseon-2', 'kwaeseon-5')], X('tabinBN', '형, 나는 노를 젓는 쪽보다 뛰어드는 쪽이 좋아.')],
    [5, [weaken(0.9, 'kyanBN'), startle('hanthawaddy')], H(null, '몬의 배들이 먼저 물러났다. 남은 포르투갈 사람들은 저희끼리 싸우다 쓰러졌다. 그러나 페구의 성은 여러 번을 쳐도 열리지 않았다.')],
  ],
});

// 1538년. 강 건너에 훨씬 많은 몬군이 있었다.
export const naungyo = fight('나웅요의 뗏목', 'hanthawaddy', `
  mm..f...f..mm
  m...........m
  ...f.....f...
  .............
  ..f...f...f..
  .............
  ....f...f....
  .............
  f...........f
  rrrrrrrrrrrrr
  rrrrrrrrrrrrr`, {
  me: [['bayinnaung', 6, 8], ['kamaniBN', 5, 8]],
  foe: [['aungnaingBN', 6, 2, 4], ['tuskBN', 9, 3, 2], ['elephant', 4, 3], ['elephant', 8, 4], ['cavalry', 2, 4], ['cavalry', 11, 4], ['infantry', 5, 4], ['infantry', 7, 5], ['archer', 3, 2], ['spear', 6, 4], ['archer', 9, 1]],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [5, 7], [6, 7], [7, 7], [4, 7]], choose: RISE,
  win: 'aungnaingBN',
  turns: [
    [1, [], H(null, '바인나웅의 척후가 강 건너에서 훨씬 많은 몬군과 마주쳤다. 다른 장수라면 물러났을 것이다. 바인나웅은 뗏목을 엮어 군사를 건네고, 뗏목을 부수었다.'), H('bayinnaung', '벗들이여, 이제는 이기는 수밖에 없네.')],
    [3, [come('elephant-1', 'elephant-2', 'infantry-1')], X('kamaniBN', '왕께 벌써 이겼다고 아뢰셨는데, 지면 무슨 벌을 받겠습니까?'), H('bayinnaung', '지면 여기서 죽겠지. 죽은 사람을 누가 벌하겠나?')],
    [6, [weaken(0.84, 'aungnaingBN', 'tuskBN'), startle('hanthawaddy')], H(null, '연대기는 적이 열 배였다고 한다. 중요한 것은 머릿수가 아니라 기운이라는 것을, 바인나웅은 이미 알고 있었다.')],
  ],
});

// 1541년. 일곱 달을 버틴 항구를 대나무 뗏목으로 열었다.
export const martaban = fight('마르타반의 대나무 탑', 'hanthawaddy', `
  mm..cccccc..mm
  m..cc....cc..m
  ...c......c...
  ...c......c...
  ...ccc..ccc...
  ..............
  .f..........f.
  ..............
  ......f.......
  ff..........ff
  rrrrrrrrrrrrrr`, {
  me: [['bayinnaung', 6, 8], ['payuBN', 7, 9]],
  foe: [['sawbinnyaBN', 6, 2, 5, 'guard'], ['seixasBN', 9, 3, 3], ['musket', 5, 4, 0, 'hold'], ['musket', 8, 4, 0, 'hold'], ['musket', 3, 2, 0, 'guard'], ['spear', 6, 4], ['spear', 7, 4], ['infantry', 4, 6], ['archer', 7, 3], ['infantry', 10, 6], ['cannon', 5, 3, 0, 'hold']],
  size: [6, 8], spots: [[5, 9], [4, 9], [8, 9], [5, 8], [7, 8], [8, 8], [9, 9]], choose: COAST, names: { cannon: '성벽 위의 작은 대포' },
  win: 'sawbinnyaBN',
  turns: [
    [1, [], H(null, '1541년, 남쪽에서 가장 부유한 항구 마르타반. 바다 쪽은 세이샤스의 포르투갈 배 일곱 척이 지키고 있었다. 일곱 달이 지나도 성은 열리지 않았다.'), G('흙벽에는 포탄이 박히기만 한다. 물 쪽은 스밈 빠유에게 맡기자. 물일은 몬 사람이 제일 잘 안다.')],
    [3, [come('spear-1', 'spear-2')], X('payuBN', '상류에서 대나무를 수천 그루 베어 왔습니다. 하나는 성벽보다 높은 탑, 하나는 야자나무보다 높은 불입니다!')],
    [5, [weaken(0.86, 'seixasBN', 'musket-1', 'musket-2')], H(null, '불뗏목이 흘러 내려오자 배 세 척은 닻줄을 끊고 달아나고, 네 척은 불타거나 빼앗겼다. 탑을 세운 뗏목이 성벽에 붙었다.')],
    [7, [weaken(0.88, 'sawbinnyaBN'), startle('hanthawaddy')], X('sawbinnyaBN', '포르투갈의 왕이라도 섬기겠다 했거늘… 바다 쪽 문까지 열렸단 말이냐.')],
  ],
});

// 1542년. 프롬을 도우러 내려오는 군대를 북쪽 하룻길에서 맞았다.
export const promeNorth = fight('프롬의 북쪽 길', 'ava', `
  mm..f....f.mmm
  m..........fmm
  ...f...f....ff
  ..............
  f....f....f...
  ff..........ff
  fff..f..f..fff
  ff..........ff
  f............f
  ..............
  rrr..f...f..rr`, {
  me: [['bayinnaung', 6, 8], ['minkhaungBN', 5, 9]],
  foe: [['thohanBN', 7, 1, 5], ['monyinBN', 3, 2, 3], ['cavalry', 5, 3], ['cavalry', 9, 3], ['cavalry', 10, 1], ['elephant', 6, 2], ['elephant', 8, 2], ['spear', 7, 3], ['infantry', 4, 1], ['archer', 9, 1], ['horsearcher', 2, 4]],
  size: [6, 8], spots: [[1, 7], [1, 8], [7, 9], [8, 8], [11, 7], [12, 8], [4, 8]], choose: COAST,
  win: 'thohanBN', name: '샨 연합',
  turns: [
    [1, [], H(null, '1542년, 따빈슈웨티가 프롬을 에워싸자 북쪽의 샨 사람들이 도우러 내려왔다. 바인나웅은 북쪽으로 하룻길을 나가 길목에 숨었다.'), G('숲에 숨었다가 코끼리가 지나가면 옆에서 쳐라. 코끼리는 뒤로 돌아서는 게 느리다. 내가 타 봐서 안다.')],
    [3, [come('elephant-1', 'elephant-2', 'cavalry-1')], X('thohanBN', '프롬의 냄새가 난다. 어서 가서 구해 주고, 구해 준 값을 받아 내자.')],
    [5, [weaken(0.84, 'thohanBN', 'monyinBN'), startle('ava')], H(null, '매복에 걸린 북쪽 군대는 왔던 길로 밀려 올라갔다.')],
  ],
});

// 1542년. 고개를 넘어온 아라칸군을 거짓 편지로 불러들였다.
export const padaung = fight('빠다웅 고개의 편지', 'arakan', `
  mmm..f..mmmmm
  mm..f..f..mmm
  mm........fmm
  m...f....f..m
  ....ff......m
  .f......f....
  ..f..f.....f.
  mm........f.m
  mmm..f.....mm
  mm.........mm
  m...f...f...m`, {
  me: [['bayinnaung', 5, 9], ['dalaBN', 6, 9]],
  foe: [['arakanBN', 6, 1, 5], ['captainBN', 4, 2, 2], ['infantry', 5, 3], ['infantry', 7, 3], ['archer', 3, 2], ['archer', 8, 2], ['spear', 6, 3], ['spear', 7, 4], ['musket', 5, 2], ['cavalry', 9, 4], ['infantry', 6, 5]],
  size: [6, 8], spots: [[3, 9], [4, 9], [7, 9], [8, 9], [4, 7], [9, 8], [2, 9]], choose: COAST,
  win: 'arakanBN',
  turns: [
    [1, [], H(null, '프롬 성주의 누이는 아라칸의 왕에게 시집가 있었다. 아라칸군이 빠다웅 고개를 넘어오자, 바인나웅은 프롬 성주가 쓴 것처럼 꾸민 편지를 보냈다.'), X('dalaBN', '글씨는 제가 썼습니다. 프롬 성주보다 조금 더 다급해 보이게 썼지요.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'spear-1')], X('arakanBN', '편지에는 이 골짜기에 우리 편이 기다린다고 했는데… 우리 편치고는 창끝이 이쪽을 보는군!')],
    [6, [weaken(0.84, 'arakanBN', 'captainBN'), startle('arakan')], H(null, '매복에 걸린 아라칸군은 고개를 되넘어 돌아갔고, 바세인까지 왔던 배들도 소식을 듣고 뱃머리를 돌렸다.')],
  ],
});

// 1544년. 일곱 소브와가 한꺼번에 프롬으로 내려왔다.
export const sevenLords = fight('일곱 소브와', 'shan', `
  rrr.f......f.m
  rrr...........
  rrr..f....f..m
  rrr...........
  rrr...........
  rrr..cc..cc...
  rrr..c....c...
  rrr..c....c.f.
  rrr..cc..cc...
  rrr...........
  rrr..f.....f..`, {
  me: [['bayinnaung', 7, 7], ['tabinBN', 8, 7]],
  foe: [['konmaingBN', 7, 1, 6], ['monyinBN', 11, 2, 4], ['yawngBN', 4, 1, 3], ['cavalry', 9, 2], ['cavalry', 12, 4], ['cavalry', 5, 3], ['elephant', 8, 2], ['elephant', 6, 2], ['spear', 7, 3], ['infantry', 10, 3], ['archer', 9, 1], ['horsearcher', 12, 6]],
  size: [7, 9], spots: [[6, 6], [6, 7], [9, 6], [9, 7], [7, 8], [8, 8], [7, 6], [8, 6]], choose: COAST,
  win: 'konmaingBN monyinBN',
  turns: [
    [1, [], H(null, '1544년, 북쪽의 일곱 소브와가 힘을 모아 프롬을 에워쌌다.'), X('tabinBN', '일곱이나 모였는데 대장은 누구지?'), G('저희끼리도 아직 못 정했을 걸세. 그게 우리가 이길 까닭이지.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'elephant-1')], X('konmaingBN', '내가 왕이다! 다른 여섯은 내 뒤에… 거기, 왜 앞서가나!')],
    [6, [weaken(0.86, 'konmaingBN', 'monyinBN', 'yawngBN'), startle('shan')], F(null, '강에서는 따빈슈웨티의 대포가 샨의 싸움배를 부수었다. 버마군은 달아나는 적을 따라 북쪽 깊이 올라갔고, 버강까지 손에 넣었다.')],
  ],
});
