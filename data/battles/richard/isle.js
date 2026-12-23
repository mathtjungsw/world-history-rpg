import { G, I, N, SAIL, SHIPS, V, X, come, fight, startle, weaken } from './kit.js';

// 1190년 10월부터 1191년 6월까지. 메시나와 키프로스, 그리고 베이루트 앞바다의 큰 배. 『리처드 왕의 순례기』와 노게이트의 전기를 따른다.
const CITY = { infantry: '메시나 시민', spear: '메시나 창병', archer: '성벽의 쇠뇌병', cavalry: '시칠리아 기사' };
const GREEK = { infantry: '그리핀 보병', spear: '그리핀 창병', archer: '키프로스 활잡이', cavalry: '키프로스 기사', horsearcher: '키프로스 궁기병' };

// 1190년 9월 말. 메시나 해협의 그리핀 수도원. 식량 창고로 삼았다.
export const griffonMinster = fight('해협의 수도원 탑', 'messina', `
  sssssssssss
  ss......sss
  s..f.ccc.ss
  ...ccc.c.ss
  .....c.c..s
  .......c..s
  .....c.c..s
  ...ccc.c.ss
  s..f.ccc.ss
  ss......sss
  sssssssssss`, {
  me: [['richard', 1, 5]],
  foe: [['minsterKeeper', 6, 5, 3, 'hold'], ['spear', 5, 5, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['archer', 5, 6, 0, 'guard'], ['infantry', 4, 1], ['infantry', 4, 9], ['infantry', 6, 4, 0, 'hold'], ['spear', 6, 6, 0, 'hold']],
  names: { ...CITY, infantry: '그리핀 병사' },
  size: [4, 5], spots: [[1, 4], [1, 6], [2, 5], [0, 5], [2, 4]], choose: SAIL,
  win: 'minsterKeeper',
  turns: [
    [1, [], N(null, '1190년 가을, 십자군이 겨울을 날 시칠리아. 메시나 사람들은 십자군에게 빵을 팔지 않았고, 홀로 다니는 사람은 죽여 버렸다. 리처드는 해협의 섬에 있는 “그리핀의 수도원”이라는 탑을 노렸다.'), G('richard')('창고가 없으면 잉글랜드에서 실어 온 밀이 다 젖는다. 저 탑이 꼭 알맞구나.')],
    [4, [come('infantry-3', 'spear-2')]],
    [7, [weaken(0.88, 'minsterKeeper')], N(null, '탑은 함대가 싣고 온 식량의 창고가 되었다. 그리핀들은 리처드를 사자, 필리프를 양이라고 불렀다.')],
  ],
});

// 1190년 10월 4일. 위그 르 브룅의 숙소. 스무 명도 안 되는 사람과 함께
export const hughLodging = fight('위그 르 브룅의 숙소', 'messina', `
  f..ff...ff..f
  ...........f.
  .cc.....f....
  .cc..........
  .............
  .........cc..
  ..f......cc..
  .............
  f...ff....f..`, {
  me: [['richard', 1, 4], ['hughBrun', 7, 4]],
  foe: [['lombardChief', 10, 4, 3], ['infantry', 9, 3], ['infantry', 9, 4], ['infantry', 8, 6], ['spear', 7, 2], ['spear', 6, 6], ['archer', 10, 2], ['archer', 11, 7]],
  names: CITY,
  size: [4, 5], spots: [[1, 1], [2, 4], [0, 4], [1, 5], [2, 1]], choose: SHIPS,
  win: 'rout',
  bonus: 9,
  turns: [
    [1, [], N(null, '1190년 10월 4일. 화해를 의논하던 자리에 세 번이나 소식이 끼어들었다. 잉글랜드 사람이 맞고 있다, 지고 있다, 성 안팎에서 죽고 있다. 뤼지냥의 위그 르 브룅의 숙소가 습격당했다는 말에 리처드가 일어섰다.'), G('hughBrun')('전하! 여기입니다. 벽을 등지고 있으니 조금은 버팁니다!')],
    [3, [come('spear-1')], N(null, '곁에는 스무 사람도 되지 않았다.')],
    [6, [startle('messina')], N(null, '한 목격자는 그들이 “늑대를 만난 양처럼” 달아났다고 적었다. 왕은 멍에를 멘 소를 몰듯 팔레르모 쪽 뒷문까지 그들을 몰아갔다.')],
  ],
});

// 1190년 10월 4일. 메시나. 가파른 언덕을 올라 뒷문으로
export const messina = fight('아침 기도보다 빨리', 'messina', `
  mm.....cccccc
  m......c....c
  .......c.cc.c
  ......cc....c
  ............c
  ......cc....c
  ..f....c.cc.c
  .......c....s
  ssss...cccccs`, {
  me: [['richard', 2, 4]],
  foe: [['jordanPin', 11, 4, 4, 'hold'], ['margarito', 11, 5, 3, 'hold'], ['spear', 6, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 4, 1], ['infantry', 5, 1], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['cavalry', 10, 1, 0, 'hold'], ['spear', 9, 4, 0, 'hold']],
  names: { ...CITY, 'infantry-1': '언덕의 시민' },
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5], [3, 4]], choose: 'hughBrun chauvigny mauleonR turnhamR hubertW leicesterR duBoisW sableR garnierN besace',
  win: 'jordanPin margarito',
  turns: [
    [1, [], N(null, '왕은 갑옷을 입고 땅과 바다에서 한꺼번에 도시를 치라고 했다. 그러나 도시 안 궁전에 머물던 필리프가 갤리선을 막아 세웠다.'), G('richard')('바다는 됐다. 저 언덕을 봐라. 아무도 오를 수 없다고 생각하니 아무도 지키지 않는다.')],
    [5, [come('infantry-3', 'infantry-4', 'spear-2')]],
    [9, [startle('messina')], N(null, '왕은 언덕 위의 무리를 쫓아내고 남들보다 먼저 도시에 들어섰다. 다섯 시간도 걸리지 않았다. 누군가 이런 노래를 지었다. “우리 왕은 메시나를 얻었네, 사제가 아침 기도를 마치기도 전에.”')],
  ],
});

// 1191년 5월 2일 무렵. 리마솔의 작은 요새. 난파한 사람들이 활 세 자루로 빠져나왔다. 리처드는 아직 오지 않았다.
export const limassolFort = fight('활 세 자루', 'cyprus', `
  ssssssssssss
  sss...sssss.
  s........s..
  ..........f.
  ccc.........
  c.c......f..
  c...........
  c.c.........
  ccc....f....
  ..........ff`, {
  me: [['turnhamS', 5, 2], ['harcourtR', 1, 6], ['duBoisW', 1, 5]],
  foe: [['limassolCaptain', 9, 5, 3], ['infantry', 5, 5], ['infantry', 5, 6], ['spear', 5, 7], ['spear', 7, 4], ['archer', 8, 3], ['archer', 8, 7], ['cavalry', 10, 6]],
  names: GREEK,
  size: [5, 6], spots: [[4, 2], [6, 2], [1, 7], [4, 3]], choose: 'blondelN hubertW preaux turnhamR leicesterR',
  win: 'limassolCaptain',
  turns: [
    [1, [], I(null, '1191년 4월 말, 폭풍에 흩어진 배 몇 척이 키프로스의 리마솔 앞에서 부서졌다. 섬의 “황제” 이사키오스는 살아 나온 사람들의 무기를 빼앗고 작은 요새에 가두었다.'), X('harcourtR', '굶어 죽느니 싸우다 죽자. 숨겨 둔 활이 몇 자루지?'), X('duBoisW', '세 자루. 화살은 모자라지 않게 맞혀 볼게.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2')], I(null, '노르만 사람 기욤 뒤부아는 이름난 활잡이였다. 로제 드 아르쿠르는 마침 찾은 암말에 올라 적의 무리 한가운데를 뚫었다.')],
    [6, [startle('cyprus')], I(null, '배에 있던 스티븐 드 터넘과 기사들이 이를 보고 내려와 두 무리가 항구에서 만났다. 왕의 누이 조안과 약혼녀 베렌가리아가 탄 배는 무사했다.')],
  ],
});

// 1191년 5월 6일. 리마솔 상륙
export const limassolLanding = fight('리마솔의 바닷가', 'cyprus', `
  ssss...f....mm
  sss...c.....cm
  sss...c....cc.
  ss.....c...c..
  ss............
  ss.....c...c..
  sss...c....cc.
  sss...c.....cm
  ssss...f....mm`, {
  me: [['richard', 3, 4]],
  foe: [['isaac', 10, 4, 4, 'hold'], ['limassolCaptain', 8, 4, 1], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 4], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['horsearcher', 9, 2], ['horsearcher', 9, 6], ['cavalry', 10, 3, 0, 'hold']],
  names: GREEK,
  size: [6, 7], spots: [[3, 3], [3, 5], [4, 4], [4, 3], [4, 5], [5, 4]], choose: SAIL,
  win: 'isaac',
  turns: [
    [1, [], N(null, '5월 6일, 빼앗은 것을 돌려 달라는 왕의 심부름꾼에게 이사키오스가 대답했다. “프룹트, 전하!” 심부름꾼은 들은 그대로 전했다.'), N('richard', '무기를 들어라!')],
    [2, [], N(null, '바닷가에는 문짝과 창틀, 통과 의자, 헌 배의 널빤지까지 쌓은 담이 있었다. 배에 시달린 기사들이 무거운 갑옷을 입고 작은 배에 끼어 앉았다. “그래도 싸움이라면 우리가 더 잘 알았다.”'), G('richard')('담 뒤에 활잡이가 숨어 있다. 쇠뇌로 먼저 고개를 숙이게 해라.')],
    [5, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], N('richard', '황제여, 와서 겨루어 보자!')],
    [8, [startle('cyprus')], N(null, '왕은 안장에 자루가 매달리고 등자는 노끈인 말을 붙잡아 타고 뒤쫓았다. 이사키오스는 겨룰 마음이 없었다.')],
  ],
});

// 1191년 5월 7일 새벽. 올리브 숲 너머의 진영. 쉰 명으로
export const oliveCamp = fight('황제의 천막', 'cyprus', `
  f.f..f......f
  .f.f.........
  f.f....f.....
  ..f..........
  .f......cc...
  ..f..........
  f.f....f.....
  .f.f.........
  f.f..f......f`, {
  me: [['richard', 1, 3], ['hughMare', 1, 5]],
  foe: [['isaac', 10, 4, 5, 'hold'], ['cavalry', 8, 2, 0, 'hold'], ['cavalry', 8, 6, 0, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 7, 4], ['spear', 9, 4, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 5, 0, 'hold'], ['horsearcher', 11, 2, 0, 'hold'], ['horsearcher', 11, 6, 0, 'hold']],
  names: GREEK,
  size: [5, 6], spots: [[0, 3], [1, 2], [0, 5], [1, 6], [3, 4]], choose: SHIPS,
  win: 'isaac',
  turns: [
    [1, [], N('hughMare', '돌아가십시오, 전하. 저들의 수가 너무 많습니다.'), N('richard', '서기 나리는 글 쓰는 일이나 하시오. 싸움은 우리에게 맡기고.')],
    [2, [], N(null, '왕의 곁에는 기사 쉰 명뿐이었다.'), G('richard')('아직 잠이 덜 깼다. 황제의 천막만 보고 달려라.')],
    [5, [come('cavalry-1', 'cavalry-2')]],
    [8, [startle('cyprus')], V(null, '황제는 보물도 말도 천막도 버리고 빈손으로 달아났다. 금실로 짠 황제의 깃발을 왕은 잉글랜드의 성 에드먼드 수도원으로 보냈다.')],
  ],
});

// 1191년 5월 18일 무렵. 니코시아로 가는 길, 트레미투시아
export const tremetusia = fight('독화살 두 대', 'cyprus', `
  ...f......f..
  .............
  .f.........f.
  .............
  .............
  .............
  .f.........f.
  .............
  ...f......f..`, {
  me: [['richard', 5, 4], ['guy', 8, 4]],
  foe: [['isaac', 1, 4, 5], ['horsearcher', 2, 2], ['horsearcher', 2, 6], ['horsearcher', 1, 3], ['cavalry', 3, 1], ['cavalry', 3, 7], ['infantry', 11, 3], ['infantry', 11, 5], ['spear', 12, 4], ['archer', 12, 2]],
  names: GREEK,
  size: [6, 7], spots: [[6, 4], [5, 3], [5, 5], [7, 3], [7, 5], [6, 3]], choose: 'geoffrey chauvigny preaux turnhamS hubertW leicesterR harcourtR duBoisW sableR besace',
  win: 'isaac',
  turns: [
    [1, [], N(null, '이사키오스는 무릎을 꿇고 충성을 맹세하고는 그날 밤 달아났다. 파마구스타에서 니코시아로 가는 길, 리처드는 뒤에서 칠 것을 짐작하고 스스로 맨 뒤를 맡았다.'), G('guy')('앞은 내가 맡겠습니다. 전하는 뒤만 보십시오.')],
    [4, [come('infantry-1', 'infantry-2')], I(null, '황제가 튀르크 사람처럼 옆을 맴돌다가 왕에게 독을 바른 화살 두 대를 쏘았다.')],
    [8, [startle('cyprus'), weaken(0.9, 'isaac')], N(null, '왕이 불같이 달려들었지만, 황제의 밤색 말 포벨은 아무도 따라잡을 수 없었다. 이튿날 니코시아가 항복했고, 시민들은 새 주인을 섬긴다는 표시로 수염을 깎았다.')],
  ],
});

// 1191년 5월 말. 케리니아. 앓는 리처드 대신 기가 갔다.
export const kyrenia = fight('케리니아의 공주', 'cyprus', `
  ssssssssssss
  ss.ccccc.sss
  s..c...cc.ss
  ...c....c..s
  ...cc..cc...
  .....c......
  f..........f
  ............
  ..f......f..`, {
  me: [['guy', 5, 8], ['turnhamR', 6, 8]],
  foe: [['kyreniaKeeper', 5, 2, 3, 'hold'], ['spear', 5, 5, 0, 'guard'], ['archer', 4, 4, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['infantry', 5, 4, 0, 'hold'], ['infantry', 6, 3, 0, 'hold'], ['cavalry', 2, 4], ['cavalry', 9, 4], ['spear', 6, 5]],
  names: GREEK,
  size: [5, 6], spots: [[4, 8], [7, 8], [5, 7], [6, 7], [3, 7]], choose: 'chauvigny mauleonR preaux turnhamS hubertW harcourtR duBoisW blondelN garnierN besace',
  win: 'kyreniaKeeper',
  turns: [
    [1, [], N(null, '니코시아에서 왕이 앓아눕자 기 드 뤼지냥이 군대를 이끌었다. 섬을 아는 그는 북쪽 바닷가의 케리니아로 갔다.'), X('guy', '왕국을 잃은 왕도 성 하나쯤은 얻을 줄 안다는 걸 보여 드리지.')],
    [5, [come('infantry-1', 'infantry-2')]],
    [8, [weaken(0.88, 'kyreniaKeeper')], N(null, '성안에는 황제의 하나뿐인 어린 딸이 있었다. 소식을 들은 이사키오스는 넋을 잃었다.')],
  ],
});

// 1191년 5월 말. 디데무스와 뷔페방. 산꼭대기의 두 성
export const didemus = fight('산꼭대기의 두 성', 'cyprus', `
  mmmm.cc.mmmm
  mmm..cc..mmm
  mm........mm
  mm..cccc..mm
  m...c..c...m
  mm.........m
  mmm...f...mm
  mm.........m
  m...f....f..
  ............`, {
  me: [['richard', 5, 9], ['guy', 6, 9]],
  foe: [['didemusKeeper', 5, 4, 3, 'hold'], ['buffaventoKeeper', 5, 1, 3, 'hold'], ['spear', 5, 5, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['infantry', 3, 5], ['infantry', 8, 5], ['archer', 6, 0, 0, 'guard'], ['spear', 5, 2, 0, 'hold'], ['infantry', 6, 2, 0, 'hold']],
  names: GREEK,
  size: [6, 7], spots: [[4, 9], [7, 9], [5, 8], [6, 8], [3, 9], [8, 9]], choose: SAIL,
  win: 'didemusKeeper buffaventoKeeper',
  turns: [
    [1, [], N(null, '남은 것은 산꼭대기의 성들이었다. 기는 디데무스를 에워쌌고, 몸을 일으킨 리처드는 뷔페방으로 올라갔다.'), G('richard')('갈지자로 난 길이다. 앞이 막히면 옆으로 돌아라.')],
    [5, [come('infantry-1', 'infantry-2')]],
    [8, [startle('cyprus')], N(null, '딸이 붙잡힌 이사키오스가 스스로 나와 모든 것을 내놓았다. 쇠사슬만은 채우지 말아 달라는 말에, 왕은 은으로 사슬을 만들어 채웠다. 보름 만에 섬 하나가 통째로 넘어왔다.')],
  ],
});

// 1191년 6월 7일. 베이루트와 티레 사이의 바다. 아크레로 가던 큰 배
export const bigShip = fight('돛대 셋의 큰 배', 'ayyubid', `
  sssssssssssss.
  sssssssssssss.
  ssssssssssssf.
  sssssssssssss.
  sssssssssssss.
  ssssssssssssss
  sssssssssssss.
  ssssssssssss.f
  sssssssssssss.`, {
  me: [['richard', 2, 4], ['barresP', 2, 5]],
  foe: [['bigShipEmir', 8, 4, 5, 'hold'], ['quinquereme', 7, 3], ['quinquereme', 7, 5], ['trireme', 6, 2], ['trireme', 6, 6], ['trireme', 9, 3, 0, 'hold'], ['trireme', 9, 5, 0, 'hold']],
  names: { quinquereme: '에미르를 태운 배', trireme: '사라센 배' },
  sea: true, ship: 'trireme',
  size: [5, 6], spots: [[2, 3], [1, 4], [1, 5], [2, 6], [1, 3]], choose: SHIPS,
  win: 'bigShipEmir',
  turns: [
    [1, [], I(null, '1191년 6월 7일, 아크레로 가는 길에 돛대가 셋인 어마어마한 배가 나타났다. 한쪽은 초록, 한쪽은 노란 가죽으로 덮여 있었다. 처음에는 프랑스 왕의 배라 하고, 다음에는 제노바의 배라고 했다.'), G('barresP')('전하, 저 배가 프랑스 배라면 제 목을 치십시오. 갤리 한 척을 인사 없이 보내 보시지요.')],
    [3, [come('quinquereme-1', 'quinquereme-2')], I('richard', '저 배를 손도 못 대고 보내겠다는 말이냐? 그 많은 승리를 거두고 이제 와서 게으른 겁쟁이가 되었느냐!')],
    [6, [weaken(0.85, 'bigShipEmir')], I(null, '왕은 갤리선마다 쇠를 댄 뱃머리로 옆구리를 들이받게 했다. 배가 갈라지며 가라앉았다. 산처럼 쌓인 무기와 그리스 불, 독사 이백 마리가 함께 바다에 잠겼고, 살아남은 사람은 서른다섯이었다.')],
  ],
});
