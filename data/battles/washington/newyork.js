import { F, G, I, come, fight, sail, startle, weaken } from './kit.js';

// 1776년 여름부터 1777년 1월까지. 뉴욕을 잃고 델라웨어강을 건너기까지. 어빙의 『워싱턴의 생애』를 따른다.

// 1776년 8월 27일. 롱아일랜드. 스털링 경
export const longIsland = fight('고와누스의 메릴랜드 사람들', 'crown', `
  ssf...ff....f.
  ss....f...ff..
  srr.......f...
  s.rr..cc......
  s..rr.cc......
  s...rr........
  s...rr...f....
  s..rr.........
  ss.....f...ff.
  sss...ff....f.`, {
  me: [['stirling', 8, 6], ['smallwood', 9, 5]],
  foe: [['cornwallis', 6, 5, 3, 'guard'], ['grantJ', 12, 7, 2], ['heister', 12, 2, 2], ['infantry', 11, 5], ['infantry', 10, 8], ['musket', 11, 3], ['musket', 7, 2, 0, 'guard'], ['infantry', 6, 7, 0, 'guard'], ['cannon', 13, 5, 0, 'hold']],
  size: [6, 7], spots: [[8, 5], [9, 6], [8, 7], [9, 7], [8, 4], [10, 6]], choose: 'thacher gistM haslet hand sullivan hamiltonA putnam weedon',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1776년 8월 27일. 클린턴이 밤새 비어 있던 자메이카 고개로 돌아왔다. 앞의 적만 보던 롱아일랜드의 군사는 아침에 등 뒤의 대포 소리를 들었다. 설리번은 사로잡혔다. 스털링 경에게는 메릴랜드 사람들이 남았다.'), G('stirling')('뒤의 돌집을 콘월리스가 차지했소. 개울 건너로 남은 군사가 빠져나갈 동안 우리가 저 집을 붙들고 있어야 하오.')],
    [3, [come('cornwallis')], I(null, '메릴랜드의 다섯 중대가 돌집으로 여러 번 달려들었다. 언덕에서 지켜보던 워싱턴은 두 손을 맞잡았다.')],
    [5, [], I(null, '“아, 오늘 얼마나 용감한 이들을 잃어야 하는가!” 워싱턴이 탄식했다.')],
    [8, [], I(null, '메릴랜드 사람 250여 명이 쓰러졌다. 스털링은 영국 장군이 아니라 헤센의 데 하이스터를 찾아가 칼을 건넸다. 그 사이 나머지는 개울을 건넜다.')],
  ],
});

// 1776년 8월 29일 밤. 브루클린 나루
export const brooklyn = fight('안개 낀 브루클린 나루', 'crown', `
  sss..f....f...
  ss..........f.
  ss....cc......
  s.....cc....f.
  s.............
  s.............
  s.....cc....f.
  ss....cc......
  ss..........f.
  sss..f....f...`, {
  theme: 'fog',
  me: [['washington', 2, 4], ['mifflin', 5, 5]],
  foe: [['howeW', 12, 4, 3], ['percyH', 12, 7, 2], ['infantry', 10, 3], ['infantry', 10, 6], ['musket', 11, 2], ['musket', 11, 8], ['infantry', 9, 1], ['infantry', 9, 8], ['cannon', 13, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 5], [5, 4], [5, 3], [5, 6], [4, 4], [4, 5]], choose: 'thacher glover smallwood haslet gistM hand knox greene putnam hamiltonA',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1776년 8월 29일 밤. 등 뒤는 강, 앞은 두 배가 넘는 적이었다. 워싱턴은 9천 명을 하룻밤에 옮기기로 했다. 마블헤드의 어부들로 이루어진 글로버의 연대가 노를 잡았다.'), G('washington')('들키면 끝이다. 모닥불은 그대로 피워 두고, 보루의 군사는 맨 마지막에 뺀다. 배가 다 오갈 때까지 줄을 지켜라.')],
    [4, [], I(null, '전갈이 잘못 가 보루를 지키던 미플린의 군사가 먼저 내려왔다. 워싱턴이 말을 달려 와 다그쳤다. 미플린은 되돌아가 다시 자리를 지켰다. 영국군은 알아채지 못했다.')],
    [6, [], I(null, '새벽이 되자 짙은 안개가 브루클린 쪽만 덮었다. 강 건너 뉴욕은 맑았다.')],
    [8, [], I(null, '워싱턴은 마지막 배로 건넜다. 마흔여덟 시간 가까이 거의 말에서 내리지도, 눈을 붙이지도 않았다.')],
  ],
});

// 1776년 9월 15일. 킵스만. 이스라엘 퍼트넘
export const kipsBay = fight('킵스만에서 북쪽 길로', 'crown', `
  .f....ff...sss
  ..........ssss
  f....f.....sss
  ......f....sss
  .f........ssss
  .....f.....sss
  ..f......f.sss
  ....f......sss
  .c......c.ssss
  ccc..f.ccc.sss`, {
  me: [['putnam', 3, 8]],
  foe: [['clintonH', 9, 4, 3, 'guard'], ['donop', 7, 2, 2, 'guard'], ['infantry', 4, 4, 0, 'guard'], ['infantry', 6, 5], ['infantry', 7, 4], ['musket', 8, 5], ['musket', 3, 2, 0, 'guard'], ['musket', 9, 7]],
  size: [6, 7], spots: [[3, 7], [2, 7], [4, 8], [5, 8], [5, 7], [2, 6]], choose: 'thacher hamiltonA knox glover smallwood haslet gistM weedon',
  win: { reach: [[2, 0], [3, 0], [4, 0]], to: '할렘으로 가는 길' },
  turns: [
    [1, [], I(null, '1776년 9월 15일. 영국 배의 포격에 강가를 지키던 두 여단이 총 한 번 쏘지 않고 달아났다. 말을 달려온 워싱턴은 모자를 땅에 내던지며 외쳤다. “이런 사람들을 데리고 아메리카를 지키란 말인가!”'), G('putnam')('시내에 남은 군사가 아직 많아! 내가 숲길로 데리고 나간다. 큰길의 적은 피하고 왼쪽으로 붙어라.')],
    [3, [come('infantry-2', 'infantry-3')], I(null, '워싱턴은 적이 80걸음 앞까지 왔는데도 꼼짝하지 않았다. 부관이 말고삐를 잡아 억지로 끌고 나왔다.')],
    [5, [], I(null, '퍼트넘은 땀에 젖은 말을 타고 줄의 앞뒤를 날아다녔다. 가장 더운 날이었다. 그의 군사는 저녁에야 할렘에 닿았다.')],
  ],
});

// 1776년 9월 16일. 할렘 고지
export const harlem = fight('할렘 고지의 여우 사냥 나팔', 'crown', `
  mmf....fmm...
  mf......fmm..
  f...f....f...
  .........ff..
  .....f.......
  f.........f..
  .f...ff......
  ........f...f
  mf.......ff.f
  mmf....fmmmmm`, {
  bonus: 8,
  me: [['washington', 1, 4], ['knowlton', 4, 7]],
  foe: [['leslieA', 10, 4, 3], ['donop', 11, 6, 2, 'guard'], ['musket', 7, 3], ['musket', 7, 5], ['infantry', 8, 4], ['infantry', 9, 2], ['infantry', 9, 6], ['musket', 11, 3, 0, 'guard']],
  size: [6, 7], spots: [[3, 7], [4, 8], [1, 5], [2, 4], [2, 5]], choose: 'thacher leitch reed weedon greene putnam smallwood hamiltonA gistM hand',
  win: 'leslieA',
  turns: [
    [1, [], I(null, '1776년 9월 16일. 영국 경보병이 여우 사냥이 끝났을 때 부는 나팔을 불었다. 리드는 “그토록 부끄러운 적이 없었다”고 적었다. 여우 사냥을 사랑한 워싱턴도 그 소리의 뜻을 잘 알았다.'), G('washington')('앞에서 붙드는 동안 놀턴과 리치가 숲으로 돌아간다. 사냥은 아직 끝나지 않았다.')],
    [3, [weaken(0.88, 'knowlton')], I(null, '너무 일찍 쏘는 바람에 뒤가 아니라 옆구리를 쳤다. 리치가 총알 세 발을, 곧 놀턴도 머리에 총을 맞았다.')],
    [5, [], I('knowlton', '우리가 적을 몰아냈습니까?'), I(null, '숨을 거두는 놀턴이 물은 것은 그뿐이었다. 어제 달아났던 군사들이 오늘은 붉은 외투의 등을 보았다.')],
  ],
});

// 1776년 10월 11일. 섐플레인 호수의 밸쿠어섬. 베네딕트 아널드
export const valcour = sail('밸쿠어섬의 작은 함대', 'crown', `
  ssssssssssssss
  sssssmmmssssss
  ssssmmmmmsssss
  sssssmmmmsssss
  sssssmmmssssss
  sssssmmmssssss
  sssssssmssssss
  ssssssssssssss
  ssssssssssssss`, {
  names: { frigate: '영국 포함', liner: '썬더러호' },
  me: [['arnold', 2, 3]],
  foe: [['carleton', 9, 7, 3], ['pringle', 11, 6, 2], ['frigate', 6, 8], ['frigate', 7, 7], ['frigate', 10, 8], ['frigate', 12, 7], ['liner', 12, 8, 0, 'guard']],
  size: [5, 6], spots: [[2, 2], [2, 4], [1, 3], [3, 5], [3, 4]], choose: 'thacher morgan lamb dearborn warnerS stclair glover',
  win: { hold: 8 },
  turns: [
    [1, [], F(null, '1776년 10월 11일. 여름 내내 숲의 나무를 베어 만든 작은 배들이 밸쿠어섬 뒤에 숨어 있었다. 칼턴의 함대는 배도 대포도 두 배였다. 아널드의 대포는 뱃사람이 모자라 그가 손수 겨누었다.'), G('arnold')('섬과 뭍 사이가 좁아 저들은 한꺼번에 못 들어온다. 하루만 벌면 된다. 겨울이 우리 편이다!')],
    [4, [], F(null, '일곱 시간을 싸웠다. 배마다 구멍이 뚫렸다.')],
    [6, [], F(null, '그날 밤 안개를 틈타 영국 함대 사이로 한 줄로 빠져나갔다.')],
    [7, [], F(null, '이틀 뒤 따라잡히자 아널드는 배 한 척으로 네 시간을 버티고, 물가에 올린 배에 불을 질렀다. 영국군은 호수를 얻었지만 겨울이 와 캐나다로 돌아갔다.')],
  ],
});

// 1776년 10월 18일. 펠스포인트. 존 글로버
export const pellsPoint = fight('어부들의 돌담', 'crown', `
  f....f....ss
  ..........ss
  ...ff.......
  ....f.......
  ............
  ............
  ....f.......
  ...ff.....s.
  ..........ss
  f....f...sss`, {
  me: [['glover', 2, 4]],
  foe: [['howeW', 11, 5, 3], ['infantry', 8, 4], ['infantry', 8, 5], ['musket', 9, 3], ['musket', 9, 6], ['infantry', 10, 4], ['infantry', 7, 2], ['musket', 11, 4]],
  size: [5, 6], spots: [[2, 5], [3, 4], [3, 5], [2, 3], [2, 6]], choose: 'thacher reed haslet smallwood hand gistM hamiltonA weedon',
  win: { hold: 7 },
  turns: [
    [1, [], I(null, '1776년 10월 18일. 하우가 펠스포인트에 내려 워싱턴의 뒤로 돌아가려 했다. 글로버가 세 연대로 길가의 돌담 뒤에 엎드려 있었다.'), G('glover')('바다에서는 물때를 기다리지. 담 뒤에서 기다렸다가 한 번 쏘고, 다음 담으로 물러나세. 서두르면 진다네.')],
    [4, [come('howeW')], I(null, '영국군 앞줄이 두 번 흐트러져 물러났다. 세 번째에는 단단한 줄을 이루어 밀고 왔다.')],
    [6, [], I(null, '글로버는 여덟 명을 잃고 물러났다. 워싱턴이 무사히 화이트플레인스로 갈 시간을 벌었다.')],
  ],
});

// 1776년 10월 28일. 화이트플레인스. 알렉산더 맥두걸
export const whitePlains = fight('화이트플레인스의 채터턴 언덕', 'crown', `
  mf....r...f...
  f.....r.......
  .....rr....f..
  .f...r........
  .....r........
  .............f
  .....r........
  .f...rr....f..
  f.....r.......
  mf....r...f...`, {
  me: [['mcdougall', 2, 4], ['hamiltonA', 2, 5]],
  foe: [['rall', 8, 8, 3], ['leslieA', 9, 4, 2], ['infantry', 7, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['musket', 9, 7], ['cannon', 12, 4, 0, 'hold'], ['cannon', 12, 6, 0, 'hold'], ['cavalry', 11, 1]],
  size: [6, 7], spots: [[3, 4], [3, 5], [3, 6], [3, 3], [2, 6]], choose: 'thacher haslet smallwood gistM glover putnam weedon hand',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1776년 10월 28일. 땅을 살피러 나간 워싱턴에게 적이 진영까지 왔다는 소식이 닿았다. “신사 여러분, 이제 살피는 것 말고 할 일이 생겼소.” 그는 말에 박차를 가했다.'), G('mcdougall')('브롱크스강이 언덕 아래를 막고 있소. 해밀턴 대위의 대포 두 문이 건널목을 겨눕니다. 언덕을 비우지 맙시다.')],
    [3, [], I(null, '좁은 다리로 몰린 적에게 대포가 불을 뿜었다. 붉은 줄이 한 번 흩어졌다.')],
    [5, [come('rall')], I(null, '랄의 헤센군이 아래쪽 여울로 건너 옆을 쳤다. 델라웨어와 메릴랜드 사람들이 울타리에 기대어 마지막까지 쏘며 물러났다.')],
  ],
});

// 1776년 11월 16일. 워싱턴 요새. 로버트 머고
export const fortWashington = fight('강 건너에서 본 워싱턴 요새', 'crown', `
  rrf...mm....f.
  rr....mm......
  rr..f......f..
  r...cccc......
  r...c..c......
  r......c...f..
  r...c..c......
  r...cccc......
  rr..f.....f...
  rrf......mm...`, {
  me: [['magaw', 5, 5], ['rawlings', 6, 2]],
  foe: [['knyphausen', 9, 1, 3], ['rall', 9, 3, 2], ['percyH', 9, 8, 2], ['mathewE', 12, 5, 1, 'guard'], ['infantry', 8, 2], ['infantry', 11, 4], ['musket', 11, 6], ['cannon', 13, 5, 0, 'hold'], ['infantry', 7, 8]],
  size: [6, 7], spots: [[5, 4], [6, 4], [6, 5], [5, 6], [6, 6]], choose: 'thacher cadwaladerL hand smallwood gistM knox hamiltonA haslet',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1776년 11월 16일. 영국군과 헤센군이 네 방향에서 올라왔다. 머고는 마지막까지 지키겠다고 답했다. 워싱턴은 강 건너에서 망원경으로 지켜볼 수밖에 없었다.'), G('magaw')('북쪽 비탈은 롤링스, 남쪽은 캐드월러더가 맡소. 요새 안은 좁으니 한꺼번에 몰리지 말고 성벽 틈마다 나누어 섭시다.')],
    [4, [come('mathewE')], I(null, '롤링스의 소총은 하도 쏘아 그을음에 막혀 버렸다. 워싱턴은 자기 군사가 살려 달라고 빌다 총검에 찔리는 것을 보고 아이처럼 울었다고 전한다.')],
    [7, [], I(null, '밤까지만 버티면 강을 건너게 하겠다는 쪽지를 구치 대위가 들고 뛰어들었다. 이미 늦었다. 2천 8백여 명이 사로잡혔다. 워싱턴은 요새를 비우자는 제 판단을 밀어붙이지 못한 일을 오래 괴로워했다.')],
  ],
});

// 1776년 12월 26일 아침. 트렌턴
export const trenton = fight('델라웨어를 건넌 트렌턴의 아침', 'hessian', `
  ff....f...f...
  f.............
  ....cc..cc....
  ...........f..
  ....cc..cc....
  ..............
  ....cc..cc.f..
  f.............
  rr.........rrr
  rrrrr...rrrrrr`, {
  theme: 'snow', bonus: 7, name: '헤센군',
  me: [['washington', 2, 1], ['sullivan', 2, 7]],
  foe: [['rall', 9, 3, 4, 'guard'], ['infantry', 5, 3, 0, 'guard'], ['infantry', 6, 5, 0, 'guard'], ['musket', 7, 3, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['cannon', 8, 3, 0, 'hold'], ['infantry', 10, 5], ['musket', 11, 4], ['infantry', 10, 7]],
  size: [7, 8], spots: [[3, 1], [1, 2], [2, 2], [3, 7], [2, 6], [1, 3]], choose: 'craik knox greene stark hamiltonA glover monroe forrest washingtonW mercer stirling',
  win: 'rall',
  turns: [
    [1, [startle('hessian')], I(null, '성탄절 밤, 얼음덩이가 떠내려오는 델라웨어강을 2천 4백 명과 대포가 건넜다. 새벽 네 시에야 다 건넜다. 진눈깨비가 얼굴을 때렸고 두 사람이 길에서 얼어 죽었다. 총이 젖었다는 말에 워싱턴은 총검으로 밀고 가라고 답했다.'), G('washington')('나는 위쪽 길, 설리번은 강가 길이다. 거리의 대포부터 빼앗고 랄이 줄을 세우기 전에 끝내야 한다.')],
    [2, [], I(null, '길가에서 나무를 패던 사람에게 헤센 보초가 어디 있느냐고 물었다. 모른다던 그는 워싱턴 장군이라는 말에 두 손을 들었다. “하느님이 당신을 지키시기를! 보초는 저 집에 있소.”')],
    [4, [come('rall')], I('rall', '내 척탄병들은 모두, 앞으로!'), I(null, '윌리엄 워싱턴 대위와 제임스 먼로 중위가 대포로 달려들어 빼앗았다. 둘 다 다쳤다. 먼로는 뒷날 다섯 번째 대통령이 된다.')],
    [6, [], I(null, '랄은 총에 맞아 말에서 떨어졌고 곧 숨졌다. 천 명 가까이가 사로잡혔다. 아군의 손실은 얼어 죽은 둘을 넣어도 손꼽을 만했다. 꺼져 가던 불씨가 다시 붙었다.')],
  ],
});

// 1777년 1월 2일. 아순핑크 다리
export const assunpink = fight('아순핑크의 다리', 'crown', `
  f...f.....f...
  ..............
  ....f.........
  ..............
  rrrrrr.rrrrrrr
  rrrrrr.rrrrrrr
  ..............
  ....f....f....
  ..............
  f......f....f.`, {
  me: [['washington', 6, 8], ['greene', 5, 6]],
  foe: [['cornwallis', 7, 1, 4], ['donop', 5, 1, 2], ['infantry', 6, 2], ['infantry', 4, 3], ['infantry', 8, 3], ['musket', 3, 3], ['musket', 9, 3], ['cannon', 10, 1, 0, 'hold'], ['cannon', 2, 1, 0, 'hold']],
  size: [7, 8], spots: [[7, 6], [6, 7], [4, 6], [8, 6], [7, 7], [5, 7]], choose: 'craik knox hand stark hamiltonA glover forrest mercer sullivan reed',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1777년 1월 2일. 콘월리스가 8천 명을 이끌고 트렌턴으로 왔다. 그린과 핸드가 진흙길에서 종일 발목을 잡았다. 해 질 무렵 군사는 아순핑크 개울 뒤에 섰다. 다리는 하나였다.'), G('washington')('다리 하나와 여울 몇 곳뿐이다. 대포를 다리에 모으고 건너오는 적만 쳐라. 밤까지만 버티면 된다.')],
    [4, [], I(null, '적은 여러 번 다리로 달려들었다가 그때마다 물러났다. 물러날 때마다 온 줄에서 함성이 울렸다.')],
    [7, [], I('cornwallis', '아침에 여우를 자루에 담겠다.'), I(null, '밤이 되자 길이 꽁꽁 얼었다. 워싱턴은 모닥불을 활활 피워 두고, 삽질 소리를 내게 해 두고, 바퀴를 천으로 감싼 채 적의 옆을 돌아 사라졌다.')],
  ],
});

// 1777년 1월 3일. 프린스턴
export const princeton = fight('프린스턴의 흰 말', 'crown', `
  f....f...ccc.
  .........c.c.
  ..f...f....c.
  .............
  ....f........
  ........f....
  .............
  ..f...f....f.
  .............
  f.....f...f..`, {
  theme: 'snow', bonus: 7,
  me: [['washington', 1, 4], ['mercer', 5, 6]],
  foe: [['mawhood', 9, 5, 4], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 8, 3], ['musket', 8, 7], ['cavalry', 10, 8], ['infantry', 10, 1, 0, 'hold'], ['infantry', 10, 4], ['cannon', 11, 5, 0, 'hold']],
  size: [7, 8], spots: [[1, 3], [1, 5], [2, 4], [4, 7], [4, 6], [2, 5]], choose: 'craik hand haslet greene knox hamiltonA stark reed sullivan glover forrest',
  win: 'mawhood',
  turns: [
    [1, [], I(null, '1777년 1월 3일 새벽. 서리가 반짝이는 맑은 아침이었다. 머서의 군사가 과수원에서 모후드의 연대와 부딪쳤다. 머서는 말이 쓰러지자 총검에 둘러싸여 항복을 거절하다 쓰러졌다.'), G('washington')('머서가 위험하다! 울타리까지 달려가 줄을 다시 세운다. 뒤에 콘월리스가 있으니 오래 끌면 안 된다.')],
    [3, [weaken(0.9, 'mercer')], I(null, '흩어지는 민병 앞으로 워싱턴이 흰 말을 몰고 나아가 모자를 흔들었다. 양쪽이 그를 사이에 두고 한꺼번에 총을 쏘았다. 부관 피츠제럴드는 모자로 눈을 가렸다.')],
    [5, [], I(null, '연기가 걷혔다. 워싱턴은 그대로 말 위에 있었다. 부관이 눈물을 흘리자 그는 손을 잡고 말했다. “어서 가서 군사를 데려오게. 오늘은 우리 것이네!”')],
    [7, [], I(null, '대학 건물에 들어간 영국군이 항복했다. 콘월리스는 텅 빈 모닥불을 보고서야 등 뒤의 대포 소리를 들었다.')],
  ],
});
