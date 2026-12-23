import { G, HOLY, I, N, RAID, X, come, fight, mirror, startle, weaken } from './kit.js';
import { jaffaTents as tentsMap } from '../saladin/acre.js';

// 1191년 가을부터 1192년 8월까지. 야파와 람라, 두 번 돌아선 예루살렘 길, 다룸, 둥근 저수지, 야파의 새벽.
// 『리처드 왕의 순례기』와 노게이트의 전기를 따른다.
const RIDERS = { horsearcher: '튀르크 궁기병', cavalry: '튀르크 기병', infantry: '누비아 보병', archer: '베두인 궁수' };
const FORT = { infantry: '요새의 수비병', spear: '요새의 창병', archer: '성벽의 궁병' };

// 1191년 9월 29일 무렵. 야파 근처. 잠든 왕을 덮친 무리에게 기욤 드 프레오가 “내가 왕이다” 하고 외쳤다.
export const falconry = fight('내가 멜렉이다', 'ayyubid', `
  f..ff....f..f
  .............
  ..f.......f..
  .............
  .....ff......
  .............
  ..f.......f..
  .............
  f...f....ff.f`, {
  me: [['richard', 3, 3], ['preaux', 4, 5]],
  foe: [['jurdik', 9, 4, 5], ['cavalry', 7, 2], ['cavalry', 7, 6], ['horsearcher', 9, 1], ['horsearcher', 9, 7], ['horsearcher', 10, 3], ['cavalry', 1, 1], ['cavalry', 1, 7]],
  names: RIDERS,
  size: [4, 5], spots: [[3, 4], [4, 3], [3, 5], [4, 6]], choose: 'chauvigny mauleonR turnhamS turnhamR hubertW leicesterR harcourtR duBoisW sableR besace',
  win: { hold: 7 },
  turns: [
    [1, [], I(null, '야파 근처로 매사냥을 나간 왕이 지쳐 나무 아래서 잠들었다. 말발굽 소리에 깨어 키프로스의 밤색 말에 뛰어오르자 튀르크 사람들은 달아나는 척하며 숨어 있던 무리에게로 끌고 갔다.'), G('richard')('함정이다! 너무 멀리 왔어. 서로 떨어지지 마라.')],
    [4, [come('cavalry-3', 'cavalry-4')], I('preaux', '사라센 사람들아, 내가 멜렉이다! 내가 왕이다!')],
    [6, [weaken(0.85, 'jurdik')], I(null, '무리가 기욤 드 프레오를 왕인 줄 알고 끌고 가는 사이 진짜 왕은 빠져나왔다. 리처드는 한 해 뒤 떠나는 배에 오르기 전에, 에미르 열 사람을 내주고 그를 되찾아 온다.')],
  ],
});

// 1191년 10월 30일. 람라 평원
export const ramlaScouts = fight('람라 평원의 정찰대', 'ayyubid', `
  ...f.....f...
  .............
  f...........f
  .....f.......
  .............
  .......f.....
  f...........f
  .............
  ...f.....f...`, {
  me: [['richard', 2, 4]],
  foe: [['dildirim', 10, 4, 4], ['horsearcher', 7, 2], ['horsearcher', 7, 6], ['horsearcher', 8, 3], ['cavalry', 9, 5], ['cavalry', 9, 1], ['cavalry', 9, 7], ['archer', 10, 2]],
  names: RIDERS,
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: RAID,
  win: 'dildirim',
  turns: [
    [1, [], N(null, '10월 30일, 람라 쪽 평원을 “돌아다니던” 왕이 사라센의 정찰대를 보자 망설임 없이 달려들었다. 그는 어느 싸움에서나 가장 먼저 치고 가장 늦게 돌아오기를 즐겼다.'), G('richard')('저쪽은 가볍고 빠르다. 물러나는 척하면 따라가지 말고 줄을 지켜.')],
    [4, [come('cavalry-2', 'cavalry-3')]],
    [7, [startle('ayyubid')], N(null, '여럿이 쓰러지고 나머지는 흩어졌다. 벗들은 왕이 혼자 다니는 것을 말렸지만 아무도 그 버릇을 고치지 못했다.')],
  ],
});

// 1191년 11월 6일. 이븐이브라크. 먹이를 구하러 간 성전기사들을 구했다.
export const ibnIbrak = fight('내가 보낸 사람들이다', 'ayyubid', `
  ff...........f
  f.............
  .....f........
  .........f....
  ..............
  ..............
  .....f...f....
  f.............
  ff...........f`, {
  me: [['richard', 1, 4], ['chauvigny', 7, 4], ['sableR', 8, 5]],
  foe: [['aladil', 12, 4, 5, 'hold'], ['cavalry', 9, 4], ['cavalry', 9, 5], ['cavalry', 7, 2], ['cavalry', 7, 7], ['horsearcher', 10, 2], ['horsearcher', 10, 7], ['cavalry', 6, 1], ['cavalry', 6, 7], ['archer', 11, 5]],
  names: RIDERS,
  size: [6, 7], spots: [[7, 5], [8, 4], [2, 4], [1, 5], [2, 3], [1, 3]], choose: HOLY,
  win: 'rout',
  turns: [
    [1, [], N(null, '11월, 말먹이를 구하러 나간 시종들과 성전기사 몇이 이븐이브라크에서 큰 무리에 둘러싸였다. 앙드레 드 쇼비니와 레스터 백작이 먼저 뛰어들었다.'), G('sableR')('말에서 내려 등을 맞대라. 왕의 깃발이 보일 때까지만!')],
    [2, [], N(null, '뒤따라온 벗들이 이미 늦었다며 왕을 말렸다. 왕이 잘못되면 그리스도 세계가 끝장난다는 것이었다.'), N('richard', '내가 보낸 사람들이다. 나 없이 죽게 한다면 다시는 나를 왕이라 부르지 마라.')],
    [5, [come('aladil')]],
    [8, [startle('ayyubid')], N(null, '왕은 고삐를 놓고 번개처럼 적의 한가운데로 뛰어들었다. 짐승처럼 달아나거나, 쓰러지거나, 붙잡히거나 셋 중 하나였다.')],
  ],
});

// 1191년 12월. 라믈라 근처. 레스터 백작이 말을 잃었다. 리처드는 이 싸움에 없었다.
export const leicesterRamla = fight('레스터 백작의 말', 'ayyubid', `
  ..rr......f..
  ...r.........
  f..rr.....f..
  ...r.........
  .............
  ...r.........
  f..rr.....f..
  ...r.........
  ..rr......f..`, {
  me: [['leicesterR', 5, 4]],
  foe: [['qaymaz', 11, 4, 4, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 5], ['cavalry', 7, 1], ['cavalry', 7, 7], ['horsearcher', 9, 2], ['horsearcher', 9, 6], ['archer', 10, 5]],
  names: RIDERS,
  size: [5, 6], spots: [[5, 3], [5, 5], [4, 4], [6, 4], [5, 2]], choose: 'chauvigny garnierN stpolH carronB desBarres henry hubertW besace turnhamS',
  win: 'qaymaz',
  turns: [
    [1, [], I(null, '1191년 12월, 비가 쉬지 않는 라믈라. 성난 레스터 백작이 몇 사람만 데리고 큰 무리를 뒤쫓다가 강을 건넌 곳에서 둘러싸였다.'), G('leicesterR')('강을 등졌다. 물러설 데가 없으니 앞만 보면 된다!')],
    [4, [], I(null, '백작의 말이 죽었다. 로베르 드 뉴버그라는 기사가 제 말에서 내려 고삐를 백작에게 건넸다. 순례기는 이보다 더 고귀한 일은 없다고 적었다.')],
    [7, [startle('ayyubid'), weaken(0.9, 'qaymaz')], I(null, '앙드레 드 쇼비니와 벗들이 와서 그들을 데리고 나왔다.')],
  ],
});

// 1192년 1월 3일. 카살 데 플랭의 매복. 북쪽에서 나타난 왕의 깃발
export const casalPlains = fight('포벨이 달려온 아침', 'ayyubid', `
  f...ff...f...
  .........f...
  ..f..........
  .............
  .............
  ......cc.....
  ..f...c......
  .........f...
  f...ff...f..f`, {
  me: [['richard', 6, 1]],
  foe: [['jurdik', 7, 7, 4], ['cavalry', 6, 4], ['cavalry', 8, 4], ['horsearcher', 5, 6], ['horsearcher', 9, 6], ['horsearcher', 11, 4], ['cavalry', 11, 6], ['archer', 7, 6]],
  names: RIDERS,
  size: [4, 5], spots: [[5, 1], [7, 1], [6, 2], [7, 2]], choose: RAID,
  win: 'jurdik',
  bonus: 9,
  turns: [
    [1, [], N(null, '1192년 1월 3일. 예루살렘 쪽으로 옮겨 가는 군대를 노리고 튀르크 사람들이 카살 데 플랭 곁에 숨어 있었다. 왕이 남쪽에 있는 줄만 알았는데, 북쪽에서 왕의 깃발이 나타났다.'), G('richard')('셋 셀 때까지 나를 따라오는 사람만 데려간다. 하나!')],
    [4, [come('horsearcher-3', 'cavalry-3')]],
    [7, [startle('ayyubid')], N(null, '포벨을 탄 왕은 벗들이 따라오기도 전에 두 사람을 떨어뜨렸다. 스무 사람쯤이 죽거나 붙잡혔다.')],
  ],
});

// 1192년 1월 말. 다룸 앞. 끌려가던 그리스도인을 풀어 주었다.
export const captives = fight('사슬에 묶인 행렬', 'ayyubid', `
  ss.....f...cc
  ss........c.c
  ss........c.c
  ss...........
  ss...........
  ss...........
  ss........c.c
  ss........c.c
  ss.....f...cc`, {
  me: [['richard', 3, 4]],
  foe: [['darumEmir', 9, 4, 4], ['cavalry', 7, 3], ['cavalry', 7, 5], ['infantry', 8, 4], ['horsearcher', 8, 1], ['horsearcher', 8, 7], ['archer', 10, 1, 0, 'guard'], ['archer', 10, 7, 0, 'guard']],
  names: { ...RIDERS, infantry: '행렬의 감시병', archer: '다룸의 궁병' },
  size: [4, 5], spots: [[3, 3], [3, 5], [2, 4], [4, 4]], choose: HOLY,
  win: 'darumEmir',
  bonus: 9,
  turns: [
    [1, [], I(null, '성벽을 다시 쌓던 아스칼론에서 왕이 기사 몇과 다룸을 살피러 나갔다. 마침 이집트로 끌려가던 그리스도인 포로의 긴 줄과 마주쳤다.'), G('richard')('사슬 소리가 나는 쪽으로 가라. 감시하는 놈들이 성으로 들어가기 전에 끝내야 한다.')],
    [3, [weaken(0.9, 'infantry-1')], I(null, '왕의 깃발을 알아본 감시병들은 포로를 버리고 성으로 달아났다.')],
    [6, [], N(null, '스무 사람이 붙잡히고 사슬에 묶였던 사람들이 모두 풀려났다. 시인 앙브루아즈는 신이 갇힌 이들의 성인 레오나르 대신 리처드 왕을 보내셨다고 노래했다.')],
  ],
});

// 1192년 2월. 아크레의 피사와 제노바. 리처드가 오기까지 사흘을 버텼다.
export const pisaGenoa = fight('피사와 제노바', 'crusader', `
  sss.........f
  sscccc.......
  ssc..c....f..
  ssc..cc......
  ss...........
  ssc..cc......
  ssc..c....f..
  sscccc.......
  sss.........f`, {
  me: [['pisanCaptain', 5, 4]],
  foe: [['hughBurgundy', 10, 4, 4], ['conrad', 11, 5, 4, 'hold'], ['infantry', 8, 3], ['infantry', 8, 5], ['archer', 9, 2], ['archer', 9, 6], ['cavalry', 10, 3], ['cavalry', 11, 7, 0, 'hold']],
  name: '콘라트의 편', names: { infantry: '제노바 뱃사람', archer: '제노바 쇠뇌병', cavalry: '프랑스 기사' },
  size: [5, 6], spots: [[5, 3], [5, 5], [4, 4], [4, 3], [4, 5]], choose: 'turnhamS hubertW garnierN duBoisW leicesterR besace blondelN harcourtR',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1192년 2월, 아크레에서 두 도시의 뱃사람이 칼을 뽑았다. 피사는 리처드와 기의 편, 제노바는 콘라트와 프랑스의 편이었다.'), G('pisanCaptain')('문을 닫아라! 왕께 사람을 보냈다. 돌 던지는 기계도 성벽에 올려!')],
    [3, [weaken(0.88, 'hughBurgundy')], I(null, '부르고뉴 공이 탄 말이 쓰러져 공이 땅에 굴렀다.')],
    [6, [come('conrad', 'cavalry-2')]],
    [8, [], I(null, '사흘째 밤, 왕이 말을 달려 도착했다. 왕이 왔다는 말에 콘라트는 서둘러 티레로 돌아갔다. 이튿날 아침 왕은 두 도시의 사람들을 한자리에 모아 화해시켰다.')],
  ],
});

// 1192년 3월 27일. 미라벨. 야파의 군사들이 한 일
export const mirabel = fight('미라벨 앞의 전리품', 'ayyubid', `
  mm.....f..ccc
  m.........c.c
  ...f.....cc.c
  .........c..c
  .............
  .........c..c
  ...f.....cc.c
  m.........c.c
  mm.....f..ccc`, {
  me: [['jaffaCaptain', 2, 4], ['turnhamR', 2, 3]],
  foe: [['mirabelEmir', 11, 4, 4, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 5], ['spear', 8, 4], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['horsearcher', 6, 1], ['horsearcher', 6, 7], ['infantry', 10, 4, 0, 'hold']],
  names: { ...RIDERS, ...FORT },
  size: [5, 6], spots: [[2, 5], [1, 4], [1, 3], [1, 5]], choose: 'leicesterR carronB harcourtR duBoisW garnierN hubertW besace tosnyR',
  win: 'mirabelEmir',
  turns: [
    [1, [], I(null, '3월 27일, 왕이 아크레에 있는 동안 야파의 군사들이 미라벨까지 말을 달렸다. 살라딘이 헐지 않고 남겨 둔 몇 안 되는 성이었다.'), G('turnhamR')('성은 욕심내지 마십시오. 소 떼와 짐이 밖에 있습니다.')],
    [4, [come('infantry-1', 'spear-1')]],
    [7, [startle('ayyubid')], N(null, '튀르크 사람 서른이 쓰러지고 쉰이 붙잡혔다. 몰고 온 가축과 짐은 금화 이천팔백 닢 값이었다.')],
  ],
});

// 1192년 3월 28일. 다룸 너머. 이집트 땅까지
export const beyondDarum = fight('다룸 너머 네 마장', 'ayyubid', `
  ss......f....
  ss...........
  ss..f......f.
  ss...........
  ss...........
  ss...........
  ss..f......f.
  ss...........
  ss......f....`, {
  me: [['leicesterR', 3, 4], ['chauvigny', 3, 3]],
  foe: [['bedouinSheikh', 12, 4, 4, 'hold'], ['horsearcher', 7, 2], ['horsearcher', 7, 6], ['cavalry', 12, 2, 0, 'hold'], ['cavalry', 12, 6, 0, 'hold'], ['archer', 9, 1], ['archer', 9, 7], ['spear', 11, 3, 0, 'hold'], ['spear', 11, 5, 0, 'hold']],
  names: { ...RIDERS, horsearcher: '베두인 기수' },
  size: [5, 6], spots: [[3, 5], [2, 4], [2, 3], [2, 5]], choose: 'turnhamR carronB harcourtR duBoisW garnierN stpolH besace tosnyR',
  win: 'bedouinSheikh',
  turns: [
    [1, [], N(null, '이튿날에는 아스칼론에서 “말이 있는 사람은 모두” 나섰다. 정찰꾼이 남쪽에 큰 가축 떼가 있다고 알려 온 것이다.'), G('leicesterR')('빨리 치고 빨리 돌아온다. 저쪽 군대가 길을 막으러 올 거야.')],
    [3, [come('cavalry-1', 'cavalry-2')]],
    [5, [come('spear-1', 'spear-2')]],
    [8, [startle('ayyubid')], N(null, '이집트 땅으로 네 마장이나 들어가 말과 나귀와 낙타, 소와 양 떼를 몰고 왔다. 살라딘이 급히 보낸 군사보다 그들이 더 빨랐다.')],
  ],
});

// 1192년 4월 28일. 글랜빌의 로저가 예루살렘 성문 앞을 지나갔다.
export const jerusalemGates = fight('예루살렘 성문 앞을 지나', 'ayyubid', `
  mm...m..ccccc
  m.......c...c
  ........c.c.c
  mm.....cc...c
  m...........c
  .......cc...c
  ..m.....c.c.c
  m.......c...c
  mmm..m..ccccc`, {
  build: 'islam',
  me: [['glanvilleR', 1, 4]],
  foe: [['gateEmir', 8, 4, 4], ['cavalry', 6, 2], ['cavalry', 6, 6], ['infantry', 7, 4], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 10, 3, 0, 'hold'], ['infantry', 10, 5, 0, 'hold']],
  names: { ...RIDERS, infantry: '예루살렘 수비병', archer: '성문 위의 궁병' },
  size: [4, 5], spots: [[2, 4], [1, 5], [2, 3], [2, 5]], choose: 'turnhamR harcourtR duBoisW tosnyR carronB blondelN besace',
  win: 'gateEmir',
  bonus: 10,
  turns: [
    [1, [], I(null, '4월 28일, 블랑슈가르드를 지키던 글랜빌의 로저가 산길을 거슬러 올라가 예루살렘의 성문 앞에 나타났다.'), G('glanvilleR')('성을 얻으러 온 게 아니다. 문 앞의 놈들만 몇 데려가자. 왕께 드릴 선물이다.')],
    [5, [come('cavalry-3', 'infantry-2')]],
    [7, [startle('ayyubid')], I(null, '그는 붙잡은 사라센 몇을 끌고 돌아왔다. 온 군대가 바라던 성벽을 가장 가까이서 본 사람 가운데 하나였다.')],
  ],
});

// 1192년 5월 2일 새벽. 푸르비아
export const furbia = fight('칼과 방패만 들고', 'ayyubid', `
  sss....f.....
  ss.......f...
  ss..f........
  ss...........
  ss...........
  ss...........
  ss..f.....f..
  ss...........
  sss....f.....`, {
  me: [['richard', 5, 4]],
  foe: [['furbiaEmir', 9, 4, 4], ['cavalry', 7, 3], ['cavalry', 7, 5], ['horsearcher', 8, 2], ['horsearcher', 8, 6], ['infantry', 8, 4], ['cavalry', 5, 0], ['cavalry', 5, 8]],
  names: RIDERS,
  size: [3, 4], spots: [[4, 4], [4, 3], [4, 5]], choose: RAID,
  win: 'furbiaEmir',
  bonus: 9,
  turns: [
    [1, [], N(null, '5월 1일 밤, 왕은 가자와 아스칼론 사이 푸르비아에서 잤다. 새벽에 튀르크 사람들이 잠든 진영을 노렸지만, 가장 먼저 깬 사람이 왕이었다.'), X('richard', '갑옷? 그걸 입을 동안 저놈들이 기다려 준다더냐?')],
    [4, [come('cavalry-3', 'cavalry-4')]],
    [6, [startle('ayyubid')], N(null, '왕은 침대에서 나온 그대로 칼과 방패만 들고 나가 넷을 쓰러뜨리고 일곱을 붙잡았다. 나머지는 그의 얼굴을 보고 달아났다.')],
  ],
});

// 1192년 5월 17일부터 22일. 다룸. 탑 열일곱
export const darumWalls = fight('다룸의 탑 열일곱', 'ayyubid', `
  ss....rcccccc
  ss....rc....c
  ss....rcc.c.c
  ss....rc....c
  ss..........c
  ss....rc....c
  ss....rcc.c.c
  ss....rc....c
  ss....rcccccc`, {
  me: [['richard', 3, 4], ['pisanCaptain', 3, 3]],
  foe: [['darumEmir', 11, 4, 5, 'hold'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['archer', 7, 1, 0, 'guard'], ['infantry', 5, 2], ['infantry', 5, 6], ['cavalry', 5, 4], ['infantry', 9, 4, 0, 'hold'], ['spear', 9, 3, 0, 'hold'], ['spear', 9, 5, 0, 'hold']],
  names: { ...RIDERS, ...FORT, archer: '탑 위의 궁병' },
  size: [6, 7], spots: [[3, 5], [2, 4], [4, 4], [2, 3], [2, 5]], choose: 'chauvigny turnhamR hubertW leicesterR harcourtR duBoisW besace henry tosnyR pisanCaptain',
  win: 'darumEmir',
  turns: [
    [1, [], N(null, '5월 17일, 왕은 자기 군사만으로 이집트 길목의 큰 성 다룸 앞에 천막을 쳤다. 배로 온 돌 던지는 기계를 왕과 귀족들이 어깨에 메고 땀을 뻘뻘 흘리며 모랫길 천오백 미터를 날랐다.'), G('pisanCaptain')('알레포에서 온 땅꾼들이 벽 밑을 파고 있습니다. 그동안 앞에서 눈길을 끌어 주십시오.')],
    [5, [weaken(0.88, 'spear-1', 'archer-1', 'archer-2')], N(null, '기계 셋이 밤낮으로 돌을 던졌다. 하나는 왕이 몸소 부렸다. 성문이 부서지고 불이 붙었다.')],
    [9, [startle('ayyubid')], I(null, '나흘째, 시종들이 무너진 벽을 넘었다. 가장 먼저 성벽에 깃발을 올린 사람은 앙드레 드 쇼비니의 스티븐이었다. 큰 탑에 갇힌 삼백 명이 항복했다. 이튿날에야 부르고뉴 공의 프랑스군이 도착했다.')],
  ],
});

// 1192년 5월 28일. 무화과의 성
export const figCastle = fight('무화과의 성', 'ayyubid', `
  mmm.....mmmm
  mm..f...cccm
  m......cc.cm
  .......c..cm
  ...........m
  .......c..cm
  m......cc.cm
  mm..f...cccm
  mmm.....mmmm`, {
  me: [['richard', 1, 4]],
  foe: [['qaysac', 9, 4, 5, 'hold'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['horsearcher', 6, 2], ['horsearcher', 6, 6], ['spear', 7, 4, 0, 'hold'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 8, 4, 0, 'hold']],
  names: { ...RIDERS, ...FORT },
  size: [6, 7], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [2, 3], [2, 5]], choose: HOLY,
  win: 'qaysac',
  turns: [
    [1, [], I(null, '정찰꾼이 알려 왔다. 다룸을 도우러 왔던 에미르 카이사크가 천 명을 데리고 “무화과의 성”을 다시 고치고 있다는 것이었다.'), G('richard')('벽이 마르기 전에 가야지. 아스칼론의 군사도 모두 불러라.')],
    [4, [come('cavalry-1', 'cavalry-2')]],
    [7, [startle('ayyubid')], I(null, '다룸 소식에 겁먹은 그들은 이미 성을 비우고 있었다. 거의 빈 성에서 싸운 사람은 많지 않았다. 여기 실린 싸움의 크기는 게임을 위한 것이다.')],
  ],
});

// 1192년 6월 12일 새벽. 엠마우스의 샘. 몽주아에서 예루살렘을 보았다.
export const emmausSpring = fight('엠마우스의 샘', 'ayyubid', `
  mmm...f..mmmm
  mm........mmm
  m...f......mm
  ......rr...m.
  .....r.......
  ......r......
  m...f......mm
  mm........mmm
  mmm..f...mmmm`, {
  me: [['richard', 2, 4]],
  foe: [['ambushEmir', 9, 4, 5], ['cavalry', 7, 5], ['cavalry', 8, 2], ['cavalry', 8, 6], ['horsearcher', 9, 1], ['horsearcher', 9, 7], ['archer', 10, 5], ['infantry', 8, 5]],
  names: RIDERS,
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5]], choose: RAID,
  win: 'ambushEmir',
  bonus: 10,
  turns: [
    [1, [], N(null, '6월 12일, 해도 뜨기 전에 왕이 안장에 올랐다. 엠마우스의 샘가에 매복이 있다는 말을 들은 것이다. 이번에는 숨은 쪽이 놀랄 차례였다.'), G('richard')('아직 물통을 채우고 있다. 활을 쥐기 전에 들이친다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')]],
    [7, [startle('ayyubid')], N(null, '스무 사람이 쓰러지고 술탄의 전령이 붙잡혔다. 왕은 달아나는 무리를 산 위까지 쫓다가 고개를 들었다. 눈앞에 예루살렘이 또렷하게 보였다.')],
  ],
});

// 같은 날. 베트누바의 진영. 구호기사 로베르 드 브뤼주가 명령을 어기고 뛰쳐나갔다.
export const brugesCharge = fight('로베르 드 브뤼주의 돌출', 'ayyubid', `
  mm....f...mmm
  m..........mm
  .....f......m
  .............
  .............
  .............
  .....f......m
  m..........mm
  mm....f...mmm`, {
  me: [['brugesR', 4, 4], ['stpolH', 1, 3]],
  foe: [['dildirim', 10, 4, 4], ['cavalry', 8, 4], ['cavalry', 8, 2], ['cavalry', 8, 6], ['horsearcher', 10, 3], ['horsearcher', 10, 5], ['infantry', 9, 1], ['infantry', 9, 7], ['cavalry', 11, 5, 0, 'hold']],
  names: RIDERS,
  size: [6, 7], spots: [[1, 4], [1, 5], [2, 4], [2, 3], [2, 5]], choose: 'hubertW garnierN desBarres hughBurgundy carronB leicesterR henry besace duBoisW',
  win: 'dildirim',
  turns: [
    [1, [], I(null, '왕이 샘가에 가 있는 사이 튀르크 이백 기가 산에서 내려와 프랑스군의 천막 앞을 휘저었다. 구호기사 로베르 드 브뤼주가 줄을 지키라는 단장의 명령을 잊고 홀로 뛰쳐나갔다.'), G('brugesR')('벌은 나중에 받겠소! 저 번쩍이는 갑옷부터 떨어뜨리고!')],
    [4, [come('cavalry-1', 'infantry-1', 'infantry-2')]],
    [7, [startle('ayyubid')], I(null, '그의 창이 한 튀르크 기수의 갑옷을 꿰뚫어 등까지 나갔다. 단장은 말에서 내려 규율의 벌을 받으라고 했지만, 귀족들이 무릎을 꿇고 빌어 용서받았다.')],
  ],
});

// 1192년 6월 17일. 야파에서 오던 보급대. 보두앵 르 카롱이 세 번 말에서 떨어졌다.
export const carronConvoy = fight('세 번 떨어진 보두앵', 'ayyubid', `
  m...f....f..m
  ............m
  ..f......f...
  .............
  .............
  .............
  ..f......f...
  ............m
  m...f....f..m`, {
  me: [['carronB', 6, 4], ['leicesterR', 1, 4]],
  foe: [['ambushEmir', 10, 4, 4], ['cavalry', 8, 3], ['cavalry', 8, 5], ['cavalry', 4, 1], ['cavalry', 4, 7], ['horsearcher', 9, 1], ['horsearcher', 9, 7], ['horsearcher', 7, 0], ['archer', 9, 4]],
  names: RIDERS,
  size: [6, 7], spots: [[5, 4], [5, 3], [5, 5], [6, 3], [6, 5]], choose: 'tosnyR garnierN harcourtR duBoisW hubertW besace chauvigny desBarres',
  win: 'ambushEmir',
  turns: [
    [1, [], I(null, '6월 17일, 야파에서 식량을 싣고 오던 줄의 뒤꽁무니가 떨어졌다. 라믈라 근처 산에서 튀르크 기병이 앞다투어 달려 내려왔다. 수레를 지킨 사람은 보두앵 르 카롱이었다.'), G('carronB')('또 말이 죽었어! 누가 말 좀 빌려다오. 이번에는 꼭 돌려주마!')],
    [4, [come('cavalry-3', 'cavalry-4')], I(null, '그는 세 번 말을 잃고 세 번 다른 말에 올랐다. 시종이 눈앞에서 목숨을 잃는데도 자리를 지켰다.')],
    [7, [startle('ayyubid')], I(null, '레스터 백작이 와서 적을 파리처럼 쫓아냈다.')],
  ],
});

// 1192년 6월 24일. 둥근 저수지의 대상
export const roundCistern = fight('둥근 저수지의 대상', 'ayyubid', `
  mm....f..mmmm
  m..........mm
  ......f.....m
  .............
  ..f...rr.....
  .....rrr.....
  ......r......
  ..f.........m
  m..........mm
  mm...f...mmmm`, {
  me: [['richard', 1, 5], ['hughBurgundy', 1, 4]],
  foe: [['aslam', 11, 3, 5, 'hold'], ['falakDin', 9, 5, 4], ['horsearcher', 7, 2], ['horsearcher', 7, 8], ['cavalry', 8, 4], ['cavalry', 8, 7], ['infantry', 9, 3, 0, 'guard'], ['infantry', 9, 6, 0, 'guard'], ['archer', 10, 2, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['cavalry', 11, 5, 0, 'hold']],
  names: { ...RIDERS, infantry: '대상의 호위', archer: '이집트 궁수' },
  size: [7, 8], spots: [[1, 3], [1, 6], [2, 5], [2, 3], [0, 5], [0, 4]], choose: 'hughBurgundy leicesterR desBarres carronB hubertW duBoisW besace garnierN tosnyR brugesR',
  win: 'falakDin aslam',
  turns: [
    [1, [], N(null, '6월 23일 밤, 시리아 사람 정찰꾼이 갈라티아의 왕에게 달려왔다. 이집트에서 오는 어마어마한 대상이 둥근 저수지 곁에서 자고 있다는 것이었다. 왕은 달빛 아래 말을 달렸다.'), G('richard')('명예를 아낀다면 짐은 쳐다보지도 마라. 먼저 군사를 부순다!')],
    [2, [], I(null, '왕이 믿지 못해 다시 보낸 정찰꾼들은 베두인 옷을 입고 있었다. 말을 거는 보초에게는 “사냥에서 돌아오는 길”이라고 아랍말로 대답했다.')],
    [6, [come('aslam', 'cavalry-3')], N(null, '산으로 물러났던 아슬람이 옆길로 기병을 내려보냈다.')],
    [9, [startle('ayyubid')], N(null, '낙타 사천 마리, 금과 은, 비단과 자줏빛 옷감, 곡식과 설탕과 향료가 넘어왔다. 살라딘의 서기는 이보다 술탄을 더 슬프게 한 소식은 없었다고 적었다.')],
  ],
});

// 1192년 8월 1일. 야파 상륙. 붉은 갤리
export const jaffaLanding = fight('붉은 갤리의 왕', 'ayyubid', `
  sssss.....f..
  ssscccccc....
  sssc....c..f.
  ss.c.........
  ss.....c.....
  ss.c....c....
  sssc....c..f.
  ssscccccc....
  sssss........
  ssssss....f..`, {
  me: [['richard', 2, 4]],
  foe: [['jaffaEmir', 7, 3, 5, 'hold'], ['infantry', 3, 3, 0, 'guard'], ['infantry', 4, 4, 0, 'guard'], ['spear', 3, 5, 0, 'guard'], ['cavalry', 6, 4], ['archer', 5, 2, 0, 'hold'], ['archer', 5, 6, 0, 'hold'], ['cavalry', 9, 3], ['cavalry', 9, 5], ['horsearcher', 10, 4], ['infantry', 6, 5, 0, 'hold']],
  names: { ...RIDERS, infantry: '물가의 병사', spear: '물가의 창병' },
  size: [5, 6], spots: [[2, 3], [2, 5], [6, 9], [7, 9], [5, 8]], choose: 'barresP harcourtR leicesterR chauvigny henry turnhamS duBoisW pisanCaptain besace mauleonR',
  win: 'jaffaEmir',
  turns: [
    [1, [], I(null, '8월 1일 새벽, 귀국하려던 왕이 야파가 위태롭다는 말에 배를 돌려 왔다. 이미 해변은 적으로 가득했다. 그때 사제 하나가 성에서 바다로 뛰어내려 헤엄쳐 왔다. “아직 살아 있습니다! 저 성채에서 목을 내밀고 전하를 기다립니다!”'), N('richard', '신이 우리를 여기로 보내셨으니, 함께 죽자. 가지 않는 자에게 저주가 있으라!')],
    [2, [], I(null, '붉은 갤리에 붉은 덮개, 붉은 깃발. 왕은 갑옷의 다리받이도 없이 허리까지 차는 물로 맨 먼저 뛰어들었다.'), G('richard')('나무토막이든 통이든 다 끌어다 벽을 쌓아라. 물가에 발 디딜 데부터 만든다!')],
    [6, [come('cavalry-1', 'cavalry-2')], I(null, '왕은 성전기사단의 집으로 이어지는 돌계단을 찾아 올라갔다. 성안에는 삼천 명이 약탈을 하고 있었다. 그는 가장 먼저, 혼자 들어섰다.')],
    [9, [startle('ayyubid')], I(null, '성벽에 왕의 깃발이 오르자 성채의 사람들이 울며 쏟아져 나왔다. 살라딘은 천막을 걷고 뒤로 물러났다.')],
  ],
});

// 1192년 8월 5일. 야파 천막의 새벽. 말은 열 필 남짓
export const jaffaDawn = fight('말 열 필의 새벽', 'ayyubid', tentsMap.rows.join('\n'), {
  me: [['richard', 5, 5], ['leicesterR', 4, 4], ['mauleonR', 4, 6]],
  foe: [['saladin', 13, 5, 6, 'hold'], ['aladil', 11, 4, 4, 'hold'], ['cavalry', 9, 3], ['cavalry', 9, 5], ['cavalry', 9, 7], ['horsearcher', 10, 2], ['horsearcher', 10, 8], ['cavalry', 11, 6], ['horsearcher', 12, 3], ['horsearcher', 12, 7], ['infantry', 11, 1], ['infantry', 11, 9]],
  names: { ...RIDERS, cavalry: '살라딘의 기병' },
  size: [7, 8], spots: [[5, 4], [5, 6], [4, 5], [6, 5], [5, 3], [5, 7]], choose: 'henry harcourtR turnhamS duBoisW pisanCaptain besace hubertW chauvigny barresP',
  win: { hold: 10 },
  turns: [
    [1, [], I(null, '8월 5일 새벽. 들판에 나온 제노바 사람이 말 울음소리를 듣고 하늘을 보니 쇠모자들이 번쩍였다. “무기를 들어라!” 왕은 겨우 갑옷을 걸쳤고, 어떤 이는 바지도 못 입었다. 쓸 만한 말은 열 필쯤이었다.'), I('richard', '달아날 곳은 없다. 마음을 굳게 먹어라. 첫 줄은 무릎을 꿇고 방패를 세우고, 창끝을 말의 가슴에 겨누어라. 두 사람 사이마다 쇠뇌수를 둔다.')],
    [4, [come('horsearcher-3', 'horsearcher-4')], I(null, '일곱 무리의 기병이 다섯 번 여섯 번 달려들었다가 창 숲 앞에서 돌아섰다. 왕은 말에서 떨어진 레스터 백작을 다시 태우고, 붙잡혀 가던 라울 드 모레옹을 되찾아 왔다.')],
    [6, [], I(null, '알아딜이 사람을 보내 좋은 말 두 필을 왕에게 주었다. 왕은 고맙게 받았다. “오늘 같은 날에는 더한 원수가 보낸 말이라도 받겠소.”')],
    [8, [come('aladil', 'infantry-1', 'infantry-2'), startle('ayyubid')], I(null, '화려한 갑옷의 에미르가 홀로 달려들자 왕의 칼이 머리와 어깨와 오른팔까지 단번에 잘랐다. 그 뒤로 왕의 둘레에는 넓은 빈터가 생겼다. 저녁에 왕과 말은 온몸에 화살이 꽂혀 고슴도치 같았다.')],
  ],
});
