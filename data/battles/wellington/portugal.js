import { G, H, M, N, O, X, come, fight, startle, weaken } from './kit.js';

// 1808년과 1809년. 포르투갈에 내린 군대, 무어의 겨울 행군, 도루강과 탈라베라. 오만의 『반도 전쟁사』 1·2권을 따른다.

// 1808년 8월 15일. 오비두스와 브릴로스의 풍차
export const obidos = fight('브릴로스의 풍차', 'france', `
  fff......ff
  ff....f...f
  f....cc....
  .....cc..f.
  ...........
  ...f.......
  .....cc..f.
  f....cc....
  ff....f...f
  fff......ff`, {
  me: [['spencerB', 1, 4], ['fane', 2, 4]],
  foe: [['brennier', 9, 4, 3], ['musket', 5, 4], ['musket', 5, 5], ['infantry', 7, 3], ['infantry', 7, 6], ['cavalry', 9, 6]],
  size: [4, 5], spots: [[1, 5], [0, 4], [2, 5], [0, 5]], choose: 'wellington trant fergusonR kincaid hill crawfordC',
  win: 'brennier', bonus: 8,
  turns: [
    [1, [], O(null, '1808년 8월 15일. 60연대와 95연대의 소총 중대가 풍차가 있는 브릴로스 마을에서 프랑스 전초를 몰아냈다. 반도에서 영국군이 쏜 첫 총성이었다.'), G('fane')('초록 윗옷을 입은 소총병이 앞장선다. 다만 너무 멀리 쫓지는 마라.')],
    [4, [come('cavalry-1')], O(null, '신이 난 소총병들이 삼 마일이나 쫓아갔다가 큰 부대와 마주쳤다. 번버리 중위가 쓰러졌고, 스펜서가 군사를 데리고 나와 이들을 구해 냈다.')],
  ],
});

// 1808년 8월 17일. 롤리사
export const rolica = fight('롤리사의 네 골짜기', 'france', `
  ff....mmmf...
  f.....m......
  ......mm.....
  ........f....
  ......mm.....
  ...f..m...c..
  ......mm.....
  ........f....
  ......mm.....
  f.....m......
  ff....mmmf...`, {
  me: [['wellington', 1, 5]],
  foe: [['delaborde', 10, 5, 5, 'hold'], ['brennier', 8, 3, 3, 'guard'], ['musket', 7, 5, 0, 'guard'], ['infantry', 8, 7, 0, 'guard'], ['musket', 6, 3, 0, 'hold'], ['musket', 6, 7, 0, 'hold'], ['infantry', 9, 4], ['cavalry', 11, 7], ['cannon', 10, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [3, 5]], choose: 'lakeG fane fergusonR hill trant spencerB crawfordC kincaid guthrie',
  win: 'delaborde',
  turns: [
    [1, [], O(null, '1808년 8월 17일. 드라보르드가 사천삼백여 명으로 롤리사 언덕에서 기다렸다. 웰즐리는 군대를 셋으로 나누어 양옆에서 감싸려 했다.'), G('wellington')('가운데는 천천히 가라. 트랜트와 퍼거슨이 산을 돌 때까지는 겁만 주면 된다.')],
    [4, [come('infantry-1', 'brennier')], O(null, '레이크 대령의 29연대가 명령을 기다리지 않고 좁은 골짜기를 먼저 올랐다. 꼭대기에서 앞뒤로 총을 맞았고 레이크는 쓰러졌다.')],
    [8, [weaken(0.88, 'delaborde'), startle('france')], O(null, '드라보르드는 두 시간 동안 언덕을 지키고, 다친 몸으로 두 대대씩 번갈아 물러나며 빠져나갔다.')],
  ],
});

// 1808년 8월 21일. 비메이루 언덕
export const vimeiro = fight('비메이루 마을 앞의 언덕', 'france', `
  ff..f......ff
  f...........f
  .cc....f.....
  .cc..........
  .......f..f..
  ....f........
  .............
  .cc....f.....
  .cc.......f..
  f...........f
  ff..f......ff`, {
  me: [['wellington', 1, 5], ['fane', 3, 5]],
  foe: [['junot', 12, 5, 5, 'hold'], ['thomieres', 8, 4, 3], ['kellermann', 10, 5, 4], ['infantry', 7, 5], ['infantry', 7, 3], ['infantry', 8, 7], ['infantry', 10, 3], ['musket', 9, 6], ['cannon', 11, 6, 0, 'guard'], ['cavalry', 11, 8]],
  names: { infantry: '프랑스 척탄병' },
  size: [6, 7], spots: [[3, 4], [3, 6], [2, 5], [4, 6], [2, 6], [1, 4]], choose: 'anstruther taylorC kincaid spencerB hill trant crawfordC guthrie',
  win: 'thomieres kellermann',
  turns: [
    [1, [], O(null, '1808년 8월 21일 아침. 쥐노가 만 삼천의 군사로 비메이루를 치러 왔다. 웰즐리는 군대를 언덕 뒤에 눕혀 두고 능선에는 몇 명만 보이게 했다.'), G('wellington')('기둥처럼 뭉쳐 온 적은 앞의 몇 줄밖에 쏘지 못한다. 우리는 두 줄로 늘어서서 모두가 쏜다.')],
    [4, [weaken(0.88, 'thomieres', 'infantry-1'), come('kellermann')], O(null, '반원으로 둘러선 50연대의 사격에 토미에르의 기둥이 녹아내렸다. 뒤이어 켈레르만의 척탄병이 마을 옆길로 밀고 들어왔다.')],
    [7, [weaken(0.88, 'kellermann'), startle('france')], O('wellington', '자, 20용기병, 지금이 그때다!'), O(null, '테일러 대령의 이백사십 기가 척탄병을 쫓아 너무 멀리 달려갔고, 테일러는 심장에 총을 맞고 떨어졌다.')],
  ],
});

// 같은 날. 왼쪽 능선
export const vimeiroRidge = fight('왼쪽 능선의 퍼거슨', 'france', `
  ff...mm...ff
  f.........f.
  ...f......c.
  .......f..c.
  ............
  ............
  .......f....
  ...f........
  f.........f.
  ff...mm...ff`, {
  me: [['fergusonR', 1, 5]],
  foe: [['solignac', 7, 4, 4], ['brennier', 10, 6, 4], ['infantry', 6, 4], ['infantry', 6, 6], ['infantry', 9, 5], ['infantry', 9, 7], ['cannon', 8, 3, 0, 'guard'], ['cavalry', 11, 4]],
  size: [5, 6], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [1, 6], [0, 5]], choose: 'crawfordC spencerB trant hill lakeG guthrie fane',
  win: 'solignac brennier', bonus: 9,
  turns: [
    [1, [], O(null, '프랑스군의 두 여단이 왼쪽 능선을 돌아왔다. 먼저 온 솔리냐크는 앞에 영국군이 얼마나 있는지 알지 못했다. 이 또한 언덕 뒤에 숨어 있었기 때문이다.'), G('fergusonR')('솔리냐크를 밀어 골짜기에 가둔다. 빼앗은 대포 옆에서 쉬지 마라. 또 하나가 온다.')],
    [5, [come('brennier', 'infantry-3', 'infantry-4')], O(null, '브르니에의 여단이 쉬고 있던 두 대대를 갑자기 덮쳐 대포를 되찾았다. 그러나 29연대가 옆에서 막아섰고, 브르니에는 다쳐 사로잡혔다.')],
    [8, [weaken(0.88, 'brennier')], O(null, '적이 무너지자 웰즐리는 곧바로 뒤쫓자고 했다. 그러나 막 배에서 내린 윗사람 버라드가 멈추라고 했다.')],
  ],
});

// 1808년 12월 21일. 사아군. 눈 속의 후사르
export const sahagun = fight('사아군의 언 손', 'france', `
  ff........f
  f....f.....
  ........cc.
  ...f....cc.
  ...........
  ...........
  ...f....f..
  .......f...
  f..........
  ff........f`, {
  theme: 'snow',
  me: [['uxbridge', 1, 4]],
  foe: [['debelle', 8, 4, 4], ['cavalry', 6, 4], ['cavalry', 6, 5], ['cavalry', 6, 3], ['cavalry', 8, 6], ['cavalry', 7, 2]],
  names: { cavalry: '프랑스 용기병' },
  size: [4, 5], spots: [[1, 5], [2, 4], [2, 5], [1, 3], [0, 4]], choose: 'grantC vivian mooreJ pagetE somersetE slade cotton',
  win: 'debelle', bonus: 7,
  turns: [
    [1, [], O(null, '1808년 12월 21일 새벽. 패짓이 15후사르를 이끌고 눈길을 달려 사아군으로 갔다. 손이 얼어 고삐도 칼도 제대로 쥐기 어려웠다.'), G('uxbridge')('10후사르는 마을을 뚫고 오고 있다. 기다리지 않는다. 우리끼리 친다!')],
    [3, [weaken(0.86, 'cavalry-1', 'cavalry-2')], O(null, '드벨의 두 연대는 선 채로 총을 쏘며 돌격을 기다렸다. 앞줄이 통째로 뒷줄 위로 넘어졌다.')],
  ],
});

// 1808년 12월 29일. 베나벤테. 에슬라강
export const benavente = fight('에슬라강의 추격기병', 'france', `
  f......rrr.f
  .......r....
  ...c........
  ...c....r...
  .......rr...
  ........r...
  ...c...rr...
  ...c....r...
  .......rrr..
  f......rrr.f`, {
  theme: 'snow',
  me: [['uxbridge', 2, 5]],
  foe: [['lefebvreD', 6, 4, 4], ['cavalry', 5, 3], ['cavalry', 5, 5], ['cavalry', 5, 6], ['cavalry', 6, 6], ['cavalry', 10, 4], ['cannon', 10, 5, 0, 'hold']],
  names: { cavalry: '근위 추격기병', cannon: '강 건너 포대' },
  size: [5, 6], spots: [[1, 4], [1, 5], [1, 6], [2, 4], [2, 3], [2, 6]], choose: 'grantC vivian somersetE slade mooreJ cotton pagetE',
  win: 'lefebvreD', bonus: 7,
  turns: [
    [1, [], O(null, '1808년 12월 29일. 르페브르데누에트가 다리가 끊긴 것을 보고도 물러나지 않고, 근위 추격기병 육백과 함께 여울을 헤엄치듯 건너왔다.'), G('uxbridge')('더 들어오게 두어라. 집들 뒤에 10후사르를 숨겨 두었다.')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3')], O(null, '추격기병은 강으로 몰렸다. 백 명 넘게 잃었고, 말을 다친 장군은 강가에서 사로잡혔다.')],
  ],
});

// 1809년 1월 3일. 카카벨로스
export const cacabelos = fight('카카벨로스의 돌담', 'france', `
  mmff....ffmm
  mf...r....fm
  .....r......
  ..c..r..f...
  ............
  ............
  ..c..r......
  .....r...f..
  mf...r....fm
  mmff....ffmm`, {
  theme: 'snow',
  me: [['pagetE', 1, 4]],
  foe: [['colbertA', 9, 4, 5], ['cavalry', 7, 4], ['cavalry', 7, 5], ['cavalry', 8, 3], ['cavalry', 8, 6], ['merle', 11, 5, 3], ['musket', 10, 3], ['musket', 10, 7]],
  names: { cavalry: '콜베르의 기병', musket: '메를의 산병' },
  size: [5, 6], spots: [[2, 4], [2, 5], [3, 4], [1, 5], [3, 5], [0, 4]], choose: 'plunket beckwith mooreJ grantC craufurd kincaid colborne guthrie',
  win: 'colbertA', bonus: 8,
  turns: [
    [1, [], O(null, '1809년 1월 3일. 물러나는 군대의 후위가 강가 카카벨로스에서 잡혔다. 소총병들이 다리를 건너기도 전에 콜베르의 기병이 뒤엉켜 들어왔다.'), G('pagetE')('28연대와 52연대는 길 양옆 담 뒤에 엎드려라. 다리로 몰려들 때 쏜다.')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2')], O(null, '95연대의 톰 플렁킷이 앞으로 나가 누워 쏘았다. 군대에서 손꼽히게 잘생기고 용감하던 콜베르가 이마를 맞고 떨어졌다.')],
    [6, [come('merle', 'musket-1', 'musket-2')]],
  ],
});

// 1809년 1월 16일. 라코루냐
export const corunna = fight('라코루냐의 엘비냐 마을', 'france', `
  sss...f....mm
  ss.........mm
  s...........m
  .......cc....
  .......cc..f.
  ....f........
  ..........f..
  .......f.....
  s...........m
  ss.........mm
  sss...f....mm`, {
  me: [['mooreJ', 2, 5], ['hopeJ', 3, 5]],
  foe: [['soult', 12, 4, 5, 'hold'], ['mermet', 9, 4, 4], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 8, 6], ['merle', 9, 2, 3], ['infantry', 8, 2], ['cannon', 11, 3, 0, 'hold'], ['cannon', 11, 6, 0, 'hold'], ['cavalry', 10, 8]],
  size: [6, 7], spots: [[3, 4], [3, 6], [2, 4], [2, 6], [4, 4]], choose: 'baird pagetE napierC hardinge mackinnon colborne guthrie macara',
  win: 'mermet merle',
  turns: [
    [1, [], O(null, '1809년 1월 16일 오후. 지친 군대가 항구에서 배를 기다리는데 술트가 언덕에서 내려왔다.'), G('mooreJ')('배에 오르기 전에 한 번은 싸워야 한다. 엘비냐를 빼앗기지 마라.')],
    [4, [weaken(0.88, 'mermet', 'infantry-1', 'infantry-2')], X('mooreJ', '하일랜드의 군사들이여, 이집트를 기억하라!')],
    [6, [], O(null, '포탄이 무어의 왼 어깨를 부쉈다. 곁에 있던 하딩이 칼을 풀어 주려 하자, 칼도 자신과 함께 싸움터를 떠나는 편이 낫다고 했다.')],
    [9, [startle('france'), weaken(0.88, 'merle')], X('hopeJ', '장군의 뜻대로 하자. 밤이 되면 배에 오른다. 불은 그대로 피워 두어라.')],
  ],
});

// 1809년 5월 11일. 그리조
export const grijo = fight('그리조의 소나무 언덕', 'france', `
  ffff....ff
  ff......ff
  f....f...f
  ......cc..
  ......cc..
  ....f.....
  .........f
  f....f....
  ff......ff
  ffff....ff`, {
  me: [['wellington', 1, 4]],
  foe: [['mermet', 8, 4, 4, 'guard'], ['franceschi', 7, 6, 3], ['infantry', 5, 3, 0, 'guard'], ['infantry', 5, 5, 0, 'guard'], ['musket', 5, 1, 0, 'hold'], ['musket', 6, 7, 0, 'guard'], ['cavalry', 8, 6]],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [2, 5], [2, 3]], choose: 'pagetE hill stewartW cotton murrayG guthrie sherbrooke langwerth',
  win: 'mermet', bonus: 8,
  turns: [
    [1, [], O(null, '1809년 5월 11일. 웰즐리가 다시 포르투갈에 와서 스무 날 만에 북쪽으로 나아갔다. 메르메가 숲 우거진 언덕에서 길을 막았다.'), G('wellington')('앞에서는 소리만 내라. 왼쪽과 오른쪽 언덕을 다 돌 때까지.')],
    [4, [weaken(0.88, 'mermet')], O(null, '양옆이 감싸이자 메르메는 군사를 거두었다. 물러나는 뒤를 두 기병 중대가 따라붙어 백 명을 잡았다.')],
  ],
});

// 1809년 5월 12일. 도루강을 건너다
export const douro = fight('도루강의 포도주 거룻배', 'france', `
  ...rrr.......
  ...rrrr...f..
  ....rr...cc..
  .c..rrr..cc..
  .c...........
  ....rr..cc...
  ....rr..cc...
  .c..rrr......
  .c...rr...f..
  ....rrr......
  ...rrr....f..`, {
  me: [['wellington', 2, 5], ['pagetE', 3, 5]],
  foe: [['soult', 12, 5, 5, 'hold'], ['foy', 10, 5, 4], ['infantry', 9, 4], ['infantry', 9, 7], ['musket', 8, 3], ['infantry', 11, 3], ['cannon', 11, 7, 0, 'hold'], ['cavalry', 11, 1], ['musket', 10, 8]],
  size: [6, 7], spots: [[3, 4], [3, 6], [2, 4], [2, 6], [3, 3], [3, 7]], choose: 'watersJ hill amarantePrior sherbrooke murrayG stewartW cotton guthrie langwerth',
  win: 'foy',
  turns: [
    [1, [], O(null, '1809년 5월 12일. 술트는 다리를 불태우고 배를 모두 북쪽에 매어 두었다. 이발사 하나가 숨겨 둔 작은 배로 건너와 저편 언덕 밑에 거룻배 네 척이 있다고 알렸다.'), N('wellington', '좋아, 군사들을 건너게 하게.'), G('pagetE')('저 신학교 건물로 들어가라. 담이 높고 둘레가 비어 있다.')],
    [3, [come('infantry-1', 'infantry-2')], O(null, '한 시간이 지나도록 아무도 몰랐다. 푸아 장군이 강가의 붉은 군복을 보고 17연대를 부르러 달려갔다.')],
    [6, [weaken(0.88, 'foy', 'infantry-1')], O(null, '패짓은 팔을 잃을 상처를 입었고 힐이 지휘를 이었다. 도시 사람들이 매어 둔 배를 모조리 저어 와 군대를 실어 날랐다.')],
    [9, [startle('france')], O(null, '웰즐리는 그날 저녁 술트를 위해 차려 둔 밥상에 앉았다.')],
  ],
});

// 1809년 5월 16~17일. 살라몬드와 미사렐라
export const misarella = fight('비 내리는 산길의 술트', 'france', `
  mmmm..mmmmmm
  mm......mmrm
  m...f.....rr
  ...........r
  .....f......
  ............
  ...........r
  m...f.....rr
  mm......mmrm
  mmmm..mmmmmm`, {
  me: [['sherbrooke', 1, 4]],
  foe: [['merle', 7, 5, 4, 'guard'], ['dulong', 11, 4, 4, 'hold'], ['musket', 5, 4, 0, 'guard'], ['infantry', 6, 3, 0, 'guard'], ['infantry', 6, 6, 0, 'guard'], ['infantry', 9, 4], ['cavalry', 9, 5], ['musket', 8, 2]],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [0, 5], [2, 3]], choose: 'wellington murrayG silveira cotton stewartW hill guthrie langwerth',
  win: 'merle dulong', bonus: 9,
  turns: [
    [1, [], O(null, '1809년 5월 16일. 길이 막힌 술트가 대포와 수레를 버리고 산으로 들어갔다. 비가 그치지 않았고, 살라몬드 앞에서 영국군이 따라잡았다.')],
    [4, [weaken(0.88, 'merle', 'infantry-1', 'infantry-2')], O(null, '밤이 되기 전 근위대가 후위의 옆을 쳤다. 달아나던 군사가 좁은 다리에서 서로 밀려 골짜기로 떨어졌다.')],
    [6, [], O(null, '앞길의 다리 둘을 뚫은 사람은 뒬롱 소령이었다. 미사렐라의 다리를 막은 것은 정규군이 아니라 무기를 든 농부들이었다.')],
  ],
});

// 1809년 7월 27일. 카사 데 살리나스
export const salinas = fight('살리나스의 탑', 'france', `
  ffffff....f
  fff.ff.f...
  ff...cc..ff
  f....c...ff
  .........f.
  ........f..
  f....f...ff
  ff......fff
  fff.ff..fff
  ffffff...ff`, {
  me: [['wellington', 2, 4], ['donkin', 1, 4]],
  foe: [['lapisse', 9, 4, 4], ['musket', 6, 3], ['musket', 6, 6], ['infantry', 8, 3], ['infantry', 8, 6], ['musket', 7, 1], ['musket', 7, 8]],
  names: { musket: '라피스의 산병' },
  size: [4, 5], spots: [[1, 5], [2, 5], [1, 6], [2, 6]], choose: 'mackenzieJ pakenham anson alava murrayG guthrie',
  win: { hold: 8 },
  turns: [
    [1, [], O(null, '1809년 7월 27일. 웰즐리가 탑에 올라 적을 살피는데 바로 아래 숲에서 총소리가 났다. 던킨의 여단이 낮잠을 자다 기습을 당한 것이다.'), X('wellington', '말을 끌어와라! 마당 밖에 벌써 와 있다!'), G('donkin')('뒤에 45연대와 60연대가 흔들리지 않고 서 있다. 그쪽으로 물러나라.')],
    [4, [come('infantry-1', 'infantry-2')], O(null, '웰즐리는 거의 사로잡힐 뻔했다. 말에 올라 흩어진 대대를 손수 모았다.')],
  ],
});

// 1809년 7월 27일 밤. 메데인 언덕
export const medellinNight = fight('메데인 언덕의 밤', 'france', `
  mmff....ffmm
  mf....r...fm
  ......r.....
  ...f..r.....
  .......r....
  .......r..f.
  ...f..r.....
  ......r.....
  mf....r...fm
  mmff....ffmm`, {
  theme: 'night',
  me: [['hill', 1, 4]],
  foe: [['ruffin', 8, 4, 5], ['infantry', 5, 3], ['infantry', 5, 5], ['musket', 6, 4], ['infantry', 8, 6], ['infantry', 8, 2], ['victor', 11, 5, 3, 'hold']],
  names: { infantry: '프랑스 9경보병' },
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [0, 5], [2, 3]], choose: 'donkin stewartW langwerth sherbrooke campbellA mackenzieJ guthrie wellington',
  win: 'ruffin', bonus: 8,
  turns: [
    [1, [], O(null, '1809년 7월 27일 밤 아홉 시. 빅토르가 주르당에게 알리지도 않고 메데인 언덕을 빼앗으려 했다.'), O('hill', '틀림없이 늙은 버프스가 또 실수를 했겠지.'), G('hill')('저 능선에 있는 것이 우리 편이 아니다! 29연대를 데려와라!')],
    [4, [weaken(0.88, 'infantry-1', 'infantry-2', 'ruffin')], O(null, '언덕 위로 말을 타고 간 힐은 고삐를 붙잡혔다가 말을 박차고 벗어났다. 29연대가 총구가 닿을 거리에서 쏘며 언덕을 되찾았다.')],
  ],
});

// 1809년 7월 28일. 탈라베라
export const talavera = fight('탈라베라의 불볕', 'france', `
  mmm...r....mm
  mm....r.....m
  ......rr.....
  ..f....r.....
  .......r..f..
  ....f........
  .......r.....
  .......r.....
  ..cc...r..f..
  ..cc.........
  ff.f...ff.f.f
  ff.f...ff.f.f`, {
  me: [['wellington', 1, 4], ['sherbrooke', 4, 6]],
  foe: [['victor', 11, 4, 5, 'hold'], ['lapisse', 8, 6, 4], ['sebastiani', 9, 8, 4], ['ruffin', 9, 2, 3], ['infantry', 7, 5], ['infantry', 7, 9], ['infantry', 8, 3], ['musket', 8, 9], ['cannon', 10, 3, 0, 'hold'], ['cannon', 10, 6, 0, 'hold'], ['cavalry', 11, 8], ['jourdan', 12, 6, 3, 'hold']],
  size: [6, 7], spots: [[3, 5], [3, 7], [2, 5], [4, 5], [3, 4], [2, 7]], choose: 'hill campbellA mackenzieJ langwerth cotton ponsonbyF donkin guthrie cuesta fletcherR',
  win: 'lapisse sebastiani ruffin',
  turns: [
    [1, [], O(null, '1809년 7월 28일. 새벽 공격이 실패하자 두 군대는 같은 개울에서 물을 마시며 더위를 견뎠다. 오후 두 시, 팔십 문의 대포가 다시 불을 뿜었다.')],
    [4, [come('lapisse', 'infantry-1'), weaken(0.88, 'sebastiani')], O(null, '적을 물리친 근위대와 독일 여단이 너무 멀리 쫓아갔다가 되밀렸다. 줄에 커다란 구멍이 났다.'), G('wellington')('48연대, 앞으로! 달려 나온 사람들이 뒤로 빠질 길을 열어 주고 그 자리를 막아라.')],
    [7, [weaken(0.86, 'lapisse'), startle('france')], O(null, '라피스가 쓰러지고 그의 사단이 물러났다. 왼쪽에서는 23경용기병이 풀에 가려진 깊은 도랑에 말째로 빠지며 돌격했다.')],
    [10, [], O(null, '해 질 녘 마른 풀에 불이 붙어, 두 군대 사이에 누워 있던 다친 사람들에게 번졌다.')],
  ],
});
