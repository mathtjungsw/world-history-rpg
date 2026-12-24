import { B, C, E, G, H, X, come, fight, startle, weaken } from './kit.js';

// 기원전 540년대부터 530년까지. 동쪽의 사카, 바빌론, 그리고 마사게타이. 사카와의 전쟁은 크테시아스가 전하고, 때는 헤로도토스를 따라 사르디스 뒤에 두었다.

// 붙잡힌 임금을 찾으러 온 왕비 스파레트라. 키루스가 진 싸움
export const sparethraHost = fight('스파레트라의 오십만', 'saka', `
  ff.....f...f..
  f.............
  ....f.........
  .........f....
  ..............
  ..f...........
  .......f...f..
  ..............
  f...f.........
  ff.......f...f`, {
  me: [['cyrus', 3, 4], ['hystaspes', 4, 5]],
  foe: [['sparethra', 11, 4, 3, 'guard'], ['sakaArcher', 9, 2, 2], ['sakaRider', 9, 7, 2], ['horsearcher', 8, 4], ['horsearcher', 10, 6], ['horsearcher', 11, 2, 0, 'hold'], ['cavalry', 10, 8], ['cavalry', 12, 5, 0, 'hold'], ['infantry', 9, 5]],
  size: [6, 7], spots: [[2, 3], [4, 3], [2, 6], [4, 7], [1, 4]], choose: 'croesus harpagos mazares hyroiades spaco tabalos oebaras artabazos chrysantas',
  win: { hold: 10 },
  victory: { title: '해가 질 때까지 버텼다', verb: '버팀', report: '포로를 바꾸자는 말이 올 때까지 버팀' },
  turns: [
    [1, [], C(null, '키루스가 사카와 싸워 임금 아모르게스를 붙잡았다. 그러자 왕비 스파레트라가 남자 삼십만, 여자 이십만을 모아 달려왔다.'), X('sparethra', '내 남편을 돌려주시오. 아니면 내가 직접 데리러 가겠소.'), G('끝이 보이지 않는 군대다. 이기려 하지 말고, 숲을 끼고 열 턴을 버텨라.')],
    [3, [come('horsearcher-3')], X('hystaspes', '활을 쏘는 사람 절반이 여자입니다. 그런데 우리보다 잘 쏩니다!')],
    [5, [come('sparethra', 'cavalry-2')], C(null, '스파레트라는 이 싸움에서 키루스를 이겼고, 이름난 페르시아 사람들을 붙잡았다.')],
    [8, [startle('saka')], X('cyrus', '깃발을 내려라. 저 왕비는 땅이 아니라 사람을 찾으러 왔다. 그렇다면 말이 통한다.')],
  ],
});

// 티그리스 강가의 오피스. 바빌로니아 군대와의 큰 싸움
export const opisBank = fight('티그리스 강가의 오피스', 'babylon', `
  f.....rr....f.
  ......rr......
  ..f...........
  ......rr.cccc.
  ......rr.cccc.
  ......rr.cccc.
  ..........c...
  ..f...........
  ......rr......
  ff....rr...f..`, {
  theme: 'sand', build: 'levant',
  me: [['cyrus', 1, 4], ['gobryas', 2, 5]],
  foe: [['opisWarden', 10, 4, 3, 'hold'], ['babylonArcher', 9, 3, 2, 'guard'], ['babylonSeer', 11, 4, 1, 'hold'], ['chariot', 9, 2], ['chariot', 9, 7], ['spear', 8, 3, 1, 'guard'], ['spear', 8, 6, 1, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 10, 6]],
  size: [6, 8], spots: [[3, 3], [3, 5], [2, 2], [4, 7], [1, 6], [4, 2]], choose: 'harpagos amorges hystaspes croesus mazares gadatas eyeDoctor cambysesII hyroiades chrysantas',
  win: 'opisWarden',
  turns: [
    [1, [], B(null, '키루스가 티그리스 강가의 오피스에서 아카드의 군대와 싸웠다.'), E('gobryas', '왕이시여, 저는 저 나라의 왕자에게 외아들을 잃었습니다. 길을 안내하겠습니다.'), G('강을 건널 곳은 위아래 두 군데다. 전차는 여울목으로만 올 수 있으니 그 앞을 막아라.')],
    [3, [come('chariot-1', 'chariot-2')], X('babylonSeer', '별이 말합니다. 오늘은 나서지 말라고……. 어제도 그랬습니다만.')],
    [6, [come('infantry-1', 'spear-1')], B(null, '이 싸움에서 아카드 사람들이 무너졌고, 많은 이가 목숨을 잃고 재물을 빼앗겼다.')],
    [8, [weaken(0.88, 'opisWarden', 'babylonArcher')], X('cyrus', '여기까지다. 이 다음 성문은 칼을 넣고 지나가고 싶구나.')],
  ],
});

// 강물이 줄어든 유프라테스의 바닥. 잔치가 한창인 바빌론
export const riverBed = fight('강바닥으로 난 길', 'babylon', `
  ccc.rr.cccccc
  ccc.rr.cccccc
  ccc....cccccc
  .......cccccc
  ....f..cccccc
  ...........c.
  ccc....cccccc
  ccc.rr.cccccc
  ccc.rr.cccccc
  .......cccccc`, {
  theme: 'night', build: 'levant',
  me: [['cyrus', 3, 5], ['gobryas', 4, 6], ['gadatas', 3, 3]],
  foe: [['belshazzar', 11, 2, 3, 'hold'], ['palaceWarden', 9, 4, 3, 'guard'], ['babylonSeer', 11, 3, 1, 'hold'], ['spear', 7, 3, 1, 'guard'], ['spear', 7, 6, 1, 'guard'], ['archer', 8, 1, 0, 'guard'], ['archer', 8, 7, 0, 'guard'], ['infantry', 9, 6], ['infantry', 10, 5]],
  size: [6, 8], spots: [[5, 4], [5, 5], [4, 3], [3, 6], [3, 9]], choose: 'harpagos hyroiades hystaspes chrysantas eyeDoctor mazares croesus amorges cambysesII',
  win: 'belshazzar',
  turns: [
    [1, [], H(null, '키루스는 강물을 옛 호수로 돌렸다. 물이 넓적다리 가운데까지 줄자, 숨어 있던 군사들이 강바닥을 걸어 바빌론으로 들어갔다.'), E('cyrus', '벗들이여, 강이 우리에게 길을 비켜 주었다. 두려워 말고 들어가자.'), G('강바닥의 길은 가운데로 모인다. 등불이 켜진 궁전까지, 문지기를 밀어내며 한 칸씩 올라가라.')],
    [3, [startle('babylon')], H(null, '성이 하도 넓어서, 가장자리가 무너진 뒤에도 한가운데 사람들은 모르고 춤추며 잔치를 벌였다.')],
    [5, [come('infantry-1', 'infantry-2')], E(null, '고브리아스의 군사들은 술 취한 사람인 척 함께 노래를 부르며 궁전으로 갔다.'), X('palaceWarden', '노랫소리가 이상하다. 저 노래는 우리 노래가 아니야!')],
    [8, [weaken(0.88, 'belshazzar', 'palaceWarden')], B(null, '나보니도스 연대기에는 다르게 적혀 있다. “구티움의 총독과 키루스의 군대가 싸우지 않고 바빌론에 들어갔다.”')],
  ],
});

// 아락세스강 너머에 차려 놓은 잔치. 취해 잠든 마사게타이
export const feastTrap = fight('차려 놓은 잔치', 'massagetae', `
  f......f......
  .............f
  ...f......f...
  ..............
  ......ff......
  ..............
  ....f.........
  ...........f..
  f.............
  ff.....f.....f`, {
  theme: 'night',
  me: [['cyrus', 1, 4], ['harpagos', 2, 6]],
  foe: [['spargapises', 10, 4, 3, 'hold'], ['axeChief', 8, 5, 2, 'guard'], ['horsearcher', 9, 2, 0, 'hold'], ['horsearcher', 9, 7, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'], ['cavalry', 11, 2, 0, 'hold'], ['infantry', 8, 3, 0, 'guard'], ['infantry', 10, 5, 0, 'guard']],
  size: [6, 8], spots: [[2, 3], [3, 5], [1, 2], [3, 7], [1, 6], [3, 3]], choose: 'amorges hystaspes mazares cambysesII eyeDoctor gobryas hyroiades chrysantas tabalos gadatas',
  win: 'spargapises',
  bonus: 8,
  turns: [
    [1, [], H(null, '크로이소스의 꾀대로 고기와 술을 가득 차린 진영을 남겨 두고 강으로 물러났다. 마사게타이의 셋 가운데 하나가 와서 먹고 마시고 잠들었다.'), X('harpagos', '저 잔치 냄새를 맡으니…… 아닙니다. 저는 잔치라면 질색입니다.'), G('적은 술에 취해 잠들었다. 깨어나기 전에 단숨에 들이쳐라.')],
    [2, [startle('massagetae')], X('axeChief', '일어나라! 이 하얀 물이 아니라 붉은 물을 누가 먹자고 했어!')],
    [5, [come('axeChief', 'horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], X('spargapises', '어머니가…… 강 건너온 자들의 것은 먹지 말라고 하셨는데.')],
    [8, [weaken(0.88, 'spargapises')], H(null, '페르시아 군사들은 많은 이를 쓰러뜨리고 더 많은 이를 사로잡았다. 그 가운데 여왕의 아들 스파르가피세스가 있었다.')],
  ],
});

// 여왕 토미리스와의 마지막 싸움
export const tomyrisField = fight('토미리스의 벌판', 'massagetae', `
  ......f.......
  f............f
  ....f.........
  ..........f...
  ..............
  ...f..........
  ..............
  .....f....f...
  f.............
  ff......f....f`, {
  theme: 'sand',
  me: [['cyrus', 3, 4], ['harpagos', 2, 5]],
  foe: [['tomyris', 12, 4, 3, 'guard'], ['massaArcher', 10, 2, 3], ['axeChief', 9, 6, 2], ['sunPriest', 12, 5, 1, 'hold'], ['horsearcher', 9, 3], ['horsearcher', 10, 7], ['cavalry', 9, 1], ['cavalry', 9, 8], ['infantry', 8, 4], ['spear', 8, 5]],
  size: [6, 8], spots: [[4, 3], [4, 5], [2, 3], [2, 7], [4, 7], [1, 4]], choose: 'amorges mazares gobryas eyeDoctor hyroiades chrysantas tabalos gadatas artabazos',
  win: { hold: 12 },
  victory: { title: '화살이 모두 떨어졌다', verb: '버팀', report: '창이 부러질 때까지 버팀' },
  turns: [
    [1, [], H(null, '토미리스는 온 힘을 모아 키루스와 싸웠다. 이방 사람들끼리 싸운 모든 전투 가운데 가장 거센 싸움이었다고 한다.'), H('tomyris', '마사게타이의 주인이신 해에 걸고 맹세했다. 네가 아무리 목말라도, 피로 실컷 채워 주겠다고.'), G('물러날 강은 하루 거리다. 치료사를 가운데 두고 둥글게 뭉쳐 열두 턴을 버텨라.')],
    [3, [come('massaArcher', 'horsearcher-1')], H(null, '처음에는 멀리 서서 활을 쏘았고, 화살이 떨어지자 창과 단검을 쥐고 뒤엉켰다. 어느 쪽도 달아나려 하지 않았다.')],
    [6, [come('tomyris')], X('tomyris', '키루스! 내 아들은 술에 졌지 너에게 진 것이 아니다!')],
    [9, [come('sunPriest')], X('cyrus', '하르파고스, 산에서 나를 살린 그 소몰이의 이름을 기억하나? 요즘 자꾸 그 집 연기 냄새가 나.')],
    [11, [weaken(0.92, 'tomyris')], X('harpagos', '임금이시여, 이번에는 제가 앞에 서겠습니다. 한 번은 폐하를 버렸던 몸입니다.')],
  ],
});
