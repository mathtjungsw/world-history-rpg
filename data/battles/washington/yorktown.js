import { G, I, X, come, fight, sail, startle, weaken } from './kit.js';

// 1781년 여름부터 요크타운까지. 그리고 대통령 워싱턴이 보낸 1794년의 폴런팀버스.

// 1781년 7월 6일. 그린스프링. 앤서니 웨인과 라파예트
export const greenSpring = fight('그린스프링의 둑길', 'crown', `
  rr..rr....ff.f
  rr..rr......f.
  rr..rr........
  .........f....
  ..............
  rr..rr........
  rr..rr...f....
  rr..rr......f.
  rr..rr....ff.f`, {
  me: [['wayne', 7, 4], ['lafayette', 3, 3]],
  foe: [['cornwallis', 12, 4, 3], ['infantry', 10, 3], ['infantry', 10, 4], ['infantry', 10, 5], ['musket', 11, 2], ['musket', 11, 6], ['simcoe', 11, 1, 2], ['infantry', 9, 6], ['cannon', 13, 5, 0, 'hold']],
  size: [6, 7], spots: [[7, 3], [7, 5], [6, 4], [6, 3], [2, 4]], choose: 'thacher muhlenberg gimat jamesArm steuben campbellW mclane stevensE',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1781년 7월 6일. 콘월리스가 강을 건너는 척하며 숲에 온 군사를 숨겨 두었다. 꼬리만 남은 줄 알고 웨인이 늪의 둑길을 건너 들어갔다. 숲에서 붉은 줄이 끝없이 나왔다.'), G('wayne')('몇 명이냐고? 다다! 돌아서면 둑길에서 다 죽는다. 그러면 할 일은 하나지. 앞으로!')],
    [3, [], I(null, '라파예트가 말을 달려 강가에서 적의 진짜 수를 보았다. 돌아와 웨인에게 물러나라고 전했다.')],
    [6, [come('cornwallis')], I(null, '웨인은 대포 세 문을 남기고 둑길로 빠져나왔다. 콘월리스는 며칠 뒤 군사를 바닷가로 옮겼다. 그리고 요크타운에 흙벽을 쌓기 시작했다.')],
  ],
});

// 1781년 9월 6일. 그리스월드 요새. 윌리엄 레드야드
export const griswold = fight('그로턴 언덕의 그리스월드 요새', 'crown', `
  sss..f......f
  ss....cccc...
  s.....c..c..f
  s.....c..c...
  s.....c......
  ss....c..c...
  ss....cccc..f
  s..........f.
  sss..f.......`, {
  bonus: 0, ours: '코네티컷 민병',
  me: [['ledyard', 7, 4]],
  foe: [['eyreE', 11, 4, 3], ['infantry', 10, 3], ['infantry', 10, 5], ['infantry', 11, 2], ['musket', 11, 6], ['musket', 5, 7], ['infantry', 4, 5]],
  size: [5, 6], spots: [[8, 4], [8, 3], [7, 3], [8, 5], [7, 5]], choose: 'thacher lamb heath angell knox glover greeneC poor',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1781년 9월 6일. 워싱턴이 남쪽으로 가는 것을 돌려세우려고 클린턴이 사람을 보냈다. 뉴런던을 태우러 온 이는 그곳에서 가까운 노리치에서 태어난 베네딕트 아널드였다. 강 건너 요새에는 150여 명의 이웃이 모였다.'), G('ledyard')('저 연기가 우리 마을입니다. 동쪽 틈을 지킵시다. 포탄이 떨어지면 창이라도 듭시다.')],
    [4, [come('eyreE')], I(null, '영국군은 여러 번 밀려났다가 서로의 어깨를 밟고 다시 올라왔다. 에어가 쓰러지고 뒤를 이은 몽고메리는 흉벽을 넘다가 흑인 병사의 창에 쓰러졌다.')],
    [8, [], I(null, '레드야드는 무기를 내려놓게 하고 칼을 건넸다. 그 칼이 그의 몸을 꿰뚫었다고 전한다. 죽은 일흔 명 대부분은 요새가 넘어간 뒤에 죽었다.')],
  ],
});

// 1781년 9월 5일. 체서피크만 앞바다. 드 그라스
export const chesapeake = sail('체서피크만 앞바다의 두 줄', 'crown', `
  ssssssssssssss
  sssssssssswsss
  ssssssssssssss
  mssssssssswsss
  fsssssssssssss
  .sssssssssssss
  mssssswsssssss
  mfssssssssssss
  mmfsssssssssss`, {
  bonus: 9, ours: '프랑스 함대', names: { liner: '영국 전열함', frigate: '영국 프리깃' },
  me: [['degrasse', 3, 4], ['bougainville', 5, 2]],
  foe: [['gravesT', 9, 3, 4], ['drakeF', 9, 1, 2], ['hoodS', 12, 6, 3, 'guard'], ['liner', 8, 2], ['liner', 10, 4], ['liner', 11, 5, 0, 'guard'], ['frigate', 10, 6], ['frigate', 11, 1]],
  size: [6, 7], spots: [[4, 3], [4, 2], [3, 3], [4, 4], [3, 5]], choose: 'thacher barrasL glover hazelwood jonesJP steuben daleR laurens',
  win: 'gravesT',
  turns: [
    [1, [], I(null, '1781년 9월 5일. 콘월리스가 요크타운에 있는 동안 바다의 문을 누가 쥐느냐에 전쟁이 걸려 있었다. 드 그라스의 스물네 척이 닻줄을 버리고 만 밖으로 달려 나와 그레이브스의 열아홉 척과 마주 섰다.'), G('degrasse')('다 이길 필요는 없소. 저들이 만 안으로 들어가지만 못하면 되오. 앞줄은 부갱빌이 맡으시오.')],
    [4, [come('hoodS')], I(null, '네 시쯤 시작한 싸움에서 앞쪽 배들만 부딪쳤다. 해가 지자 불이 멎었다. 가라앉은 배는 없었다.')],
    [7, [], I(null, '나흘 동안 마주 보고 떠다니는 사이, 드 바라스가 공성포를 싣고 만으로 들어왔다. 그레이브스는 부서진 배를 끌고 뉴욕으로 돌아갔다. 콘월리스의 뒷문이 닫혔다.')],
  ],
});

// 1781년 10월 3일. 글로스터. 로죙
export const gloucester = fight('글로스터의 두 기병', 'crown', `
  ff....f...ff
  f..........f
  ............
  ...f....f...
  ............
  ............
  ...f....f...
  f..........f
  ff....f...ff`, {
  bonus: 9, ours: '프랑스군',
  me: [['lauzun', 1, 4]],
  foe: [['tarleton', 9, 4, 5], ['cavalry', 8, 3], ['cavalry', 8, 5], ['cavalry', 10, 3], ['musket', 10, 2, 0, 'guard'], ['musket', 10, 6, 0, 'guard'], ['simcoe', 11, 5, 2, 'guard']],
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4]], choose: 'thacher leeH washingtonW weedon viomenil jamesArm gimat mclane',
  win: 'tarleton',
  turns: [
    [1, [], I(null, '1781년 10월 3일. 요크타운 강 건너 글로스터의 들판. 말먹이를 구해 돌아가던 탈턴의 기병 앞에 흙먼지가 일고, 로죙의 경기병과 창기병이 나타났다.'), G('lauzun')('저쪽 대장이 나를 만나고 싶다고 했다지? 기다리게 하는 것은 예의가 아니다. 가자!')],
    [3, [weaken(0.9, 'tarleton')], I(null, '창에 찔린 말이 날뛰어 탈턴과 그의 말을 함께 넘어뜨렸다. 부하들이 달려와 그를 끌어냈다.')],
    [6, [], I(null, '남쪽을 떨게 하던 탈턴의 부대가 이 전쟁에서 벌인 마지막 싸움이었다. 강 건너로 빠질 길도 막혔다.')],
  ],
});

// 1781년 10월 14일 밤. 요크타운의 9번 보루. 드 되퐁과 비오메닐
export const redoubt9 = fight('9번 보루, 규칙대로', 'crown', `
  s....f.....
  s..ccccc...
  ...c...c...
  ...c...c...
  ...c...c...
  ...cc.cc...
  ...........
  f..........
  ........f..
  ...f.......`, {
  theme: 'night', bonus: 7, ours: '프랑스군', name: '영국·헤센 수비대', names: { infantry: '헤센 보병', musket: '헤센 총병' },
  me: [['deuxponts', 5, 8], ['viomenil', 7, 9]],
  foe: [['dundasT', 5, 2, 4, 'hold'], ['musket', 4, 3, 0, 'hold'], ['musket', 6, 3, 0, 'hold'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 4, 4, 0, 'guard'], ['musket', 6, 4, 0, 'hold'], ['infantry', 5, 6, 0, 'guard']],
  size: [6, 7], spots: [[4, 8], [6, 8], [5, 9], [4, 9], [6, 9]], choose: 'thacher rochambeau lauzun duplessis fleury steuben knox laurens',
  win: 'dundasT',
  turns: [
    [1, [], I(null, '1781년 10월 14일 밤 여덟 시. 불화살이 오르고 두 보루를 한꺼번에 쳤다. 프랑스군이 맡은 쪽이 더 단단했다.'), G('deuxponts')('공병이 울타리를 다 치울 때까지 서서 기다린다. 총알이 와도 줄을 지킨다. 길이 열리면 그때 뛴다!')],
    [3, [weaken(0.92, 'deuxponts')], I(null, '드 라메트가 맨 먼저 흉벽에 올랐다가 두 무릎에 총을 맞았다. 가티네 연대는 셋에 하나를 잃었다.')],
    [5, [], X('viomenil', '왕 만세! 라파예트 후작께 전해라. 우리도 들어왔다고.')],
  ],
});

// 1781년 10월 14일 밤. 요크타운의 10번 보루. 알렉산더 해밀턴
export const redoubt10 = fight('10번 보루, 총알 없이', 'crown', `
  sssss.....
  ss.ccccc..
  ...c...c..
  ...c...c..
  ...c...c..
  ...cc.cc..
  ..........
  ....f.....
  .f......f.
  ..........`, {
  theme: 'night', bonus: 8,
  me: [['hamiltonA', 5, 8], ['gimat', 4, 8]],
  foe: [['campbellM', 5, 2, 4, 'hold'], ['infantry', 5, 4, 0, 'guard'], ['musket', 4, 3, 0, 'hold'], ['musket', 6, 3, 0, 'hold'], ['infantry', 5, 6, 0, 'guard'], ['infantry', 6, 4, 0, 'guard']],
  size: [5, 6], spots: [[6, 8], [5, 9], [4, 9], [6, 9]], choose: 'thacher laurens lafayette fleury knox jamesArm muhlenberg wayne angell',
  win: 'campbellM',
  turns: [
    [1, [], I(null, '누가 앞장설지를 두고 해밀턴이 따졌다. “오늘은 제 차례입니다!” 워싱턴의 부관으로 책상 앞에 앉아 있던 여러 해 동안 기다린 밤이었다.'), G('hamiltonA')('총알은 빼라. 총검만으로 간다. 공병을 기다리지 말고 울타리는 손으로 뜯어라!')],
    [3, [], I(null, '해밀턴이 무릎 꿇은 병사의 어깨를 딛고 맨 먼저 흉벽에 올랐다.')],
    [5, [], I(null, '보루는 순식간에 넘어왔다. 총은 한 방도 쏘지 않았다. 두 보루에 포를 올리자 요크타운 전체가 포탄 아래 놓였다.')],
  ],
});

// 1781년 10월 16일 새벽. 요크타운의 출격. 녹스와 로샹보
export const yorkSortie = fight('요크타운의 마지막 출격', 'crown', `
  ...ccc..ccc..
  .............
  ..f.......f..
  .............
  ....r...r....
  ....r...r....
  .............
  .cc..ccc..cc.
  .............
  f....f......f`, {
  theme: 'night',
  me: [['knox', 6, 8], ['rochambeau', 3, 8]],
  foe: [['abercrombyR', 6, 3, 4], ['infantry', 5, 3], ['infantry', 7, 3], ['infantry', 3, 2], ['infantry', 9, 2], ['musket', 4, 2], ['musket', 8, 2], ['dundasT', 6, 1, 2]],
  size: [6, 7], spots: [[5, 8], [7, 8], [9, 8], [4, 7], [8, 7]], choose: 'thacher lamb duplessis viomenil laurens gimat steuben lincolnB hamiltonA',
  win: 'rout',
  turns: [
    [1, [], I(null, '1781년 10월 16일 동트기 전. 콘월리스가 350명을 내보내 대포의 불구멍에 못을 박게 했다.'), G('knox')('내 대포에 손대지 마라! 못을 박으려면 몸을 굽혀야 한다. 그때 쳐라!')],
    [4, [], I(null, '급하게 박은 못은 쉽게 빠졌다. 저녁이 되기 전에 대포가 모두 다시 울렸다.')],
    [6, [], I(null, '그날 밤 콘월리스는 배로 강을 건너 달아나려 했다. 절반쯤 건넜을 때 폭풍이 배를 흩어 놓았다. 뉴욕에서 안개가 워싱턴을 구했듯이, 요크타운에서는 폭풍이 콘월리스를 붙들었다.')],
  ],
});

// 1781년 10월 17일. 요크타운
export const yorktown = fight('요크타운, 뒤집힌 세상', 'crown', `
  sssssssssssss
  sss.......sss
  ss...c.c...ss
  s..ccc.ccc..s
  ...c.....c...
  ...c.....c...
  ...ccc.ccc...
  .............
  ..f.......f..
  .............
  f...........f`, {
  bonus: 9, name: '콘월리스의 군대',
  me: [['washington', 6, 9], ['rochambeau', 3, 8], ['lafayette', 9, 8]],
  foe: [['cornwallis', 6, 3, 6, 'hold'], ['ohara', 6, 5, 3, 'guard'], ['infantry', 5, 5, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['musket', 4, 4, 0, 'hold'], ['musket', 8, 4, 0, 'hold'], ['cannon', 5, 4, 0, 'hold'], ['cannon', 7, 4, 0, 'hold'], ['infantry', 2, 5, 0, 'guard'], ['infantry', 10, 5, 0, 'guard']],
  size: [8, 9], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 8], [7, 8]], choose: 'craik knox hamiltonA lincolnB steuben wayne laurens viomenil muhlenberg stevensE',
  win: 'cornwallis',
  turns: [
    [1, [], I(null, '1781년 10월. 뉴욕에서 온 워싱턴과 뉴포트에서 온 로샹보, 카리브에서 온 드 그라스가 한자리에 모였다. 여섯 해 동안 한 번도 없던 일이었다. 워싱턴이 첫 대포에 손수 불을 붙였다.'), G('washington')('뉴욕에서, 브랜디와인에서, 저먼타운에서 배운 것을 모두 쓴다. 서두르지 마라. 가운데 문을 열고 들어가 끝낸다.')],
    [4, [startle('crown')], I(null, '성안에서는 대포 한 문 마음 놓고 내놓을 수 없었다. 포탄도 거의 떨어졌다.')],
    [7, [], I(null, '10월 17일 오전 열 시, 흉벽 위에 북 치는 이가 올라섰다. 버고인이 항복한 지 꼭 네 해째 되는 날이었다. 대포가 하나씩 멎었다.')],
    [8, [], I(null, '19일 오후 두 시, 7천여 명이 무기를 내려놓았다. 콘월리스는 아프다며 나오지 않고 오하라를 대신 보냈다. 워싱턴은 링컨을 가리켰다. 찰스턴에서 항복했던 링컨이 그 칼을 받아 돌려주었다.')],
  ],
});

// 1794년 8월 20일. 폴런팀버스. 앤서니 웨인
export const fallenTimbers = fight('쓰러진 나무들의 숲', 'nations', `
  ffmff...f.fff
  f..f..f....ff
  ..f........mf
  .....f..f...f
  ...........f.
  .....f..f....
  ..f......ff..
  rr..f.f......
  rrrr.....f..f
  rrrrrrr....ff`, {
  bonus: 9, ours: '웨인의 군단', name: '원주민 연합', names: { infantry: '쇼니 전사', musket: '오타와 총병' },
  me: [['wayne', 1, 4]],
  foe: [['blueJacket', 10, 4, 5, 'guard'], ['turkeyFoot', 9, 6, 3], ['infantry', 7, 2], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 8, 3], ['musket', 8, 5], ['infantry', 11, 5, 0, 'guard']],
  size: [6, 7], spots: [[1, 3], [1, 5], [2, 4], [2, 3], [2, 5], [0, 4]], choose: 'craik stclair daytonE clarkG shelby sevier poor leeH',
  win: 'blueJacket',
  turns: [
    [1, [], I(null, '1794년 8월 20일. 오하이오강 북쪽의 부족들은 두 번이나 미국 군대를 이겼다. 대통령 워싱턴은 웨인을 보냈다. 웨인은 두 해 동안 군사를 가르쳤고, 마지막으로 화친을 청하는 사람을 보낸 뒤 숲으로 들어갔다.'), X('blueJacket', '먼저 이 땅에 있던 것은 우리다. 오하이오강을 넘지 않겠다던 약속은 어디로 갔는가.')],
    [4, [], I(null, '회오리바람에 쓰러진 나무들이 천연의 성벽이 되어 있었다. 웨인의 군사는 총을 내려 들고 총검으로 전사들을 나무 뒤에서 몰아냈다.')],
    [6, [], X('turkeyFoot', '물러서지 마라. 저 바위에서 내가 보고 있다!')],
    [8, [], I(null, '영국 요새는 달려온 전사들에게 문을 열어 주지 않았다. 이듬해 부족들은 넓은 땅을 내주는 약속에 서명해야 했다. 새 나라는 서쪽으로 넓어졌고, 그만큼 누군가의 땅은 줄어들었다.')],
  ],
});
