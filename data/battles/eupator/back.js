import { A, EAST, G, L, P, RETURN, X, come, fight, startle, weaken } from './kit.js';
// 기원전 68~67년. 두 왕의 강, 예순다섯의 돌격, 바람에 끊긴 다리, 진흙 도랑
export const arsan = fight('화살을 뒤로 쏘는 강', 'rome', `
  .m...........m.
  ....f.....f....
  ...............
  .f...........f.
  dddrrdddddrrddd
  ...............
  .f...........f.
  ...............
  ...............
  ff...........ff
  m.............m`, {
  build: 'timber', name: '루쿨루스',
  me: [['eupator', 7, 8], ['tigranesEU', 5, 8]],
  foe: [['lucullusEU', 7, 1, 2, 'guard'], ['sextiliusEU', 4, 3, 1], ['infantry', 6, 3], ['infantry', 9, 3], ['spear', 10, 3], ['cavalry', 2, 2], ['cavalry', 12, 2], ['archer', 8, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: EAST,
  win: { hold: 7 },
  turns: [
    [1, [], P(null, '기원전 68년 9월, 루쿨루스가 아르메니아의 옛 수도로 나아가자 두 왕은 아르사니아스강에서 막아섰다. 로마군은 열두 줄로 강을 건너기 시작했다.'), X('tigranesEU', '장인어른, 제 계획대로라면 지금쯤 이겼어야 합니다.'), G('사위야. 네 계획은 늘 “지금쯤”이 문제야.')],
    [3, [come('sextiliusEU', 'cavalry-1')], X('sextiliusEU', '물이 차다! 화내면서 건너라! 화내면 안 춥다!')],
    [5, [come('infantry-1', 'cavalry-2')], L(null, '왕은 로마군의 뒤를 돌아 치려 했지만 둘째 줄이 달려와 막았다. 로마군이 이겼다. 그러나 얼마 못 가 눈과 얼음이 그들을 돌려세웠다.'), G('졌다. 그런데 하늘 봐라. 아르메니아의 겨울은 우리 편이야. 말을 돌려라.')],
  ],
});
export const lykos = fight('돌아온 할아버지', 'rome', `
  .f...........f.
  ....f.....f....
  ...............
  f.............f
  ...............
  .f...f...f...f.
  ...............
  ...............
  .f...........f.
  ...............
  f.............f`, {
  build: 'timber',
  me: [['eupator', 7, 8], ['bituitosEU', 5, 8]],
  foe: [['hadrianusEU', 7, 1, 2, 'guard'], ['sornaEU', 4, 3, 1], ['infantry', 6, 3], ['infantry', 9, 3], ['spear', 10, 3], ['cavalry', 12, 2], ['spear', 3, 2], ['archer', 8, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: RETURN,
  names: { spear: '그날 자유를 얻은 사람들' },
  win: 'hadrianusEU sornaEU',
  turns: [
    [1, [], L(null, '기원전 68년 가을, 왕은 팔천 명을 데리고 폰토스로 돌아왔다. 온 마을이 일어났고, 로마군의 트라키아 기병들은 예전 주인을 알아보고 옆으로 건너왔다.'), X('bituitosEU', '폐하, 내리시지요. 벌써 예순이 넘으셨습니다.'), G('말이 나이를 물어보디? 안 물어보던데.')],
    [3, [come('sornaEU', 'cavalry-1')], X('sornaEU', '저 노인은 누구… 설마 왕? 죽었다며!')],
    [5, [startle('rome'), weaken(0.82, 'hadrianusEU', 'sornaEU')], A(null, '이틀째 싸움에서 왕은 무릎에 돌을 맞고 눈 밑에 화살을 맞았다. 사람들이 왕을 급히 데리고 나갔고, 로마군은 카비라의 성벽 뒤로 물러났다.'), G('눈은 보여. 무릎은… 무릎은 내일 물어보자.')],
  ],
});
export const komana = fight('바람이 말린 싸움', 'rome', `
  .f...........f.
  ...............
  ...f.......f...
  ...............
  dddBddddddddddd
  dddBddddddddddd
  ...............
  .f....f.f....f.
  ...............
  ...............
  f.............f`, {
  build: 'timber',
  me: [['eupator', 7, 8], ['taxilesEU', 5, 8]],
  foe: [['triariusEU', 7, 1, 2, 'guard'], ['tentEU', 5, 3, 1], ['infantry', 4, 6], ['infantry', 9, 6], ['spear', 4, 2], ['cavalry', 11, 6], ['archer', 6, 2], ['archer', 8, 3]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: RETURN,
  win: 'triariusEU tentEU',
  turns: [
    [1, [], L(null, '새로 온 로마 장군 트리아리우스는 먼 길을 걸어 코마나의 두 다리 앞에 닿았다. 왕은 다리 하나를 건너 지친 군대에 곧장 달려들었다.'), X('taxilesEU', '저쪽 다리로 뒤따르는 부대가 오고 있습니다. 바람이 좀 셉니다.'), G('좀? 방금 내 모자가 이리스강을 건넜어.')],
    [3, [come('tentEU', 'infantry-1')], X('tentEU', '천막이… 천막이 난다! 저 안에 내 저녁이 있다!')],
    [5, [startle('rome'), weaken(0.82, 'triariusEU', 'tentEU')], A(null, '사람의 기억에 없던 큰 바람이 불었다. 두 진영의 천막이 찢기고 짐승이 휩쓸려 갔다. 양쪽 모두 물러났다.'), X(null,'전령  “다리가 끊어졌습니다. 저편 병사들이 이쪽을 보고만 있습니다!”'), G('줄을 길게 늘여라. 물에 빠진 사람부터 끌어 올려!')],
  ],
});
export const zela = fight('진흙 도랑', 'rome', `
  .m...........m.
  m...f.....f...m
  ...............
  ...............
  .f...........f.
  rrr.rrrrrrr.rrr
  ...............
  ...............
  .f...........f.
  ...............
  mm...........mm`, {
  build: 'timber',
  me: [['eupator', 7, 8], ['bituitosEU', 5, 8]],
  foe: [['triariusEU', 7, 1, 2, 'guard'], ['centurionEU', 5, 3, 1], ['infantry', 6, 3], ['infantry', 9, 3], ['spear', 10, 3], ['cavalry', 12, 2], ['cavalry', 2, 2], ['archer', 8, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: RETURN,
  win: 'triariusEU centurionEU',
  turns: [
    [1, [], A(null, '기원전 67년, 루쿨루스가 온다는 소식에 트리아리우스는 공을 먼저 세우려 했다. 그는 밤에 산길을 걸어와 젤라 가까운 왕의 앞줄을 쳤다.'), X('bituitosEU', '밤길에 돌부리가 많던데, 저 사람들은 어떻게 왔을까요.'), G('무릎으로 왔겠지. 앞을 밀어라. 뒤에 진흙 도랑이 있다.')],
    [3, [come('centurionEU', 'cavalry-1')], X('centurionEU', '(왕의 병사들 사이에서) 아, 저도 이쪽입니다. 신경 쓰지 마세요.')],
    [5, [startle('rome'), weaken(0.82, 'triariusEU', 'centurionEU')], A(null, '왕이 맞은편을 뚫자 로마 보병이 진흙 도랑에 빠졌다. 그런데 왕의 곁에서 함께 달리던 백인대장이 칼로 왕의 허벅지를 찔렀다.'), G('저 병사… 우리 말을 너무 잘하더라. 내가… 물어봤어야 했는데.')],
  ],
});
