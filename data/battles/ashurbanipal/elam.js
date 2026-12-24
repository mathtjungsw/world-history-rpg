import { A, B, G, R, X, come, fight, startle, weaken } from './kit.js';

// 우르타쿠의 침입에서 바빌론의 불길까지. B 원통(기원전 649년 무렵)과 라삼 원통(643년 무렵)을 따랐다.
// 두 글은 같은 싸움을 다르게 적기도 한다. 다른 곳은 전투와 이야기 안에서 밝혔다.

export const urtakuSwarm = fight('메뚜기 떼의 진영', 'elam', `
  ....f....rr..
  ..........r..
  .f...........
  .............
  .....f.......
  .............
  .............
  .f....f......
  ..........r..
  .........rr..`, {
  me: [['ashurbanipal', 1, 5], ['nabuUshabshi', 2, 4]],
  foe: [['urtaku', 11, 4, 5, 'hold'], ['mardukIbni', 9, 6, 3], ['belIqisha', 8, 2, 3], ['archer', 9, 3], ['archer', 9, 5], ['archer', 10, 5, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 8, 5], ['chariot', 8, 8], ['archer', 10, 3, 0, 'guard'], ['cavalry', 7, 1]],
  size: [6, 8], spots: [[1, 4], [2, 5], [1, 6], [2, 6], [2, 3], [3, 5], [3, 4]], choose: 'kudurruUruk nabuSharUsur mardukSharUsur sinTabni balasiA uradNanaya aqarBel nabuAhheEriba adadShum',
  win: 'urtaku',
  turns: [
    [1, [], B(null, '심부름꾼이 돌아와 말했다. “엘람이 메뚜기 떼처럼 아카드를 덮었습니다. 바빌론 맞은편에 진을 쳤습니다.”'), G('흉년에 곡식을 보내 살려 준 이웃이다. 엘람의 활은 멀리 미친다. 말과 수레로 빨리 붙어라.')],
    [4, [come('archer-3', 'archer-4')], X('mardukIbni', '왕이시여, 지금이 바빌로니아를 얻을 때라고 제가 말씀드리지 않았습니까!')],
    [7, [startle('elam'), weaken(0.85, 'urtaku')], B(null, '우르타쿠는 두려움에 사로잡혀 돌아섰다. 아시리아 군대는 국경까지 쫓아가 물리쳤다.')],
  ],
});

// 울라이강 가의 틸투바. 니네베의 돋을새김으로 가장 이름난 싸움
export const tilTuba = fight('틸투바의 언덕', 'elam', `
  ff.........rr
  f....ff....rr
  ....fmm...rr.
  .....f....rr.
  ..........r..
  ..........r..
  .....f....rr.
  ....fmf...rrr
  f....f.....rr
  ff.........rr`, {
  me: [['ashurbanipal', 0, 5], ['nabuSharUsur', 1, 4], ['ummanigash', 1, 6]],
  foe: [['teumman', 9, 4, 6, 'hold'], ['teummanSon', 8, 5, 4], ['teummanInLaw', 7, 2, 3], ['ituni', 8, 3, 3], ['archer', 7, 4], ['archer', 7, 6], ['archer', 9, 6, 0, 'guard'], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 7, 5], ['chariot', 7, 8], ['chariot', 8, 1], ['spear', 9, 3, 0, 'guard']],
  size: [7, 9], spots: [[1, 5], [2, 4], [2, 5], [2, 6], [1, 3], [1, 7], [2, 7]], choose: 'mardukSharUsur aqarBel kudurruUruk nabuUshabshi balasiA uradNanaya sinTabni nabuAhheEriba adadShum shaNabushu',
  win: 'teumman teummanSon',
  bonus: 16,
  turns: [
    [1, [], B(null, '테움만은 울라이강을 등지고 진을 쳤다. 아시리아 군사들은 이슈타르가 앞장선다는 꿈 이야기를 믿고 나아갔다.'), G('테움만이 강을 등졌다. 밀어붙이면 물러설 곳이 없다. 언덕 양옆으로 갈라져 강 쪽으로 몰아라.')],
    [4, [come('chariot-1', 'chariot-2')], R('ituni', '……활이 다 무슨 소용이냐. (허리의 쇠칼을 뽑아 제 활을 끊는다)')],
    [6, [startle('elam')], R(null, '화살을 맞은 테움만의 사위가 아시리아 병사에게 소리쳤다. “와서 내 목을 베어 너의 왕에게 가져가라. 그러면 자비를 베풀 것이다.”')],
    [8, [weaken(0.84, 'teumman', 'teummanSon')], R('teumman', '수레가 부서졌다. 아들아, 활을 쏘아라!'), R(null, '맏아들이 다친 아버지의 손을 잡고 숲으로 달아났다.')],
  ],
});

// 물 가운데 있는 감불루의 요새
export const shapiBel = fight('물속의 샤피벨', 'babylon', `
  ..frrrrrrrr..
  ...rrccccrrf.
  ...rccccccr..
  ..frc....crr.
  .............
  .............
  ..frc....crr.
  ...rccccccr..
  ...rrccccrrf.
  ..frrrrrrrr..`, {
  them: '감불루',
  me: [['ashurbanipal', 0, 4], ['mardukSharUsur', 1, 5]],
  foe: [['dunanu', 8, 4, 6, 'hold'], ['samgunu', 7, 5, 4, 'guard'], ['spear', 4, 4, 0, 'guard'], ['spear', 4, 5, 0, 'guard'], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 6, 0, 'guard'], ['infantry', 3, 4], ['infantry', 3, 5], ['archer', 7, 3, 0, 'guard'], ['infantry', 7, 4, 0, 'guard'], ['cavalry', 11, 4], ['cavalry', 11, 5]],
  size: [6, 8], spots: [[1, 4], [0, 5], [1, 3], [1, 6], [2, 4], [2, 5], [0, 3]], choose: 'kudurruUruk nabuUshabshi aqarBel nabuSharUsur sinTabni balasiA uradNanaya nabuAhheEriba adadShum shaNabushu',
  win: 'dunanu samgunu',
  turns: [
    [1, [], R(null, '엘람을 친 군대는 쉬지도 않고 감불루로 돌아섰다. 물 가운데 있는 샤피벨을 에워싸고 나가는 길을 막았다.'), G('길은 둑 하나뿐이다. 앞사람이 지치면 뒷사람과 바꿔라. 좁은 길에서는 힘을 아끼는 쪽이 이긴다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('dunanu', '갈대와 물이 우리 성벽이다. 아시리아의 수레는 여기 못 들어온다!')],
    [7, [startle('babylon'), weaken(0.84, 'dunanu', 'samgunu')], R(null, '두나누는 두려움에 질려 활을 꺾었다. 귀족들은 왕의 심부름꾼 앞에 나와 살려 달라고 빌었다.')],
  ],
});

// 형을 도우러 온 엘람의 군대. 싸움터 이름은 다른 원통과 바빌로니아 연대기에 전하는 이름을 떠올려 지었다.
export const undashiRevenge = fight('운다시의 복수', 'elam', `
  f.....rr....f
  ......rr.....
  ..f...rr..f..
  .............
  .............
  ..f.......f..
  ......rr.....
  ......rr.....
  f.....rr....f`, {
  them: '엘람',
  me: [['ashurbanipal', 1, 4], ['belIbni', 2, 3]],
  foe: [['undashi', 11, 4, 6, 'hold'], ['attametu', 10, 3, 4, 'guard'], ['neshu', 9, 5, 3], ['nabuBelShumate', 9, 2, 2], ['archer', 9, 4], ['archer', 10, 5, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 4], ['spear', 8, 5], ['chariot', 9, 7], ['cavalry', 9, 1]],
  size: [6, 8], spots: [[1, 3], [2, 4], [1, 5], [2, 5], [3, 4], [3, 3], [0, 4]], choose: 'aqarBel nabuUshabshi mardukSharUsur nabuSharUsur kudurruUruk sinTabni balasiA uradNanaya nabuAhheEriba adadShum',
  win: 'undashi neshu',
  turns: [
    [1, [], B(null, '엘람의 움마니가시는 샤마시슈무킨의 선물을 받고 군대를 보냈다. 그리고 테움만의 아들에게 말했다. “가서 네 아버지의 원수를 갚아라.”'), G('내 손으로 왕좌에 앉힌 움마니가시가 등을 돌렸다. 도랑의 다리목을 먼저 차지하자.')],
    [4, [come('chariot-1', 'cavalry-1')], X('undashi', '아버지의 머리가 니네베 성문에 걸렸다. 오늘은 내가 그 값을 받겠다!')],
    [7, [startle('elam'), weaken(0.84, 'undashi', 'neshu')], B(null, '엘람의 활잡이 대장 아타메투가 쓰러졌다. 형을 도우러 온 군대는 흩어졌다.')],
  ],
});

// 기원전 650년 여름부터 두 해를 끈 포위
export const babylonGate = fight('바빌론의 닫힌 문', 'babylon', `
  ....rccccc.cc
  ....rc......c
  .f..rc......c
  ....rc......c
  ............c
  ............c
  ....rc......c
  .f..rc......c
  ....rc......c
  ....rccccc.cc`, {
  me: [['ashurbanipal', 1, 5], ['belIbni', 2, 4]],
  foe: [['babylonCaptain', 10, 4, 6, 'hold'], ['nabuBelShumate', 7, 6, 4], ['spear', 5, 4, 0, 'guard'], ['spear', 5, 5, 0, 'guard'], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 6, 0, 'guard'], ['infantry', 3, 4], ['infantry', 3, 5], ['archer', 8, 4, 0, 'guard'], ['infantry', 7, 3], ['chariot', 9, 5], ['spear', 9, 4, 0, 'guard']],
  size: [7, 9], spots: [[1, 4], [2, 5], [1, 3], [1, 6], [0, 5], [0, 4], [2, 6]], choose: 'aqarBel mardukSharUsur kudurruUruk nabuUshabshi sinTabni nabuSharUsur balasiA uradNanaya nabuAhheEriba adadShum mushezib',
  win: 'babylonCaptain nabuBelShumate',
  turns: [
    [1, [], A(null, '아시리아 군대는 시파르와 바빌론, 보르시파, 쿠타에 형과 그의 군사들을 가두고 나올 길을 막았다.'), G('……이 문 안에 형이 있다. 성문 앞에 나온 자들부터 물리치고, 다리를 건너 한 걸음씩 들어가라.')],
    [4, [come('infantry-3', 'chariot-1')], X('babylonCaptain', '바빌론은 신들의 도시다. 동생의 군대에게 문을 열어 주지 마라!')],
    [7, [startle('babylon')], A(null, '성안에 굶주림이 덮쳤다. 사람들은 가죽끈을 씹었다. 병까지 돌아 거리에 쓰러진 사람을 치울 수도 없었다.')],
    [9, [weaken(0.82, 'babylonCaptain', 'nabuBelShumate')], X('nabuBelShumate', '여기는 끝났다. 엘람으로 가는 길이 아직 열려 있다!')],
  ],
});
