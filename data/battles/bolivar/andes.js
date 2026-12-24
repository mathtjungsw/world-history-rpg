import { G, P, X, come, fight, startle, weaken } from './kit.js';

// 1819년 7월과 8월. 안데스를 넘은 군대가 보고타로 가는 길을 연다.

// 산을 막 내려온 군대가 다리에서 부딪친다.
export const gameza = fight('가메사의 다리', `
  mmm..rr..mm.mm
  mm...rr...m..m
  m..f..rr.....m
  ......rr..f...
  .......c......
  .......c......
  ......rr..f...
  m..f..rr.....m
  mm...rr...m..m
  mmm..rr..mm.mm`, {
  me: [['bolivar', 1, 5], ['santander', 3, 5]],
  foe: [['barreiro', 12, 5, 6, 'guard'], ['musket', 8, 4, 0, 'guard'], ['musket', 8, 6, 0, 'guard'], ['infantry', 9, 5, 0, 'guard'], ['infantry', 10, 3], ['infantry', 10, 7], ['cavalry', 11, 6], ['cannon', 12, 4, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 6], [3, 4], [3, 6]], choose: 'anzoategui cordova palacios soublette lara paris briceno rondon',
  win: 'barreiro', bonus: 13,
  turns: [
    [1, [], P(null, '1819년 7월 11일. 산을 내려온 지 닷새. 말은 한 필도 살아남지 못했고 총은 녹슬어 있었다. 그런데도 볼리바르는 가메사의 다리를 치게 했다.'), G('santander')('바레이로의 지원군이 오기 전에 치셔야 합니다. 다리 위의 두 칸이 물을 건너는 지름길입니다.')],
    [5, [come('infantry-2', 'infantry-3', 'cavalry-1')], X('barreiro', '저 누더기들이 피스바를 넘어왔다고? 그 길은 염소도 가지 않는다!')],
    [8, [weaken(0.86, 'barreiro'), startle('spain')], P(null, '다리는 빼앗았으나 바레이로는 더 높은 토파가로 물러났다. 산탄데르가 가볍게 다쳤다. 볼리바르는 이곳을 두고 옆으로 돌기로 했다.')],
  ],
});

// 바르가스 늪. 론돈의 창기병과 룩의 영국군
export const vargas = fight('바르가스 늪의 창기병', `
  mm...m..mm..mm
  m.........f..m
  ..m..f........
  .........m....
  ....r.........
  ...rr.....f...
  ..rrr.........
  ..rrrr....m...
  .rrrrrr.....f.
  rrrrrrrr..f..m`, {
  me: [['bolivar', 2, 4], ['rondon', 1, 3], ['rook', 4, 3]],
  foe: [['barreiro', 12, 5, 7, 'guard'], ['infantry', 7, 2, 0, 'advance'], ['infantry', 8, 1], ['musket', 8, 3], ['infantry', 8, 5], ['infantry', 9, 6], ['cavalry', 9, 4], ['cavalry', 10, 6], ['cavalry', 11, 3], ['musket', 10, 5, 0, 'guard']],
  size: [7, 8], spots: [[3, 4], [3, 3], [1, 4], [2, 3], [3, 2]], choose: 'infante anzoategui santander palacios foley cordova olearyD soublette paris lara',
  win: 'barreiro', bonus: 14,
  turns: [
    [1, [], P(null, '1819년 7월 25일. 오른쪽은 늪이고 왼쪽 언덕은 적에게 빼앗겼다. 산탄데르가 언덕에서 밀려났고 가운데의 두 부대도 무너졌다.'), G('rook')('저 언덕은 우리 영국인에게 맡기시오. 사흘 전에야 닿았으니 오늘은 앞에 서야지. 아주 좋은 날씨 아니오!')],
    [4, [come('infantry-3', 'infantry-4', 'cavalry-1', 'cavalry-2')], P(null, '룩의 부대가 총검으로 언덕을 되찾았다. 그러나 가운데로 왕당파의 기병이 밀려들었다. 볼리바르가 창기병을 이끄는 론돈을 돌아보았다.'), P('bolivar', '대령, 조국을 구하시오!')],
    [6, [startle('spain')], X('rondon', '론돈은 아직 싸우지도 않았습니다. 용감한 자는 나를 따르라!')],
    [9, [weaken(0.84, 'barreiro', 'cavalry-1', 'cavalry-2', 'cavalry-3')], P(null, '안장도 없는 말에 탄 창기병이 왕당파의 기병을 되밀었고, 보병이 그 뒤를 따랐다. 밤이 되어서야 싸움이 멎었다.')],
  ],
});

// 보야카 다리
export const boyaca = fight('보야카의 다리', `
  mm...f...rr.f.m
  m........rr....
  ...f....rr.....
  .......rr...f..
  .......cc......
  ......rr.......
  ..f...rr.....f.
  .....rr........
  m....rr...f....
  mm..rr......f.m`, {
  me: [['bolivar', 1, 4], ['santander', 3, 5], ['anzoategui', 2, 7]],
  foe: [['barreiro', 13, 7, 7, 'guard'], ['jimenezF', 9, 4, 6, 'guard'], ['musket', 9, 5, 0, 'guard'], ['infantry', 9, 3], ['infantry', 10, 5], ['infantry', 11, 6], ['infantry', 11, 8], ['cavalry', 12, 5], ['musket', 12, 8], ['cannon', 12, 7, 0, 'hold'], ['cannon', 13, 6, 0, 'hold']],
  size: [8, 9], spots: [[2, 4], [2, 5], [3, 4], [1, 5], [3, 7], [2, 8]], choose: 'rondon palacios foley cordova olearyD soublette infante lara paris',
  win: 'barreiro jimenezF', bonus: 14,
  turns: [
    [1, [], P(null, '1819년 8월 7일 오후 두 시. 보고타로 달아나던 바레이로의 앞선 부대가 보야카 다리에 닿았을 때 볼리바르의 군대가 나타났다. 왕당파는 다리 앞뒤로 둘로 갈렸다.'), G('santander')('다리는 제가 맡겠습니다. 건너편의 본대는 안소아테기 장군이 옆으로 돌아 치실 겁니다.')],
    [5, [come('infantry-2', 'infantry-3', 'cavalry-1')], X('barreiro', '정찰병 몇 명이라더니… 저 뒤의 먼지는 다 무엇이냐!')],
    [8, [weaken(0.85, 'barreiro', 'jimenezF'), startle('spain')], P(null, '산탄데르가 다리를 빼앗고, 안소아테기가 오른쪽에서 기병을 흩뜨렸다. 바레이로와 히메네스, 그리고 천육백 명이 사로잡혔다. 공화국 군대는 열세 명을 잃었다고 적었다.')],
  ],
});
