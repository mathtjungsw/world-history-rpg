import { G, HOST, I, MARCH, N, TRENCH, X, come, fight, mirror, startle, weaken } from './kit.js';
import { acreLast, arsuf as arsufMap } from '../saladin/acre.js';

// 1191년 6월부터 9월까지. 아크레의 마지막 한 달과 바닷가의 행군, 아르수프. 살라딘 편과 같은 싸움을 맞은편에서 본다.
// 『리처드 왕의 순례기』와 노게이트의 전기를 따른다.
const ACRE = { infantry: '아크레 수비병', spear: '아크레 창병', archer: '성벽의 궁병' };
const RIDERS = { horsearcher: '튀르크 궁기병', cavalry: '튀르크 기병', infantry: '누비아 보병', archer: '베두인 궁수' };

// 1191년 6월 14일. 필리프가 도시를 치던 날. 뤼지냥의 조프루아가 진영의 방벽을 지켰다. 리처드는 앓아누워 있었다.
export const campDitch = fight('조프루아의 도끼', 'ayyubid', `
  .....c.....ff
  .....c......f
  .....cr......
  ......r......
  ...f.........
  ......r......
  .....cr......
  .....c......f
  .....c.....ff`, {
  me: [['geoffrey', 5, 4], ['henry', 4, 3]],
  foe: [['aladil', 11, 4, 4, 'hold'], ['taqi', 9, 3, 2], ['cavalry', 8, 4], ['cavalry', 8, 5], ['infantry', 8, 3], ['infantry', 9, 6], ['horsearcher', 9, 1], ['horsearcher', 9, 7], ['archer', 10, 4], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold']],
  names: RIDERS,
  size: [6, 7], spots: [[5, 3], [5, 5], [4, 4], [4, 5], [5, 2], [4, 6]], choose: TRENCH,
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1191년 6월, 리처드는 아르날디아라는 병에 걸려 누워 있었다. 기다리지 못한 필리프가 혼자 총공격을 벌이자, 성안의 북소리를 신호로 살라딘의 군대가 십자군 진영의 뒤쪽 방벽으로 몰려왔다.'), G('geoffrey')('방벽의 터진 데는 세 곳이다. 하나씩 막고 서면 저 많은 수가 쓸모없어진다.')],
    [4, [come('cavalry-3', 'cavalry-4')], I(null, '뤼지냥의 조프루아가 도끼를 휘둘러 방벽에 오른 적 열 명을 쓰러뜨렸다. 사람들은 롤랑과 올리비에 뒤로 이런 솜씨는 없었다고 했다.')],
    [8, [come('aladil')], I(null, '진영은 지켰지만 도시의 벽은 그대로였다. 불탄 기계 곁에서 필리프도 병이 들었다.')],
  ],
});

// 1191년 7월 5일. 저주받은 탑. 앓는 왕이 비단 이불에 싸여 쇠뇌를 쏘았다.
export const silkQuilt = fight('비단 이불의 쇠뇌', 'ayyubid', mirror(acreLast), {
  build: 'islam',
  me: [['richard', 2, 5]],
  foe: [['qaraqush', 10, 5, 4, 'hold'], ['spear', 6, 5, 0, 'hold'], ['infantry', 5, 4], ['infantry', 5, 6], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['archer', 6, 4, 0, 'guard'], ['infantry', 9, 4, 0, 'hold'], ['infantry', 9, 6, 0, 'hold'], ['spear', 9, 5, 0, 'hold']],
  names: ACRE,
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 5], [3, 5], [1, 4], [1, 6]], choose: MARCH,
  win: 'qaraqush',
  turns: [
    [1, [], N(null, '7월 5일, 왕은 아직 일어서지 못했다. 그래도 화려한 비단 이불에 싸인 채 해자 끝의 가리개 아래로 실려 나왔다.'), G('richard')('쇠뇌를 다오. 누워서도 방아쇠는 당길 수 있다.')],
    [3, [weaken(0.88, 'archer-1', 'archer-3')], I(null, '성벽에서 한 튀르크 사람이 죽은 알베릭 클레망의 갑옷을 입고 으스댔다. 왕의 화살이 그 가슴을 꿰뚫었다.')],
    [6, [come('spear-1', 'infantry-3', 'infantry-4')], I(null, '왕은 탑 곁 성벽에서 돌 하나를 빼 오는 사람에게 금화 두 닢을 주겠다고 했다. 곧 세 닢, 네 닢이 되었다. 화살이 비처럼 쏟아지는데도 사람들이 돌을 빼러 뛰어들었다.')],
    [9, [startle('ayyubid')], N(null, '밤이 되자 땅굴에 불을 놓았다. 작은 탑들이 무너지고 성벽에 큰 구멍이 났다.')],
  ],
});

// 1191년 7월 6일 아침. 온 군대가 밥을 먹는 사이 시종과 피사 사람들이 탑에 올랐다. 이끈 사람은 레스터 백작과 쇼비니, 솔즈베리 주교
export const squiresTower = fight('아침밥보다 먼저', 'ayyubid', `
  ff.....ccccc
  f......c...c
  ......cc.c.c
  .......c...c
  ...........c
  .......c...c
  ......cc.c.c
  sss....c...c
  ssss...ccccc`, {
  build: 'islam',
  me: [['leicesterR', 3, 4], ['chauvigny', 3, 3], ['hubertW', 2, 4]],
  foe: [['mashtub', 10, 4, 5, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 8, 3, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['spear', 8, 7, 0, 'hold'], ['archer', 9, 1, 0, 'guard']],
  names: ACRE,
  size: [6, 7], spots: [[3, 5], [2, 3], [2, 5], [4, 4], [1, 4]], choose: 'preaux turnhamS harcourtR duBoisW blondelN garnierN besace pisanCaptain stpolH carronB',
  win: 'mashtub',
  turns: [
    [1, [], I(null, '이튿날 아침 세 시쯤, 온 군대가 밥을 먹는 사이 리처드의 시종들과 피사 사람들이 무너진 탑으로 기어올랐다. 레스터 백작과 앙드레 드 쇼비니, 솔즈베리 주교의 깃발이 뒤따랐다.'), G('hubertW')('다친 사람은 내 뒤로. 오늘은 주교도 갑옷을 입었소.')],
    [5, [come('infantry-1', 'infantry-2')], I(null, '튀르크 사람들이 있는 힘을 다해 몰려와 칼과 창과 그리스 불로 맞섰다.')],
    [8, [weaken(0.88, 'mashtub')], I(null, '밥 먹던 군대가 함께 일어났더라면 그날 도시를 얻었을 것이라고 순례기는 아쉬워했다. 엿새 뒤인 7월 12일, 두 해를 버틴 아크레가 항복했다. 적조차 그들의 용기에 감탄했다.')],
  ],
});

// 1191년 8월 25일. 하이파로 가는 길. 안개 속에서 수레가 습격당했다.
export const baggageTrain = fight('안개 속의 수레', 'ayyubid', `
  ss....f...ff
  ss........mf
  ss.........m
  ss...f....mm
  ss..........
  ss..........
  ss...f....mm
  ss.........m
  ss........mf
  ss....f...ff`, {
  me: [['evrardS', 5, 5], ['hughBurgundy', 5, 4]],
  foe: [['aladil', 10, 5, 4], ['cavalry', 8, 4], ['cavalry', 8, 5], ['cavalry', 7, 2], ['cavalry', 7, 7], ['horsearcher', 9, 2], ['horsearcher', 9, 7], ['archer', 9, 5]],
  names: RIDERS,
  size: [6, 7], spots: [[3, 5], [3, 4], [4, 6], [4, 3], [3, 3]], choose: 'richard chauvigny preaux turnhamS leicesterR harcourtR duBoisW besace jacques carronB',
  win: 'aladil',
  turns: [
    [1, [], I(null, '8월 25일, 산과 바다 사이의 좁은 길. 안개가 짙었다. 부르고뉴 공이 맡은 후위가 처지자 사라센이 골짜기에서 쏟아져 내려와 수레와 사람을 바다 쪽으로 몰아붙였다.'), G('hughBurgundy')('수레를 버리지 마라! 왕께 사람을 보냈다. 올 때까지만 버티면 된다.')],
    [3, [], I(null, '솔즈베리 주교의 사람 에버라드는 오른손이 잘렸다. 그는 눈썹 하나 까딱하지 않고 왼손으로 칼을 바꿔 쥐고 버텼다.')],
    [6, [startle('ayyubid')], N(null, '왕이 말을 달려 벼락처럼 떨어졌다. 그들은 “마카베오의 얼굴을 피하던 옛 필리스티아 사람처럼” 달아났다. 이날 기욤 데 바르가 너무도 잘 싸워서, 왕은 메시나에서 품었던 노여움을 풀었다.')],
  ],
});

// 1191년 8월 30일. 메를에서 카이사레아로
export const merla = fight('불볕 아래 메를', 'ayyubid', `
  ss.......f...
  ss....f......
  sss.........f
  ss...........
  ss.....rr....
  ss....rr.....
  sss..........
  ss.......f...
  ss....f.....f`, {
  me: [['richard', 4, 3], ['garnierN', 4, 6]],
  foe: [['taqi', 11, 4, 4, 'hold'], ['horsearcher', 9, 2], ['horsearcher', 9, 6], ['horsearcher', 10, 3], ['cavalry', 11, 5], ['cavalry', 11, 2], ['archer', 9, 7], ['infantry', 9, 4], ['cavalry', 11, 7, 0, 'hold']],
  names: RIDERS,
  size: [6, 7], spots: [[5, 3], [5, 4], [4, 4], [4, 5], [3, 4], [3, 6]], choose: MARCH,
  win: 'taqi',
  turns: [
    [1, [], N(null, '8월 30일, 두 기사단이 맨 뒤를 맡고 왕이 앞장섰다. 카이사레아까지 스물네 킬로미터. 뜨거운 모래 위에서 쓰러져 죽는 사람이 적지 않았다.'), G('garnierN')('활 쏘는 말은 붙잡으면 별것 아닙니다. 멀리 두면 끝이 없지요.')],
    [4, [come('cavalry-1', 'cavalry-2')]],
    [8, [startle('ayyubid')], N(null, '왕이 달라붙는 무리를 쫓아냈다. 병든 사람들은 모두 배에 실어 바다로 보냈다.')],
  ],
});

// 1191년 9월 1일. 카이사레아의 강. 큰 창을 든 아야즈가 쓰러졌다.
export const caesareaLance = fight('아야즈의 큰 창', 'ayyubid', `
  ss....f.....f
  ss...........
  sss..rr......
  ss..rr...f...
  ss...........
  ss..rr.......
  sss..rr..f...
  ss...........
  ss....f.....f`, {
  me: [['richard', 3, 4]],
  foe: [['ayazTawil', 10, 4, 7], ['cavalry', 9, 3], ['cavalry', 9, 5], ['horsearcher', 9, 1], ['horsearcher', 9, 7], ['archer', 10, 2, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['cavalry', 11, 4, 0, 'hold']],
  names: RIDERS,
  size: [5, 6], spots: [[3, 3], [3, 5], [2, 4], [3, 1], [3, 7]], choose: HOST,
  win: 'ayazTawil',
  turns: [
    [1, [], N(null, '9월 1일, 군대는 카이사레아를 떠났다. 기사들은 가운데서 걷고, 산 쪽의 보병이 담처럼 그들을 가렸다. 바다 쪽의 보병은 짐을 지고 가다가 지친 벗과 자리를 바꾸었다.'), G('richard')('걸으면서 쏘고, 쏘면서 걷는다! 줄만 안 끊기면 된다.')],
    [3, [], I(null, '사라센에는 아야즈라는 이름난 장수가 있었다. 어찌나 힘이 센지 아무도 그를 말에서 떨어뜨리지 못했고, 그가 든 창은 우리 창 두 자루보다 굵었다.')],
    [7, [startle('ayyubid')], I(null, '그가 쓰러지자 튀르크 사람들은 슬퍼하며 제 말의 꼬리를 잘랐다.')],
  ],
});

// 1191년 9월 3일. 죽은 강에서 소금 강으로. 리처드가 옆구리에 창을 맞았다.
export const saltRiver = fight('죽은 강과 소금 강', 'ayyubid', `
  ss.....f..mm
  ss.........m
  srr.........
  ssrr.....f..
  ss.rr.......
  ss..........
  srrr........
  ss.rrr...f..
  ss.........m
  ss.....f..mm`, {
  me: [['richard', 5, 5], ['sableR', 6, 2], ['stpolH', 6, 7]],
  foe: [['taqi', 10, 5, 5], ['aladil', 9, 2, 3, 'hold'], ['horsearcher', 8, 3], ['horsearcher', 8, 6], ['cavalry', 9, 4], ['cavalry', 9, 6], ['archer', 8, 1], ['archer', 8, 8], ['infantry', 9, 8], ['cavalry', 11, 5, 0, 'hold']],
  names: RIDERS,
  size: [6, 7], spots: [[5, 4], [5, 6], [6, 4], [6, 6], [4, 5]], choose: MARCH,
  win: 'taqi',
  turns: [
    [1, [], N(null, '9월 3일, 바닷가 길이 덤불에 막혀 군대는 산 쪽으로 붙어 걸었다. 맨 뒤의 성전기사단은 말을 너무 많이 잃어 절망할 지경이었다.'), G('sableR')('말 없는 기사가 늘고 있습니다. 전하, 달라붙는 놈들을 한 번만 크게 쫓아 주십시오.')],
    [4, [come('aladil', 'cavalry-3')], N(null, '날아온 창이 왕의 왼쪽 옆구리를 맞혔다. 가벼운 상처는 그를 더 뜨겁게 만들 뿐이었다.')],
    [8, [startle('ayyubid')], N(null, '밤에 죽은 말의 고기를 두고 다툼이 벌어지자 왕이 외치게 했다. 죽은 말을 벗들에게 나눠 주는 사람에게는 산 말 한 마리를 주겠다.')],
  ],
});

// 1191년 9월 7일. 아르수프. 구호기사단이 온종일 맞으며 버텼다.
export const arsufPatience = fight('훌륭한 단장이여, 견디시오', 'ayyubid', arsufMap.rows.join('\n'), {
  me: [['richard', 3, 4], ['garnierN', 6, 5]],
  foe: [['taqi', 11, 5, 5, 'hold'], ['afdal', 11, 7, 3, 'hold'], ['horsearcher', 8, 4], ['horsearcher', 8, 6], ['cavalry', 9, 3], ['cavalry', 9, 7], ['infantry', 8, 5], ['archer', 9, 5], ['horsearcher', 9, 2], ['infantry', 9, 8], ['cavalry', 11, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold']],
  names: RIDERS,
  size: [6, 7], spots: [[6, 4], [6, 6], [5, 5], [5, 4], [5, 6], [6, 3]], choose: MARCH,
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '9월 7일, 숲을 벗어난 들판에서 살라딘의 온 군대가 기다리고 있었다. 후위는 사과를 던지면 사람이나 말에 꼭 맞을 만큼 빽빽했다.'), G('garnierN')('구호기사단이 맨 뒤를 맡겠습니다. 방패를 붙이고 뒷걸음으로 가라!')],
    [4, [come('cavalry-3', 'cavalry-4')], X('garnierN', '전하! 말들이 다 죽어 갑니다. 이대로 맞기만 하면 우리는 겁쟁이로 남습니다. 돌격하게 해 주십시오!'), N('richard', '훌륭한 단장이여, 견뎌 주시오. 한 사람이 모든 곳에 있을 수는 없소.')],
    [7, [come('taqi', 'afdal')], I(null, '왕은 나팔 여섯을 앞과 가운데와 뒤에 둘씩 나누어 두었다. 나팔이 함께 울리면 그때 모두 뛰쳐나가기로 했다.')],
  ],
});

// 같은 날 오후. 나팔보다 먼저 두 기사가 뛰쳐나갔다.
export const arsufCharge = fight('나팔보다 빠른 두 기사', 'ayyubid', `
  sss....f..ffff
  ss........f.ff
  ss..........ff
  ss........f..f
  ss............
  ss............
  ss........f..f
  ss..........ff
  ss........f.ff
  sss....f..ffff`, {
  me: [['richard', 3, 4], ['carronB', 6, 4], ['borrelW', 6, 5]],
  foe: [['aladil', 11, 4, 5, 'hold'], ['qaymaz', 11, 6, 3, 'hold'], ['infantry', 8, 4], ['infantry', 8, 5], ['archer', 8, 2], ['archer', 8, 7], ['cavalry', 9, 3], ['cavalry', 9, 6], ['horsearcher', 10, 2], ['horsearcher', 10, 7], ['cavalry', 12, 5, 0, 'hold']],
  names: RIDERS,
  size: [7, 8], spots: [[5, 4], [5, 5], [6, 3], [6, 6], [5, 3], [5, 6]], choose: MARCH,
  win: 'aladil',
  turns: [
    [1, [], N(null, '신호를 막 내리려던 참에 구호기사단의 원수와 노르만 기사 보두앵 르 카롱이 줄을 뚫고 나갔다. “성 조지!” 하고 외치며 적의 한가운데로 뛰어들었다.'), G('carronB')('더는 못 참겠다! 뒤에서 욕하려면 따라와서 해라!')],
    [2, [], N(null, '왕은 쇠뇌를 떠난 화살보다 빨리 말에 박차를 가했다.'), X('richard', '이미 쏜 화살이다. 그렇다면 온 힘으로 꽂아라! 나팔을 불어!')],
    [6, [startle('ayyubid')], N(null, '기록관 바하 앗딘은 가운데에서 왼쪽으로, 다시 오른쪽으로 달아났지만 어디나 더 심하게 무너져 있었다. 술탄의 깃발 곁에는 열일곱 사람만 남아 있었다.')],
  ],
});

// 같은 날. 앞으로 나가 외따로 떨어진 자크 다벤
export const arsufJacques = fight('자크 다벤의 마지막 싸움', 'ayyubid', `
  ff...f....fff
  f..........ff
  .....f......f
  .............
  .......f.....
  .............
  .....f......f
  f..........ff
  ff...f....fff`, {
  me: [['jacques', 6, 4]],
  foe: [['jurdik', 10, 4, 4], ['cavalry', 8, 3], ['cavalry', 8, 5], ['cavalry', 4, 2], ['cavalry', 4, 6], ['horsearcher', 9, 1], ['horsearcher', 9, 7], ['infantry', 9, 3], ['infantry', 9, 5]],
  names: RIDERS,
  size: [5, 6], spots: [[5, 4], [5, 3], [5, 5], [6, 3], [6, 5]], choose: 'henry carronB borrelW preaux harcourtR stpolH desBarres chauvigny tosnyR',
  win: { hold: 7 },
  turns: [
    [1, [], I(null, '너무 멀리 나아간 플랑드르의 기사 자크 다벤이 말에서 떨어져 둘러싸였다. 세 친척이 곁에 있었다.'), G('jacques')('등을 맞대라. 한 놈씩 데려가면 셈이 맞는다.')],
    [4, [come('cavalry-3', 'cavalry-4')]],
    [6, [weaken(0.88, 'jurdik')], I(null, '이튿날 구호기사와 성전기사들이 그를 찾아냈다. 둘레에 튀르크 사람 열다섯이 누워 있었고, 얼굴은 엉긴 피로 덮여 물로 씻고서야 알아보았다.')],
  ],
});

// 같은 날. 타키 앗딘이 다시 몰아쳤다.
export const arsufTaqi = fight('바지를 그린 깃발', 'ayyubid', arsufMap.rows.join('\n'), {
  me: [['richard', 4, 5], ['desBarres', 4, 6]],
  foe: [['taqi', 11, 5, 6], ['cavalry', 10, 4], ['cavalry', 10, 6], ['cavalry', 11, 4], ['cavalry', 11, 6, 0, 'guard'], ['horsearcher', 11, 3, 0, 'guard'], ['horsearcher', 11, 7, 0, 'guard'], ['cavalry', 10, 1, 0, 'guard'], ['cavalry', 10, 9, 0, 'guard'], ['archer', 12, 5]],
  names: { ...RIDERS, cavalry: '타키 앗딘의 기병' },
  size: [6, 7], spots: [[4, 4], [3, 5], [3, 6], [3, 4], [4, 7], [4, 3]], choose: HOST,
  win: 'taqi',
  turns: [
    [1, [], I(null, '달아나던 튀르크 사람들이 되돌아섰다. 바지 한 벌을 그린 이상한 깃발 아래, 술탄의 조카 타키 앗딘이 골라 뽑은 칠백 기를 이끌고 옆에서 들이쳤다.'), G('desBarres')('뒤쫓느라 흩어지면 저들이 원하는 대로 됩니다. 깃발 곁으로 다시 모이시오!')],
    [4, [come('horsearcher-1', 'horsearcher-2')]],
    [8, [startle('ayyubid')], I(null, '기욤 데 바르가 무리를 이끌고 적과 아군 사이를 갈랐고, 왕은 키프로스에서 얻은 밤색 말을 타고 산 쪽까지 몰아붙였다.')],
  ],
});

// 같은 날 저녁. 천막을 치던 후위로 달려갔다. 열다섯 사람
export const arsufEvening = fight('열다섯 사람의 저녁', 'ayyubid', `
  ss.....f....f
  ss.cc........
  ss.c.........
  ss.......f...
  ss...........
  ss...........
  ss.c.....f...
  ss.cc........
  ss.....f....f`, {
  me: [['richard', 4, 4]],
  foe: [['qaymaz', 10, 4, 5], ['cavalry', 7, 3], ['cavalry', 7, 5], ['infantry', 7, 4], ['horsearcher', 8, 1], ['horsearcher', 8, 7], ['archer', 9, 3], ['archer', 9, 5]],
  names: RIDERS,
  size: [4, 5], spots: [[4, 3], [4, 5], [3, 4], [3, 3], [3, 5]], choose: HOST,
  win: 'qaymaz',
  bonus: 9,
  turns: [
    [1, [], I(null, '이긴 줄 알고 천막을 치던 후위로 또 한 무리가 몰려왔다. 왕은 곁에 있던 열다섯 사람만 데리고 달려가며 외쳤다. “신이여, 성묘여, 도우소서!”'), G('richard')('부르러 갈 틈이 없다. 있는 사람으로 간다!')],
    [4, [come('horsearcher-1', 'horsearcher-2')]],
    [7, [startle('ayyubid')], N(null, '왕은 이날처럼 고귀한 사라센이 많이 죽은 날이 지난 마흔 해 동안 없었다고 편지에 적었다. 그쪽의 기록관도 숨기지 않았다. “술탄의 마음에 가득한 슬픔을 신만이 아신다.”')],
  ],
});
