import { G, Q, S, SOUTH, W, X, Z, by, come, fight, startle, weaken } from './kit.js';

// 기원전 280년. 조나라의 광랑성.
export const guanglangHill = fight('산 위의 광랑성', 'zhaoguo', `
  mmmmm...mmmmm
  mmm.......mmm
  mm....f...ccc
  m.........c.c
  ............c
  ............c
  m.........c.c
  mm....f...ccc
  mmm.......mmm
  mmmmm...mmmmm`, {
  me: [['baiqi', 1, 5]],
  foe: [['guanglangKeeper', 11, 4, 5, 'hold'], ['horsearcher', 7, 3], ['horsearcher', 7, 6], ['cavalry', 8, 4], ['spear', 9, 5, 0, 'guard'], ['spear', 9, 4, 0, 'guard'], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 6, 0, 'hold'], ['infantry', 8, 7]],
  size: [6, 8], spots: [[1, 4], [2, 4], [2, 5], [2, 3], [2, 6], [3, 4], [3, 5]], choose: SOUTH,
  win: 'guanglangKeeper', bonus: 10,
  turns: [
    [1, [], S(null, '다섯 해 뒤 백기는 조나라를 쳐서 광랑성을 빼앗았다.'), G('조나라 기병은 말 위에서 활을 쏜다. 쫓아가지 마라. 쇠뇌를 세워 두고 오게 하여라.')],
    [4, [come('infantry-1')], X('guanglangKeeper', '선왕께서 오랑캐 옷을 입혀 기르신 기병이다. 수레나 끄는 진나라가 따라올 수 있을 것 같으냐!')],
    [7, [startle('zhaoguo'), weaken(0.86, 'guanglangKeeper')], X('baiqi', '산 아래 상당이 다 내려다보이는군. …이 고개 이름이 무엇이라 했지? 장평이라고?')],
  ],
});

// 기원전 279년. 다리를 끊고 배를 불살랐다.
export const dengTown = fight('돌아갈 배를 불사르고', 'chuguo', `
  rrr..........
  rrr....f..ccc
  .rr.......c.c
  .rr.........c
  ..r.........c
  ..........c.c
  .rr.......ccc
  .rr....f.....
  rrr..........
  rrr........ff`, {
  me: [['baiqi', 3, 4]],
  foe: [['dengKeeper', 11, 3, 5, 'hold'], ['spear', 8, 3], ['spear', 8, 5], ['infantry', 8, 2], ['infantry', 9, 7], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['chariot', 7, 8], ['chariot', 9, 0], ['infantry', 10, 4, 0, 'guard']],
  size: [6, 8], spots: [[3, 3], [4, 3], [4, 4], [4, 5], [3, 5], [3, 2], [3, 6]], choose: SOUTH,
  win: 'dengKeeper',
  turns: [
    [1, [], Z('baiqi', '다리를 끊고 배를 불살라 군사의 마음을 하나로 모았고, 들에서 양식을 거두어 군대를 먹였다.'), G('배가 타는 것을 보았으면 이제 뒤는 잊어라. 돌아가는 길은 저 성 안에 있다.')],
    [4, [come('chariot-1', 'chariot-2')], X('dengKeeper', '제 손으로 제 배를 태웠다고? 미친 놈이 아니면… 큰일 난 것이다.')],
    [7, [startle('chuguo'), weaken(0.86, 'dengKeeper')], Z('baiqi', '진나라 군사는 군대를 집으로, 장수를 부모로 여겼다. 초나라 군사는 제 땅에서 싸우니 저마다 제 집을 돌아보았다.')],
  ],
});

// 언성을 치려고 서쪽 산의 물을 끌어왔다. 물길을 파는 군사를 지킨다.
export const longCanal = fight('백 리 물길을 지켜라', 'chuguo', `
  mm...........
  mmr.........f
  m.r..........
  ..rrrrr......
  ......r......
  ......rrr....
  ........r....
  f............
  ff.........ff
  mmm.......fff`, {
  me: [['baiqi', 4, 5]],
  foe: [['canalRaider', 12, 5, 5, 'hold'], ['infantry', 11, 2], ['infantry', 11, 7], ['spear', 11, 4], ['spear', 11, 6], ['cavalry', 10, 1], ['chariot', 10, 8], ['archer', 12, 3], ['archer', 12, 7], ['cavalry', 12, 2, 0, 'hold']],
  size: [6, 8], spots: [[3, 4], [4, 4], [5, 5], [5, 6], [4, 6], [3, 6], [5, 4]], choose: SOUTH,
  win: { hold: 8 },
  turns: [
    [1, [], W(null, '백기는 초나라를 칠 때 서쪽 산의 긴 골짜기 물을 끌어왔다. 둑은 성에서 백여 리 떨어져 있었다.'), G('저 삽 든 사람들이 오늘의 주장이다. 물이 성벽에 닿을 때까지 한 사람도 건드리지 못하게 하라.')],
    [4, [come('cavalry-2')], X('canalRaider', '도랑이나 파러 온 군대인 줄 알았더니… 저 물머리가 어디로 가는지 보아라. 막아라, 당장!')],
    [7, [weaken(0.88, 'canalRaider')], X('baiqi', '물이 왔다. …물은 군사와 백성을 가리지 않는다는 것을, 나는 알고 있었다.')],
  ],
});

// 언성. 물에 동북쪽 귀퉁이가 무너졌다.
export const yanWater = fight('물에 무너진 언성', 'chuguo', `
  ..rrrrrrrrr..
  ..rccccccc...
  ..rc.....c...
  ...c.....c...
  .............
  .............
  ...c.....c...
  ..rc.....cr..
  ..rccccccrr..
  ..rrrrrrrrr..`, {
  me: [['baiqi', 1, 4]],
  foe: [['yanKeeper', 8, 5, 6, 'hold'], ['spear', 5, 4, 0, 'guard'], ['spear', 5, 5, 0, 'guard'], ['archer', 4, 3, 0, 'hold'], ['archer', 4, 6, 0, 'hold'], ['infantry', 6, 2], ['infantry', 6, 7], ['archer', 7, 3, 0, 'hold'], ['chariot', 11, 5], ['infantry', 11, 3]],
  size: [6, 8], spots: [[1, 3], [2, 4], [2, 5], [1, 5], [1, 6], [0, 4], [0, 5]], choose: SOUTH,
  win: 'yanKeeper',
  turns: [
    [1, [], W(null, '물은 성 서쪽에서 들어와 동쪽으로 흘렀고, 성의 동북쪽 귀퉁이가 무너졌다.'), G('성벽이 물러졌다. 남은 군사가 다시 줄을 서기 전에 끝낸다. 오래 끌수록 더 많이 죽는다.')],
    [4, [come('chariot-1')], X('yanKeeper', '창을 든 자만 치지 못하고, 물로 아이까지 떠내려 보내느냐!')],
    [7, [startle('chuguo'), weaken(0.85, 'yanKeeper')], W(null, '백성이 물을 따라 떠내려가 성 동쪽에서 죽은 사람이 수십만이었다. 성 동쪽에 모두 썩는 냄새가 나서 그 못을 냄새나는 못이라 불렀다.'), X('baiqi', '…수를 묻지 않겠다.')],
  ],
});

// 기원전 278년. 초나라의 서울 영.
export const yingGate = fight('초나라의 서울', 'chuguo', `
  ff....rr..ccccc
  f.....rr..c...c
  ......rr..c...c
  ..............c
  ..............c
  ..............c
  ......rr..c...c
  f.....rr..c...c
  ff....rr..ccccc
  fff...rr.......`, {
  me: [['baiqi', 2, 4]],
  foe: [['yingKeeper', 13, 4, 6, 'hold'], ['chariot', 9, 3], ['chariot', 9, 5], ['spear', 10, 3, 0, 'guard'], ['spear', 10, 5, 0, 'guard'], ['infantry', 9, 4], ['archer', 11, 2, 0, 'hold'], ['archer', 11, 6, 0, 'hold'], ['infantry', 9, 8], ['cavalry', 9, 1], ['infantry', 12, 4, 0, 'guard']],
  size: [6, 8], spots: [[2, 3], [3, 3], [3, 4], [3, 5], [2, 5], [1, 4], [4, 4]], choose: SOUTH,
  win: 'yingKeeper',
  turns: [
    [1, [], S(null, '이듬해 초나라를 쳐서 서울 영을 빼앗았다.'), Z('baiqi', '초나라 왕은 나라가 큰 것만 믿고 정사를 돌보지 않았다. 좋은 신하는 밀려나고, 성과 못은 손보지 않았으며, 지킬 준비도 없었다.')],
    [4, [come('infantry-2', 'cavalry-1')], X('yingKeeper', '왕께서는 동쪽 문으로 이미 나가셨다. 그래도 문은 문이다. 닫아라!')],
    [7, [startle('chuguo'), weaken(0.86, 'yingKeeper')], S(null, '초나라 왕은 영을 버리고 동쪽으로 달아나 진(陳)으로 옮겼다. 진나라는 영을 남군으로 삼았다.')],
  ],
});

// 이릉. 초나라 선왕들의 무덤을 불태웠다.
export const yilingFire = fight('이릉의 불', 'chuguo', `
  mmm..f..mmmmm
  mm.......mmmm
  m....f....ccc
  ..........c.c
  ............c
  ............c
  ..........c.c
  m....f....ccc
  rrr.......mmm
  rrrrrr...mmmm`, {
  theme: 'night',
  me: [['baiqi', 1, 4]],
  foe: [['yilingKeeper', 11, 5, 5, 'hold'], ['spear', 8, 4, 0, 'guard'], ['spear', 8, 5, 0, 'guard'], ['infantry', 7, 2], ['infantry', 7, 7], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 11, 4, 0, 'guard'], ['chariot', 7, 4]],
  names: { infantry: '무덤을 지키는 군사' },
  size: [6, 8], spots: [[1, 3], [2, 3], [2, 4], [2, 5], [1, 5], [0, 4], [3, 4]], choose: SOUTH,
  win: 'yilingKeeper', bonus: 9,
  turns: [
    [1, [], S(null, '이릉을 불태우고 마침내 동쪽으로 경릉에 이르렀다.'), X('yilingKeeper', '여기에는 싸울 군대도, 빼앗을 양식도 없다. 옛 왕들이 주무실 뿐이다. 돌아가라!')],
    [4, [come('infantry-1', 'infantry-2')], G('왕이 돌아올 까닭을 없애려는 것이다. 무덤이 남아 있으면 저들은 몇 번이고 다시 온다.')],
    [7, [startle('chuguo'), weaken(0.86, 'yilingKeeper')], X('baiqi', '불을 놓으라 한 것은 나다. 뒷날 누가 욕하거든 내 이름을 대라.')],
  ],
});

// 경릉까지 쫓았다.
export const jinglingMarsh = fight('경릉의 늪', 'chuguo', `
  ..rr.....ff..
  ..r.......f..
  .....rr......
  .....rrr.....
  ..f...rr.....
  .............
  ..........rr.
  ....ff...rrr.
  .....f...rr..
  rr...........`, {
  theme: 'fog',
  me: [['baiqi', 1, 5]],
  foe: [['jinglingRear', 11, 5, 6, 'hold'], ['chariot', 9, 5], ['chariot', 8, 2], ['infantry', 8, 6], ['infantry', 8, 5], ['spear', 10, 4, 0, 'guard'], ['spear', 10, 5, 0, 'guard'], ['archer', 11, 4, 0, 'guard'], ['archer', 12, 6, 0, 'hold'], ['cavalry', 11, 1, 0]],
  size: [6, 8], spots: [[1, 4], [0, 4], [0, 5], [2, 5], [1, 6], [2, 6], [1, 3]], choose: SOUTH,
  win: 'jinglingRear',
  turns: [
    [1, [], Z(null, '동쪽으로 경릉에 이르니, 초나라 사람들이 두려워 떨며 동쪽으로 옮겨 가고 감히 서쪽을 보지 못했다.'), G('안개가 짙다. 앞사람의 등을 놓치지 마라. 수레는 마른 땅으로만 다닌다.')],
    [4, [come('cavalry-1')], X('jinglingRear', '왕의 수레가 늪을 다 건널 때까지다. 그때까지만 여기 서 있으면 된다!')],
    [7, [startle('chuguo'), weaken(0.86, 'jinglingRear')], X('baiqi', '여기까지다. 더 가면 우리 양식이 먼저 떨어진다. …저 후군의 장수는 제 일을 다 했구나.')],
  ],
});

// 무와 검중. 열전은 무안군 백기가 평정했다고, 진본기는 이듬해 촉의 태수 약이 했다고 적었다.
export const wuGorge = fight('무와 검중의 골짜기', 'chuguo', `
  mmmmmm..mmmmm
  mmm......mmmm
  mm..rr....mmm
  ...rrr.......
  ...rr.....c..
  ..........c..
  ...rr........
  mm..rr....mmm
  mmm..r...mmmm
  mmmmmm..mmmmm`, {
  me: [['baiqi', 1, 4], ['zhangruo', 1, 6]],
  foe: [['wuChief', 11, 4, 6, 'hold'], ['infantry', 7, 3], ['infantry', 7, 6], ['infantry', 8, 4], ['archer', 8, 1, 0, 'guard'], ['archer', 8, 8, 0, 'guard'], ['spear', 9, 5], ['archer', 10, 3, 0, 'hold'], ['spear', 10, 6, 0, 'guard']],
  size: [6, 8], spots: [[0, 4], [1, 5], [2, 5], [0, 6], [2, 4], [0, 3], [2, 6]], choose: SOUTH,
  win: 'wuChief',
  turns: [
    [1, [], S(null, '무안군은 초나라를 빼앗은 김에 무와 검중군을 평정했다.'), Q(null, '소양왕 삼십년, 촉의 태수 약이 초나라를 쳐서 무군과 강남을 빼앗아 검중군으로 삼았다.')],
    [4, [come('spear-1')], X('wuChief', '이 골짜기는 초나라 것도 아니고 진나라 것도 아니다. 바위 것이다!'), by('zhangruo')('촉에서 내려오는 길은 제가 압니다. 바위 것이라면 바위 위로 가면 되지요.')],
    [7, [startle('chuguo'), weaken(0.86, 'wuChief')], X('baiqi', '이 공은 그대의 것으로 적어 올리시오. 나는 이미 받을 만큼 받았소.')],
  ],
});
