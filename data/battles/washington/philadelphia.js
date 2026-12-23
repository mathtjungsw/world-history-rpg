import { G, I, M, X, come, fight, sail, weaken } from './kit.js';

// 1777년 가을부터 1778년 여름까지. 필라델피아를 두고 벌인 싸움. 어빙의 『워싱턴의 생애』를 따른다.

// 1777년 9월 3일. 쿠치스브리지. 윌리엄 맥스웰
export const coochsBridge = fight('쿠치 다리의 가벼운 발', 'crown', `
  fff...rr..fff
  f.....rr....f
  ..f...rr..f..
  .............
  ......rr.....
  ..f...rr..f..
  f.....rr....f
  ff..f.rr.f.ff`, {
  me: [['maxwell', 3, 3]],
  foe: [['donop', 10, 3, 3], ['infantry', 8, 3], ['infantry', 9, 4], ['musket', 8, 2], ['musket', 8, 5], ['cannon', 12, 3, 0, 'hold'], ['infantry', 11, 5]],
  size: [5, 6], spots: [[3, 2], [3, 4], [4, 3], [2, 3], [4, 4]], choose: 'craik hand mclane greeneC weedon gistM woodford smallwood reed',
  win: { hold: 8 },
  turns: [
    [1, [], M(null, '1777년 9월. 하우가 배로 체서피크만 깊숙이 돌아와 남쪽에서 필라델피아로 올라왔다. 모건이 북쪽으로 떠난 자리를 맥스웰의 가벼운 보병 부대가 채우고 있었다. 첫 싸움은 쿠치 다리 둘레에서 벌어졌다.'), G('maxwell')('붙어서 버틸 싸움이 아니오. 나무 뒤에서 쏘고, 다리를 내주고, 다음 나무로 갑시다. 다만 여덟 번은 막아 냅시다.')],
    [4, [come('donop')], X('donop', '숲에 총을 쏘아 봐야 나무만 맞는다. 총검을 꽂고 밀어라!')],
    [7, [], M(null, '맥스웰은 여러 사람을 잃고 물러났다. 워싱턴은 브랜디와인 개울 뒤에 줄을 세웠다.')],
  ],
});

// 1777년 9월 11일. 브랜디와인의 채즈 여울. 앤서니 웨인
export const chaddsFord = fight('채즈 여울의 안개', 'hessian', `
  f...rr...f....
  ....rr.....f..
  .f.rr.........
  ...rr....cc...
  ..........c...
  ...rr....cc...
  .f..rr........
  .....rr....f..
  f....rr..f....`, {
  theme: 'fog', name: '크니프하우젠의 군사', names: { infantry: '영국·헤센 보병', musket: '헤센 총병', cannon: '영국 포병' },
  me: [['wayne', 9, 4], ['proctor', 11, 4]],
  foe: [['knyphausen', 1, 4, 3], ['infantry', 2, 3], ['infantry', 2, 5], ['infantry', 1, 2], ['infantry', 1, 6], ['musket', 3, 7], ['cannon', 0, 3, 0, 'hold'], ['cannon', 0, 5, 0, 'hold'], ['musket', 2, 1]],
  size: [6, 7], spots: [[8, 4], [8, 3], [8, 5], [10, 2], [10, 6], [9, 2]], choose: 'craik maxwell hand knox weedon gistM smallwood pulaski greeneC',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1777년 9월 11일. 크니프하우젠이 채즈 여울 앞에서 대포를 쏘며 군사를 이리저리 움직였다. 건널 듯 말 듯 건너지 않았다. 하우와 콘월리스는 위쪽 여울로 멀리 돌아가고 있었다.'), G('wayne')('저 노인네, 우리를 여기 묶어 두려는 거다. 알면서도 비울 수가 없군! 프록터의 대포를 둑에 세우고 여울만 지켜라.')],
    [5, [come('knyphausen')], I(null, '오후 늦게 위쪽에서 큰 대포 소리가 들렸다. 그 소리를 신호로 크니프하우젠이 정말로 강을 건넜다.')],
    [8, [], I(null, '웨인과 맥스웰은 대포를 버리고도 줄을 지키며 물러났다. 어둠이 싸움을 멈추었다.')],
  ],
});

// 1777년 9월 11일 저녁. 브랜디와인의 버밍엄 예배당과 딜워스
export const brandywine = fight('버밍엄 예배당의 언덕', 'crown', `
  ff....f....f..
  f....cc.......
  .....cc....f..
  ..f...........
  ..............
  .....f........
  f........f....
  ..............
  ....f.......f.
  ff.....f...fff`, {
  me: [['washington', 2, 7], ['stirling', 5, 4]],
  foe: [['cornwallis', 10, 1, 3], ['howeW', 13, 3, 2, 'guard'], ['infantry', 8, 2], ['infantry', 8, 4], ['infantry', 9, 3], ['infantry', 10, 5], ['musket', 9, 1], ['musket', 11, 6], ['cannon', 12, 2, 0, 'hold'], ['cavalry', 12, 5]],
  size: [7, 8], spots: [[4, 4], [5, 5], [4, 3], [2, 6], [3, 7], [6, 4]], choose: 'craik greene knox hamiltonA lafayette sullivan pulaski muhlenberg weedon stephen',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '이웃 사람 토머스 체이니가 거품을 문 말을 몰고 뛰어들었다. 총을 맞으며 쫓겨 왔다고 했다. “당장 움직이지 않으면 에워싸입니다!” 버밍엄 예배당 언덕에서 설리번과 스털링이 급히 줄을 돌렸다.'), G('washington')('또 뒤로 돌아왔구나. 언덕이 무너지더라도 줄을 지키며 물러나야 한다. 그린이 달려오고 있다.')],
    [3, [], I(null, '스무 살의 라파예트가 말에서 내려 흩어지는 군사를 붙들다가 다리에 총을 맞았다. 온 지 몇 달 되지 않은 프랑스 귀족이었다.')],
    [6, [], I(null, '그린의 사단이 다섯 마일을 쉰 분이 안 되어 달려왔다. 달아나는 이들이 지나가게 줄을 열었다가 다시 닫으며, 대포를 쏘아 적을 막았다.')],
    [8, [], I(null, '군사는 졌지만 흩어지지 않았다. 이튿날 살펴보니 모두 기운이 살아 있었다. 진 것이 아니라 잠깐 막힌 것이라 여기고 있었다.')],
  ],
});

// 1777년 9월 20일 밤. 파올리. 앤서니 웨인
export const paoli = fight('파올리의 총검', 'crown', `
  fff......ffff
  ff...f....fff
  f..........ff
  .....f......f
  ............f
  ..f.........f
  f......f...ff
  ff........fff
  fff..f...ffff`, {
  theme: 'night',
  me: [['wayne', 9, 4]],
  foe: [['greyC', 11, 7, 4], ['infantry', 10, 6], ['infantry', 7, 7], ['infantry', 6, 6], ['musket', 4, 3, 0, 'guard'], ['infantry', 3, 5, 0, 'guard'], ['cavalry', 9, 7], ['infantry', 1, 3, 0, 'guard']],
  size: [5, 6], spots: [[8, 3], [8, 4], [9, 3], [8, 2], [9, 5]], choose: 'craik hand smallwood gistM weedon mclane maxwell greeneC',
  win: { reach: [[0, 3], [0, 4], [0, 5]], to: '서쪽 길' },
  turns: [
    [1, [], I(null, '1777년 9월 20일 밤. 웨인은 고향 땅에서 하우의 뒤를 노리고 있었다. 왕당파가 그 자리를 알려 주었다. 밤 열한 시, 그레이가 총을 한 방도 쏘지 않고 총검만으로 들이닥쳤다.'), G('wayne')('불빛을 등지지 마라! 저들은 어둠 속에서 우리를 다 보고 있다. 서쪽 길로 나를 따라 빠져나가자!')],
    [3, [], I(null, '햄프턴의 군사가 모닥불 앞에 줄을 섰다가 그대로 드러났다. 3백 가까운 사람이 쓰러졌다.')],
    [5, [], I(null, '웨인은 비난을 받자 스스로 군사 재판을 청했다. 재판은 그가 할 일을 다했다고 했다. 그는 이 밤의 총검을 잊지 않았다.')],
  ],
});

// 1777년 10월 4일. 저먼타운
export const germantown = fight('안개 속의 추 저택', 'crown', `
  f...ff....ff..
  .........f....
  ....f.........
  .......ccc..f.
  .......c.c....
  .........c....
  .......ccc..f.
  ....f.........
  .........f....
  f...ff....ff..`, {
  theme: 'fog', bonus: 9,
  me: [['washington', 1, 5], ['sullivan', 3, 3]],
  foe: [['musgrave', 8, 4, 4, 'hold'], ['howeW', 13, 5, 3, 'guard'], ['musket', 8, 5, 0, 'hold'], ['infantry', 6, 5, 0, 'guard'], ['infantry', 6, 4, 0, 'guard'], ['musket', 10, 2, 0, 'guard'], ['musket', 10, 7, 0, 'guard'], ['infantry', 11, 4, 0, 'guard'], ['greyC', 12, 8, 1, 'guard'], ['infantry', 5, 8]],
  size: [7, 8], spots: [[1, 4], [1, 6], [2, 5], [3, 4], [3, 6], [2, 3]], choose: 'craik knox wayne greene stirling maxwell pulaski hamiltonA laurens stephen',
  win: 'musgrave',
  turns: [
    [1, [], I(null, '1777년 10월 4일 새벽. 네 갈래 길로 밤새 걸어온 군사가 저먼타운을 쳤다. 처음에는 영국군이 달아났다. 머스그레이브의 여섯 중대가 돌로 지은 추 저택으로 들어가 문을 막았다. 녹스는 “적의 성을 등 뒤에 두고 나아갈 수 없다”고 했다.'), G('washington')('안개가 짙어 서른 걸음 앞도 보이지 않는다. 저 집을 빨리 끝내고 앞의 줄과 다시 이어야 한다. 아군을 쏘지 않게 조심하라.')],
    [4, [weaken(0.9, 'sullivan')], I(null, '대포알이 두꺼운 돌벽에 튕겨 나왔다. 로런스와 드 플레시가 지푸라기에 불을 붙여 창으로 뛰어들었다가 돌아왔다.')],
    [6, [], I(null, '안개 속에서 스티븐의 군사가 웨인의 군사를 적으로 알고 쏘았다. 이기고 있던 줄이 갑자기 무너졌다.')],
    [8, [], I(null, '실제로는 저택을 빼앗지 못하고 물러났다. 그러나 브랜디와인에서 진 지 한 달도 안 되어 먼저 친 이 싸움을 프랑스가 눈여겨보았다.')],
  ],
});

// 1777년 10월 22일. 레드뱅크의 머서 요새. 크리스토퍼 그린
export const fortMercer = fight('레드뱅크의 빈 흉벽', 'hessian', `
  ff....fff..ff
  f...........f
  ..f.......f..
  .............
  ...cccccc....
  ...c....c.f..
  ...c....c....
  ...cc..cc....
  ssssssssssss.
  sssssssssssss`, {
  bonus: 8, name: '헤센군', ours: '로드아일랜드군',
  me: [['greeneC', 5, 5]],
  foe: [['donop', 6, 2, 4], ['infantry', 4, 2], ['infantry', 8, 2], ['infantry', 5, 1], ['infantry', 10, 4], ['musket', 3, 3], ['musket', 9, 3], ['cannon', 7, 0, 0, 'hold'], ['infantry', 11, 6]],
  size: [6, 7], spots: [[4, 5], [6, 5], [5, 6], [6, 6], [7, 5], [4, 6]], choose: 'thacher duplessis angell smithSam mclane weedon glover hamiltonA hazelwood',
  win: 'donop',
  turns: [
    [1, [], I(null, '1777년 10월 22일. 도노프 백작이 1천 2백 명의 헤센군으로 머서 요새 앞에 나타났다. 항복하지 않으면 한 사람도 살려 두지 않겠다고 했다. 그린의 4백 명은 넓은 바깥 흉벽을 비우고 안쪽 보루로 물러나 숨을 죽였다.'), G('greeneC')('항복은 없소. 저들이 빈 흉벽을 넘어와 이겼다고 소리칠 때까지 기다립시다. 그때 쏘는 겁니다.')],
    [3, [], I(null, '헤센군은 빈 흉벽을 넘으며 함성을 지르고 모자를 던졌다. 안쪽에서 한꺼번에 불이 뿜어 나왔다. 강 위의 배들도 옆에서 쏘았다.')],
    [6, [], I(null, '적은 4백 명쯤을 잃었고 아군은 여덟이 죽었다. 넓적다리가 부서진 도노프를 뒤플레시가 시체 사이에서 찾아냈다.')],
    [7, [], I('donop', '일찍 끝나는 길이구나. 나는 내 야심과 임금의 탐욕에 희생되어 죽는다.')],
  ],
});

// 1777년 10월 23일. 미플린 요새. 새뮤얼 스미스
export const fortMifflin = sail('진흙섬의 미플린 요새', 'crown', `
  ..............
  .f.....f....f.
  ssssssssssssss
  sssssssssssssw
  sss.cccc.sssss
  sss.c..c..ssss
  sss.c..c..ssss
  sss.cccc.sssss
  ssssssssssssss
  sswsssssssssss
  ssssssssssssss`, {
  bonus: 9,
  me: [['smithSam', 5, 5, 'ashore'], ['hazelwood', 3, 3]],
  foe: [['reynoldsF', 10, 9, 4, 'guard'], ['frigate', 9, 8], ['frigate', 11, 3], ['liner', 11, 8], ['frigate', 6, 9], ['liner', 12, 9, 0, 'guard'], ['frigate', 12, 4]],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 6], [3, 2], [2, 3]], choose: 'thacher fleury glover mclane greeneC hamiltonA duplessis angell',
  win: 'reynoldsF',
  turns: [
    [1, [], I(null, '1777년 10월. 델라웨어강 한가운데 진흙섬의 요새. 이곳이 버티는 한 영국군은 필라델피아를 차지하고도 굶어야 했다. 64문의 오거스타호와 멀린호가 강바닥의 말뚝 사이로 들어왔다.'), G('smithSam')('우리 배는 작지만 얕은 물을 압니다. 큰 배가 모래에 걸릴 때 한꺼번에 칩시다. 저는 여기서 대포를 놓지 않겠습니다.')],
    [4, [weaken(0.88, 'reynoldsF')], I(null, '오거스타호가 모래톱에 걸려 꼼짝하지 못했다. 바람마저 물이 차오르는 것을 막았다.')],
    [7, [], I(null, '벌겋게 달군 포탄에 오거스타호가 불길에 싸여 터졌다. 선원 여럿이 배에서 내리지 못했다.')],
    [8, [], I(null, '요새는 11월 중순까지 더 버텼다. 엿새 동안 포탄이 쏟아져 흙담조차 남지 않았을 때, 마흔 명이 남은 것에 불을 지르고 그 불빛으로 강을 건넜다.')],
  ],
});

// 1777년 12월 7일. 화이트마시. 대니얼 모건과 모디카이 기스트
export const whitemarsh = fight('화이트마시의 마지막 소총', 'crown', `
  mmff....f..ff
  mf...........
  m....f.......
  .........f...
  ...f.........
  .........f...
  m....f.......
  mf...........
  mmff....f..ff`, {
  theme: 'snow', bonus: 8,
  me: [['morgan', 2, 4], ['gistM', 2, 5]],
  foe: [['greyC', 10, 4, 4, 'guard'], ['infantry', 7, 3], ['infantry', 7, 5], ['infantry', 8, 4], ['musket', 9, 2], ['musket', 9, 6], ['cannon', 12, 4, 0, 'hold'], ['cavalry', 11, 7]],
  size: [6, 7], spots: [[3, 5], [2, 3], [3, 3], [2, 6], [3, 6]], choose: 'craik mclane hand reed greeneC muhlenberg weedon pulaski wayne',
  win: 'greyC',
  turns: [
    [1, [], I(null, '1777년 12월. 하우가 온 군사를 이끌고 화이트마시 언덕 앞에 나왔다. 워싱턴은 여단마다 말을 타고 돌며, 무엇보다 총검을 믿으라고 일렀다. 새러토가에서 돌아온 모건이 앞에 섰다.'), G('morgan')('하우는 우리를 언덕에서 끌어내리고 싶어 합니다. 끌려가는 척 내려가서, 물고 돌아옵시다.')],
    [4, [], X('gistM', '메릴랜드 민병도 소총꾼 곁에 서면 소총꾼입니다. 갑시다!')],
    [7, [], I(null, '이튿날 하우는 돌아섰다. 온 겨울을 필라델피아의 따뜻한 집에서 보냈다. 워싱턴의 군사는 눈 덮인 포지 계곡으로 걸어갔다.')],
  ],
});

// 1778년 5월 20일. 배런힐. 라파예트
export const barrenHill = fight('배런힐의 낮은 길', 'crown', `
  ssss.....f..f
  sss.........f
  ss.....f.....
  ss....mm.....
  ....fmmm..cc.
  .....fmm..c..
  ss.........c.
  sss.....f....
  ssss........f
  sssss...f..ff`, {
  me: [['lafayette', 9, 5]],
  foe: [['grantJ', 6, 1, 3, 'guard'], ['greyC', 11, 9, 2], ['clintonH', 12, 5, 3], ['infantry', 9, 2], ['infantry', 9, 8], ['infantry', 5, 2, 0, 'guard'], ['cavalry', 12, 7], ['musket', 4, 7, 0, 'guard'], ['infantry', 5, 6, 0, 'guard']],
  size: [5, 6], spots: [[9, 6], [8, 6], [9, 4], [10, 6], [8, 7]], choose: 'craik mclane poor wayne maxwell greeneC hamiltonA laurens gimat',
  win: { reach: [[0, 4], [0, 5], [1, 4], [1, 5]], to: '맷슨 여울' },
  turns: [
    [1, [], I(null, '1778년 5월 20일. 스무 살의 라파예트가 2천 명 남짓으로 배런힐에 나와 있었다. 이 젊은 프랑스 귀족을 사로잡으려고 밤사이 5천 명이 뒤로 돌아왔다. 그랜트가 뒤, 그레이가 강 건너, 클린턴이 앞에서 다가왔다.'), G('lafayette')('셋이 한꺼번에 오는군요. 언덕 아래로 저들에게 보이지 않는 낮은 길이 있습니다. 여울까지 뛰지 말고 빨리 걸읍시다.')],
    [3, [], I(null, '라파예트는 숲에서 부대 머리만 내밀어 싸우려는 척했다. 그랜트는 속아 멈추어 줄을 세웠다.')],
    [5, [], I(null, '영국군이 여울에 닿았을 때 강 건너에는 이미 대포가 놓여 있었다. 덫은 비었다.')],
  ],
});

// 1778년 6월 28일. 몬머스
export const monmouth = fight('몬머스의 불볕', 'crown', `
  ff...f....f...
  f.............
  ....rr....f...
  ...rr.........
  ...r..........
  ..............
  ...r......f...
  ...rr.........
  f...rr....f...
  ff...f.......f`, {
  bonus: 9,
  me: [['washington', 1, 5], ['leeC', 5, 5]],
  foe: [['monckton', 8, 5, 4], ['clintonH', 13, 4, 3, 'guard'], ['cornwallis', 11, 7, 2, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['infantry', 9, 3], ['musket', 10, 6], ['musket', 9, 7], ['cavalry', 11, 1], ['cannon', 12, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 5], [1, 4], [1, 6], [2, 6], [2, 2], [2, 3]], choose: 'craik greene knox stirling wayne steuben lafayette hamiltonA laurens poor maxwell',
  win: 'monckton clintonH',
  turns: [
    [1, [], I(null, '1778년 6월 28일. 숨 막히게 더운 일요일이었다. 앞을 맡은 찰스 리의 군사가 제대로 싸워 보지도 않고 되돌아오고 있었다. 워싱턴이 말을 달려 그를 가로막았다. “이게 다 무슨 뜻이오?” 어빙은 그 목소리가 무서웠다고 적었다.'), G('washington')('여기 울타리에서 다시 줄을 세운다! 물은 아껴 마셔라. 오늘은 더위도 적이다. 늪 쪽은 스털링, 언덕은 그린이 맡는다.')],
    [4, [weaken(0.9, 'monckton')], I(null, '포지 계곡에서 슈토이벤에게 배운 군사들이 포탄 아래에서 줄을 바꾸어 섰다. 훈련장과 똑같았다.')],
    [6, [], I(null, '몽크턴이 척탄병을 이끌고 달려들었다가 웨인의 사격에 쓰러졌다. 그의 주검을 두고 양쪽이 맞붙었다.')],
    [8, [], I(null, '밤이 오자 싸움이 멎었다. 워싱턴은 나무 아래 외투를 깔고 라파예트와 나란히 누웠다. 아침에 보니 영국군은 밤새 떠나고 없었다.')],
  ],
});

// 1778년 8월 29일. 로드아일랜드. 존 설리번과 너새니얼 그린
export const rhodeIsland = fight('로드아일랜드의 물러나는 줄', 'crown', `
  sss..f...sssss
  ss.........sss
  s...ccc.....ss
  s...c.......ss
  s...c...f....s
  s............s
  s..f.........s
  ss......f...ss
  ss..........ss
  sss..f...sssss`, {
  me: [['greene', 6, 4], ['sullivan', 6, 3]],
  foe: [['pigot', 7, 8, 3], ['infantry', 5, 7], ['infantry', 7, 7], ['infantry', 9, 6], ['infantry', 10, 5], ['musket', 4, 7], ['musket', 8, 8], ['cannon', 6, 9, 0, 'hold'], ['infantry', 3, 7]],
  size: [6, 7], spots: [[5, 5], [6, 5], [7, 5], [5, 4], [7, 4], [8, 5]], choose: 'thacher glover greeneC angell laurens lafayette salemPoor knox weedon',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1778년 여름. 처음으로 프랑스 함대와 함께 뉴포트를 치기로 했다. 그러나 폭풍이 데스탱의 배를 흩어 놓았고, 함대는 고치러 보스턴으로 떠났다. 섬에 남은 설리번과 그린을 피곳이 쫓아왔다.'), G('greene')('여기는 제가 난 고장입니다. 오른쪽 보루가 무너지면 섬에서 나갈 길이 없습니다. 종일 막고 밤에 건너갑시다.')],
    [4, [come('infantry-3')], X('sullivan', '로드아일랜드 연대에는 군에 들어오면 자유를 준다는 약속을 받은 이들이 있소. 저 언덕을 쉽게 내줄 사람들이 아니지.')],
    [7, [], I(null, '2, 3백 명씩을 잃고 영국군이 물러갔다. 설리번은 적이 보는 앞에서 천막을 치고 흙을 파는 척하다가 밤에 군사를 모두 물 건너로 옮겼다. 하루 뒤 4천 명의 영국군이 섬에 내렸다.')],
  ],
});
