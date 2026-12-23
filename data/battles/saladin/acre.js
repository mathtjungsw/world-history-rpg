import { A, N, R, X, come, fight, weaken } from './kit.js';

// 1189년부터 1192년. 아크레의 두 해와 사자심왕 리처드

// 아크레의 길. 에워싸인 도시로 가는 길을 열었다.
export const acreRoad = fight('아크레로 가는 길', 'frank', `
  ssss.......ff.
  sss..........f
  ss.........f..
  ccc...........
  c.c....f......
  c........f....
  c.c...........
  ccc....f......
  ss.........f..
  sss..........f
  ssss.......ff.`, {
  me: [['saladin', 11, 6], ['taqi', 10, 3], ['ibnShaddad', 12, 6]],
  foe: [['guy', 6, 6, 4, 'hold'], ['geoffrey', 6, 2, 4, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['infantry', 7, 5], ['archer', 7, 3], ['archer', 7, 8], ['cavalry', 5, 1], ['cavalry', 5, 9], ['infantry', 5, 4, 0, 'hold'], ['spear', 4, 5, 0, 'hold'], ['infantry', 5, 6, 0, 'hold']],
  size: [7, 8], spots: [[10, 6], [11, 4], [11, 7], [12, 5], [10, 7]], choose: 'kukburi qaymaz isfahani mashtub dildirim afdal jurdik aladil jawali yazkush zahir',
  win: { reach: [[1, 5], [2, 5]], to: '아크레의 성문' },
  turns: [
    [1, [], N(null, '풀려난 왕 기가 1189년 8월 아크레를 에워쌌다. 살라딘이 뒤에서 그들을 다시 에워쌌다. 성안으로 들어가는 길이 막혔다.'), X('taqi', '바닷가 쪽 줄이 얇습니다. 제가 북쪽을 밀겠습니다.')],
    [4, [weaken(0.93, 'geoffrey', 'archer-1', 'cavalry-1')], N(null, '타키 앗딘이 오른쪽에서 크게 밀어붙여 적을 언덕으로 몰아냈다.')],
    [6, [], N(null, '살라딘은 금요일부터 일요일까지 음식을 거의 입에 대지 않았다고 의사가 이븐 샤다드에게 말했다.'), X('ibnShaddad', '아이를 걱정하는 어머니 같으셨습니다. 드시라고 해도 듣지 않으십니다.')],
    [8, [come('guy', 'infantry-2', 'spear-3')], N(null, '길이 열렸다. 짐 실은 낙타가 성문까지 지나갔고, 살라딘은 성벽에 올라 적의 진영을 내려다보았다.')],
  ],
});

// 1189년 10월 4일. 무너진 진영에서 되돌아 이겼다.
export const acreField = fight('천막까지 온 적', 'frank', `
  sss..f......ff
  ss...........f
  ss....f.......
  s.............
  ss....f...f...
  ss............
  s.........f...
  ss....f.......
  ss............
  sss..........f
  ssss..f.....ff`, {
  bonus: 13,
  me: [['saladin', 11, 5], ['taqi', 9, 2], ['isaHakkari', 12, 6]],
  foe: [['gerardTemplar', 5, 3, 5, 'hold'], ['guy', 3, 5, 4, 'hold'], ['geoffrey', 5, 7, 4], ['cavalry', 8, 5], ['cavalry', 8, 6], ['spear', 7, 5], ['spear', 7, 6], ['archer', 6, 5], ['archer', 6, 6], ['cavalry', 4, 4, 0, 'hold'], ['conrad', 3, 7, 4, 'hold'], ['spear', 4, 6, 0, 'hold'], ['infantry', 3, 4, 0, 'hold']],
  size: [7, 8], spots: [[10, 5], [10, 7], [11, 7], [10, 4], [12, 5]], choose: 'kukburi qaymaz isfahani mashtub dildirim afdal jurdik aladil jawali yazkush zahir',
  win: 'gerardTemplar',
  turns: [
    [1, [], N(null, '프랑크가 진영을 비우고 한꺼번에 나왔다. 왕 앞에는 비단 덮개를 씌운 복음서를 네 사람이 받쳐 들고 있었다.')],
    [3, [come('cavalry-3', 'guy')], N(null, '오른쪽과 가운데가 무너졌다. 달아난 병사들은 티베리아스까지, 어떤 이들은 다마스쿠스까지 갔다. 적은 언덕 위 살라딘의 천막에 이르렀다.'), X('isaHakkari', '전하 곁에 다섯 명밖에 남지 않았습니다!')],
    [5, [], N(null, '살라딘은 군기를 세우고 북을 멈추지 않게 했다. 흩어진 이들을 불러 모아 언덕 뒤에 세우고는 적이 돌아서기를 기다렸다.'), X('saladin', '아직이다. 등을 보일 때 소리쳐라.')],
    [7, [weaken(0.9, 'gerardTemplar', 'geoffrey', 'cavalry-1', 'cavalry-2'), come('gerardTemplar')], N(null, '자기편이 멀어진 것을 본 적이 언덕을 내려왔다. 그때 살라딘이 등을 쳤다. 성전기사단장이 잡혀 죽었다.')],
    [10, [come('conrad', 'spear-3', 'infantry-1')], N('isaHakkari', '내 아우 자히르가 오늘 죽었소. 위로하지 마시오. 오늘은 축하를 받을 날이오.')],
  ],
});

// 공성탑 셋. 구리 장인의 불이 태웠다.
export const siegeTowers = fight('공성탑 셋을 태운 젊은이', 'frank', `
  sssscccccccc
  sssc........
  ssc.........
  ssc.........
  sssccc.ccccc
  ss..........
  ss..........
  sss..f...f..
  sss.........
  ssss........
  sssss..f....`, {
  bonus: 11, names: { infantry: '공성탑 보병', archer: '탑 위의 쇠뇌병' },
  me: [['saladin', 9, 9], ['coppersmith', 7, 2], ['ibnShaddad', 10, 10]],
  foe: [['towerMaster', 6, 7, 5, 'hold'], ['infantry', 5, 5], ['infantry', 8, 5], ['archer', 4, 6], ['archer', 8, 6], ['spear', 6, 5], ['spear', 7, 7], ['cavalry', 5, 8], ['cavalry', 9, 7], ['archer', 6, 6, 0, 'hold'], ['infantry', 4, 8, 0, 'hold'], ['spear', 5, 9, 0, 'hold']],
  size: [7, 8], spots: [[10, 9], [8, 9], [9, 10], [6, 2], [8, 2]], choose: 'qaymaz taqi kukburi afdal isfahani dildirim jurdik aladil mashtub jawali yazkush zahir',
  win: 'towerMaster',
  turns: [
    [1, [], N(null, '1190년 봄, 프랑크가 쇠를 덮은 나무탑 셋을 세웠다. 한 탑에 오백 명이 넘게 들어갔고 식초 먹인 가죽을 둘러 불이 붙지 않았다. 성안 사람들은 헤엄꾼을 보내 끝이 가깝다고 알렸다.')],
    [2, [], N(null, '다마스쿠스의 젊은 구리 장인이 말했다. “저를 성안에 들여보내 주시면 저것들을 태우겠습니다.” 불을 다루는 이들은 그를 비웃었다.'), X('coppersmith', '구리 단지 셋이면 됩니다. 먼저 빈 단지를 던지겠습니다.')],
    [5, [weaken(0.9, 'infantry-1', 'infantry-2', 'archer-1', 'archer-2', 'towerMaster')], N(null, '첫 단지가 터지지 않자 탑 위의 프랑크가 춤추며 놀렸다. 다음 단지가 닿는 순간 탑은 산 같은 불덩이가 되었다. 둘째, 셋째 탑도 탔다.')],
    [8, [come('towerMaster', 'spear-3', 'infantry-3')], A(null, '사람들이 젊은이를 살라딘에게 데려갔다. 큰돈과 땅을 주려 했으나 그는 받지 않았다.'), A('coppersmith', '신을 위해 한 일입니다. 신이 아닌 분에게서는 값을 받지 않겠습니다.')],
  ],
});

// 알아딜의 천막
export const adilTents = fight('알아딜의 천막', 'frank', `
  ss..........mm
  s............m
  ...f.....f....
  ..............
  .....f........
  ..............
  .....f........
  ..............
  ...f.....f....
  s............m
  ss..........mm`, {
  bonus: 11,
  me: [['saladin', 12, 7], ['aladil', 11, 3], ['qaymaz', 12, 3]],
  foe: [['frankKnight', 5, 4, 5], ['geoffrey', 3, 6, 5, 'hold'], ['spear', 8, 3], ['spear', 7, 5], ['infantry', 8, 4], ['infantry', 7, 7], ['archer', 5, 3], ['archer', 5, 7], ['cavalry', 6, 2], ['infantry', 3, 4, 0, 'hold'], ['spear', 3, 5, 0, 'hold'], ['infantry', 4, 8, 0, 'hold']],
  size: [7, 8], spots: [[11, 5], [11, 7], [12, 5], [11, 8], [12, 4]], choose: 'ibnShaddad kukburi taqi afdal isfahani dildirim jurdik mashtub jawali yazkush zahir',
  win: 'frankKnight geoffrey',
  turns: [
    [1, [], N(null, '1190년 7월 25일, 살라딘의 군대가 북쪽으로 흩어진 틈에 프랑크가 오른쪽 끝 알아딜의 진영으로 쏟아져 나왔다.'), X('aladil', '천막은 버려라. 저들이 천막을 뒤지는 동안 말에 올라 숲에서 기다린다.')],
    [3, [weaken(0.9, 'spear-1', 'spear-2', 'infantry-1', 'infantry-2')], N(null, '적은 천막에 들어가 과일과 음식을 뒤지느라 줄이 흩어졌다. 알아딜이 외치자 큰아들이 가장 먼저 뛰어들었다.')],
    [5, [come('geoffrey', 'infantry-3')], N(null, '살라딘이 진영에서 말에 올라 외쳤다. “이슬람을 위하여!” 가까이 있던 맘루크들이 먼저 달려갔다.')],
    [8, [], N(null, '바다까지 시신이 이어졌다. 이븐 샤다드는 죽은 이들 가운데서 여자 둘을 보았고, 싸운 여자가 넷이었다는 말도 들었다.')],
  ],
});

// 라스 알마. 앉지도 못하는 병에 말을 타고 버텼다.
export const rasMa = fight('라스 알마의 수레', 'crusader', `
  ff....r....ff
  f.....rr....f
  .......r.....
  ...f...rr....
  ........r.f..
  ........rr...
  ...f.....r...
  .........rr..
  ...........r.
  f..........r.
  ff.....f...rr`, {
  me: [['saladin', 3, 5], ['aladil', 4, 3], ['ibnShaddad', 2, 5]],
  foe: [['henry', 6, 6, 5], ['conrad', 6, 9, 5, 'hold'], ['spear', 5, 5], ['spear', 6, 7], ['infantry', 5, 6], ['infantry', 7, 6], ['archer', 6, 5], ['archer', 7, 7], ['cavalry', 5, 8], ['cavalry', 8, 8, 0, 'hold'], ['spear', 7, 9, 0, 'hold'], ['cavalry', 4, 9, 0, 'hold']],
  size: [7, 8], spots: [[3, 4], [3, 7], [2, 6], [4, 4], [2, 4]], choose: 'qaymaz afdal isfahani taqi dildirim jurdik mashtub jawali yazkush zahir',
  win: { hold: 10 },
  turns: [
    [1, [], N(null, '1190년 11월, 프랑크가 물을 따라 남쪽으로 나왔다. 수레 위에 탑처럼 높은 깃대를 세웠는데, 흰 바탕에 붉은 십자가 그려져 있었다.')],
    [3, [come('cavalry-2', 'spear-3')], N(null, '살라딘은 허리에서 무릎까지 종기가 나 식탁에도 앉지 못했다. 그런데도 아침부터 저녁까지 말 위에서 줄을 살폈다.'), N('saladin', '말에 오르면 아픔이 사라진다. 내리면 다시 온다.')],
    [6, [come('conrad', 'cavalry-3')], X('henry', '보병은 줄을 풀지 마라! 다친 이와 죽은 이는 수레에 실어라. 저들이 세지 못하게.')],
    [9, [], N(null, '프랑크는 벽처럼 붙어 걸어 진영으로 돌아갔다. 북을 치고 피리를 불며 뒤쫓았으나 벽은 끝내 열리지 않았다.')],
  ],
});

// 알카루바의 매복
export const ambush = fight('탈 언덕의 매복', 'crusader', `
  mm.....ff...ss
  m...........ss
  ....m.....f..s
  ...mm........s
  ....m........s
  .............s
  ....m........s
  ...mm........s
  ....m.....f..s
  m...........ss
  mm.....ff...ss`, {
  bonus: 9,
  me: [['saladin', 2, 5], ['qaymaz', 2, 3]],
  foe: [['frankKnight', 8, 5, 4], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 9, 3], ['cavalry', 9, 7], ['spear', 8, 4], ['archer', 9, 5], ['archer', 10, 4], ['cavalry', 11, 5, 0, 'hold'], ['spear', 10, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 7], [1, 4], [1, 6], [3, 5], [2, 4]], choose: 'dildirim ibnShaddad jurdik afdal isfahani aladil taqi jawali mashtub yazkush zahir',
  win: 'frankKnight',
  turns: [
    [1, [], N(null, '살라딘은 고른 기병을 언덕 뒤에 숨기고, 몇 사람만 적의 진영 앞으로 보내 화를 돋우게 했다. 기사 이백이 쫓아 나왔다.'), X('qaymaz', '온다... 온다... 언덕 그림자를 밟을 때까지 기다려라.')],
    [3, [weaken(0.92, 'frankKnight', 'cavalry-1', 'cavalry-2')], N(null, '숨어 있던 이들이 한꺼번에 일어났다. 기사들은 보병도 없이 멀리 나와 있었다.')],
    [6, [], N(null, '프랑스 왕의 재무관까지 사로잡혔다. 추운 날이었다. 살라딘은 포로들에게 털옷을 입히고, 식구에게 편지를 쓰게 하고, 대장에게는 자기 옷을 주었다.')],
  ],
});

// 아크레의 마지막 구원. 성안의 편지는 짧아졌다.
export const acreLast = fight('아크레의 마지막 북소리', 'crusader', `
  ssss.......ff
  sss.........f
  sss..........
  cccc..ccc....
  c..c..c......
  c.....c......
  c..c..c......
  cccc..ccc....
  sss..........
  sss.........f
  ssss.......ff`, {
  bonus: 12, names: { infantry: '해자를 지키는 보병' },
  me: [['saladin', 11, 5], ['aladil', 10, 6], ['ibnShaddad', 12, 5]],
  foe: [['richard', 5, 5, 6, 'hold'], ['philippe', 4, 2, 3, 'hold'], ['spear', 8, 5], ['spear', 9, 3], ['infantry', 7, 4], ['infantry', 7, 6], ['archer', 7, 5], ['archer', 8, 2], ['archer', 8, 8], ['geoffrey', 5, 8, 4, 'hold'], ['cavalry', 9, 8], ['infantry', 5, 4, 0, 'hold'], ['infantry', 5, 6, 0, 'hold']],
  size: [7, 8], spots: [[11, 4], [11, 6], [10, 4], [11, 7], [12, 6]], choose: 'qaymaz afdal isfahani dildirim jurdik jawali yazkush zahir',
  win: 'geoffrey philippe',
  turns: [
    [1, [], N(null, '1191년 7월 초. 성안에서 편지가 왔다. “내일까지 아무 일도 없으면 우리는 도시를 넘길 수밖에 없습니다.” 살라딘은 온 군대를 이끌고 적의 해자로 갔다.')],
    [3, [], N(null, '적의 보병은 담 뒤에 벽처럼 서 있었다. 어떤 이는 몸에 화살과 돌을 쉰 번 넘게 맞고도 버티다가 불을 맞고서야 쓰러졌다.')],
    [5, [], N(null, '살라딘은 아이를 잃은 어머니처럼 이 줄에서 저 줄로 말을 달리며 외쳤다. 눈에는 눈물이 가득했다. 아크레를 바라볼 때마다 다시 싸움을 재촉했다.'), N('saladin', '이슬람을 위하여!')],
    [7, [come('richard', 'infantry-3', 'infantry-4')], N(null, '그날 살라딘은 아무것도 먹지 않고 의사가 권한 물약만 마셨다. 이튿날 병사들은 더 싸우려 하지 않았다.')],
    [10, [], X('richard', '벽 안도 벽 밖도 오늘은 끝났다. 도시는 우리 것이다.')],
  ],
});

// 아르수프. 살라딘 곁에 열일곱 사람이 남았다.
export const arsuf = fight('아르수프의 북', 'crusader', `
  sss.....ffffff
  sss......fffff
  ss........f.ff
  ss...........f
  ss........f...
  ss............
  ss........f...
  ss...........f
  sss.......f.ff
  sss......fffff
  ssss....ffffff`, {
  me: [['saladin', 10, 5], ['afdal', 10, 7], ['aladil', 9, 4]],
  foe: [['richard', 4, 5, 6], ['jacques', 6, 3, 5], ['hughBurgundy', 4, 7, 4, 'hold'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 7, 5], ['archer', 6, 4], ['archer', 6, 6], ['cavalry', 5, 2], ['cavalry', 5, 8], ['cavalry', 3, 5, 0, 'hold'], ['cavalry', 3, 6, 0, 'hold'], ['cavalry', 3, 4, 0, 'hold']],
  size: [7, 8], spots: [[11, 5], [11, 4], [10, 3], [11, 6], [12, 5]], choose: 'qaymaz ibnShaddad isfahani dildirim jurdik jawali yazkush zahir',
  win: { hold: 10 },
  turns: [
    [1, [], N(null, '1191년 9월 7일. 리처드의 군대는 바다를 끼고 걸었다. 보병이 벽이 되고 기사는 그 안에 있었다. 등에 화살 열 개를 꽂은 채 걷는 이도 있었다.')],
    [3, [come('cavalry-1', 'cavalry-2')], N(null, '프랑크 기사들이 한데 모여 창을 쥐고 한꺼번에 소리쳤다. 보병이 길을 열자 세 갈래로 달려 나왔다.'), X('jacques', '더는 참지 못하겠다. 성 게오르기우스여!')],
    [5, [come('hughBurgundy', 'cavalry-3', 'cavalry-4', 'cavalry-5')], N(null, '이븐 샤다드는 가운데에서 왼쪽으로, 왼쪽에서 오른쪽으로 달아나 보았으나 모두 무너져 있었다. 살라딘 곁에는 열일곱 사람뿐이었다.'), X('saladin', '북을 멈추지 마라. 북소리가 나는 동안 우리는 진 것이 아니다.')],
    [8, [], N(null, '북소리를 듣고 사람들이 돌아왔다. 프랑크는 숲에 군사가 숨은 줄 알고 더 쫓지 않았다. 살라딘은 샘가에 앉아 다친 이들이 돌아오기를 기다렸고, 모두에게 자기 말을 내주었다.')],
  ],
});

// 야파
export const jaffaWall = fight('야파의 무너진 벽', 'crusader', `
  sssss.....f..
  sssccccc.....
  sscc...c...f.
  ssc....c.....
  ssc..........
  ssc....c.....
  sscc...c...f.
  sssccccc.....
  ssss.........
  sssss........
  ssssss....f..`, {
  bonus: 12,
  me: [['saladin', 11, 4], ['zahir', 10, 3], ['aladil', 10, 6]],
  foe: [['jaffaCaptain', 3, 4, 5, 'guard'], ['spear', 8, 3], ['spear', 8, 5], ['infantry', 7, 4], ['infantry', 6, 4], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['cavalry', 8, 0], ['cavalry', 8, 8], ['infantry', 5, 4, 0, 'hold'], ['archer', 4, 3, 0, 'guard'], ['infantry', 4, 5, 0, 'hold']],
  size: [7, 8], spots: [[11, 3], [11, 5], [12, 4], [10, 5], [12, 5]], choose: 'afdal ibnShaddad qaymaz isfahani mashtub dildirim jurdik jawali yazkush',
  win: 'jaffaCaptain',
  turns: [
    [1, [], N(null, '1192년 7월 말, 리처드가 아크레로 올라간 사이 살라딘이 야파를 쳤다.')],
    [4, [come('infantry-2', 'infantry-3')], N(null, '벽 한 조각이 무너졌는데 그 너머에 불이 타고 있었다. 이븐 샤다드는 이렇게 적었다. “이보다 굳게 버티는 사람들을 본 적이 없다. 무너지는 벽 틈을 창으로 막고 달아나는 이가 하나도 없었다.”')],
    [7, [], N(null, '도시가 넘어왔다. 성채는 항복을 약속했다. 그런데 병사들은 이집트 대상에게서 빼앗겼던 물건을 보고 말을 듣지 않았다.')],
    [9, [come('jaffaCaptain', 'infantry-4')], X('jaffaCaptain', '바다를 봐라! 붉은 돛이다! 왕께서 오신다!'), N(null, '리처드가 붉은 배에서 뛰어내려 바닷가로 올라왔다. 요새 앞의 사람들은 한순간에 밀려났다.')],
  ],
});

// 야파의 천막. 열일곱 기 앞에서 아무도 달려 나가지 않았다.
export const jaffaTents = fight('열일곱 기 앞에서', 'crusader', `
  ssss........ff
  sss..........f
  sss...........
  sscc..........
  sscc......f...
  ss............
  sscc......f...
  sscc..........
  sss...........
  sss..........f
  ssss........ff`, {
  me: [['saladin', 11, 5], ['zahir', 10, 4], ['mashtub', 10, 6]],
  foe: [['richard', 6, 5, 5], ['henry', 5, 3, 4, 'hold'], ['cavalry', 6, 4], ['cavalry', 6, 6], ['spear', 7, 3], ['spear', 7, 7], ['archer', 5, 4], ['archer', 5, 6], ['cavalry', 4, 5, 0, 'hold']],
  size: [7, 8], spots: [[12, 5], [11, 4], [11, 6], [12, 4], [11, 7]], choose: 'afdal ibnShaddad qaymaz isfahani aladil dildirim jurdik jawali yazkush',
  win: { hold: 8 },
  turns: [
    [1, [], N(null, '1192년 8월 5일 새벽, 성 밖 천막 몇 채에서 자던 리처드를 덮쳤다. 기사는 열일곱쯤이고 보병은 몇백이었다.'), R('richard', '줄만 흩뜨리지 마라. 첫 돌격에 이렇게 버티면 다음은 가볍다. 달아나는 자가 보이면 내가 그 자리에서 목을 치겠다.')],
    [3, [], R(null, '적은 천막 조각으로 낮은 울타리를 만들고 그 뒤에 틈 없이 섰다. 병사들은 앞까지 갔다가 들어가지 못하고 돌아섰다.')],
    [5, [come('henry', 'cavalry-3')], N(null, '살라딘이 줄을 돌며 돌격하라고 했으나 앗자히르 말고는 아무도 나서지 않았다. 알마슈투브의 아우가 말했다. “야파에서 물건을 거두던 이들을 때린 하인들더러 치라고 하십시오.”')],
    [7, [], N(null, '리처드가 창을 들고 오른쪽 끝에서 왼쪽 끝까지 말을 달렸다. 아무도 맞서지 않았다. 살라딘은 화가 나 싸움터를 떠났다.')],
    [8, [], N(null, '장수들은 벌을 받을 줄 알고 떨었다. 이튿날 다마스쿠스에서 과일이 오자 살라딘이 말했다.'), N('saladin', '장수들을 불러라. 와서 함께 먹자고 해라.')],
  ],
});
