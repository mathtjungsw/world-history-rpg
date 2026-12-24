import { B, G, H, N, X, come, fight, startle, weaken } from './kit.js';

// 1504년부터 1512년까지. 카불의 주인이 되고 사마르칸트를 한 번 더 얻었다 잃기까지

// 1504년 가을. 힌두쿠시를 넘은 새벽
export const hupianPass = fight('후피안 고개 아래', 'iran', `
  mmmm..........
  mmm....f......
  mm........f...
  m.............
  ..............
  ..............
  m.............
  mm........f...
  mmm....f......
  mmmm......rrrr`, {
  theme: 'night',
  me: [['babur', 2, 4], ['baqiC', 3, 5]],
  foe: [['sherakA', 11, 4, 5], ['cavalry', 8, 3], ['cavalry', 8, 6], ['horsearcher', 9, 2], ['horsearcher', 9, 7], ['infantry', 9, 4], ['infantry', 9, 5], ['spear', 10, 5], ['archer', 11, 3]],
  size: [5, 7], spots: [[3, 4], [2, 5], [4, 4], [3, 3], [3, 6], [1, 4]], choose: 'qasimQ jahangirB nasirB shirimT dostB babaSherzad gulnarB atakaB ahmadYusufB tingriB',
  win: 'sherakA', bonus: 11,
  turns: [
    [1, [], B(null, '1504년. 지팡이와 천막 두 채만 남은 이백 명으로 떠난 길에, 호스로 샤의 군사가 산등성이마다 넘어와 부하가 되었다. 카불에서는 셰라크 아르군이 강가에 나와 있다고 했다.'), G('baqiC')('밤새 고개를 넘어왔으니 저들은 아직 우리가 온 줄 모릅니다. 셰라크만 붙잡으면 카불로 가는 길이 열립니다.')],
    [3, [weaken(0.88, 'cavalry-1', 'cavalry-2')], X('babur', '남쪽 하늘 낮게 저 밝은 별을 보아라. 수하일이다. 나는 처음 본다. 좋은 징조로 받겠다!')],
    [6, [come('archer-1', 'spear-1'), startle('iran')], B(null, '잠깐 칼이 오간 뒤 셰라크의 군사가 무너졌다. 칠팔십 명이 말에서 떨어져 끌려왔다.')],
    [9, [weaken(0.86, 'sherakA')], B(null, '바부르는 셰라크의 목숨을 살려 주었다. 셰라크는 그 자리에서 섬기겠다고 했다.')],
  ],
});

// 1504년 10월. 카불 성문 앞
export const kabulGate = fight('카불의 가죽장이문', 'iran', `
  .f......cccccc
  ..f.....c....c
  ....rr..c....c
  .....r..c....c
  .............c
  .............c
  .....r..c....c
  ....rr..c....c
  ..f.....c....c
  .f......cccccc`, {
  me: [['babur', 1, 4], ['shirimT', 4, 5]],
  foe: [['muqimA', 11, 4, 5, 'guard'], ['cavalry', 7, 4, 0, 'advance'], ['cavalry', 7, 5, 0, 'advance'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 7, 0, 'guard'], ['spear', 9, 3], ['spear', 9, 6], ['horsearcher', 11, 6]],
  size: [6, 8], spots: [[2, 4], [2, 5], [3, 4], [3, 5], [1, 5], [2, 3], [2, 6]], choose: 'qasimQ jahangirB nasirB baqiC dostB babaSherzad gulnarB atakaB ahmadYusufB tingriB sayyidQasimB',
  win: 'muqimA', bonus: 13,
  turns: [
    [1, [], B(null, '무킴은 칸다하르의 아버지와 형이 도우러 올 때까지 말을 끌었다. 바부르는 군사에게 갑옷을 입히고, 겁만 주려고 성 가까이 다가갔다.'), G('shirimT')('구경하던 사람들이 달아나며 먼지가 자욱합니다. 다리와 문 사이에는 나뭇가지로 덮은 구덩이가 있습니다. 발밑을 살피십시오!')],
    [3, [come('spear-1', 'spear-2')], B(null, '달리던 몇 사람이 구덩이에 빠져 말에서 굴렀다. 오른쪽 젊은이들은 골목과 정원에서 칼을 섞었다.')],
    [6, [weaken(0.84, 'muqimA'), startle('iran')], B(null, '성안 사람들은 크게 놀랐다. 무킴은 카불을 내놓겠다고 사람을 보냈다.')],
    [9, [], B(null, '무킴의 식구들이 나오는 날 약탈꾼이 몰려들었다. 바부르가 말을 달려가 몇을 쏘고 베고서야 가라앉았다. 무킴은 짐과 함께 무사히 떠났다.')],
  ],
});

// 1505년 1월. 코하트에서 방가시로
export const hanguValley = fight('항구 골짜기의 외딴 언덕', 'tribe', `
  mmmm...f..mmmm
  mmm........mmm
  m.....f......m
  .......mm.....
  ......m..m....
  .........m....
  .......mm.....
  m....f.......m
  mmm........mmm
  mmmm..f...mmmm`, {
  name: '코하트의 산사람', names: { infantry: '코하트 전사', archer: '비탈의 활잡이' },
  me: [['babur', 1, 4], ['nasirB', 4, 3]],
  foe: [['hanguM', 8, 4, 5, 'guard'], ['infantry', 6, 5], ['infantry', 7, 5], ['archer', 8, 5, 0, 'guard'], ['archer', 5, 2], ['archer', 6, 7], ['spear', 10, 3], ['spear', 10, 6], ['infantry', 11, 4], ['infantry', 11, 5]],
  size: [6, 7], spots: [[2, 4], [3, 4], [2, 5], [3, 5], [1, 5], [4, 6]], choose: 'dostB babaSherzad ahmadYusufB qasimQ jahangirB baqiC gulnarB atakaB shirimT tingriB sayyidQasimB',
  win: 'hanguM', bonus: 12,
  turns: [
    [1, [], B(null, '1505년 겨울, 인도 쪽으로 간 첫 원정이었다. 항구로 가는 골짜기에 들어서자 양쪽 비탈에서 함성이 일었다. 길잡이가 오른쪽의 외딴 언덕을 가리켰다.'), G('nasirB')('저 언덕으로 내려오면 산과 이어진 목은 하나뿐입니다. 목을 끊고 둘러싸면 도망칠 곳이 없습니다.')],
    [3, [come('spear-1', 'spear-2')], B(null, '산사람들은 정말로 언덕으로 내려왔다. 한 무리는 목을 막고 다른 무리는 비탈로 올랐다.')],
    [5, [weaken(0.86, 'hanguM'), startle('tribe')], B(null, '막을 힘이 없어진 이들이 풀을 입에 물고 나왔다. ‘나는 당신의 소입니다’라는 뜻이었다.')],
    [8, [], B(null, '그래도 산 채로 데려온 사람들의 목을 치게 했다. 다음 머문 곳에 머리로 탑을 쌓았다.')],
  ],
});

// 1505년. 사다리도 갑옷도 없이
export const qalatWall = fight('칼라트의 남서쪽 탑', 'iran', `
  .....ccccccc..
  ..f..c.....c..
  .....c.....c..
  .f...c.....c..
  ...........c..
  ...........c..
  .....c.....c..
  ..f..c.....c..
  .....c.....c..
  .f...ccccccc..`, {
  theme: 'sand', name: '칼라트', names: { infantry: '칼라트 보병', archer: '탑 위의 활잡이' },
  me: [['babur', 1, 4], ['kichikB', 3, 6]],
  foe: [['farrukhA', 8, 4, 6, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 5, 5, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 5, 7, 0, 'guard'], ['spear', 7, 3], ['spear', 7, 6], ['infantry', 7, 5], ['archer', 9, 2], ['archer', 9, 7]],
  size: [6, 8], spots: [[2, 4], [2, 5], [3, 4], [3, 5], [3, 3], [2, 6], [2, 3]], choose: 'dostB babaSherzad shirimT qasimQ jahangirB nasirB baqiC gulnarB atakaB ahmadYusufB tingriB',
  win: 'farrukhA', bonus: 13,
  turns: [
    [1, [], B(null, '1505년. 칼라트에 닿자마자 갑옷도 사다리도 없이 사방에서 달려들었다. 아우 자한기르와 바키가 세게 우긴 싸움이었다.'), G('kichikB')('저는 남서쪽 탑으로 오르겠습니다. 제가 눈길을 끄는 동안 문 앞을 밀어붙이십시오.')],
    [3, [], B(null, '호자 칼란의 형 키치크는 남서쪽 탑을 거의 다 올라갔다가 창에 눈을 찔렸다. 성을 얻은 지 이삼 일 뒤에 숨졌다.')],
    [6, [weaken(0.86, 'farrukhA', 'archer-1', 'archer-2')], B(null, '낮 기도가 지나 군사들이 지쳐 갈 무렵, 성안에서 칼과 화살통을 목에 걸고 나왔다.')],
    [9, [startle('iran')], B('babur', '우즈베크 같은 적이 곁에 있는데 저 집안을 몰아붙이면 가깝고 먼 사람들이 무어라 하겠느냐. 용서한다. …그런데 이 성은 누가 맡겠느냐? 아무도 없느냐?')],
  ],
});

// 1507년 2월. 눈 고개를 넘은 바로 뒤
export const hazaraHill = fight('하자라의 겨울 골짜기', 'tribe', `
  mmmmm.....mmmm
  mm...........m
  m....f...mm...
  ........m.....
  ..............
  ..............
  ........m.....
  m....f...mm...
  mm...........m
  mmmmm.....mmmm`, {
  theme: 'snow', name: '투르크만 하자라', names: { infantry: '하자라 전사', archer: '하자라 활잡이', cavalry: '하자라 기병' },
  me: [['babur', 1, 4], ['qasimQ', 2, 5]],
  foe: [['hazaraC', 11, 4, 6, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 10, 3], ['infantry', 10, 6], ['cavalry', 10, 5], ['spear', 9, 4]],
  size: [5, 7], spots: [[2, 4], [3, 4], [3, 5], [1, 5], [2, 3], [2, 6]], choose: 'tingriB dostB babaSherzad ahmadYusufB nasirB gulnarB atakaB nizamK khwajaKalanB shirimT',
  win: 'hazaraC', bonus: 12,
  turns: [
    [1, [], B(null, '1507년 2월. 눈 고개를 막 벗어난 일행은 갑옷도 입지 않았다. 골짜기에서 겨울을 나던 하자라 사람들이 길을 막고 활을 쏘았다. 앞장선 젊은이들이 멈칫거렸다.'), G('qasimQ')('갑옷을 꺼낼 틈이 없습니다. 활잡이 셋을 먼저 걷어내고, 비탈로 올라 우두머리를 치십시오.')],
    [3, [], B('babur', '아랫사람은 제 팔과 목숨을 쓰라고 두는 것. 임금이 앞으로 나아가는데 아랫사람이 서 있어서야 되겠느냐!')],
    [5, [startle('tribe'), weaken(0.88, 'archer-1', 'archer-2', 'archer-3')], B(null, '바부르가 활과 화살통만 메고 혼자 달려 나가자, 그것을 본 군사들이 뒤따라 비탈을 덮었다.')],
    [8, [weaken(0.86, 'hazaraC')], B(null, '열너덧 명의 도둑을 붙잡아 벌주려 했으나, 카심 베그가 불쌍히 여겨 모두 풀어 주었다.')],
  ],
});

// 1507년 2월. 눈길과 신호불
export const kabulSnow = fight('카불, 눈 속의 신호불', 'timur', `
  ccccc.....f...
  c...c....mm...
  c...c.........
  c...c..cc.....
  .......c......
  .......c......
  c...c..cc.....
  c...c.........
  c...c....mm...
  ccccc.....f...`, {
  theme: 'snow', name: '반란군', names: { infantry: '골목을 막는 반란군', cavalry: '반란군 기병', horsearcher: '등을 돌린 몽골 궁수', archer: '지붕 위의 활잡이', spear: '반란군 창병' },
  me: [['babur', 13, 4], ['sayyidQasimB', 11, 5]],
  foe: [['khanMirzaB', 2, 4, 6, 'guard'], ['husainDughlat', 2, 6, 5, 'guard'], ['infantry', 7, 3, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['archer', 6, 4, 0, 'guard'], ['spear', 6, 5], ['cavalry', 5, 4], ['cavalry', 5, 5], ['horsearcher', 4, 2], ['horsearcher', 4, 7]],
  size: [6, 8], spots: [[12, 4], [12, 5], [13, 5], [11, 4], [12, 3], [12, 6], [13, 3]], choose: 'dostB babaSherzad shirimT ahmadYusufB qasimQ tingriB nizamK khwajaKalanB gulnarB atakaB nasirB',
  win: 'khanMirzaB', bonus: 13,
  turns: [
    [1, [], B(null, '바부르가 헤라트에 붙잡혔다는 헛소문이 돌았다. 이모부 무함마드 후사인과 술탄 산자르가 사촌 미르자 한을 왕으로 세웠다. 바부르는 성에 편지를 보냈다. “산을 넘으면 불을 피우겠다. 너희도 불로 답하라.”'), G('sayyidQasimB')('성 위에 불이 올랐습니다. 우리를 보았다는 뜻입니다! 저희 넷이 먼저 미르자 한의 처소로 뛰어들겠습니다.')],
    [3, [come('cavalry-1', 'cavalry-2')], B(null, '눈은 말의 무릎까지 쌓여 굳어 있었다. 한 줄로 달려 동틀 무렵 골목에 들어섰다.')],
    [5, [weaken(0.88, 'archer-1')], B(null, '바부르가 아끼던 병사 도스트가 그를 알아보지 못하고 칼을 내리쳤다. 팔에 맞았지만 상처는 나지 않았다.')],
    [8, [weaken(0.84, 'khanMirzaB'), startle('timur')], B(null, '지붕 위에서 활을 겨누던 사람도 있었다. 사방에서 외쳤다. “안 돼! 전하시다!” 그는 화살을 딴 데로 쏘고 달아났다.')],
  ],
});

// 1507년 여름. 열 명씩, 쉰 명씩
export const qandahar = fight('칸다하르의 물길', 'iran', `
  mm...f.....ccc
  m..........c..
  ....rr....fc..
  .....r.....c..
  ..............
  ..............
  .....r.....c..
  ....rr....fc..
  m..........c..
  mm...f.....ccc`, {
  me: [['babur', 1, 4], ['qasimQ', 3, 6]],
  foe: [['shahBegA', 9, 3, 6], ['muqimA', 9, 6, 6], ['cavalry', 7, 3, 0, 'advance'], ['cavalry', 7, 6, 0, 'advance'], ['cavalry', 8, 4], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['infantry', 8, 5], ['spear', 10, 4], ['spear', 10, 5], ['archer', 11, 4]],
  size: [6, 8], spots: [[2, 4], [2, 5], [3, 3], [3, 4], [3, 5], [1, 5], [2, 3]], choose: 'tingriB khanMirzaB nasirB shirimT dostB babaSherzad sayyidQasimB nizamK khwajaKalanB gulnarB atakaB ahmadYusufB',
  win: 'shahBegA muqimA', bonus: 14,
  turns: [
    [1, [], B(null, '1507년. 부르는 편지를 받고 갔더니 샤 베그와 무킴은 임금이 신하에게 하듯 도장을 찍은 답을 보냈다. 군사 절반은 먹을 것을 찾으러 흩어져, 싸움터에는 천 명 남짓뿐이었다. 저쪽은 육칠천이라 했다.'), G('qasimQ')('저는 왼쪽 물길을 지키겠습니다. 열 명과 쉰 명마다 제 자리를 아는 우두머리가 있으니, 전하의 말 한마디면 줄이 맞습니다.')],
    [3, [weaken(0.9, 'cavalry-1', 'cavalry-2')], B(null, '적의 앞줄이 우리 앞줄을 가운데로 밀어붙였다. 화살을 한 차례 퍼붓고 나아가자 저쪽 우두머리가 말에 다시 올라 달아났다.')],
    [6, [come('spear-1', 'spear-2', 'archer-1'), startle('iran')], B('babur', '나는 전에도 이보다 많은 군사를 거느렸지만, 이처럼 훌륭하게 줄을 세운 적은 없었다.')],
    [9, [weaken(0.84, 'shahBegA', 'muqimA')], B(null, '모두 뒤쫓으러 가고 곁에 열한 명이 남았다. 무킴이 아직 서 있는 것을 보고 바부르는 북을 울리며 나아갔다. 적은 그 북소리에 달아났다.')],
  ],
});

// 1508년. 오백 명과 삼천 명
export const fiveDuels = fight('다섯 번의 겨루기', 'timur', `
  .f....mm......
  ..........f...
  ....f.........
  ..............
  ..............
  ..............
  ..............
  ....f.........
  ..........f...
  .f....mm......`, {
  name: '반란군', names: { infantry: '반란군 보병', cavalry: '등을 돌린 몽골 기병', horsearcher: '등을 돌린 몽골 궁수', archer: '반란군 궁병', spear: '반란군 창병' },
  me: [['babur', 3, 4], ['nizamK', 1, 5]],
  foe: [['aliShabkur', 6, 4, 3, 'advance'], ['nazarU', 7, 5, 4], ['yaqubTJ', 7, 3, 4], ['abdurrazzaqM', 12, 4, 6, 'guard'], ['cavalry', 9, 2], ['cavalry', 9, 7], ['horsearcher', 10, 3], ['horsearcher', 10, 6], ['infantry', 10, 5], ['spear', 11, 5]],
  size: [5, 7], spots: [[2, 4], [2, 5], [2, 3], [2, 6], [1, 4], [1, 3]], choose: 'dostB babaSherzad khwajaKalanB tingriB sayyidQasimB shirimT gulnarB atakaB ahmadYusufB qasimQ',
  win: 'abdurrazzaqM', bonus: 13,
  turns: [
    [1, [], N(null, '1508년. 몽골 병사 이삼천이 돌아서 사촌 압두라자크를 왕으로 세웠다. 바부르의 책은 이 싸움의 첫머리에서 끊긴다. 뒷사람들의 책은 오백 명이 삼천 명을 꺾었다고 전한다.'), G('nizamK')('군사로는 하나에 여섯입니다. 전하, 용사끼리 겨루자고 외치는 저 다섯부터 꺾으신다면 나머지는 싸울 마음을 잃습니다.')],
    [3, [weaken(0.86, 'aliShabkur')], N(null, '알리 샵쿠르, 알리 시스타니, 나자르 우즈베크, 야쿱 테즈장, 우즈베크 바하두르. 바부르는 다섯을 차례로 말에서 떨어뜨렸다고 한다.')],
    [5, [weaken(0.86, 'nazarU', 'yaqubTJ')], X('babur', '다음은 누구냐! 나와서 이름을 말하라. 옛 부하라면 이름은 내가 먼저 부르겠다.')],
    [7, [startle('timur'), weaken(0.86, 'abdurrazzaqM')], N(null, '용사들이 쓰러지자 반란군은 흩어졌다. 붙잡힌 압두라자크는 이때는 용서받았다.')],
  ],
});

// 1511년. 다리에서 물러나 골짜기로
export const stoneBridge = fight('돌다리와 산골짜기', 'uzbek', `
  mmmm....f...rr
  mmm........rr.
  mm.....f...r..
  m..........rr.
  ............r.
  ............r.
  m..........rr.
  mm.....f...r..
  mmm........rr.
  mmmm....f...rr`, {
  me: [['babur', 2, 4], ['khanMirzaB', 3, 5]],
  foe: [['hamzaS', 9, 4, 7], ['mahdiS', 9, 6, 7], ['cavalry', 6, 3, 0, 'advance'], ['cavalry', 6, 6, 0, 'advance'], ['horsearcher', 7, 4], ['horsearcher', 7, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['cavalry', 10, 2], ['cavalry', 10, 7], ['archer', 10, 5]],
  size: [6, 8], spots: [[2, 5], [3, 4], [1, 4], [1, 5], [2, 3], [2, 6], [3, 3]], choose: 'qasimQ dostB nizamK khwajaKalanB tingriB babaSherzad ahmadYusufB shirimT gulnarB atakaB sayyidQasimB',
  win: 'hamzaS mahdiS', bonus: 14,
  turns: [
    [1, [], H(null, '1511년. 바부르와 우즈베크의 술탄들이 돌다리를 사이에 두고 한 달을 마주 보았다. 어느 아침 우즈베크가 다리 아래에서 물을 헤엄쳐 건넜다. 바부르는 산골짜기의 좋은 자리로 물러났다.'), G('khanMirzaB')('형님께 활을 겨눈 적이 있는 제가 오늘은 이 비탈을 맡겠습니다. 골짜기 어귀는 좁습니다. 올라오는 대로 하나씩 맞으십시오.')],
    [3, [come('cavalry-1', 'cavalry-2')], H(null, '나는 열두 살이었다. 처음으로 싸움을 보았고, 상대는 내 집안의 남자를 모두 죽인 사람들이었다.')],
    [6, [come('cavalry-3', 'cavalry-4'), weaken(0.88, 'hamzaS')], H(null, '해가 기울 무렵 적의 한쪽이 물러나자 온 군대가 무너졌다. 밤새 철문 고개까지 뒤쫓았다.')],
    [9, [startle('uzbek'), weaken(0.84, 'mahdiS')], H(null, '함자와 마흐디 술탄이 끌려왔다. 바부르는 저들이 내 집안의 칸들에게 한 그대로 하게 했다.')],
  ],
});

// 1512년 봄. 진 싸움. 하이다르는 사만 명이 삼천 명에게 졌다고, 흔다미르는 바부르의 군사가 적었다고 적었다.
export const kulMalik = fight('쿨이말리크의 벌판', 'uzbek', `
  .f........f...
  ......f.......
  ..............
  .........f....
  ..............
  ..............
  .........f....
  ..............
  ......f.......
  .f........f...`, {
  theme: 'sand',
  me: [['babur', 10, 4], ['tingriB', 10, 5]],
  foe: [['ubaidU', 5, 4, 8, 'guard'], ['cavalry', 6, 3], ['cavalry', 6, 5], ['cavalry', 6, 4], ['horsearcher', 5, 1], ['horsearcher', 5, 8], ['horsearcher', 4, 2], ['horsearcher', 4, 7], ['cavalry', 13, 2, 0, 'advance'], ['cavalry', 13, 7, 0, 'advance'], ['infantry', 4, 5, 0, 'guard']],
  size: [6, 8], spots: [[9, 4], [9, 5], [9, 2], [9, 7], [10, 3], [10, 6], [11, 4]], choose: 'dostB khwajaKalanB qasimQ khanMirzaB nizamK babaSherzad ahmadYusufB gulnarB atakaB shirimT sayyidQasimB',
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '사마르칸트로 가는 길' }, bonus: 11,
  turns: [
    [1, [], H(null, '1512년 봄. 우바이드 칸이 삼천 명쯤으로 부하라를 노리다가 돌아섰다. 바부르가 뒤쫓았다. 나는 우리 쪽이 훨씬 많았다고 들었으나, 적었다고 쓴 사람도 있다.'), G('tingriB')('달아나던 저들이 못가에서 말을 돌려 우리 뒤까지 막았습니다. 막다른 짐승은 뭅니다. 전하, 사마르칸트로 물러나셔야 합니다!')],
    [3, [], H(null, '하늘은 적은 수가 많은 수를 이기는 일도 있음을 보이셨다. 싸움은 치열했고, 그날의 화살은 우리 쪽을 향했다.')],
    [5, [weaken(0.9, 'cavalry-1', 'cavalry-2', 'cavalry-3')], X('babur', '세 번째 얻은 도시를 또 두고 가는가. 처음에는 백 날이었다. 이번에도 한 해를 채우지 못했다.')],
    [8, [], H(null, '바부르는 도시로 돌아갔으나 지킬 수 없었다. 식구를 데리고 히사르로 떠났다. 다시는 그 도시의 주인이 되지 못했다.')],
  ],
});

// 1512년. 골목마다 흙을 쌓은 도시
export const hisarStreets = fight('히사르의 흙 골목', 'uzbek', `
  cccccccc......
  c......c...f..
  c..mm..c......
  c......c......
  c.............
  c.............
  c......c......
  c..mm..c......
  c......c...f..
  cccccccc......`, {
  me: [['babur', 2, 4], ['khanMirzaB', 6, 4]],
  foe: [['ubaidU', 13, 5, 7, 'hold'], ['timurSultanU', 12, 4, 6], ['cavalry', 9, 3], ['cavalry', 9, 6], ['infantry', 9, 4], ['infantry', 9, 5], ['horsearcher', 10, 2], ['horsearcher', 10, 7], ['spear', 11, 3], ['spear', 11, 6], ['archer', 11, 5]],
  size: [6, 8], spots: [[7, 4], [7, 5], [6, 5], [5, 4], [5, 5], [6, 3], [6, 6]], choose: 'dostB qasimQ khwajaKalanB babaSherzad nizamK tingriB ahmadYusufB gulnarB atakaB shirimT sayyidQasimB',
  win: { hold: 10 },
  turns: [
    [1, [], B(null, '우즈베크의 칸과 술탄이 모두 모여 히사르로 왔다. 우리는 성 밖 동네로 식구와 짐을 들이고, 큰길과 골목마다 나뭇가지와 흙으로 벽을 쌓았다.'), G('khanMirzaB')('이 골목 끝을 제게 맡기십시오. 죽을 자리를 정한 사람의 얼굴이 저들에게도 보일 겁니다. 열 턴입니다.')],
    [4, [come('timurSultanU', 'spear-1', 'spear-2')], X('ubaidU', '저 흙벽 뒤를 보아라. 칼을 짚고 앉아 기다리지 않느냐.')],
    [7, [weaken(0.86, 'timurSultanU')], B('babur', '그 칸과 술탄들은 우리가 여기서 죽기로 마음먹은 것을 알아보았다. 이기기 어렵겠다고 보고 차가니안 쪽으로 물러났다.')],
    [9, [startle('uzbek')], X('babur', '훗날 다른 들판에서 다른 적을 만나면 오늘의 흙벽을 떠올리겠다. 그때는 수레가 좋겠군.')],
  ],
});
