import { F, G, I, M, X, come, fight, startle, weaken } from './kit.js';

// 1780~1781년. 남부. 워싱턴은 뉴욕 앞을 떠날 수 없어 그린을 보냈다. 스프링필드만 뉴저지의 싸움이다.

// 1780년 5월. 찰스턴. 벤저민 링컨
export const charleston = fight('갇힌 도시 찰스턴', 'crown', `
  f....f......f.
  ..............
  .....f....f...
  ..............
  rrr..rrrr..rrr
  ccc..cccc..ccc
  ..............
  ..c......c....
  s............s
  sss.sssss.ssss`, {
  me: [['lincolnB', 6, 7], ['moultrie', 8, 6]],
  foe: [['clintonH', 7, 1, 3, 'guard'], ['cornwallis', 10, 2, 2], ['infantry', 4, 3], ['infantry', 9, 3], ['musket', 3, 2], ['musket', 11, 3], ['cannon', 5, 1, 0, 'hold'], ['cannon', 9, 1, 0, 'hold'], ['infantry', 6, 2]],
  size: [7, 8], spots: [[4, 6], [3, 6], [9, 6], [10, 6], [6, 6], [4, 7]], choose: 'thacher laurens lamb thomson marion hugerI woodford duplessis pickens',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1780년 봄. 헨리 클린턴이 뉴욕에서 군사를 배에 싣고 와 찰스턴을 에워쌌다. 링컨은 시민들의 청을 뿌리치지 못하고 성안에 남았다. 물가의 모래톱이 큰 배를 막아 주리라 믿었지만 영국 함대는 그 위를 넘어왔다.'), G('lincolnB')('나갈 길은 이제 없소. 문은 둘뿐이니 좌우로 나누어 섭시다. 하루를 더 버티면 북쪽의 군사가 하루를 더 얻소.')],
    [4, [come('cornwallis')], I(null, '참호가 날마다 조금씩 가까워졌다. 흙벽이 무너지고 집들이 불탔다.')],
    [8, [], I(null, '5월 12일 링컨은 항복했다. 이 전쟁에서 가장 큰 패배였다. 남쪽에는 나라의 군대라고 부를 만한 것이 남지 않았다.')],
  ],
});

// 1780년 6월 23일. 스프링필드. 너새니얼 그린
export const springfield = fight('스프링필드의 라웨이 다리', 'crown', `
  mm...rr....f..
  m....rr.......
  .f..rr..cc....
  ....rr..c...f.
  .............f
  ....rr..c.....
  .f..rr..cc....
  m....rr.....f.
  mm...rr...f...`, {
  me: [['greene', 1, 4], ['angell', 3, 4]],
  foe: [['knyphausen', 12, 4, 4], ['mathewE', 11, 6, 2], ['infantry', 9, 4], ['infantry', 8, 4], ['infantry', 10, 2], ['musket', 9, 3], ['musket', 9, 5], ['cannon', 13, 5, 0, 'hold'], ['cavalry', 12, 7]],
  size: [6, 7], spots: [[2, 4], [3, 3], [3, 5], [2, 3], [2, 5]], choose: 'craik leeH daytonE maxwell stark hamiltonA steuben poor proctor',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1780년 6월 23일. 크니프하우젠이 5천 명으로 뉴저지에 들어왔다. 그 뒤에는 워싱턴의 군량이 있는 모리스타운이 있었다. 그린은 언덕에 서고 에인절은 2백 명과 대포 한 문으로 라웨이 다리를 맡았다.'), G('greene')('다리는 하나씩만 내줍시다. 한 다리를 반 시간씩만 막아도 저쪽은 하루를 잃습니다.')],
    [4, [come('knyphausen')], I(null, '에인절은 다섯 배가 넘는 적을 반 시간 넘게 막았다. 넷에 하나를 잃고도 줄을 지켜 물러났다.')],
    [7, [], X('greene', '저들이 마을에 불을 지르는군. 우리를 언덕에서 내려오게 하려는 거요.')],
    [8, [], I(null, '영국군은 집 네 채만 남기고 마을을 태운 뒤 돌아갔다. 북쪽에서 영국군이 이렇게 크게 들어온 것은 이때가 마지막이었다.')],
  ],
});

// 1780년 8월 6일. 행잉록. 토머스 섬터
export const hangingRock = fight('행잉록의 매달린 바위', 'loyalist', `
  ff...m...ff.
  f....mm...f.
  ...r........
  ..rr...f....
  ...r........
  ...rr.......
  f...r...f...
  ff.....m...f
  fff...mm..ff`, {
  bonus: 8, ours: '사우스캐롤라이나 의용병', name: '왕당파',
  me: [['sumter', 1, 4]],
  foe: [['carden', 9, 4, 4, 'guard'], ['infantry', 6, 3], ['infantry', 6, 5], ['musket', 7, 2], ['musket', 7, 6], ['cavalry', 10, 5], ['infantry', 9, 2, 0, 'guard']],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 6], [0, 4]], choose: 'thacher marion davidsonW thomson hugerI pickens caswell williamsO',
  win: 'carden',
  turns: [
    [1, [], I(null, '1780년 8월 6일. 농장이 불타자 섬터가 들고일어났다. 처음 그의 사람들은 농기구를 녹여 칼을 만들고 백랍 그릇으로 총알을 부었다. 쓰러진 적의 무기를 주워 가며 싸웠다.'), G('sumter')('총알이 몇 발 없다. 가까이 가서 쏘고, 쓰러진 자의 탄약통을 집어라!')],
    [3, [startle('loyalist')], F(null, '열세 살 소년 앤드루 잭슨이 이 싸움터에 있었다. 뒷날의 일곱 번째 대통령이다.')],
    [6, [], X('sumter', '왕의 상점에서 럼주를 찾았다고? 마시지 마라, 아직 안 끝났다!')],
  ],
});

// 1780년 8월 16일. 캠던. 요한 데 칼프
export const camden = fight('캠던에 남은 사람', 'crown', `
  rf....f....fr
  r...........r
  rr....f....rr
  r............
  r.....f.....r
  rr..........r
  r...f....f..r
  r...........r
  rrf...f...frr`, {
  theme: 'fog',
  me: [['kalb', 7, 7], ['gistM', 8, 6]],
  foe: [['cornwallis', 6, 1, 3], ['rawdon', 9, 2, 2], ['webster', 3, 3, 2], ['tarleton', 2, 1, 1], ['infantry', 5, 3], ['infantry', 8, 3], ['musket', 7, 2], ['musket', 10, 3]],
  size: [6, 7], spots: [[7, 6], [6, 7], [9, 6], [8, 7], [5, 7]], choose: 'thacher howardJ williamsO kirkwood smallwood stevensE caswell duplessis hugerI',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1780년 8월 16일. 새러토가의 영웅 게이츠가 지치고 배탈 난 군사를 밤길에 세웠다가 콘월리스와 마주쳤다. 스티븐스가 말했다. “여러분, 이제 싸우는 것 말고 할 수 있는 일이 있습니까?” 총검이 오자 민병이 달아났고, 게이츠도 휩쓸려 떠났다.'), G('kalb')('연기 때문에 왼쪽이 비었다는 것도 모르고 있었군. 물러나라는 명령은 받은 적이 없소. 메릴랜드와 델라웨어는 여기 있소.')],
    [3, [come('webster', 'tarleton')], I(null, '메릴랜드와 델라웨어 군사는 여러 번 흩어졌다가 그때마다 다시 모였다.')],
    [6, [weaken(0.8, 'kalb')], I(null, '걸어서 싸우던 데 칼프는 열한 군데를 다치고 쓰러졌다. 부관 드 뷔송이 몸으로 그를 가리고, 이 사람이 누구인지 외쳤다. 데 칼프는 며칠 뒤 죽었다.')],
  ],
});

// 1780년 10월 7일. 킹스마운틴. 윌리엄 캠벨
export const kingsMountain = fight('킹스마운틴의 사냥꾼들', 'loyalist', `
  ff..f....f..ff
  f...ff..ff...f
  ..mm.....mm...
  ..m.......m.f.
  f............f
  ..m.......m...
  ..mm.....mm.f.
  f...ff..ff...f
  ff..f....f..ff`, {
  bonus: 9, ours: '산 너머 의용병', name: '퍼거슨의 왕당파',
  me: [['campbellW', 1, 4], ['shelby', 2, 1], ['sevier', 2, 7]],
  foe: [['ferguson', 7, 4, 5, 'guard'], ['infantry', 4, 4], ['infantry', 5, 3], ['infantry', 5, 5], ['musket', 6, 4], ['musket', 7, 3, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['infantry', 8, 4, 0, 'guard']],
  size: [6, 7], spots: [[1, 3], [1, 5], [3, 1], [3, 7]], choose: 'thacher davidsonW pickens lewisA sumter marion clarkG morgan',
  win: 'ferguson',
  turns: [
    [1, [], I(null, '1780년 10월 7일. 산을 넘어와 불을 지르겠다는 퍼거슨의 말에 산사람들이 먼저 산을 넘어왔다. 모자에 사슴 꼬리나 솔가지를 꽂은 9백 명이 비를 맞으며 밤새 뒤쫓았다.'), G('campbellW')('싸움이 시작되면 저마다 제 대장이오. 총검이 오면 물러났다가 돌아오고, 아주 가 버리지만 마시오!')],
    [3, [], F('ferguson', '지옥 밖의 반역자가 다 몰려와도 나를 여기서 몰아내지 못한다!')],
    [5, [weaken(0.88, 'ferguson')], I(null, '한쪽을 총검으로 밀어내면 다른 쪽에서 불이 뿜었다. 퍼거슨은 이쪽저쪽으로 말을 달리다가 총에 맞았다. 흰 말만 홀로 산을 내려왔다.')],
    [7, [], I(null, '산 위의 사람들은 퍼거슨 말고는 거의 모두 아메리카 사람이었다. 이튿날 포로 여럿이 목매달렸다. 이긴 이들은 아무 명령도 없이 집으로 돌아갔다.')],
  ],
});

// 1780년 11월 20일. 블랙스톡. 토머스 섬터
export const blackstock = fight('블랙스톡 농장의 통나무 헛간', 'crown', `
  ff...ff....f
  f..cc.......
  ...cc...f...
  .......f....
  ............
  rrrr........
  ...rrr..f...
  .....rrr..rr
  f......rrrrr`, {
  me: [['sumter', 4, 3]],
  foe: [['tarleton', 10, 4, 4], ['cavalry', 9, 3], ['cavalry', 9, 5], ['infantry', 8, 4], ['infantry', 10, 2], ['musket', 9, 1], ['cavalry', 11, 5]],
  size: [5, 6], spots: [[4, 2], [3, 3], [5, 4], [4, 4], [5, 2]], choose: 'thacher marion pickens davidsonW thomson shelby sevier hugerI',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1780년 11월 20일. 섬터를 쫓던 탈턴이 보병을 뒤에 두고 먼저 달려왔다. 섬터는 타이거강을 등진 언덕에 멈춰 커다란 통나무 헛간에 사람들을 숨겼다.'), G('sumter')('강을 건널 시간이 없다. 여기서 맞는다! 통나무 틈으로 말부터 쏴라.')],
    [4, [come('tarleton')], X('tarleton', '저까짓 헛간에 멈추지 마라! 쓸어버려!')],
    [7, [], I(null, '해 질 무렵 탈턴이 물러났다. 아군은 셋이 죽고 넷이 다쳤다. 섬터도 가슴에 깊은 상처를 입고 말 두 필 사이에 맨 들것에 실려 강을 건넜다.')],
  ],
});

// 1781년 1월 17일. 카우펜스. 대니얼 모건
export const cowpens = fight('카우펜스의 세 줄', 'crown', `
  f...f....f...f
  .............f
  ..f...........
  ........f.....
  ..............
  .....f........
  ..............
  ..f......f....
  .............f
  f...f....f...f`, {
  bonus: 9,
  me: [['morgan', 2, 4], ['washingtonW', 1, 6], ['howardJ', 3, 5]],
  foe: [['tarleton', 12, 5, 5, 'guard'], ['infantry', 9, 3], ['infantry', 9, 4], ['infantry', 9, 5], ['infantry', 9, 6], ['cavalry', 9, 1], ['cavalry', 9, 8], ['cannon', 11, 4], ['cavalry', 12, 7, 0, 'guard']],
  size: [7, 8], spots: [[5, 4], [5, 6], [3, 4], [3, 6], [4, 4]], choose: 'thacher pickens kirkwood davidsonW marion sumter shelby leeH',
  win: 'tarleton',
  turns: [
    [1, [], I(null, '1781년 1월 17일. 모건은 소를 치던 풀밭에 군사를 세 줄로 세웠다. 맨 앞 민병에게는 “두 발만 쏘고 물러나라”고 했다. 민병이 달아난다는 것을 작전에 넣은 장군은 그가 처음이었다.'), G('morgan')('앞줄은 가까이서 두 번 쏘고 뒤로 돌아가시오. 뒷줄은 그걸 보고 놀라지 마시오. 약속된 일이오. 언덕 너머에는 워싱턴 대령의 기병이 있소.')],
    [3, [come('cavalry-3')], I(null, '하워드의 군사가 명령을 잘못 알아듣고 돌아섰다. 모건은 달려와 그대로 언덕 너머로 물러나게 했다. 영국군이 줄을 흩뜨리며 쫓아왔다.')],
    [5, [startle('crown')], I(null, '하워드의 줄이 뒤돌아 한꺼번에 쏘고 총검으로 달려들었다. 숨어 있던 기병이 옆을 쳤다. 탈턴의 기병은 명령을 듣지 않고 달아났다.')],
    [7, [], I(null, '적은 9백 명 가까이를 잃었고 아군은 열둘이 죽었다. 콘월리스는 이 소식을 처음에 믿지 않았다.')],
  ],
});

// 1781년 2월 1일. 카토바강의 카원스 여울. 윌리엄 데이비드슨
export const cowansFord = fight('카토바강의 새벽', 'crown', `
  f....f.....f
  ............
  ..f.....f...
  ............
  rrrrrrrr.rrr
  rrrrr..rrrrr
  rrr..rrrrrrr
  ............
  ..f......f..
  ............`, {
  theme: 'fog', ours: '노스캐롤라이나 민병',
  me: [['davidsonW', 6, 2]],
  foe: [['cornwallis', 5, 9, 3], ['infantry', 3, 7], ['infantry', 4, 7], ['infantry', 5, 7], ['infantry', 3, 8], ['musket', 6, 7], ['musket', 2, 7]],
  size: [5, 6], spots: [[7, 3], [8, 2], [5, 3], [8, 3], [6, 3]], choose: 'thacher morgan howardJ pickens kirkwood washingtonW hugerI stevensE',
  win: { hold: 9 },
  turns: [
    [1, [], I(null, '1781년 2월 1일 새벽. 콘월리스는 모건을 따라잡으려고 짐수레까지 태워 버렸다. 5백 야드 너비의 카토바강을 어둠 속에서 줄줄이 건너왔다. 건너편에 닿을 때까지 쏘지 말라는 명령이었다.'), G('davidsonW')('물소리 말고 다른 소리가 난다. 불빛을 물가로 던져라! 그린 장군이 멀어질 때까지만 붙들면 된다.')],
    [5, [come('cornwallis')], I(null, '길잡이가 총소리에 달아나 영국군은 더 깊은 곳을 건넜다. 앞장선 홀 대령이 둑을 오르다 쓰러졌다.')],
    [8, [], I(null, '데이비드슨은 맨 마지막까지 남았다가 말에 오르는 순간 총에 맞았다. 그린의 군사는 강에서 강으로 달아나 끝내 잡히지 않았다.')],
  ],
});

// 1781년 3월 15일. 길퍼드. 너새니얼 그린
export const guilford = fight('길퍼드 재판소의 숲', 'crown', `
  ff....ff....ff
  f.............
  ...ff.....f...
  ...f...f......
  ..............
  .......f......
  ...ff.....f...
  f.............
  ff....ff....ff`, {
  bonus: 8,
  me: [['greene', 1, 4], ['washingtonW', 2, 7]],
  foe: [['cornwallis', 13, 4, 4, 'guard'], ['webster', 9, 6, 3], ['leslieA', 9, 2, 2], ['infantry', 8, 3], ['infantry', 8, 4], ['infantry', 8, 5], ['musket', 10, 3], ['musket', 10, 5], ['cannon', 12, 5, 0, 'hold'], ['tarleton', 12, 7, 1, 'guard']],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 3], [4, 4], [4, 5], [3, 1]], choose: 'thacher howardJ williamsO kirkwood leeH stevensE hugerI campbellW sumner',
  win: { hold: 10 },
  turns: [
    [1, [], I(null, '1781년 3월 15일. 달아나기만 하던 그린이 마침내 자리를 골랐다. 길퍼드 재판소 앞 숲에 모건이 가르쳐 준 대로 세 줄을 세웠다.'), G('greene')('이 군대는 나라가 남쪽에 가진 전부요. 이기려고 다 걸지는 않겠소. 저들이 값을 치르게 하고, 줄이 살아 있을 때 물러납시다.')],
    [4, [come('leslieA', 'webster')], I(null, '첫 줄은 너무 빨리 무너졌다. 스티븐스는 뒤에 있던 버지니아 사람들에게 “저들은 명령대로 물러나는 것”이라고 둘러대고 길을 열어 주었다.')],
    [7, [], I(null, '메릴랜드의 총검과 워싱턴 대령의 기병이 근위대로 파고들었다. 콘월리스의 대포가 뒤엉킨 양쪽 위로 포도탄을 쏘아 겨우 떼어 놓았다.')],
    [9, [], I(null, '그린이 물러났으니 콘월리스가 이겼다. 그러나 넷에 하나를 잃은 승리였다. 어빙은 거의 패배만큼이나 망하는 승리였다고 적었다.')],
  ],
});

// 1781년 4월 25일. 홉커크힐
export const hobkirk = fight('홉커크 언덕의 아침', 'crown', `
  f....f...f..f
  .............
  ..mm.....mm..
  .............
  .....f.......
  .........f...
  f............
  ...f......f..
  f....f.......`, {
  bonus: 7,
  me: [['greene', 6, 1], ['washingtonW', 3, 1]],
  foe: [['rawdon', 6, 7, 3, 'guard'], ['infantry', 5, 5], ['infantry', 6, 5], ['infantry', 7, 5], ['musket', 4, 6], ['musket', 8, 6], ['cavalry', 10, 7], ['cannon', 7, 8, 0, 'hold']],
  size: [6, 7], spots: [[5, 2], [6, 2], [7, 2], [5, 1], [8, 1]], choose: 'thacher williamsO howardJ kirkwood campbellW hugerI leeH sumner',
  win: 'rawdon',
  turns: [
    [1, [], I(null, '1781년 4월 25일. 콘월리스가 바닷가로 가 버리자 그린은 뒤쫓지 않고 남쪽으로 돌아섰다. 캠던 앞 홉커크 언덕에서 아침을 짓던 그의 군사를 스물여섯의 로던이 숲길로 돌아와 덮쳤다.'), G('greene')('줄이 좁게 올라오는군. 양쪽을 넓혀서 감싸 봅시다. 욕심일지도 모르지만.')],
    [4, [], X('washingtonW', '적의 뒤로 돌았습니다. 그런데 군의관만 잡아서 어쩌자는 건지, 저도 모르겠습니다.')],
    [7, [], I(null, '실제로는 한 연대가 잘못 움직여 그린이 물러났다. 그러나 양식이 끊긴 로던은 보름 뒤 캠던을 태우고 떠났다.')],
  ],
});

// 1781년 5월. 모트 요새. 프랜시스 매리언과 헨리 리
export const fortMotte = fight('불붙인 화살, 모트 부인의 집', 'crown', `
  f...f.....f..
  .....cccc....
  f....c..c...f
  .....c..c....
  .....c..c....
  ...f.cc.c....
  ..........f..
  rrr....f.....
  .rrrr......f.
  ....rrrr..rrr`, {
  bonus: 7, name: '영국 수비대',
  me: [['marion', 7, 7], ['leeH', 9, 6]],
  foe: [['eyreE', 6, 3, 2, 'hold'], ['infantry', 7, 3, 0, 'guard'], ['musket', 7, 2, 0, 'hold'], ['musket', 6, 4, 0, 'hold'], ['infantry', 7, 6, 0, 'guard'], ['musket', 6, 2, 0, 'hold'], ['infantry', 9, 3, 0, 'guard']],
  size: [5, 6], spots: [[8, 7], [8, 6], [10, 5], [6, 7]], choose: 'thacher sumter thomson pickens kirkwood williamsO washingtonW hugerI',
  win: 'rout',
  turns: [
    [1, [], M(null, '1781년 5월. 캠던과 바다를 잇는 길목마다 영국군의 작은 요새가 있었다. 매리언과 리가 그것을 하나씩 빼앗았다. 모트 요새는 레베카 모트의 새 집을 흙벽으로 두른 곳이었다.'), G('marion')('로던이 오기 전에 끝내야 하오. 집에 불을 붙이는 수밖에 없는데, 그 집이 우리를 재워 주는 분의 것이오.')],
    [3, [startle('crown')], X(null, '집주인은 망설이지 않고 “나라를 위한 일이라면 기쁘게 보겠다”며 활과 화살을 내주었다고 전한다.')],
    [5, [], X(null, '지붕에 불이 붙자 흰 깃발이 올랐다. 양쪽 군사가 함께 불을 껐고, 모트 부인은 두 나라 장교를 한 식탁에 앉혔다고 한다.')],
  ],
});

// 1781년 6월 18일. 나인티식스. 그린과 코시치우슈코
export const ninetySix = fight('나인티식스의 별 모양 보루', 'loyalist', `
  f.....c......f
  .....ccc......
  ....c...c.....
  ...c.....c..f.
  ....c...c.....
  .....c.c......
  ..............
  .f.........f..
  ....ff........
  f......f.....f`, {
  bonus: 8, name: '크루거의 왕당파',
  me: [['greene', 6, 8], ['kosciuszko', 4, 7], ['leeH', 11, 6]],
  foe: [['cruger', 6, 3, 5, 'hold'], ['musket', 5, 3, 0, 'hold'], ['musket', 7, 3, 0, 'hold'], ['infantry', 6, 4, 0, 'guard'], ['infantry', 6, 5, 0, 'guard'], ['cannon', 6, 2, 0, 'hold'], ['infantry', 9, 5, 0, 'guard'], ['infantry', 2, 5, 0, 'guard']],
  size: [7, 8], spots: [[5, 7], [6, 7], [7, 7], [10, 6], [5, 8]], choose: 'thacher howardJ williamsO kirkwood campbellW pickens washingtonW hugerI sumner',
  win: 'cruger',
  turns: [
    [1, [], I(null, '1781년 5월 22일부터 스무여드레. 뉴욕과 뉴저지에서 온 왕당파 크루거가 나인티식스를 지켰다. 이곳의 싸움은 처음부터 끝까지 아메리카 사람끼리의 싸움이었다.'), G('kosciuszko')('굴을 조금만 더 팔 수 있었으면 좋았을 것을. 로던의 구원군이 온다니 오늘뿐입니다. 별의 뾰족한 끝을 노리세요.')],
    [4, [], X('cruger', '물도 떨어져 간다. 그래도 문은 열지 않는다. 우리에게도 여기가 고향이다.')],
    [6, [], I(null, '리는 바깥 보루를 빼앗았지만 별 보루에서는 밀려났다. 실제로 그린은 구원군을 피해 물러났고, 로던은 지킬 수 없는 나인티식스를 스스로 버렸다. 그린은 지고도 땅을 얻었다.')],
  ],
});

// 1781년 9월 8일. 유토스프링스
export const eutaw = fight('유토의 샘과 벽돌집', 'crown', `
  rrr.......f...
  ff.ff..cc.....
  .......cc..f..
  ..f...........
  ..............
  .....f........
  ..............
  ..f......f....
  .......f....f.
  ff...f.....f..`, {
  bonus: 9,
  me: [['greene', 1, 5], ['williamsO', 2, 5], ['washingtonW', 1, 3]],
  foe: [['stewartA', 11, 5, 5, 'guard'], ['majoribanks', 6, 1, 3, 'hold'], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 7, 6], ['musket', 8, 3], ['musket', 8, 7], ['musket', 7, 2, 0, 'hold'], ['cannon', 10, 6, 0, 'hold'], ['cavalry', 12, 7]],
  size: [7, 8], spots: [[2, 4], [2, 6], [3, 4], [3, 6], [2, 7]], choose: 'thacher marion pickens leeH kirkwood campbellW howardJ sumner hugerI',
  win: 'stewartA',
  turns: [
    [1, [], I(null, '1781년 9월 8일. 남쪽의 마지막 큰 싸움. 매리언과 피켄스의 민병이 달아나지 않고 열일곱 발씩을 다 쏠 때까지 줄에 남았다.'), G('greene')('이제 민병이라고 부르기도 미안한 사람들이오. 윌리엄스, 때가 되면 총검으로 들판을 쓸어 주시오.')],
    [4, [], I(null, '메릴랜드와 버지니아가 40야드에서 쏘고 함성을 지르며 달려들었다. 영국군이 진영을 버리고 달아났다. 캠벨은 이 싸움에서 죽었다.')],
    [6, [weaken(0.88, 'washingtonW')], I(null, '마조리뱅크스가 덤불에서 버텼다. 워싱턴 대령은 보병을 기다리지 않고 뛰어들었다가 말이 쓰러지고 총검에 찔려 사로잡혔다.')],
    [8, [], I(null, '이겼다고 여긴 군사들이 빈 천막에서 먹고 마시는 사이 벽돌집에서 총알이 쏟아졌다. 그린은 물러났고, 이튿날 밤 영국군도 떠났다. 영국군은 찰스턴 둘레에서 다시 나오지 못했다.')],
  ],
});
