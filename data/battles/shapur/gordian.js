import { A, G, K, N, T, X, come, fight, startle, weaken } from './kit.js';

// 로마와의 첫 번째 전쟁. 비문은 레사이나에서 진 일을 적지 않고, 로마 쪽은 미시케에서 진 일을 적지 않는다.

// 니시비스. 타바리는 성벽이 저절로 갈라졌다고 전하지만, 해와 앞뒤 사정은 기록마다 다르다.
export const nisibisWall = fight('니시비스의 첫 포위', 'rome', `
  ff.....cccccc
  f......c....c
  .......c....c
  .......c....c
  .............
  .............
  .......c....c
  .......c....c
  f......c....c
  ff.....cccccc`, {
  me: [['shapur', 2, 4], ['papakHazaruft', 3, 5]],
  foe: [['nisibisPrefect', 11, 5, 4, 'hold'], ['osrhoeneArcher', 7, 3, 2, 'guard'], ['spear', 7, 4], ['infantry', 7, 5], ['infantry', 8, 4], ['archer', 7, 7, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['cavalry', 9, 3], ['infantry', 10, 6, 0, 'guard']],
  size: [6, 7], spots: [[2, 5], [2, 3], [3, 4], [2, 6], [3, 3], [1, 4]], choose: 'elephantMaster andiganNarseh karenPeroz surenSasan courtPhysician vahunam kartir ardashirAdiabene',
  win: 'nisibisPrefect',
  turns: [
    [1, [], X(null, '니시비스의 문이 닫혔다. 로마 군사가 성안에서 창끝만 드러내고 서 있었다.'), G('로마 사람은 성을 쌓는 데도, 지키는 데도 능하다. 문을 틀어막은 군사를 몰아내고 안쪽의 대장을 노려라.')],
    [4, [come('cavalry-1', 'infantry-2')], X('nisibisPrefect', '강 건너에서 구원군이 온다. 그때까지만 버티면 된다!')],
    [7, [startle('rome'), weaken(0.84, 'nisibisPrefect')], X(null, '늦게 도착한 군사들이 서로 자리를 밀치자 수비대장의 깃대가 흔들렸다.')],
  ],
});

// 243년. 어린 황제의 장인 티메시테우스가 이끈 로마군에게 졌다. 물러날 길을 지키는 싸움으로 만들었다.
export const resainaRetreat = fight('레사이나의 다리목', 'rome', `
  ......r......
  ..f...r....f.
  ......r......
  ......r......
  .............
  .............
  ......r......
  ......r......
  ..f...r....f.
  ......r......`, {
  me: [['shapur', 3, 4], ['perozAspbed', 3, 5]],
  foe: [['timesitheus', 10, 4, 3], ['danubeTribune', 9, 5, 2], ['infantry', 8, 4], ['infantry', 8, 5], ['spear', 9, 3], ['spear', 9, 6], ['cavalry', 10, 2], ['cavalry', 10, 7], ['archer', 11, 3], ['archer', 11, 6], ['infantry', 12, 4], ['infantry', 12, 5]],
  size: [6, 7], spots: [[2, 4], [2, 5], [3, 3], [3, 6], [2, 3], [2, 6]], choose: 'papakHazaruft elephantMaster andiganNarseh surenSasan courtPhysician karenPeroz kartir vahunam ardashirAdiabene',
  win: { hold: 8 },
  turns: [
    [1, [], X(null, '레사이나의 물가까지 로마군이 밀려왔다. 짐수레 하나가 다리목을 막았다.'), G('오늘은 이기는 싸움이 아니다. 다리목을 여덟 번만 막아라. 짐수레와 다친 사람이 먼저 강을 건너야 한다.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('timesitheus', '왕을 잡으려 들지 마라. 저 다리만 빼앗으면 도시들은 저절로 돌아온다.')],
    [5, [come('infantry-3', 'infantry-4')], X('perozAspbed', '왕이시여, 니시비스에서 빼 온 군사들이 뒤를 받치고 있습니다. 먼저 물러나십시오!')],
    [7, [weaken(0.9, 'timesitheus', 'danubeTribune')], X('shapur', '모두 건너기 전에는 나도 건너지 않는다.')],
  ],
});

// 244년 초. 비문에 따르면 황제가 이 싸움에서 죽었다.
export const misicheField = fight('미시케의 큰 싸움', 'rome', `
  rrr........f..
  rr............
  r....f........
  ..............
  ..............
  ..............
  ..............
  r....f........
  rr............
  rrr........f..`, {
  theme: 'sand',
  me: [['shapur', 2, 4], ['karenPeroz', 3, 3]],
  foe: [['gordian3', 12, 4, 3, 'hold'], ['danubeTribune', 9, 4, 3], ['gothCaptain', 9, 6, 2], ['infantry', 8, 3], ['infantry', 8, 5], ['spear', 9, 2], ['spear', 10, 5], ['cavalry', 10, 1], ['cavalry', 10, 8], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 6, 0, 'guard'], ['infantry', 8, 7]],
  size: [6, 8], spots: [[2, 5], [2, 3], [3, 5], [3, 4], [2, 6], [1, 4], [3, 6]], choose: 'perozAspbed surenSasan papakHazaruft elephantMaster andiganNarseh courtPhysician kartir vahunam ardashirAdiabene hamazasp',
  win: 'gordian3',
  turns: [
    [1, [], K(null, '고르디아누스 황제가 온 로마와 고트, 게르만의 땅에서 군사를 모아 아시리아로, 우리를 치러 왔다.'), G('여기는 우리 문 앞이고, 저들은 두 강을 따라 너무 멀리 왔다. 보병은 정면을 받고 기병은 양쪽 끝을 감아라.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('gothCaptain', '돈을 받았으니 싸운다. 저 번쩍이는 말들을 끌어내려라!')],
    [6, [], K(null, '아시리아의 어귀 미시케에서 큰 싸움이 정면으로 벌어졌다.')],
    [8, [startle('rome'), weaken(0.84, 'gordian3', 'danubeTribune')], X(null, '깃발이 흔들렸다. 황제가 어디 있느냐는 외침이 앞줄에서 뒷줄로 번졌다.')],
  ],
});
