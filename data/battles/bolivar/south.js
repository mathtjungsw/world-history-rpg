import { G, M, P, X, come, fight, startle, weaken } from './kit.js';

// 1821년부터 1824년까지. 카라보보에서 베네수엘라를, 봄보나와 이바라에서 남쪽 길을, 후닌에서 페루를 놓고 싸운다.

// 두 번째 카라보보. 파에스와 영국군이 골짜기로 돌아 들어간다.
export const carabobo = fight('카라보보, 골짜기로 난 길', `
  mmmf..f.mm..mmm
  mm.....r....f..
  m..f...rr......
  .......rr......
  f....m..r......
  mm...m.......c.
  mmm.mm..m....c.
  ........m......
  ........m....f.
  mm...m..mm...mm`, {
  me: [['bolivar', 1, 7], ['paez', 3, 3], ['ferrier', 4, 2]],
  foe: [['latorre', 13, 5, 7, 'guard'], ['garciaT', 10, 2, 6], ['musket', 9, 2, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['infantry', 10, 4], ['infantry', 10, 1], ['infantry', 11, 3], ['infantry', 10, 7, 0, 'guard'], ['cavalry', 11, 8], ['cavalry', 12, 4], ['cannon', 12, 7, 0, 'hold']],
  size: [8, 9], spots: [[4, 3], [5, 2], [5, 3], [3, 2], [2, 7], [3, 7]], choose: 'cedeno plaza aramendi palacios foley silva briceno marino soublette olearyD',
  win: 'latorre garciaT', bonus: 15,
  turns: [
    [1, [], P(null, '1821년 6월 24일. 왕당파가 들판으로 나오는 두 길목을 모두 막고 있었다. 볼리바르는 파에스에게 언덕을 돌아 적의 오른쪽을 치게 했다. 밤새 내린 비가 개고 찌는 듯이 더웠다.'), G('paez')('내를 건너 오르는 길이 우리 길이야. 대장은 천천히 오시오. 먼저 문을 열어 두지!')],
    [4, [come('garciaT', 'infantry-1', 'infantry-2', 'infantry-3')], P(null, '아푸레 부대가 코앞의 일제 사격에 무너졌다. 영국군은 달아나는 군사들 사이에서 줄을 지켰다. 페리어 대령이 쓰러졌고, 뒤를 이은 장교들도 쓰러졌다.')],
    [6, [startle('spain')], X('ferrier', '무릎을 꿇어라. 한 발도 물러서지 말고, 총알이 떨어지면 총검이다!')],
    [9, [weaken(0.84, 'latorre', 'garciaT', 'musket-1', 'musket-2')], P(null, '총검 돌격에 왕당파의 오른쪽이 무너지자 들판 전체가 흔들렸다. 라토레가 푸에르토카베요로 데려간 부대는 얼마 되지 않았다.')],
  ],
});

// 화산 기슭의 봄보나
export const bombona = fight('봄보나, 화산 기슭', `
  mmmm..mm..mmmmm
  mm.....f.....mm
  m........m....m
  .....f..rr.....
  ........rrf....
  ........cc.....
  ........rrf....
  .....f..rr.....
  m.......rr..f..
  mm..f...rrr..rr`, {
  me: [['bolivar', 1, 5], ['torresP', 4, 5], ['valdesM', 3, 2]],
  foe: [['garciaB', 13, 5, 7, 'guard'], ['musket', 10, 4, 0, 'guard'], ['musket', 10, 6, 0, 'guard'], ['infantry', 11, 5, 0, 'guard'], ['infantry', 11, 3], ['infantry', 11, 7], ['infantry', 10, 1, 0, 'guard'], ['musket', 11, 2, 0, 'guard'], ['cannon', 12, 4, 0, 'hold'], ['cannon', 12, 6, 0, 'hold']],
  size: [7, 8], spots: [[3, 4], [3, 6], [2, 5], [4, 2], [4, 1]], choose: 'sandes palacios foley barreto paris cordova olearyD salom', name: '파스토군',
  win: 'garciaB', bonus: 15,
  turns: [
    [1, [], P(null, '1822년 4월 7일. 가르시아는 깊은 골짜기 뒤, 한쪽은 화산이고 한쪽은 벼랑인 자리에 섰다. 골짜기에는 다리가 하나뿐이었다.'), P('bolivar', '자리가 무섭기는 하군. 하지만 여기 머물 수도 없고 물러날 수도 없다. 이겨야 한다. 그리고 이길 것이다!')],
    [3, [], P(null, '아침을 먼저 먹으라는 말로 잘못 들은 토레스에게 볼리바르가 화를 내며 지휘를 내놓으라고 했다. 토레스는 말에서 내려 총을 들었다.'), P('torresP', '해방자여, 장군으로 조국을 섬길 자격이 없다면 척탄병으로라도 섬기겠습니다.')],
    [6, [startle('spain')], P(null, '볼리바르가 그를 끌어안고 지휘를 돌려주었다. 발데스의 소총 부대는 바위틈에 총검을 꽂아 사다리로 삼으며 화산 비탈을 올랐다.')],
    [10, [weaken(0.84, 'garciaB', 'infantry-4', 'musket-3')], P(null, '밝은 보름달이 떴을 때 발데스가 적이 물러난다는 소식을 보냈다. 이겼으나 이천 명 가운데 오백 명 넘게 잃었고, 토레스는 그 상처로 끝내 숨졌다.')],
  ],
});

// 이바라의 거리
export const ibarra = fight('이바라의 거리', `
  mm...f....f..mm
  m......cc.....m
  ...f...cc..f...
  ...........cc..
  .......cc..cc..
  ...............
  .......cc..cc..
  ...f.......cc..
  m......cc.....m
  mm...f.cc.f..mm`, {
  me: [['bolivar', 1, 5], ['salom', 2, 4]],
  foe: [['agualongo', 13, 5, 7], ['merchancano', 12, 2, 6], ['infantry', 9, 5], ['infantry', 9, 3], ['infantry', 9, 7], ['musket', 10, 2], ['musket', 10, 8], ['infantry', 12, 5, 0, 'guard'], ['cavalry', 12, 8]],
  size: [7, 8], spots: [[2, 5], [2, 6], [3, 5], [3, 4], [3, 6], [1, 4]], choose: 'flores palacios foley barreto olearyD paris sandes lara', name: '파스토군',
  win: 'agualongo merchancano', bonus: 14,
  turns: [
    [1, [], P(null, '1823년 7월. 파스토 사람들이 다시 왕의 깃발을 들고 이바라까지 내려왔다. 이끄는 사람은 원주민 아구스틴 아구알롱고였다. 볼리바르가 서둘러 모은 천오백 명은 거의 다 민병대였다.'), X('agualongo', '왕이 누구인지는 우리가 정한다. 카라카스의 신사들이 정하는 것이 아니다!')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3', 'cavalry-1')], P(null, '처음에 흔들렸던 파스토 사람들이 다시 줄을 세우고 여느 때처럼 사납게 싸웠다.')],
    [8, [weaken(0.85, 'agualongo', 'merchancano'), startle('spain')], P(null, '볼리바르는 아주 어렵게 이겼다. 파스토 사람들은 절반을 잃고 과이타라강 너머 산으로 흩어졌다.')],
  ],
});

// 총소리 한 번 나지 않은 후닌
export const junin = fight('후닌, 총소리 없는 싸움', `
  mmm..mm.rrrrrrr
  mm......rrrrrrr
  m....r....rrrrr
  ....rr.........
  ....r..........
  ...............
  ...............
  m....f.........
  mm.........f...
  mmmm..mm.....mm`, {
  me: [['bolivar', 1, 6], ['necochea', 4, 6], ['millerW', 3, 4]],
  foe: [['canterac', 12, 5, 7], ['bedoya', 9, 6, 6], ['cavalry', 7, 5, 0, 'advance'], ['cavalry', 7, 6, 0, 'advance'], ['cavalry', 7, 4, 0, 'advance'], ['cavalry', 8, 7], ['cavalry', 10, 3], ['cavalry', 11, 7], ['infantry', 13, 6, 0, 'guard']],
  size: [8, 9], spots: [[3, 5], [3, 6], [3, 7], [2, 5], [2, 6], [2, 7]], choose: 'suarezI braun silva palacios saenzM carvajal olearyD sucre lara cordova',
  win: 'canterac bedoya', bonus: 13,
  turns: [
    [1, [], M(null, '1824년 8월 6일 오후 네 시. 바다보다 사천 미터 높은 후닌 들판. 보병이 따라오지 못한 채 구백 명의 기병만 좁은 길을 빠져나와 줄을 서려 했다. 칸테라크의 천이백 기병이 그 틈에 달려들었다.'), G('millerW')('줄을 다 세울 틈이 없습니다! 앞의 부대를 받아 내고 옆에서 치셔야 합니다.')],
    [4, [come('canterac', 'bedoya', 'cavalry-4', 'cavalry-5')], M(null, '네코체아가 일곱 군데를 찔려 사로잡혔고, 해방군의 기병은 좁은 길로 밀려났다. 볼리바르는 보병을 세우러 언덕으로 달려갔다.')],
    [6, [startle('spain')], M(null, '뒤에 남아 있던 이시도로 수아레스의 한 부대가 쫓는 적의 등 뒤로 달려들었다. 달아나던 기병들이 돌아섰다.')],
    [9, [weaken(0.84, 'canterac', 'bedoya')], M(null, '사십오 분 동안 총은 한 발도 쏘지 않았다. 창과 칼만 부딪쳤다. 자랑스럽던 왕당파 기병은 제 보병의 총검 앞까지 쫓겨 갔다.')],
  ],
});
