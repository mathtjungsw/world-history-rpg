import { G, H, N, O, X, come, fight, startle, weaken } from './kit.js';

// 1813년. 비토리아에서 피레네까지. 오만의 『반도 전쟁사』 6권과 네이피어의 『반도 전쟁사』 6권을 따른다.

// 1813년 6월 2일. 모랄레스
export const morales = fight('모랄레스의 후사르', 'france', `
  ff.....r...f
  f......r....
  .......rr...
  ....cc..r...
  ....cc......
  ............
  ........r...
  .......rr...
  f......r....
  ff.....r...f`, {
  me: [['grantC', 1, 5]],
  foe: [['digeon', 11, 5, 5, 'guard'], ['cavalry', 7, 4, 0, 'guard'], ['cavalry', 7, 5, 0, 'guard'], ['cavalry', 9, 6], ['cavalry', 9, 5], ['cannon', 11, 6, 0, 'hold']],
  names: { cavalry: '프랑스 용기병' },
  size: [5, 6], spots: [[1, 4], [2, 5], [2, 4], [1, 6], [2, 6]], choose: 'vivian ponsonby anson graham ramsayN altenV mcgrigor cotton',
  win: 'digeon', bonus: 7,
  turns: [
    [1, [], O(null, '1813년 6월 2일. 아무도 건너지 못한다던 산길로 군대가 나타나자 프랑스군은 강을 버리고 물러났다. 토로 너머 모랄레스에서 디종의 용기병이 뒤를 막았다.'), G('grantC')('10후사르가 정면, 18후사르가 뒤를 받친다. 마을을 지나면 바로 친다!')],
    [4, [weaken(0.84, 'cavalry-1', 'cavalry-2')], O(null, '앞줄이 무너지며 뒷줄까지 휩쓸렸다. 이 마일을 쫓아 이백여 명을 사로잡았다.')],
  ],
});

// 1813년 6월 18일. 산미얀
export const sanMillan = fight('산미얀의 바윗길', 'france', `
  mmmm...mmmm
  mmf.....fmm
  mm...cc...m
  .....cc....
  ...........
  ...........
  m...f...m..
  mm......mmm
  mmf....fmmm
  mmmm..mmmmm`, {
  me: [['altenC', 0, 4]],
  foe: [['maucune', 8, 4, 5], ['infantry', 5, 4], ['infantry', 6, 5], ['musket', 5, 1], ['infantry', 9, 5], ['cannon', 9, 3], ['infantry', 8, 6]],
  size: [5, 6], spots: [[0, 5], [1, 4], [1, 5], [0, 3], [2, 4]], choose: 'vandeleur kempt barnard harrySmith kincaid rossH colborne mcgrigor cameronP',
  win: 'maucune', bonus: 8,
  turns: [
    [1, [], O(null, '1813년 6월 18일. 산에서 내려오던 경보병 사단이 마을에서 쉬고 있던 모퀸의 여단을 만났다. 서로 여기 있을 줄 몰랐다.'), G('altenC')('밴덜러가 앞을 잡아라. 켐프트는 뒤이어 오는 여단을 기다려라.')],
    [4, [come('infantry-3', 'infantry-4')], O(null, '모퀸의 다른 여단이 두 영국 여단 사이로 불쑥 나타났다. 짐수레를 둘러싸고 바위산에서 뒤엉켜 싸웠고, 프랑스군은 짐을 모두 버리고 산으로 달아났다.')],
  ],
});

// 1813년 6월 18일. 오스마
export const osma = fight('오스마의 갈림길', 'france', `
  mmff...f..mm
  mf........fm
  f....cc....f
  .....cc.....
  ........f...
  ............
  ...f........
  f......cc...
  mf.....cc.fm
  mmff....ffmm`, {
  me: [['graham', 1, 4]],
  foe: [['reille', 10, 5, 6, 'hold'], ['sarrut', 7, 5, 4], ['infantry', 6, 5], ['infantry', 7, 3], ['musket', 8, 6], ['infantry', 9, 4], ['cavalry', 9, 6], ['cannon', 10, 3, 0, 'hold']],
  size: [6, 7], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [1, 3], [2, 6]], choose: 'robinsonF oswald hayA pack anson dickson longa burgoyneJF mcgrigor spryW',
  win: 'sarrut', bonus: 9,
  turns: [
    [1, [], O(null, '같은 날, 해안으로 가는 길을 막으려던 레유가 오스마에서 그레이엄과 마주쳤다. 양쪽이 같은 갈림길로 들어선 것이다.')],
    [5, [weaken(0.86, 'sarrut', 'infantry-1')], O(null, '레유는 사뤼의 사단으로 시간을 벌고 계곡으로 물러났다. 이제 프랑스군이 설 곳은 비토리아 평원뿐이었다.')],
  ],
});

// 1813년 6월 21일. 비토리아. 푸에블라 고지
export const vitoriaPuebla = fight('푸에블라 고지의 캐도건', 'france', `
  mm....m...mm
  m..f......fm
  .....mm.....
  ............
  ...m....f...
  ............
  ......m...cc
  ..........cc
  ..rr..rr....
  .rrrrrr.rrrr`, {
  me: [['hill', 1, 5], ['cadogan', 2, 3]],
  foe: [['maransin', 7, 3, 5], ['gazan', 10, 5, 5, 'guard'], ['infantry', 5, 3], ['infantry', 6, 4], ['musket', 6, 1], ['infantry', 8, 5], ['villatte', 10, 2, 4], ['cannon', 10, 4, 0, 'hold']],
  size: [6, 7], spots: [[1, 3], [1, 4], [2, 4], [2, 5], [0, 4], [1, 2]], choose: 'morillo cameronJ stewartW byng ashworth walkerG mcgrigor grantC',
  win: 'maransin villatte',
  turns: [
    [1, [], O(null, '1813년 6월 21일 아침 여덟 시. 모리요의 에스파냐군이 맨 먼저 푸에블라 고지로 올랐다. 모리요는 다치고도 내려가지 않았다.'), G('cadogan')('71연대, 피리를 불어라! 저 꼭대기까지 뛰어오른다!')],
    [3, [weaken(0.86, 'maransin', 'infantry-1')], O(null, '캐도건이 허리에 총을 맞았다. 그는 싸움이 내려다보이는 높은 바위에 기대앉혀 달라고 했고, 거기서 이기는 모습을 보며 숨을 거두었다.')],
    [6, [come('villatte')], O(null, '프랑스군은 고지를 되찾으려고 비야트의 사단까지 보냈다. 그래서 가운데가 비었다.')],
  ],
});

// 같은 날. 아리녜스
export const vitoriaArinez = fight('아리녜스 언덕과 픽턴의 모자', 'france', `
  ..r..f....f..
  .rr.....cc...
  .r...m..cc...
  .....mm......
  .rr..........
  .r......cc...
  ........cc..f
  .....m.......
  .r..mm.......
  .rr..m....f..
  ..r....f.....`, {
  me: [['wellington', 3, 6], ['picton', 3, 4]],
  foe: [['jourdan', 12, 5, 6, 'hold'], ['josephB', 12, 4, 4, 'hold'], ['leval', 7, 4, 5], ['gazan', 9, 7, 5], ['infantry', 6, 5], ['infantry', 7, 6], ['infantry', 9, 3], ['cannon', 10, 4, 0, 'guard'], ['cannon', 10, 6, 0, 'guard'], ['cavalry', 11, 8], ['cavalry', 11, 2]],
  size: [7, 8], spots: [[2, 5], [4, 5], [2, 6], [2, 7], [3, 5], [3, 3]], choose: 'kempt barnard cole dalhousie dickson grattan vandeleur harrySmith colville mcgrigor rossH fitzroy',
  win: 'leval gazan',
  turns: [
    [1, [], O(null, '한 농부가 지키는 사람 없는 다리가 있다고 알려 주었다. 켐프트의 여단이 강을 건너 적의 옆구리로 들어섰다. 농부는 다음 순간 날아온 포탄에 죽었다.')],
    [3, [come('leval')], O(null, '챙 넓은 높은 모자를 쓴 픽턴은 7사단이 오기를 기다리다 못해, 욕설을 섞어 제 사단을 다리로 내보냈다.'), G('picton')('이 다리는 3사단이 먼저 간다. 따라와라!')],
    [6, [weaken(0.86, 'leval', 'infantry-1', 'infantry-2')], O(null, '일흔다섯 문과 일흔여섯 문. 반도에서 본 적 없는 포격이 오갔다. 아리녜스가 떨어지자 가운데 줄이 통째로 물러섰다.')],
    [9, [startle('france'), weaken(0.86, 'gazan')]],
  ],
});

// 같은 날. 가마라 다리
export const vitoriaGamarra = fight('가마라 마요르의 다리', 'france', `
  ff...rr....f
  f....rr.....
  ..cc..r..f..
  ..cc..r..c..
  ......r.....
  ............
  ......r..c..
  ..f..rr.....
  f....rr...f.
  ff...r....ff`, {
  me: [['graham', 0, 5], ['robinsonF', 1, 5]],
  foe: [['reille', 11, 5, 6, 'hold'], ['sarrut', 8, 3, 4], ['lamartiniere', 8, 5, 5, 'guard'], ['infantry', 3, 4, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['cannon', 9, 5, 0, 'hold'], ['cavalry', 10, 7], ['musket', 8, 7]],
  size: [6, 7], spots: [[1, 4], [1, 6], [0, 4], [0, 6], [1, 3], [0, 3]], choose: 'oswald longa hayA pack halkettC dickson anson burgoyneJF mcgrigor hopeJ',
  win: 'lamartiniere sarrut',
  turns: [
    [1, [], O(null, '북쪽에서는 그레이엄이 프랑스로 가는 큰길을 끊으러 왔다. 롱가의 에스파냐 군사가 두라나에서 길을 먼저 막았다.'), G('robinsonF')('대대마다 세로로 서라. 총은 쏘지 말고 달려라. 마을을 지나 다리까지다!')],
    [4, [weaken(0.86, 'infantry-1', 'infantry-2')], O(null, '다리 하나를 두고 세 번을 빼앗고 세 번을 잃었다. 사뤼 장군이 다리목에서 쓰러졌다.')],
    [8, [startle('france'), weaken(0.86, 'lamartiniere', 'sarrut')], O(null, '도시 쪽에서 영국 기병이 나타났다. 레유는 등 뒤가 막히기 전에 군대를 빼냈다.')],
  ],
});

// 1813년 6월 25일. 톨로사
export const tolosa = fight('톨로사의 닫힌 문', 'france', `
  mmm..rr.mmmm
  mm...rcccc.m
  m....rc..c..
  .......c....
  ......c..c..
  ..........c.
  ......c..c..
  m....rc..c..
  mm...rcccc.m
  mmm..rr.mmmm`, {
  me: [['graham', 1, 4]],
  foe: [['foy', 9, 5, 5, 'hold'], ['infantry', 6, 3, 1, 'guard'], ['infantry', 6, 5, 1, 'guard'], ['musket', 4, 2], ['musket', 4, 7], ['cannon', 8, 3, 0, 'hold'], ['infantry', 8, 6, 0, 'guard']],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [1, 3], [1, 6]], choose: 'longa halkettC robinsonF pack anson dickson mendizabal burgoyneJF mcgrigor',
  win: 'foy', bonus: 9,
  turns: [
    [1, [], O(null, '1813년 6월 25일. 푸아가 흩어진 수비대를 거두어 톨로사에서 길을 막았다. 문은 통나무로 막고 벽에는 총구멍을 냈다.')],
    [5, [weaken(0.86, 'foy', 'infantry-1')], O(null, '날이 어두워지자 대포 한 문을 문 바로 앞까지 끌고 갔다. 문이 부서지자 푸아의 군사는 거리 저편으로 빠져나갔다.')],
  ],
});

// 1813년 7월 25일. 산세바스티안. 첫 공격
export const sebastianFirst = fight('썰물의 산세바스티안', 'france', `
  sssrr.ccccc.
  ssrr..c...cm
  srr...c...cm
  rr.....c..cm
  r.....c....m
  ..........cm
  r.....c....m
  rr....c...cm
  srr...c...cm
  sssrr.ccccc.`, {
  theme: 'night',
  me: [['graham', 1, 5]],
  foe: [['reyE', 11, 0, 6, 'hold'], ['infantry', 7, 4, 1, 'hold'], ['infantry', 7, 6, 1, 'hold'], ['musket', 6, 2, 0, 'hold'], ['musket', 6, 7, 0, 'hold'], ['cannon', 9, 3, 0, 'hold'], ['cannon', 9, 6, 0, 'hold'], ['infantry', 8, 5]],
  size: [5, 6], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: 'fletcherR hayA robinsonF dickson burgoyneJF jonesJ oswald mcgrigor',
  win: { hold: 9 },
  turns: [
    [1, [], O(null, '1813년 7월 25일 새벽 다섯 시. 썰물에 드러난 미끄러운 바위를 밟고 로열스코츠가 돌파구로 달렸다. 아직 어두워 대포가 도와줄 수 없었다.')],
    [4, [], O(null, '꼭대기에 올라선 존스 중위 앞에 스무 자 낭떠러지와 불타는 집들이 있었다. 뒤따르는 사람이 없었다.'), G('graham')('물이 차오르기 전에 돌아와야 한다. 쓰러진 사람을 두고 오지 마라.')],
    [7, [come('infantry-3')], O(null, '물이 차오를 때 잠시 총을 멈추고 양쪽이 함께 다친 사람을 옮겼다.')],
  ],
});

// 1813년 7월 25일. 마야 고개
export const maya = fight('마야 고개의 붉은 킬트', 'france', `
  mmm...f.mmm
  mm.......mm
  m...m....f.
  ...mm......
  ....m......
  ...........
  ....m......
  m..mm....f.
  mm.......mm
  mmm..f..mmm`, {
  me: [['cameronJ', 4, 5]],
  foe: [['erlon', 10, 4, 6, 'hold'], ['darmagnac', 7, 4, 5], ['abbe', 8, 6, 4], ['maransin', 8, 2, 4], ['infantry', 6, 4], ['infantry', 6, 6], ['infantry', 7, 3], ['musket', 7, 7], ['infantry', 9, 5]],
  size: [6, 7], spots: [[3, 5], [3, 4], [2, 5], [3, 6], [2, 6], [2, 4]], choose: 'stewartW pringleW walkerG barnes ashworth hill mcgrigor morillo grattan',
  win: { hold: 9 },
  turns: [
    [1, [], O(null, '1813년 7월 25일. 고개를 맡은 스튜어트는 멀리 다른 고개로 총소리를 들으러 가고 없었다. 데를롱의 세 사단이 바위 봉우리의 초소를 덮쳤다.'), G('cameronJ')('92연대는 한 줄로 이 능선을 막는다. 옆 연대가 다시 모일 시간을 벌어 준다.')],
    [4, [come('darmagnac', 'infantry-1')], O(null, '92연대의 반쪽 대대가 한 사단을 이십 분 동안 막았다. 사백 명 가운데 셋 중 둘이 쓰러졌고, 그 몸이 쌓여 적의 길을 막았다.')],
    [7, [weaken(0.86, 'darmagnac', 'abbe'), startle('france')], O(null, '반스의 여단이 안개 속에서 피리를 불며 달려왔다. 되돌아온 스튜어트는 다리에 상처를 입고도 물러서지 않았다.')],
  ],
});

// 같은 날. 론세스바예스
export const roncesvalles = fight('론세스바예스의 안개', 'france', `
  mmmm..f.mmmm
  mm..f.....mm
  m....m.....m
  .....m...f..
  ............
  .....m......
  .....m...f..
  m....m.....m
  mm..f.....mm
  mmmm..f.mmmm`, {
  me: [['cole', 1, 5], ['byng', 4, 4]],
  foe: [['clausel', 11, 4, 6], ['reille', 11, 6, 5], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 8, 3], ['infantry', 8, 7], ['musket', 7, 1], ['taupin', 9, 5, 5]],
  size: [6, 7], spots: [[3, 4], [3, 5], [4, 6], [4, 5], [3, 3], [2, 5]], choose: 'rossR morillo inglis campbellA2 spryW hill mcgrigor barnes picton',
  win: { hold: 9 },
  turns: [
    [1, [], O(null, '같은 날 새벽 여섯 시. 술트의 사만 대군이 롤랑의 고개를 넘었다. 빙의 여섯 중대가 바위 능선에서 세 시간을 막았다.'), G('byng')('길이 좁아 저들은 몇 줄밖에 못 선다. 총알을 아껴 쏘아라.')],
    [4, [], O(null, '반대쪽 능선에서 로스의 20연대가 안개 속에서 적과 이마를 맞댔다. 투비 대위의 중대가 총검으로 먼저 뛰어들었다.')],
    [7, [weaken(0.86, 'infantry-1', 'infantry-2')], O(null, '오후에 짙은 안개가 내려 아무것도 보이지 않았다. 콜은 밤을 틈타 군대를 뒤로 물렸다.')],
  ],
});

// 1813년 7월 28일. 소라우렌. 첫째 날
export const soraurenFirst = fight('소라우렌의 환호', 'france', `
  mm...f...rmm
  m........r.m
  ...m....rr..
  ..mm....rcc.
  ..m......cc.
  ............
  ..m.........
  ..mm....rcc.
  ...m....rr..
  m........r.m
  mm...f...rmm`, {
  me: [['wellington', 2, 5], ['cole', 3, 5]],
  foe: [['soult', 11, 5, 6, 'hold'], ['clausel', 7, 5, 5], ['taupin', 6, 3, 4], ['maucune', 6, 7, 4], ['infantry', 5, 4], ['infantry', 5, 6], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 5, 2], ['musket', 5, 8], ['conroux', 8, 9, 4]],
  size: [6, 7], spots: [[3, 4], [3, 6], [1, 5], [1, 4], [1, 6], [0, 5]], choose: 'rossR inglis campbellA2 byng pack picton fitzroy morillo mcgrigor spryW',
  win: 'taupin maucune clausel',
  turns: [
    [1, [], O(null, '1813년 7월 27일. 적이 마을로 내려오는 사이 웰링턴이 다리 난간에서 쪽지를 써서 피츠로이 서머싯에게 주고, 혼자 말을 달려 언덕으로 올랐다. “도루! 도루!” 포르투갈 군사들이 그 옛 이름을 외쳤고 환호가 온 산에 번졌다.')],
    [3, [come('conroux')], O(null, '이튿날 한낮, 팩의 6사단이 명령받은 바로 그 시각에 나타났다. 막으러 나간 콘루의 사단은 삼면에서 총을 맞았다.'), G('cole')('언덕 꼭대기에서 기다려라. 다 올라왔을 때 한 번 쏘고 밀어 내린다.')],
    [7, [weaken(0.86, 'clausel', 'taupin', 'maucune'), startle('france')], N('wellington', '4사단의 모든 연대가 총검으로 돌격했다. 어떤 연대는 네 번을 했다.')],
  ],
});

// 1813년 7월 30일. 소라우렌. 둘째 날
export const soraurenSecond = fight('소라우렌의 새벽', 'france', `
  mm..r....fmm
  m...r.....fm
  ...rr.cc....
  ...r..cc..f.
  ............
  ............
  ...r..cc....
  ...rr.cc..f.
  m...r.....fm
  mm..r....fmm`, {
  me: [['wellington', 1, 4]],
  foe: [['foy', 10, 2, 5, 'hold'], ['conroux', 7, 4, 5, 'guard'], ['maucune', 8, 7, 5], ['infantry', 5, 4], ['infantry', 5, 5], ['infantry', 8, 3], ['musket', 5, 7], ['cannon', 9, 5, 0, 'hold']],
  size: [6, 7], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [1, 3], [2, 6]], choose: 'pakenham inglis dalhousie byng rossH picton cole mcgrigor fitzroy barnes',
  win: 'conroux maucune', bonus: 9,
  turns: [
    [1, [], O(null, '1813년 7월 30일 새벽. 술트가 북쪽으로 몰래 군대를 돌리는 것을 보고, 밤새 산 위로 끌어 올린 대포가 날이 밝자마자 마을을 두드렸다.'), G('wellington')('적은 우리 앞에서 옆으로 걷고 있다. 허리가 드러났다.')],
    [4, [weaken(0.86, 'conroux', 'infantry-1', 'infantry-2')], O(null, '잉글리스의 여단이 능선에서 내려와 두 사단을 갈라놓았다. 모퀸의 사단은 사라지다시피 했다.')],
    [7, [startle('france')], O(null, '푸아는 길이 끊겨 산을 넘어 프랑스로 돌아갔고, 흩어진 군사 수천이 뒤따랐다.')],
  ],
});

// 같은 날. 베운사
export const beunza = fight('베운사의 힐', 'france', `
  mmff...f.mm
  mf.......fm
  ...m...cc..
  ..mm...cc..
  ..m........
  ...........
  ..mm...f...
  ...m.......
  mf......f.m
  mmff...ffmm`, {
  me: [['hill', 1, 5]],
  foe: [['erlon', 9, 5, 6], ['darmagnac', 7, 5, 4], ['abbe', 7, 1, 5], ['infantry', 6, 4], ['infantry', 6, 6], ['infantry', 5, 1], ['musket', 6, 2], ['infantry', 8, 4]],
  size: [6, 7], spots: [[1, 4], [2, 5], [1, 6], [3, 5], [0, 5], [0, 4]], choose: 'ashworth stewartW lecor cameronJ pringleW campbellA2 walkerG mcgrigor morillo',
  win: { hold: 9 },
  turns: [
    [1, [], O(null, '같은 날, 데를롱이 두 배가 넘는 군대로 외따로 있는 힐을 쳤다. 앞에서는 묶어 두고 압베의 사단이 산을 돌아왔다.'), G('hill')('이 언덕이 안 되면 다음 언덕이 있다. 본대가 이기면 저들이 먼저 돌아가야 한다.')],
    [5, [come('abbe')], O(null, '힐은 뒤 언덕으로 옮겨 앉았고 거기서 더 물러나지 않았다. 저녁이 되자 데를롱에게 본대가 졌다는 소식이 닿았다.')],
  ],
});

// 1813년 8월 2일. 에찰라르
export const echalar = fight('에찰라르의 천오백', 'france', `
  mmmm.....mmm
  mm........mm
  m...m......m
  ...mm...f...
  ............
  ............
  ...mm...f...
  m...m......m
  mm........mm
  mmmm.....mmm`, {
  me: [['barnes', 1, 4]],
  foe: [['conroux', 8, 4, 5, 'guard'], ['clausel', 10, 5, 5, 'hold'], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 8, 6], ['musket', 7, 2], ['musket', 7, 7], ['vandermaesen', 10, 3, 4, 'hold']],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [0, 5]], choose: 'wellington inglis dalhousie barnard kempt rossH mcgrigor harrySmith cole',
  win: 'conroux', bonus: 8,
  turns: [
    [1, [], O(null, '1813년 8월 2일. 반스의 여단 천오백 명이 다른 사단을 기다리지 않고 안개 낀 가파른 산으로 올라갔다. 그 위에는 육천 명이 있었다.')],
    [4, [weaken(0.84, 'conroux', 'infantry-1', 'infantry-2'), startle('france')], O(null, '콘루의 사단이 산 뒤로 무너져 내려갔다. 뒤에서 지켜보던 웰링턴은 이보다 용맹한 공격을 본 적이 없다고 했다.')],
  ],
});

// 1813년 8월 31일. 산세바스티안. 마지막 공격
export const sebastianLast = fight('산세바스티안의 불타는 화약', 'france', `
  ssrr..cccccc
  srr...c....m
  rr....c.c..m
  r......c...m
  r.....c..c.m
  ...........m
  r.....c..c.m
  r......c...m
  rr....c.c..m
  srr...c....m
  ssrr..cccccc`, {
  me: [['graham', 0, 5], ['leith', 2, 5]],
  foe: [['reyE', 10, 5, 6, 'hold'], ['infantry', 7, 4, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['musket', 6, 3, 0, 'hold'], ['musket', 6, 7, 0, 'hold'], ['cannon', 9, 3, 0, 'hold'], ['cannon', 9, 7, 0, 'hold'], ['infantry', 8, 5], ['musket', 10, 2]],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 5], [1, 4], [1, 6], [2, 3]], choose: 'snodgrass robinsonF fletcherR dickson hayA oswald burgoyneJF mcgrigor jonesJ',
  win: 'reyE',
  turns: [
    [1, [], N(null, '1813년 8월 31일 오전 열한 시. 썰물을 기다려 로빈슨의 여단이 돌파구로 달렸다. 앞장선 사람은 거의 다 돌더미 밑에 쓰러졌다.')],
    [4, [weaken(0.88, 'musket-1', 'musket-2')], N(null, '그레이엄은 딕슨과 의논하고 유례없는 명령을 내렸다. 돌격하는 군사들의 머리 바로 위로 오십 문의 대포가 높은 벽을 쓸었다.')],
    [6, [], N(null, '스노드그래스 소령의 포르투갈 13연대가 허리까지 차는 강을 이백 걸음 건넜다. 포도탄이 두 번 줄을 찢었지만 줄은 다시 붙어 걸었다.')],
    [8, [weaken(0.84, 'reyE', 'infantry-1', 'infantry-2'), startle('france')], N(null, '쌓아 둔 화약에 불이 붙어 높은 벽을 따라 터져 나갔다. 연기가 걷히기 전에 군사들이 뛰어들었다. 공병대장 플레처는 그날 참호에서 숨졌다.')],
  ],
});

// 같은 날. 산마르시알
export const sanMarcial = fight('산마르시알의 에스파냐군', 'france', `
  mm.....rr.ff
  m...m..rr..f
  ...mm...r...
  ....m...r...
  ............
  ............
  ....m...r...
  ...mm...r...
  m...m..rr..f
  mm.....rr.ff`, {
  me: [['freireM', 1, 4]],
  foe: [['villatte', 7, 4, 5], ['reille', 11, 4, 6, 'hold'], ['lamartiniere', 7, 7, 5], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 6, 6], ['infantry', 9, 4], ['cannon', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [3, 4], [2, 3]], choose: 'longa morillo wellington cole mendizabal alava halkettC mcgrigor',
  win: 'lamartiniere villatte', bonus: 9,
  turns: [
    [1, [], N(null, '1813년 8월 31일. 산세바스티안의 포위를 풀려는 술트가 비다소아강을 건너왔다. 산마르시알의 가파른 비탈에는 프레이레의 에스파냐군만 서 있었다.'), G('freireM')('꼭대기에서 한 번 쏘고 총검으로 민다. 여기는 우리 땅이다!')],
    [5, [weaken(0.86, 'villatte', 'lamartiniere')], X(null, '프레이레가 영국군을 보내 달라고 하자 웰링턴은 고개를 저었다. “이미 그대들이 이긴 싸움이오. 내가 군대를 보내면 사람들은 영국군이 이겼다고 할 것이오.”')],
  ],
});

// 1813년 9월 1일 새벽. 베라 다리
export const veraBridge = fight('베라 다리의 캐두', 'france', `
  mm...rr...m
  m....rrr...
  ...cc.rr...
  ...cc..r.f.
  .......r...
  ...........
  .......r...
  ....f.rr...
  m....rrr..m
  mm...rr..mm`, {
  theme: 'night',
  me: [['cadoux', 4, 5]],
  foe: [['vandermaesen', 8, 5, 5], ['infantry', 7, 5], ['infantry', 8, 4], ['infantry', 8, 6], ['musket', 9, 3], ['musket', 9, 7], ['infantry', 9, 5]],
  size: [3, 4], spots: [[4, 4], [4, 6], [3, 5]], choose: 'kincaid harrySmith barnard skerrett rossH mcgrigor',
  win: { hold: 7 },
  turns: [
    [1, [], N(null, '1813년 9월 1일 새벽 두 시. 밤새 내린 비로 여울이 잠겼다. 강 이쪽에 남은 반데르마상의 사단에게 길은 베라의 좁은 다리뿐이었다.'), G('cadoux')('옆 여단에 사람을 보냈다. 도움이 올 때까지 다리목의 집들을 지킨다.')],
    [4, [], X(null, '도와 달라는 말에 여단장은 물러나라고만 했다. 캐두는 여기서 버티면 저 사단이 통째로 우리 손에 들어온다고 답했다.')],
    [6, [weaken(0.84, 'vandermaesen', 'infantry-1')], N(null, '반데르마상이 앞장서 다리로 뛰어들다 쓰러졌다. 캐두도 말 위에서 머리에 총을 맞았다. 새벽이 되자 다리에는 두 편의 사람이 함께 누워 있었다.')],
  ],
});

// 1813년 10월 7일. 비다소아강
export const bidassoa = fight('비다소아의 숨은 여울', 'france', `
  sssss...f..m
  ssrrr......m
  .rrr....cc..
  .rr.....cc..
  .r.........m
  ............
  .r......m...
  .rr....mm...
  .rrr....m..m
  .rrrr..f..mm`, {
  me: [['wellington', 0, 5]],
  foe: [['reille', 11, 5, 6, 'hold'], ['maucune', 7, 4, 5], ['musket', 4, 3], ['musket', 4, 6], ['infantry', 6, 5], ['infantry', 9, 4], ['cannon', 8, 5, 0, 'hold'], ['infantry', 9, 6]],
  size: [6, 7], spots: [[0, 4], [0, 3], [0, 6], [1, 5], [0, 7], [0, 2]], choose: 'hayA halkettC robinsonF freireM stopford dickson mcgrigor cotton fitzroy',
  win: 'maucune', bonus: 9,
  turns: [
    [1, [], N(null, '1813년 10월 7일 아침 일곱 시. 새우 잡는 어부들이 썰물 때만 드러나는 여울을 알려 주었다. 프랑스군은 이 강어귀로 군대가 건널 수 있다고는 생각하지 못했다.'), G('wellington')('천막은 그대로 세워 두어라. 첫 발이 울릴 때까지 아무도 소리 내지 마라.')],
    [4, [weaken(0.86, 'maucune', 'musket-1', 'musket-2')], N(null, '밤새 천둥이 쳐서 대포 끄는 소리가 묻혔다. 물에서 나온 군대가 모래밭에 줄을 다 지을 때까지 한 방의 총성도 없었다. 영국군이 프랑스 땅을 밟았다.')],
  ],
});

// 같은 날. 베라 고지
export const veraHeights = fight('베라 고지의 별 모양 보루', 'france', `
  mmmm..c.mmmm
  mm....cc..mm
  m...m....m.m
  ...mm.......
  ....m..cc...
  .......cc...
  ....m.......
  m..mm...m..m
  mm......mm.m
  mmmm...mmmmm`, {
  me: [['altenC', 0, 4], ['colborne', 2, 5]],
  foe: [['taupin', 10, 5, 6, 'hold'], ['infantry', 5, 4, 0, 'guard'], ['infantry', 5, 5, 0, 'guard'], ['musket', 7, 3, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['cannon', 9, 4, 0, 'hold'], ['musket', 6, 2, 0, 'hold'], ['infantry', 9, 6]],
  size: [6, 7], spots: [[2, 4], [1, 4], [1, 5], [1, 3], [2, 6], [1, 6]], choose: 'kempt barnard harrySmith kincaid longa rossH napierW skerrett mcgrigor',
  win: 'taupin', bonus: 10,
  turns: [
    [1, [], N(null, '같은 날 경보병 사단은 산을 올랐다. 콜본이 별 모양 보루에서 달려 내려온 프랑스군을 되받아 치고 그대로 따라 들어갔다.'), G('colborne')('보루 다섯을 하나씩 셀 것 없다. 첫째가 무너지면 나머지는 겁을 먹는다.')],
    [5, [weaken(0.84, 'infantry-1', 'infantry-2', 'musket-1')], N(null, '여섯 명쯤만 데리고 앞서 달리던 콜본이 골짜기에서 삼백 명과 마주쳤다. 그는 태연하게 말했다. “그대들은 끊겼소. 무기를 내려놓으시오.” 그들은 그렇게 했다.')],
  ],
});

// 1813년 11월 10일. 작은 라륀
export const littleRhune = fight('작은 라륀의 돌 보루', 'france', `
  mmm...m..mm
  mm...mm...m
  ....mm.c..m
  ...mm.cc...
  ....m......
  ........c..
  ....m...c..
  ...mm......
  mm..mm.c..m
  mmm..m..mmm`, {
  me: [['altenC', 0, 5], ['napierW', 2, 5]],
  foe: [['barbotM', 9, 5, 6, 'hold'], ['infantry', 6, 4, 0, 'guard'], ['infantry', 6, 5, 0, 'guard'], ['musket', 5, 1, 0, 'hold'], ['musket', 7, 3, 0, 'hold'], ['infantry', 7, 6], ['cannon', 9, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [1, 5], [1, 4], [2, 6], [1, 6]], choose: 'kempt barnard colborne harrySmith kincaid rossH napierC mcgrigor skerrett',
  win: 'barbotM', bonus: 8,
  turns: [
    [1, [], N(null, '1813년 11월 10일 새벽. 세 발의 신호포가 울리자 43연대가 얼어붙은 비탈로 뛰었다. 바위 위에 돌로 쌓은 보루가 셋 있었다.'), G('napierW')('숨이 차면 바위 밑에서 쉬어라. 총은 첫 보루에 닿은 다음에 쏜다.')],
    [4, [weaken(0.84, 'infantry-1', 'infantry-2')], N(null, '프랑스 장교 한 사람이 혼자 벽 위에 서서 돌을 던지며 싸우다 쓰러졌다. 두 손으로 돌을 치켜든 모습 그대로였다.')],
  ],
});

// 같은 날. 니벨강
export const nivelle = fight('니벨강의 보루 줄', 'france', `
  ff...c...r..f
  f....cc.rr...
  ........r....
  ...f..c.r....
  .............
  ......c...cc.
  .............
  ...f..c.r....
  ........r....
  f....cc.rr...
  ff...c...r..f`, {
  me: [['wellington', 1, 5], ['beresford', 2, 3]],
  foe: [['clausel', 11, 5, 6, 'hold'], ['conroux', 7, 4, 5, 'guard'], ['maransin', 7, 8, 5], ['taupin', 9, 5, 4, 'guard'], ['erlon', 11, 8, 4, 'hold'], ['infantry', 6, 5, 1, 'guard'], ['infantry', 5, 2, 0, 'guard'], ['infantry', 5, 8, 0, 'guard'], ['cannon', 9, 6, 0, 'hold'], ['musket', 9, 4]],
  size: [7, 8], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [2, 7]], choose: 'cole colville hill rossH barnard colborne pakenham lecor clinton mcgrigor fitzroy inglis',
  win: 'conroux clausel',
  turns: [
    [1, [], N(null, '술트가 석 달 동안 보루를 쌓았지만, 줄은 길고 사람은 모자랐다. 웰링턴은 한가운데 다리 하나를 골라 오만 명을 모았다.')],
    [5, [weaken(0.86, 'conroux', 'infantry-1', 'infantry-2')], N(null, '콘루가 치명상을 입고 다리로 가는 길이 열렸다. 클로젤의 가운데 줄이 갈라졌다.')],
    [8, [startle('france'), weaken(0.86, 'clausel')], N(null, '별 모양 신호 보루의 88연대는 끝까지 남겨져, 52연대에게 둘러싸인 채 항복했다. 프랑스군은 대포 쉰한 문을 두고 니벨강을 건넜다.')],
  ],
});

// 1813년 12월 10일. 바루예. 시장의 집
export const barrouillet = fight('바루예, 시장의 집', 'france', `
  sss.....ff..
  ss...rr..ff.
  s....rr...f.
  ...cc..f....
  ...cc.......
  ............
  .....rr..f..
  s....rr..ff.
  ss.......f..
  sss....ff...`, {
  me: [['hopeJ', 1, 5]],
  foe: [['soult', 11, 5, 6, 'hold'], ['reille', 9, 5, 5], ['foy', 8, 7, 5], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 8, 3], ['infantry', 9, 7], ['cavalry', 9, 1]],
  size: [6, 7], spots: [[2, 4], [2, 5], [1, 4], [2, 6], [1, 6], [3, 5]], choose: 'robinsonF hayA campbellA2 halkettC stopford wellington mcgrigor pringleW',
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '1813년 12월 10일. 군대가 니브강 양쪽으로 갈라진 틈을 술트가 노렸다. 육만에 가까운 군대가 한쪽으로 몰려들었다.'), G('hopeJ')('시장의 집과 연못 사이 좁은 데로만 올 수 있다. 과수원 담을 지켜라.')],
    [5, [weaken(0.86, 'infantry-1', 'infantry-2')], N(null, '로빈슨이 크게 다쳤고 호프는 늘 그렇듯 가장 앞에 있었다. 외투와 모자에 총구멍이 여럿 났다.')],
  ],
});

// 같은 날. 아르캉그 교회
export const arcangues = fight('아르캉그 교회 마당', 'france', `
  ff...rr...ff
  f....rr....f
  ...c.....f..
  ..cc........
  ..c.....f...
  ............
  ..cc........
  ...c.....f..
  f....rr....f
  ff...rr...ff`, {
  me: [['altenC', 1, 4]],
  foe: [['clausel', 9, 5, 6], ['taupin', 8, 3, 5], ['maransin', 8, 7, 5], ['infantry', 7, 4], ['infantry', 7, 5], ['musket', 6, 2], ['musket', 6, 7], ['cannon', 9, 4]],
  size: [6, 7], spots: [[2, 5], [1, 5], [3, 4], [3, 5], [1, 3], [1, 6]], choose: 'napierW colborne barnard kempt kincaid harrySmith rossH mcgrigor skerrett',
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '같은 날 아침, 클로젤이 안개 속에서 경보병 사단의 초소를 덮쳤다. 43연대와 52연대는 교회와 성관으로 물러나 창문마다 총을 걸었다.'), G('altenC')('교회 마당의 담은 두껍다. 묘비 뒤도 좋다. 한 걸음도 내려가지 마라.')],
    [5, [weaken(0.84, 'cannon-1')], N(null, '언덕 위 프랑스 대포 열두 문이 교회를 겨누었지만, 43연대가 사백 걸음 밖에서 총을 쏘아 포수들을 쫓아냈다.')],
  ],
});

// 1813년 12월 13일. 생피에르
export const saintPierreHill = fight('생피에르의 힐', 'france', `
  ff.r....r..ff
  f..rr..rr...f
  ....r.f......
  ....cc.......
  ....cc...f...
  .............
  .............
  ......f...c..
  f..rr..rr....
  ff.r....r..ff`, {
  me: [['hill', 1, 5], ['barnes', 3, 5]],
  foe: [['soult', 12, 5, 6, 'hold'], ['abbe', 7, 5, 6], ['darmagnac', 9, 8, 5], ['foy', 9, 2, 5], ['infantry', 6, 5], ['infantry', 7, 4], ['infantry', 7, 6], ['infantry', 9, 5], ['musket', 6, 8], ['cannon', 9, 6], ['cannon', 10, 4]],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [3, 4], [3, 6], [1, 4]], choose: 'ashworth stewartW pringleW byng cameronJ lecor rossH wellington mcgrigor',
  win: 'abbe darmagnac',
  turns: [
    [1, [], N(null, '1813년 12월 13일. 불어난 니브강이 배다리를 쓸어 갔다. 강 저편의 힐에게는 만 사천뿐이었고, 술트가 삼만 오천을 이끌고 왔다.'), G('hill')('다리가 고쳐질 때까지다. 아침나절만 버티면 된다.')],
    [4, [], N(null, '한 대령이 연대를 데리고 물러서자 줄에 구멍이 났다. 92연대가 피리 부는 사람 둘을 잃고도 셋째의 피리에 맞춰 다시 나아갔다.')],
    [7, [weaken(0.86, 'abbe', 'infantry-1', 'infantry-2'), startle('france')], N(null, '웰링턴이 도착했을 때 싸움은 이미 이겨 있었다. 좁은 땅에 오천 명이 쓰러져, 이보다 더 빽빽한 싸움터를 본 적이 없다고 했다.')],
    [9, [], X('hill', '총사령관께서 오셨다. 이제 군대 전체가 우리 뒤에 있다!')],
  ],
});
