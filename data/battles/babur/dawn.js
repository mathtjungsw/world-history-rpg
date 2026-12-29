import { B, G, X, come, fight, startle, weaken } from './kit.js';

// 1495년부터 1503년까지. 페르가나와 사마르칸트를 얻고 잃던 소년 시절

// 1495년 초여름. 열두 살의 첫 원정
export const asfara = fight('아스파라의 새 담', 'steppe', `
  .f....m.cccccc
  ......mcc....c
  ..f....c.....c
  ...........c.c
  .............c
  .............c
  .......c...c.c
  ..f....c.....c
  .....fmcc....c
  .f....m.cccccc`, {
  name: '아스파라', names: { infantry: '아스파라 보병', spear: '아스파라 창병', cavalry: '아스파라 기병', archer: '성 위의 쇠뇌잡이' },
  me: [['babur', 1, 4], ['sayyidQasimB', 4, 5]],
  foe: [['ibrahimSaru', 10, 4, 4, 'guard'], ['infantry', 7, 4, 0, 'advance'], ['infantry', 7, 5, 0, 'advance'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['cavalry', 9, 3], ['spear', 9, 5], ['archer', 9, 2, 0, 'guard']],
  size: [5, 6], spots: [[3, 4], [2, 5], [2, 4], [3, 5], [1, 5]], choose: 'khwajaQazi gulnarB nuyanK qasimQ kuchB aisanD',
  win: 'ibrahimSaru', bonus: 12,
  turns: [
    [1, [], B(null, '1495년 5월. 어릴 때부터 아버지를 섬기던 이브라힘 사루가 아스파라 성에 들어가 다른 임금의 이름을 불렀다. 열두 살의 바부르가 군대를 이끌고 나섰다.'), G('sayyidQasimB')('성 밖에 새로 쌓는 담이 아직 덜 되었습니다. 저 담부터 넘고, 문 안의 이브라힘 사루를 꺾으십시오.')],
    [3, [come('cavalry-1', 'spear-1')], B(null, '도착한 바로 그날 젊은이들이 새 담을 빼앗았다. 문지기 대장 사이드 카심이 앞질러 뛰어들어 칼을 썼고, ‘용사의 몫’을 차지했다.')],
    [5, [], B(null, '그날 스승이던 후다이베르디가 쇠뇌에 맞아 숨졌다. 갑옷도 없이 뛰어든 젊은이들이 여럿 다쳤다.')],
    [7, [weaken(0.86, 'ibrahimSaru'), startle('steppe')], B(null, '마흔 날의 포위 끝에 이브라힘 사루는 힘이 다했다. 목에 칼과 화살통을 걸고 나와 성을 넘기고, 다시 섬기겠다고 했다.')],
  ],
});

// 1497년 여름과 가을. 사마르칸트의 일곱 달
export const avenueBridge = fight('사마르칸트의 다리 앞', 'timur', `
  .f....rr...ccc
  ..f...rr..cc..
  .......r..c...
  ......rr..c...
  ..........c...
  ..............
  ......rr..c...
  ..f...r...c...
  .f....rr..cc..
  ......rr...ccc`, {
  me: [['babur', 1, 4], ['qasimQ', 4, 4]],
  foe: [['samarkandB', 11, 5, 5], ['infantry', 7, 4, 0, 'advance'], ['infantry', 7, 5, 0, 'advance'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['spear', 9, 4], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['horsearcher', 11, 4]],
  size: [5, 7], spots: [[3, 5], [2, 4], [3, 3], [2, 5], [1, 5], [2, 3]], choose: 'khwajaQazi ibrahimSaru nuyanK gulnarB waisL kuchB sayyidQasimB aliMubashirB',
  win: 'samarkandB', bonus: 12,
  turns: [
    [1, [], B(null, '1497년. 열네 살의 바부르가 두 번째로 사마르칸트를 에워쌌다. 도시 사람들과 군사들이 가로수 길로 나와 날마다 칼을 부딪쳤다.'), G('qasimQ')('물을 건너는 길은 다리 하나뿐입니다. 다리 앞에서 저들을 받아 치고, 뒤로 물러나는 우두머리를 따라붙으십시오.')],
    [3, [come('cavalry-1', 'cavalry-2')], B(null, '미르 샤 카우친은 철퇴를 들고 뛰어들었다가 목을 반이나 베였다. 다행히 큰 핏줄은 비켜 갔다.')],
    [6, [come('horsearcher-1', 'spear-1'), startle('timur')], B(null, '도시 사람이 떼를 지어 무함마드 찹의 다리로 나왔다가, 이번에는 기다리던 군사에게 걸려 많은 수가 말에서 떨어졌다.')],
    [9, [weaken(0.86, 'samarkandB')], X('babur', '티무르의 도시다. 부수러 온 것이 아니라 살러 온 것이다. 담장 안의 나무 하나도 다치게 하지 마라.')],
  ],
});

// 1498년. 스물대여섯 시간을 달려 얻은 성
export const marghinan = fight('마르기난을 지키다', 'steppe', `
  m..f.......f..
  ..............
  .ccccc....f...
  .c...c........
  .c............
  .c............
  .c...c........
  .ccccc....f...
  ..............
  m..f.......f..`, {
  me: [['babur', 2, 4], ['waisL', 5, 4]],
  foe: [['uzunHasanB', 12, 4, 4], ['tambalB', 12, 6, 5], ['infantry', 8, 4], ['infantry', 8, 5], ['cavalry', 9, 3], ['cavalry', 9, 6], ['horsearcher', 10, 5], ['archer', 9, 1], ['archer', 9, 8], ['spear', 11, 5]],
  size: [6, 7], spots: [[5, 5], [4, 4], [4, 5], [4, 3], [4, 6], [3, 5]], choose: 'qasimQ nuyanK ibrahimSaru aisanD gulnarB sayyidQasimB kuchB aliMubashirB shirimT',
  win: { hold: 8 },
  turns: [
    [1, [], B(null, '1498년. 안디잔도 사마르칸트도 잃은 바부르에게 마르기난에서 부르는 편지가 왔다. 사흘 밤 이틀 낮을 쉬지 않고 달려, 새벽에 이백사십 명으로 성문 앞에 섰다.'), G('waisL')('우준 하산과 탐발이 성 밖 동네까지 다가왔습니다. 여덟 턴만 문을 지키면 근처 성들이 돌아설 것입니다.')],
    [3, [come('cavalry-1', 'cavalry-2')], B(null, '적은 성 밖 동네까지 밀고 들어왔다. 화살 비를 맞고도 두 번이나 벽 밑에 닿지 못했다.')],
    [5, [weaken(0.88, 'uzunHasanB')], B(null, '산과 들의 농부들이 몽둥이와 돌을 들고 나와 성밖의 군사를 몰아냈다.')],
    [7, [startle('steppe')], B(null, '악시에서 아군이 강을 건너는 배를 덮쳤다는 말이 들려왔다. 안디잔의 성을 지키던 사람도 다시 바부르의 이름을 불렀다.')],
  ],
});

// 1499년 가을. 벼랑 위의 돌
export const madu = fight('마두, 굴러 오는 돌', 'steppe', `
  mm.ccccccc....
  m.cc.....cc...
  ..c.......c..f
  ..c.......c...
  ..c...........
  ..c...........
  ..c.......c...
  m.cc.....cc..f
  mm.ccccccc....
  rrrrrrrrrrrrrr`, {
  names: { infantry: '돌을 굴리는 병사' },
  me: [['babur', 13, 4], ['kuchB', 11, 5]],
  foe: [['khalilTB', 5, 4, 5, 'guard'], ['infantry', 10, 4, 0, 'guard'], ['infantry', 10, 5, 0, 'guard'], ['archer', 10, 2, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['spear', 8, 4], ['spear', 8, 5], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 6, 5]],
  size: [5, 7], spots: [[12, 4], [12, 5], [12, 3], [12, 6], [13, 5], [13, 3]], choose: 'qasimQ ibrahimSaru waisL nuyanK gulnarB aisanD aliMubashirB shirimT kichikB',
  win: 'khalilTB', bonus: 13,
  turns: [
    [1, [], B(null, '1499년. 탐발은 아우 할릴을 마두 성에 두었다. 북쪽은 물가의 벼랑이고, 성안에는 대포알만 한 돌이 쌓여 있었다.'), G('kuchB')('벽 밑에 붙으면 돌이 굴러 옵니다. 성문 앞의 둘을 먼저 밀어내고 안으로 들어가십시오.')],
    [3, [], B(null, '아불카심은 벽 밑으로 올라갔다가 큰 돌에 맞아 곤두박질치며 바닥까지 굴러 내려왔다. 그러고는 툭툭 털고 일어나 말에 올랐다.')],
    [6, [weaken(0.86, 'archer-1', 'archer-2', 'khalilTB')], B(null, '날이 밝을 때까지 싸워 물길을 빼앗았다. 성안의 사람들은 이제 물이 없었다.')],
    [9, [startle('steppe')], B(null, '이튿날 할릴이 칠팔십 명과 함께 나와 항복했다. 바부르는 그들을 안디잔으로 보내 지키게 했다.')],
  ],
});

// 1499년. 처음으로 줄을 갖춰 싸운 들판
export const khuban = fight('후반, 첫 들판 싸움', 'steppe', `
  .f....f....mm.
  .............m
  ..f....f......
  .........f....
  ..............
  ..............
  .........f....
  ..f....f......
  .............m
  .f....f....mm.`, {
  me: [['babur', 1, 4], ['kichikB', 4, 2]],
  foe: [['tambalB', 11, 4, 6], ['cavalry', 8, 2, 0, 'advance'], ['cavalry', 8, 3, 0, 'advance'], ['horsearcher', 8, 5], ['horsearcher', 8, 7], ['infantry', 9, 4], ['infantry', 9, 5], ['spear', 10, 3], ['spear', 10, 6], ['archer', 11, 5]],
  size: [6, 8], spots: [[4, 3], [3, 4], [3, 5], [2, 4], [2, 5], [4, 6], [3, 3]], choose: 'ibrahimSaru waisL aliMubashirB qasimQ kuchB nuyanK aisanD gulnarB qambarAliB shirimT',
  win: 'tambalB', bonus: 12,
  turns: [
    [1, [], B(null, '1499년. 탐발이 후반 마을로 돌아 들어왔다. 말에는 말 갑옷을 입히고, 오른쪽과 왼쪽, 가운데와 앞줄을 갖추어 나아갔다.'), G('kichikB')('이렇게 줄을 다 갖추어 싸우기는 처음이십니다. 제가 왼쪽에서 먼저 칼을 섞겠습니다. 탐발의 깃발을 쓰러뜨리십시오.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], B(null, '애써 끌고 온 방패 든 보병은 한참 뒤에 처져 있었다. 하지만 하늘이 도와 그들까지 쓸 일이 없었다.')],
    [6, [startle('steppe'), weaken(0.86, 'tambalB')], B(null, '왼쪽 부대가 적의 오른쪽을 무너뜨렸다. 키치크 베그가 가장 잘 싸웠다. 앞줄과 오른쪽에는 차례도 오지 않았다.')],
    [9, [], B('babur', '이것이 내가 처음으로 줄을 갖추어 싸운 싸움이다. 하늘이 이긴 날로 만들어 주셨다. 우리는 좋은 징조로 받아들였다.')],
  ],
});

// 1500년 가을. 이백사십 명의 밤
export const ladderNight = fight('연인의 동굴 맞은편 사다리', 'uzbek', `
  ccccccccc.....
  c.......c..f..
  c.......c.....
  c.......c...f.
  c.............
  c.............
  c.......c...f.
  c.......c.....
  c.......c..f..
  ccccccccc.....`, {
  theme: 'night', names: { infantry: '문을 지키는 병사', cavalry: '달려온 우즈베크 기병' },
  me: [['babur', 13, 5], ['nuyanK', 10, 4]],
  foe: [['fazilT', 7, 4, 6, 'guard'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 5, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 7, 0, 'guard'], ['spear', 6, 5], ['infantry', 5, 3], ['infantry', 5, 6], ['cavalry', 2, 4, 1, 'hold'], ['cavalry', 2, 5, 1, 'hold']],
  size: [5, 7], spots: [[11, 5], [11, 4], [12, 4], [12, 5], [11, 3], [11, 6]], choose: 'qasimQ kuchB waisL qambarAliB ibrahimSaru shirimT gulnarB aliMubashirB sayyidQasimB dostB',
  win: 'fazilT', bonus: 12,
  turns: [
    [1, [], B(null, '1500년 가을. 바부르에게는 좋고 나쁜 사람을 다 합쳐 이백사십 명이 있었다. 샤이바니의 우즈베크 군사는 성 안팎에 수천이었다. 한밤중, 일흔 명 남짓이 연인의 동굴 맞은편에 사다리를 걸었다.'), G('nuyanK')('전하, 오늘이 꼭 열나흘째입니다. 청록문만 열면 됩니다. 문을 맡은 파즐 타르한을 쓰러뜨리십시오!')],
    [3, [], B(null, '먼저 들어간 사람들이 문 앞에서 파즐 타르한과 몇을 쳤다. 도끼로 자물쇠를 부수고 문을 활짝 열었다.')],
    [5, [come('cavalry-1', 'cavalry-2')], B(null, '도시는 아직 잠들어 있었다. 가게 주인들이 문틈으로 내다보고는, 알아보자 하늘에 감사 기도를 올렸다.')],
    [8, [weaken(0.84, 'fazilT'), startle('uzbek')], B(null, '날이 밝자 샤이바니가 백여 명과 철문까지 달려왔다가, 이미 늦은 것을 보고 돌아갔다.')],
  ],
});

// 1501년 4월. 별 때문에 서두른 싸움. 지고 강을 헤엄쳐 건넜다.
export const sarIPul = fight('사르이풀, 돌아오는 기병', 'uzbek', `
  rr............
  r....f........
  .........f....
  ..............
  ..............
  ..............
  ..............
  .........f....
  r....f........
  rr............`, {
  me: [['babur', 10, 4], ['qasimQ', 10, 5]],
  foe: [['shaibaniK', 5, 4, 9, 'guard'], ['cavalry', 6, 4], ['cavalry', 6, 5], ['horsearcher', 5, 2], ['horsearcher', 5, 7], ['infantry', 13, 4], ['cavalry', 7, 1, 0, 'advance'], ['cavalry', 7, 8, 0, 'advance'], ['horsearcher', 3, 3, 0, 'hold'], ['horsearcher', 3, 6, 0, 'hold']],
  size: [6, 8], spots: [[9, 4], [9, 5], [9, 3], [9, 6], [10, 3], [10, 6], [11, 4]], choose: 'ibrahimSaru kuchB dostB waisL nuyanK gulnarB aisanD qambarAliB shirimT aliMubashirB sayyidQasimB',
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '코히크강 나루' }, bonus: 11,
  turns: [
    [1, [], B(null, '1501년 봄. 며칠만 기다리면 여러 곳에서 원군이 올 참이었다. 그런데 여덟 별이 오늘은 두 군대 사이에 있고 내일부터는 적의 등 뒤로 간다는 말에 바부르는 서둘렀다.'), G('qasimQ')('원군도 없이 나선 싸움입니다. 저들의 끝줄이 우리 뒤로 돌고 있습니다! 늦기 전에 전하만은 강을 건너십시오.')],
    [3, [come('horsearcher-3', 'horsearcher-4')], B('babur', '싸움터에서 우즈베크가 크게 기대는 것이 이 돌아 치기다. 돌아 치기 없이 싸우는 일이 없다. 앞과 뒤에서 한꺼번에 달려들며 화살을 쏜다.')],
    [5, [], B(null, '도우러 온 몽골 군사들은 싸우지 않고 제 편의 말을 끌어내려 약탈하기 시작했다. 이브라힘이라는 이름의 용사 셋이 이날 죽었다.')],
    [7, [weaken(0.88, 'cavalry-1', 'cavalry-2')], X('babur', '갑옷을 벗을 틈이 없다. 말도 갑옷을 입은 채다. 그대로 뛰어들어라!')],
  ],
});

// 1501년 여름. 학교 지붕의 천막
export const samarkandSiege = fight('사마르칸트 농성', 'uzbek', `
  ccccccc.......
  c.....c...f...
  c.....c.......
  c.....c.......
  c.............
  c.............
  c.....c.......
  c.....c...f...
  c.....c.......
  ccccccc.......`, {
  names: { infantry: '사다리를 멘 병사', spear: '표백장문의 창병' },
  me: [['babur', 3, 4], ['kuchB', 6, 4]],
  foe: [['timurSultanU', 12, 4, 6], ['infantry', 8, 3], ['infantry', 8, 4], ['infantry', 8, 5], ['infantry', 8, 6], ['archer', 9, 2], ['archer', 9, 7], ['cavalry', 11, 3], ['cavalry', 11, 6], ['spear', 10, 4], ['spear', 10, 5], ['horsearcher', 13, 5, 0, 'hold']],
  size: [6, 8], spots: [[6, 5], [5, 4], [5, 5], [5, 3], [5, 6], [4, 4], [4, 5]], choose: 'qasimQ nuyanK dostB waisL aisanD gulnarB aliMubashirB shirimT sayyidQasimB qambarAliB',
  win: { hold: 9 },
  turns: [
    [1, [], B(null, '1501년. 샤이바니가 도시를 에워쌌다. 바부르는 도시 한가운데 울루그 베그의 학교 지붕에 흰 천막을 쳤다. 일이 난 곳으로 말을 달려가기 위해서였다.'), G('kuchB')('저들은 철문에서 북을 울려 놓고 반대쪽에 사다리를 겁니다. 소리에 속지 마시고, 아홉 턴만 이 벽을 지켜 내십시오.')],
    [3, [come('cavalry-1', 'cavalry-2')], B(null, '바늘장이문과 표백장문 사이에 사다리 스물 몇 개가 걸렸다. 칠팔백 명이 기어올랐다. 지키던 사람들은 집에 가 있었다.')],
    [5, [weaken(0.86, 'infantry-1', 'infantry-2')], B(null, '남아 있던 쿠치 베그와 셋이 벽 위로 뛰어올라 사다리를 넘어뜨렸다. 이 싸움에서 가장 눈부신 일이었다.')],
    [7, [come('horsearcher-1')], B(null, '바부르가 쇠뇌를 쏘아 회색 말을 탄 백인장의 말을 쓰러뜨렸다. 밤마다 저들은 북을 치고 함성을 질렀다.')],
  ],
});

// 1502년. 나라 없는 왕의 되찾기
export const aishHill = fight('아이시 언덕', 'steppe', `
  mm....f...ccc.
  m..........c..
  ....f......c..
  ..........cc..
  ..............
  ..............
  ....f.....cc..
  ...........c..
  m..........c..
  mm....f...ccc.`, {
  names: { cavalry: '안디잔 기병', infantry: '안디잔 보병' },
  me: [['babur', 1, 5], ['nasirB', 4, 4]],
  foe: [['galpukS', 9, 4, 6], ['cavalry', 7, 3], ['cavalry', 7, 6], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['infantry', 8, 4], ['infantry', 8, 5], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['tambalB', 13, 5, 7, 'hold']],
  size: [6, 8], spots: [[3, 4], [2, 5], [2, 4], [3, 6], [3, 5], [1, 4], [2, 6]], choose: 'qambarAliB qasimQ dostB shirimT babaSherzad waisL aliMubashirB gulnarB aisanD kuchB',
  win: 'galpukS', bonus: 12,
  turns: [
    [1, [], B(null, '1502년. 떠돌던 바부르는 두 외삼촌 칸에게 군사를 빌렸다. 오시와 여러 마을이 문을 열었다. 안디잔 밖에서 탐발의 아우 술탄 갈푸크가 길을 막았다.'), G('nasirB')('전하, 저 사람들도 한때는 전하의 백성이었습니다. 갈푸크만 꺾으면 문이 열릴지 모릅니다.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], B(null, '한꺼번에 달려들자 적은 한 번 칼을 부딪칠 새도 없이 돌아섰다. 호자 키타 다리 앞까지 말에서 떨어뜨리며 쫓았다.')],
    [6, [weaken(0.84, 'galpukS'), startle('steppe')], B(null, '저녁이었다. 바부르는 곧장 문으로 가고 싶었다. 도스트의 아버지 나시르 베그와 캄바르 알리가 어두울 때 들어가는 일은 위험하다고 말렸다.')],
    [9, [come('tambalB')], B('babur', '그날 밤 곧장 문으로 갔다면 안디잔은 틀림없이 손에 들어왔을 것이다. 노련하다는 사람들의 말을 따른 것이 잘못이었다.')],
  ],
});

// 1502년. 라바트 이 우르친의 새벽
export const tambalDawn = fight('셋만 남은 새벽', 'steppe', `
  mmm...........
  mm...f........
  m........f....
  ..............
  ..............
  ..............
  ....f.........
  m........f....
  mm............
  mmm....f......`, {
  theme: 'night',
  me: [['babur', 10, 4], ['dostB', 9, 5]],
  foe: [['tambalB', 5, 4, 8, 'guard'], ['cavalry', 6, 3], ['cavalry', 6, 5], ['horsearcher', 5, 1], ['horsearcher', 5, 8], ['horsearcher', 4, 2], ['infantry', 4, 5, 0, 'guard'], ['cavalry', 13, 3, 0, 'hold'], ['cavalry', 13, 6, 0, 'hold']],
  size: [5, 7], spots: [[10, 5], [9, 4], [9, 3], [10, 3], [11, 4], [9, 6]], choose: 'babaSherzad qasimQ shirimT nasirB qambarAliB waisL aliMubashirB gulnarB kuchB',
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '오시로 가는 길' }, bonus: 11,
  turns: [
    [1, [], B(null, '새벽에 캄바르 알리의 사람이 소리치며 달려왔다. “적이 왔다! 일어나라!” 평복으로 누워 있던 바부르는 일어나 칼과 화살통부터 찼다. 곧장 말에 올랐을 때 곁에는 열 몇 명뿐이었다.'), G('dostB')('탐발이 직접 왔습니다! 곁에 셋만 남기 전에 오시 쪽으로 빠지셔야 합니다. 길은 제가 열겠습니다.')],
    [3, [come('cavalry-3', 'cavalry-4')], B(null, '화살 하나가 바부르의 오른쪽 허벅지를 뚫었다. 바로 뒤이어 탐발이 달려들어 머리를 내리쳤다. 투구 속 모자의 실 한 올도 끊어지지 않았지만, 머리는 크게 다쳤다.')],
    [5, [startle('steppe')], B('babur', '그 칼은 내가 탐발에게 보낸 칼이었다. 다 갈지 않은 칼을 보낸 것을 나는 그제야 떠올렸다. 내 칼은 칼집에서 뽑을 틈도 없었다.')],
    [8, [], B(null, '바부르는 말 머리를 돌려 물길을 뛰어넘었다. 뒤에서 화살 스무 대가 날아왔다.')],
  ],
});

// 1503년. 백 명과 이천 명
export const akhsiFlight = fight('악시의 문', 'steppe', `
  cccccccccc....
  c........c..f.
  c........c....
  c...c..c.c....
  c.............
  c.............
  c...c..c.c....
  c........c..f.
  c........c....
  cccccccccc....`, {
  names: { infantry: '골목을 막는 병사', spear: '다리목의 창병' },
  me: [['babur', 1, 5], ['jahangirB', 2, 4]],
  foe: [['bayazidTB', 7, 4, 6], ['infantry', 5, 4], ['infantry', 5, 5], ['archer', 5, 2], ['archer', 5, 7], ['spear', 7, 5], ['cavalry', 10, 3], ['cavalry', 10, 6], ['tambalB', 12, 4, 8, 'hold'], ['horsearcher', 12, 6, 0, 'hold']],
  size: [5, 7], spots: [[2, 5], [3, 4], [3, 5], [1, 4], [2, 3], [2, 6]], choose: 'qambarAliB dostB babaSherzad shirimT atakaB nasirB waisL qasimQ aliMubashirB gulnarB',
  win: { reach: [[13, 3], [13, 4], [13, 5], [13, 6]], to: '성 밖 들판' }, bonus: 13,
  turns: [
    [1, [], B(null, '1503년. 악시의 바깥 성에 백 명이 갇혔다. 안쪽 성에는 셰이흐 바야지드가, 다리 밖에는 이삼천 명을 데려온 탐발이 있었다. 아우 자한기르가 회담 중에 바야지드를 붙잡으며 싸움이 터졌다.'), G('jahangirB')('제가 너무 서둘렀습니다! 이제는 문을 뚫고 나가는 길밖에 없습니다. 형님, 골목마다 화살이 옵니다. 멈추지 마십시오!')],
    [3, [come('cavalry-1', 'cavalry-2')], B(null, '바부르가 활을 당기는 순간 말이 목에 화살을 맞아 솟구쳤다. 떨어졌다 일어나 한 발을 쏘았다. 시종 카힐이 여윈 자기 말을 내주었다.')],
    [6, [come('horsearcher-1'), weaken(0.86, 'bayazidTB')], B(null, '문에서 바야지드와 마주쳤다. 얼굴을 겨눈 화살이 귀를 스쳤다. 문이 열리자 골목으로, 다시 들판으로 스무 명 남짓이 빠져나왔다.')],
    [9, [come('tambalB')], B(null, '말이 하나씩 지쳐 쓰러졌다. 여덟이 넷이 되고, 넷이 둘이 되고, 마침내 바부르 혼자 남았다.')],
  ],
});
