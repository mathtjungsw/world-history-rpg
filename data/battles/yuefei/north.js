import { FIRST, G, H, HEBEI, KAIFENG, S, X, by, come, fight, startle, weaken } from './kit.js';

// 1122년. 스무 살의 첫 싸움. 상주의 도적 도준과 가진을 거짓으로 져 주며 끌어냈다.
export const taojunAmbush = fight('산 아래 숨은 백 명', 'bandit', `
  mm...ff...mmm
  m..........mm
  ...........ff
  ....f........
  .............
  ....f........
  ...........ff
  m..........mm
  mm...ff...mmm`, {
  us: '상주의 용사', name: '상주의 도적',
  me: [['yuefei', 2, 4]],
  foe: [['taojun', 11, 4, 3, 'hold'], ['jiajin', 10, 5, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 8, 4], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard']],
  size: [4, 5], spots: [[1, 3], [1, 5], [2, 3], [2, 5]], choose: FIRST,
  win: 'taojun jiajin',
  turns: [
    [1, [], S(null, '악비는 군사 몇을 장사꾼으로 꾸며 도적의 땅으로 들여보냈다. 도적은 그들을 붙잡아 제 무리에 넣었다.'), G('산 밑에 백 명을 숨겨 두었다. 내가 앞에서 싸우다 달아나는 척하겠다. 신이 나서 쫓아오면 그때 친다.')],
    [3, [come('jiajin')], X('taojun', '겨우 저 몇 명이냐? 저 풋내기를 잡아 오너라!')],
    [5, [startle('bandit'), weaken(0.85, 'taojun', 'jiajin')], S(null, '숨은 군사가 일어나자, 먼저 들여보낸 군사들이 도준과 가진을 말 위에서 붙잡아 돌아왔다.')],
  ],
});

// 1127년 초. 활주 남쪽의 언 황하에서 말을 익히다가 금군과 마주쳤다.
export const frozenHua = fight('얼어붙은 황하', 'jin', `
  ff...........f
  f............f
  .....rrrr.....
  ....rrrrrr....
  ..............
  ..............
  ....rrrrrr....
  .....rrrr.....
  f............f
  ff...........f`, {
  theme: 'snow', us: '송의 기병', 
  me: [['yuefei', 2, 4]],
  foe: [['iceSwordsman', 10, 4, 4], ['cavalry', 9, 5], ['cavalry', 11, 3], ['cavalry', 11, 6], ['horsearcher', 12, 4, 0, 'hold'], ['horsearcher', 12, 5, 0, 'hold'], ['infantry', 9, 8, 0, 'guard'], ['infantry', 9, 1, 0, 'guard']],
  size: [4, 6], spots: [[2, 5], [1, 4], [1, 5], [1, 3], [1, 6]], choose: HEBEI,
  win: 'iceSwordsman',
  turns: [
    [1, [], H(null, '강이 얼어 얼음이 이어졌을 때, 백 기를 데리고 말을 익히는데 적이 갑자기 닥쳤다.'), G('적이 많지만 우리가 얼마나 되는지는 모른다. 저들이 줄을 세우기 전에 친다!')],
    [3, [come('horsearcher-1', 'horsearcher-2')], S(null, '사나운 장수 하나가 칼을 휘두르며 앞으로 나왔고, 악비가 홀로 말을 달려 맞섰다.')],
    [6, [startle('jin'), weaken(0.86, 'iceSwordsman')], H(null, '적의 칼이 악비의 칼에 한 치 넘게 박혔다. 칼을 빼어 다시 치자 적장이 얼음 위로 쓰러졌다.')],
  ],
});

// 1127년 2월. 종택의 밑에서 싸운 조주. 머리를 풀고 네모난 쇠채찍을 휘둘렀다.
export const caozhouCharge = fight('조주의 쇠채찍', 'jin', `
  ff....f.....ff
  f............f
  .......f......
  ..............
  ..............
  ..............
  .......f......
  f............f
  ff....f.....ff`, {
  us: '종택의 군대',
  me: [['yuefei', 2, 4]],
  foe: [['caozhouCaptain', 11, 4, 4, 'hold'], ['spear', 8, 3], ['spear', 8, 5], ['infantry', 7, 4], ['cavalry', 9, 1], ['cavalry', 9, 7], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: HEBEI,
  win: 'caozhouCaptain', bonus: 9,
  turns: [
    [1, [], H(null, '악비는 머리를 풀어 헤치고, 날이 넷인 쇠채찍을 휘두르며 곧장 적진을 들이쳤다.'), G('나를 따라라. 뒤를 돌아볼 틈이 있으면 한 걸음 더 나가라!')],
    [4, [come('archer-1', 'archer-2')], X('caozhouCaptain', '저 머리 푼 자를 쏘아라. 가까이 오게 하지 마라!')],
    [6, [startle('jin'), weaken(0.87, 'caozhouCaptain')], H(null, '군사가 모두 용기를 내어 한 사람이 백 사람을 당했고, 달아나는 적을 수십 리나 쫓았다.')],
  ],
});

// 1127년 9월. 왕언이 나아가지 않자 혼자 제 부대를 이끌고 신향을 쳤다.
export const xinxiangBanner = fight('신향의 큰 깃발', 'jin', `
  fff......ccccc
  ff.......c...c
  f........c...c
  .........c...c
  ..............
  ..............
  .........c...c
  f........c...c
  ff.......c...c
  fff......ccccc`, {
  us: '하북초무사의 군대',
  me: [['yuefei', 2, 5]],
  foe: [['ahlibie', 11, 5, 4, 'hold'], ['jinStandard', 8, 4, 2], ['infantry', 7, 5], ['infantry', 7, 3], ['spear', 7, 6], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 10, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [1, 5], [1, 4], [2, 6], [1, 6]], choose: HEBEI,
  win: 'ahlibie', bonus: 10,
  turns: [
    [1, [], S(null, '신향에 이르니 금군이 많아 왕언이 감히 나아가지 못했다.'), G('두 황제께서 잡혀가셨는데 여기서 눈치만 보겠는가. 우리끼리라도 간다. 저 큰 깃발부터 빼앗자.')],
    [4, [weaken(0.85, 'jinStandard'), come('cavalry-1')], S(null, '악비가 적의 큰 깃발을 빼앗아 휘두르자, 모든 군대가 다투어 떨쳐 일어났다.')],
    [7, [startle('jin')], H(null, '마침내 신향을 빼앗고 천호 아리별을 사로잡았다.')],
  ],
});

// 이튿날의 후조천. 열 군데가 넘게 다쳤다.
export const houzhaoWounds = fight('후조천의 열 군데 상처', 'jin', `
  mmm...rr...mmm
  mm....rr....mm
  m.....rr.....m
  ......rr......
  ..............
  ..............
  ......rr......
  m.....rr.....m
  mm....rr....mm
  mmm...rr...mmm`, {
  us: '하북초무사의 군대',
  me: [['yuefei', 3, 4], ['wanggui', 3, 5]],
  foe: [['wangsuo', 11, 5, 4], ['infantry', 9, 4], ['infantry', 9, 5], ['spear', 10, 3], ['spear', 10, 6], ['cavalry', 11, 2], ['cavalry', 11, 7], ['archer', 12, 4], ['horsearcher', 12, 6]],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 3], [2, 6], [1, 4]], choose: HEBEI,
  win: 'wangsuo',
  turns: [
    [1, [], H(null, '악비가 군사들에게 미리 말했다. “우리가 두 번 이겼으니 저들은 반드시 힘을 모아 온다. 적은 수로 꼭 이겨야 한다.”'), by('wanggui')('냇물이 갈라진 곳은 가운데뿐입니다. 저 길목에서 막으면 한꺼번에 오지 못합니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('wangsuo', '어제 우리 깃발을 빼앗아 휘두른 놈이 저놈이냐? 살려 보내지 마라!')],
    [7, [weaken(0.86, 'wangsuo'), startle('jin')], S(null, '악비는 몸에 열 군데가 넘게 상처를 입었다. 군사가 모두 죽기로 싸워 다시 이겼다.')],
  ],
});

// 태항산. 한 길 여덟 자의 쇠창으로 흑풍대왕을 찔렀다.
export const taihangSpear = fight('태항산의 흑풍대왕', 'jin', `
  mmmm...f..mmmm
  mmm........mmm
  mm..........mm
  m....m...m...m
  .....m...m....
  ..............
  m....m...m...m
  mm..........mm
  mmm........mmm
  mmmm...f..mmmm`, {
  us: '악비의 부대',
  me: [['yuefei', 1, 5]],
  foe: [['blackWind', 12, 5, 6, 'hold'], ['tuobaYewu', 8, 5, 3], ['cavalry', 10, 4, 0, 'hold'], ['cavalry', 10, 6, 0, 'hold'], ['spear', 7, 4], ['infantry', 7, 2], ['infantry', 7, 7], ['archer', 11, 3, 0, 'hold'], ['horsearcher', 11, 7, 0, 'hold']],
  size: [5, 7], spots: [[1, 4], [2, 4], [2, 5], [2, 6], [2, 2], [2, 7]], choose: HEBEI,
  win: 'blackWind',
  turns: [
    [1, [], H(null, '식량이 떨어진 지 여러 날, 타던 말을 잡아 군사를 먹였다. 그러고도 더 북쪽으로 가서 싸웠다.'), G('산길이 좁다. 많은 쪽이 오히려 갑갑할 것이다. 바위 사이로 하나씩 끌어내자.')],
    [4, [come('cavalry-1', 'cavalry-2'), weaken(0.86, 'tuobaYewu')], S(null, '며칠 전 태항산에서 악비가 사로잡은 금장은 탁발야오였다. 이번에는 흑풍대왕이 앞을 막았다.')],
    [7, [startle('jin'), weaken(0.86, 'blackWind')], S(null, '악비가 홀로 말을 타고 한 길 여덟 자의 쇠창을 쥐고 나가 흑풍대왕을 찔러 죽이자, 적이 무너져 달아났다.')],
  ],
});

// 1128년 8월 3일. 황제들의 무덤을 지키다 사수관에서 싸웠다.
export const sishuiArrow = fight('사수관의 화살 하나', 'jin', `
  mmmm..cc..mmmm
  mmm...cc...mmm
  mm....cc....mm
  m.....cc.....m
  ..............
  ..............
  m.....cc.....m
  mm....cc....mm
  mmm...cc...mmm
  mmmm..cc..mmmm`, {
  us: '능침을 지키는 군대',
  me: [['yuefei', 3, 5]],
  foe: [['sishuiRider', 10, 5, 4], ['cavalry', 9, 4], ['cavalry', 11, 3], ['cavalry', 11, 6], ['infantry', 10, 3], ['infantry', 10, 6], ['archer', 12, 4, 0, 'hold'], ['spear', 12, 5, 0, 'hold']],
  size: [5, 7], spots: [[3, 4], [2, 4], [2, 5], [3, 3], [3, 6], [2, 6]], choose: KAIFENG,
  win: 'sishuiRider', bonus: 9,
  turns: [
    [1, [], S(null, '여경을 따라 황제들의 무덤을 지키다가 사수관에서 크게 싸웠다.'), G('저 말 탄 장수가 제 마음대로 우리 앞을 오가는구나. 저자가 쓰러지면 나머지도 흔들린다.')],
    [4, [come('archer-1', 'spear-1')], X('sishuiRider', '송나라에는 활 쏠 줄 아는 자가 하나도 없느냐?')],
    [6, [startle('jin'), weaken(0.85, 'sishuiRider')], H(null, '악비가 말을 달리며 왼손으로 쏘자 시위 소리에 맞추어 적장이 쓰러졌다.')],
  ],
});

// 죽로도에서 마주 보다가 횃불로 구원군이 온 것처럼 꾸몄다.
export const zhuluTorches = fight('죽로도의 횃불', 'jin', `
  ff....rrr...ff
  f.....rrr....f
  ......rrr.....
  ......rr......
  ..............
  ..............
  ......rr......
  ......rrr.....
  f.....rrr....f
  ff....rrr...ff`, {
  theme: 'night', us: '능침을 지키는 군대',
  me: [['yuefei', 3, 4]],
  foe: [['zhuluCommander', 11, 5, 5, 'hold'], ['infantry', 9, 4], ['infantry', 9, 5], ['spear', 10, 3], ['spear', 10, 6], ['cavalry', 12, 2, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold'], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 7, 0, 'guard']],
  size: [5, 7], spots: [[3, 5], [2, 4], [2, 5], [3, 3], [3, 6], [2, 3]], choose: KAIFENG,
  win: 'zhuluCommander',
  turns: [
    [1, [], S(null, '죽로도에 진을 치고 적과 마주 보았다. 식량이 바닥나고 있었다.'), G('날랜 군사 삼백을 앞산 밑에 숨겼다. 저마다 나뭇단 둘을 엇갈려 묶고, 네 끝에 불을 붙여 높이 들어라.')],
    [3, [startle('jin')], S(null, '한밤에 불을 든 군사가 한꺼번에 일어나자, 금군은 구원군이 온 줄 알고 놀라 무너졌다.')],
    [5, [come('cavalry-1', 'cavalry-2')], X('zhuluCommander', '불이 네 배나 많아 보이는 것뿐이다. 흩어지지 마라!')],
    [7, [weaken(0.87, 'zhuluCommander')], H(null, '악비가 뒤쫓아 들이쳐 크게 깨뜨렸다.')],
  ],
});
