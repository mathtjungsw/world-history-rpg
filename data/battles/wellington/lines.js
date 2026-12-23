import { B, G, H, M, N, O, X, come, fight, startle, weaken } from './kit.js';

// 1810년과 1811년. 국경의 경보병 사단, 부사쿠와 토레스베드라스 방어선, 마세나를 몰아낸 봄. 오만의 『반도 전쟁사』 3·4권을 따른다.

// 1810년 3월 19일 밤. 바르바 델 푸에르코
export const barbaPuerco = fight('바르바 델 푸에르코의 다리', 'france', `
  mmff...ffmm
  mf......rmm
  f......rrmm
  .....f.rr..
  ........r..
  ...........
  .....f.rr..
  f......rrmm
  mf......rmm
  mmff...ffmm`, {
  theme: 'night',
  me: [['beckwith', 1, 4]],
  foe: [['ferey', 9, 5, 5], ['musket', 5, 4], ['musket', 5, 5], ['infantry', 6, 6], ['infantry', 6, 3], ['infantry', 10, 4]],
  size: [4, 5], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [0, 5]], choose: 'kincaid craufurd plunket napierG napierW guthrie rossH',
  win: 'ferey', bonus: 7,
  turns: [
    [1, [], O(null, '1810년 3월 19일 밤. 달이 구름에 가리자 페레 장군이 뽑은 중대 여섯이 신을 벗고 다리를 건너왔다. 보초 둘은 총을 쏘기 전에 잡혔다.'), G('beckwith')('옷을 다 입을 틈도 없다. 불 켜진 쪽은 보지 말고 비탈 아래로 쏘아라!')],
    [4, [weaken(0.88, 'musket-1', 'musket-2')], O(null, '잠옷 바람의 사람들까지 달려 나온 소총병이 프랑스군을 낭떠러지 길로 도로 밀어 냈다.')],
  ],
});

// 1810년 7월 24일. 코아강
export const coa = fight('코아강의 외다리', 'france', `
  .frr.....f...
  ..rr..f......
  f..r......cc.
  ...rr.....cc.
  .......f.....
  .............
  ..rr..f......
  ..rrr........
  f..rr...f....
  .f.rr.....f..`, {
  me: [['craufurd', 8, 5]],
  foe: [['ney', 12, 4, 6], ['loison', 11, 6, 4], ['infantry', 11, 3], ['infantry', 11, 5], ['cavalry', 11, 1], ['cavalry', 11, 8], ['musket', 12, 7], ['cannon', 12, 2]],
  size: [5, 6], spots: [[7, 4], [7, 5], [8, 4], [7, 6], [6, 5], [8, 6]], choose: 'beckwith napierG napierW napierC kincaid colborne rossH guthrie',
  win: { reach: [[1, 4], [1, 5], [1, 6], [2, 4], [2, 5]], to: '강 건너편' },
  turns: [
    [1, [], O(null, '1810년 7월 24일. 물러나라는 말을 듣고도 크로퍼드는 이틀을 더 강 저편에 머물렀다. 비 오는 새벽, 네의 이만 사천이 들이닥쳤다.'), G('craufurd')('다리로 가는 길은 하나뿐이다. 기병과 대포부터 보내고, 뒤를 끊기지 마라.')],
    [3, [come('cavalry-1', 'cavalry-2')], O(null, '포도밭 돌담 안에 있던 중대가 후사르에게 짓밟혔다. 다리로 내려가는 굽은 길에 수레가 넘어졌다.')],
    [6, [weaken(0.88, 'infantry-1', 'infantry-2')], O(null, '맥레오드 소령이 말을 탄 채 앞장서자 43연대의 이백 명이 따라 올라가, 다리를 덮는 언덕을 되찾았다.')],
  ],
});

// 1810년 9월 27일. 부사쿠. 픽턴의 능선
export const bussacoPicton = fight('부사쿠 능선의 안개', 'france', `
  mmmm..f..rr.
  .fm.....f.r.
  ..m...f...r.
  ......m..rr.
  ..m......r..
  ..m...f.....
  ......m..r..
  ..m......rr.
  .fm.....f.r.
  mmmm..f..rr.`, {
  me: [['wellington', 0, 4], ['picton', 3, 4]],
  foe: [['reynier', 11, 5, 5, 'hold'], ['merle', 7, 4, 4], ['foy', 8, 7, 4], ['infantry', 6, 5], ['infantry', 7, 2], ['infantry', 7, 6], ['musket', 5, 1], ['infantry', 8, 5]],
  size: [6, 7], spots: [[1, 4], [1, 5], [3, 5], [1, 3], [1, 6], [3, 3]], choose: 'wallaceA leith grattan mackinnon hill cole beresford guthrie dickson',
  win: 'merle foy', bonus: 10,
  turns: [
    [1, [], O(null, '1810년 9월 27일 새벽. 짙은 안개 속에서 레니에의 군단이 가파른 능선을 올라왔다. 마세나는 능선 뒤에 온 군대가 있는 줄 몰랐다.'), G('wellington')('올라오느라 숨이 찬 적이다. 꼭대기에 발을 딛는 그때 치면 된다.')],
    [3, [weaken(0.86, 'merle', 'infantry-1')], O(null, '월리스의 88연대가 메를의 사단 옆으로 달려들었다. 두 군사가 뒤엉킨 채 비탈 아래까지 굴러 내려갔다.')],
    [5, [come('foy', 'infantry-3')], B('wellington', '월리스, 자네 연대가 방금 한 것보다 더 용맹한 돌격은 본 적이 없네.')],
    [7, [weaken(0.88, 'foy')], O(null, '리스가 능선 길로 군대를 달리게 해 푸아의 옆을 쳤다. 푸아는 팔에 총을 맞고 내려갔다.')],
  ],
});

// 같은 날. 술라 마을 위. 크로퍼드
export const bussacoSula = fight('술라 위의 숨은 길', 'france', `
  mmm....ff.mm
  .m....c....f
  ..m...c.f...
  ..m......f..
  ....f.......
  ..m...c..f..
  ..m...c.....
  .m....c..f..
  mmm....ff.mm`, {
  me: [['craufurd', 1, 4]],
  foe: [['ney', 11, 4, 5, 'hold'], ['loison', 10, 3, 3, 'guard'], ['simonE', 7, 4, 4], ['ferey', 8, 6, 4], ['infantry', 6, 4], ['infantry', 8, 3], ['infantry', 7, 6], ['musket', 5, 1], ['musket', 5, 7]],
  size: [5, 6], spots: [[1, 3], [1, 5], [3, 4], [0, 4], [3, 3], [3, 5]], choose: 'rossH beckwith napierG napierW kincaid pack colborne guthrie',
  win: 'simonE ferey', bonus: 9,
  turns: [
    [1, [], O(null, '같은 시각, 네의 군단이 술라 마을을 빼앗고 비탈을 올라왔다. 꼭대기에는 로스의 포대와 말 탄 크로퍼드 한 사람만 보였다.'), G('craufurd')('43연대와 52연대는 움푹 꺼진 길에 엎드려라. 내가 모자를 벗을 때까지 숨도 쉬지 마라.')],
    [4, [weaken(0.84, 'simonE', 'infantry-1')], O('craufurd', '이제다, 52연대! 무어의 원수를 갚아라!')],
    [6, [startle('france')], O(null, '천팔백 개의 총검이 비탈 위에 솟았다. 시몽 장군은 얼굴에 상처를 입고 사로잡혔다.')],
  ],
});

// 1810년 10월 14일. 소브랄. 방어선 앞
export const sobral = fight('소브랄 앞의 방어선', 'france', `
  m.cc..f....f.
  m..c.........
  ...c...cc....
  m..c...cc..f.
  ........f....
  .............
  m..c.....f...
  ...c...cc....
  m..c.........
  m.cc..f....f.`, {
  me: [['wellington', 1, 4]],
  foe: [['massena', 12, 5, 6, 'hold'], ['junot', 10, 5, 5], ['montbrun', 10, 2, 3], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 9, 7], ['musket', 8, 2], ['musket', 7, 8], ['cannon', 11, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [2, 3], [2, 6], [1, 5], [2, 7]], choose: 'fletcherR cole spencerB cadogan picton hill dickson guthrie campbellA pack',
  win: 'junot', bonus: 10,
  turns: [
    [1, [], O(null, '1810년 10월. 마세나는 리스본을 코앞에 두고 처음으로 언덕마다 늘어선 보루를 보았다. 한 해 동안 만들었는데 아무도 말해 주지 않았던 것이다.'), G('wellington')('나가서 이길 필요는 없다. 저들이 벽에 부딪혀 보고, 굶어 보게 하면 된다.')],
    [5, [weaken(0.88, 'junot', 'infantry-1', 'infantry-2')], O(null, '10월 14일, 쥐노의 군사가 71연대의 바리케이드로 덤볐다가 물러났다. 마세나는 다음 날 방어선을 살피고 다시는 공격하지 않았다.')],
  ],
});

// 1811년 3월 5일. 바로사
export const barrosa = fight('바로사 언덕의 독수리', 'france', `
  ssss.......ff
  ss....f...fff
  s.........fff
  ...m.....ffff
  ..mm........f
  ..m..........
  ...m......f..
  s......f..fff
  ss........fff
  ssss...f..fff`, {
  me: [['graham', 11, 5], ['brownJ', 10, 5]],
  foe: [['victor', 1, 5, 5, 'hold'], ['ruffin', 4, 4, 4, 'guard'], ['leval', 5, 7, 4], ['infantry', 5, 4, 0, 'guard'], ['infantry', 6, 7], ['infantry', 5, 8], ['musket', 4, 5, 0, 'guard'], ['cannon', 3, 5, 0, 'hold'], ['cavalry', 4, 2]],
  size: [6, 7], spots: [[10, 4], [11, 4], [9, 5], [9, 6], [11, 6]], choose: 'goughH barnard ponsonbyF duncanA colborne guthrie langwerth pack',
  win: 'ruffin leval',
  turns: [
    [1, [], O(null, '1811년 3월 5일. 라페냐가 언덕을 버리라고 하여 그레이엄은 소나무 숲길로 들어섰다. 곧 빅토르가 그 언덕을 차지했다는 말이 왔다.'), X('graham', '우리도 저들도 몰랐으니 오히려 잘되었다. 돌아서서 싸우자.'), G('brownJ')('제 척탄병 오백이 먼저 오르겠습니다. 장군께서 줄을 세우실 틈을 벌겠습니다.')],
    [4, [weaken(0.86, 'leval', 'infantry-2')], O(null, '87연대가 르발의 사단을 뚫고 8연대의 독수리 깃발을 빼앗았다. 반도에서 영국군이 처음으로 얻은 독수리였다.')],
    [7, [weaken(0.86, 'ruffin'), startle('france')], O(null, '한 시간 반 만에 싸움이 끝났다. 가까이 있던 에스파냐 본대는 끝내 거들러 오지 않았다.')],
  ],
});

// 1811년 3월 11일. 폼발
export const pombal = fight('폼발의 다리와 성', 'france', `
  ff....rr....f
  f.....rr.....
  ....f..r.cc..
  .......r.cc..
  ....cc.......
  ....cc.......
  .......r.....
  .......r..f..
  f.....rr.....
  ff....rr....f`, {
  me: [['wellington', 1, 4]],
  foe: [['ney', 11, 4, 5, 'hold'], ['mermet', 9, 5, 4, 'guard'], ['infantry', 5, 3, 0, 'guard'], ['infantry', 5, 6, 0, 'guard'], ['musket', 5, 5, 0, 'guard'], ['infantry', 9, 1], ['cannon', 10, 6, 0, 'hold'], ['cavalry', 10, 8]],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 5], [2, 3], [2, 6], [1, 3]], choose: 'elderG beckwith picton cole kincaid rossH murrayG guthrie anson',
  win: 'mermet', bonus: 9,
  turns: [
    [1, [], O(null, '1811년 3월. 다섯 달을 굶은 마세나가 마침내 밤을 틈타 떠났다. 뒤를 맡은 사람은 네였다.'), G('wellington')('급하게 치지 마라. 지친 군대는 등만 떠밀어도 스스로 무너진다.')],
    [5, [weaken(0.88, 'mermet', 'infantry-1')], O(null, '포르투갈 경보병이 성으로 뛰어들었지만, 네가 되밀고 나와 다리와 거리에 불을 놓고 물러났다.')],
  ],
});

// 1811년 3월 12일. 헤지냐
export const redinha = fight('헤지냐의 긴 벌판', 'france', `
  fff......ffff
  ff.........ff
  f....c....r.f
  .....c....r..
  ..........rr.
  ...........r.
  .....c.......
  f....c....rr.
  ff........r.f
  fff......ffff`, {
  me: [['wellington', 1, 4]],
  foe: [['ney', 9, 5, 6, 'guard'], ['mermet', 8, 3, 4], ['marchand', 8, 7, 4], ['musket', 5, 1, 0, 'guard'], ['musket', 5, 8, 0, 'guard'], ['infantry', 6, 4], ['infantry', 6, 5], ['cannon', 9, 3, 0, 'guard'], ['cavalry', 7, 6]],
  size: [6, 7], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [2, 3], [2, 6]], choose: 'picton cole beckwith rossH elderG pack murrayG guthrie anson napierW',
  win: 'mermet marchand', bonus: 10,
  turns: [
    [1, [], O(null, '다음 날 네는 두 사단만으로 헤지냐 앞 벌판을 가로막았다. 뒤에는 좁은 다리 하나뿐이었다.'), G('wellington')('세 줄로 넓게 펴고, 신호가 오르면 한꺼번에 나간다.')],
    [5, [weaken(0.88, 'mermet', 'marchand')], O(null, '네의 군사는 한 번 크게 총을 쏘아 연기를 피우고, 그 뒤로 달려 다리를 건넜다. 하루를 벌어 준 훌륭한 후위 싸움이었다.')],
  ],
});

// 1811년 3월 14일. 카잘노부
export const cazalNova = fight('카잘노부의 안개', 'france', `
  mmf...ff..mm
  mf....c...fm
  ....f.c.....
  ......c..f..
  ............
  ............
  ...f..c..c..
  ......c..c..
  mf....c...fm
  mmf...ff..mm`, {
  me: [['beckwith', 2, 4]],
  foe: [['marchand', 9, 5, 5, 'guard'], ['ferey', 8, 3, 3], ['musket', 5, 2, 0, 'hold'], ['musket', 5, 7, 0, 'hold'], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 8, 7], ['cannon', 10, 4, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [1, 5], [2, 5], [2, 3], [2, 6], [1, 3]], choose: 'napierG napierW kincaid elderG picton colborne guthrie rossH wellington',
  win: 'marchand', bonus: 9,
  turns: [
    [1, [], O(null, '1811년 3월 14일 아침. 크로퍼드 대신 사단을 맡은 어스킨이 안개 속으로 군대를 그냥 들여보냈다. 안개가 걷히자 눈앞에 마르샹의 사단이 있었다.'), G('beckwith')('돌담 하나씩만 빼앗자. 옆 사단이 산을 돌 때까지 버틴다.')],
    [4, [weaken(0.88, 'infantry-1', 'infantry-2')], O(null, '네이피어 형제가 이날 모두 다쳤다. 윌리엄은 등뼈 곁에 총알을 맞고 평생 그 아픔을 안고 살았다.')],
  ],
});

// 1811년 3월 15일. 포스 드 아로스
export const fozArouce = fight('해 질 녘의 포스 드 아로스', 'france', `
  mm.......rrf
  m....f...rr.
  .........r..
  ......cc.r..
  ......cc....
  ............
  .....f...r..
  .........r..
  m........rr.
  mm...f...rrf`, {
  me: [['wellington', 1, 4]],
  foe: [['ney', 11, 5, 6, 'hold'], ['ferey', 7, 5, 4, 'guard'], ['marchand', 7, 2, 4], ['infantry', 6, 5], ['infantry', 6, 2], ['infantry', 8, 6], ['musket', 5, 7], ['cavalry', 8, 8], ['cannon', 11, 3, 0, 'hold']],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [2, 3], [2, 6]], choose: 'picton beckwith rossH kincaid pack elderG anson guthrie colborne',
  win: 'ferey marchand', bonus: 8,
  turns: [
    [1, [], O(null, '1811년 3월 15일. 날이 저물어 두 군대 모두 불을 피우려 할 때였다. 웰링턴은 네의 세 사단이 아직 강 이쪽에 있는 것을 보았다.'), G('wellington')('해가 한 시간 남았다. 저 군사들이 저녁밥을 안치는 동안에 친다.')],
    [4, [startle('france'), weaken(0.86, 'marchand', 'ferey')], O(null, '여울로 몰린 프랑스 39연대의 군사가 강에 빠졌고 독수리 깃발도 물에 가라앉았다. 그 독수리는 뒷날 강바닥에서 발견되었다.')],
  ],
});

// 1811년 3월 25일. 캄푸마요르
export const campoMayor = fight('캄푸마요르의 달아난 기병', 'france', `
  f........f...
  ...f.........
  ..........f..
  .............
  .......f.....
  .............
  ...f.........
  .........f...
  .............
  f.....f.....f`, {
  me: [['longR', 1, 4]],
  foe: [['latourM', 7, 4, 5], ['cavalry', 6, 3], ['cavalry', 6, 5], ['cavalry', 7, 6], ['infantry', 8, 4], ['infantry', 8, 3], ['cannon', 11, 5]],
  names: { cavalry: '프랑스 용기병', cannon: '공성 포대 행렬' },
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [0, 4], [2, 3]], choose: 'beresford madden cole stewartW colborne ponsonbyF hardinge guthrie',
  win: 'latourM', bonus: 8,
  turns: [
    [1, [], O(null, '1811년 3월 25일. 라투르모부르가 캄푸마요르에서 빼낸 큰 대포를 끌고 바다호스로 돌아가고 있었다. 베리스퍼드의 기병이 따라잡았다.'), G('longR')('13경용기병, 한가운데를 뚫어라! 나머지는 옆을 막아 달아날 길을 끊는다.')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2')], O(null, '13용기병 이백 기는 돌격에 성공하고도 십 킬로미터 넘게 바다호스 문 앞까지 달려갔다. 뒤따르는 이가 없어 빼앗은 대포를 도로 잃었다.')],
  ],
});

// 1811년 4월 3일. 사부갈
export const sabugal = fight('사부갈의 짙은 안개', 'france', `
  .rr.f....mm
  ..rr....f.m
  ...r...cc..
  ...rr..cc..
  ...........
  .....c.....
  ..rr.c.....
  ..rr...f..f
  .rr......mm
  rr..f...fmm`, {
  me: [['beckwith', 4, 5]],
  foe: [['reynier', 10, 5, 5, 'hold'], ['merle', 8, 4, 4], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 7, 6], ['cannon', 9, 5], ['cavalry', 9, 7], ['musket', 6, 1]],
  size: [5, 6], spots: [[4, 4], [5, 4], [4, 6], [4, 7], [5, 3], [5, 7]], choose: 'kincaid napierG elderG picton rossH pack colborne guthrie wellington napierC',
  win: 'merle', bonus: 9,
  turns: [
    [1, [], O(null, '1811년 4월 3일 아침. 앞이 보이지 않는 안개비 속에서 벡위스의 한 여단이 여울을 잘못 건너, 혼자 레니에의 군단 한복판으로 들어갔다.'), G('beckwith')('95연대, 이제 좀 물러나자. 그래, 거기서 서라. 저 돌담이 좋겠다!')],
    [4, [weaken(0.88, 'merle', 'infantry-1')], O(null, '벡위스는 이마에 피를 흘리며 말 위에서 웃었다. 대포 하나를 놓고 세 번을 빼앗고 빼앗겼다.')],
    [6, [startle('france')], M(null, '웰링턴은 이날의 싸움을 “영국군이 지금껏 치른 가장 영광스러운 싸움의 하나”라고 적었다.')],
  ],
});

// 1811년 5월 3일. 푸엔테스 데 오뇨로 마을
export const fuentesVillage = fight('푸엔테스 데 오뇨로의 골목', 'france', `
  ff....f...rr..
  ........c.r...
  ....c...c.rr..
  ....c......r..
  ......cc...r..
  ..............
  ..............
  ......cc...r..
  ....c......r..
  ....c...c.rr..
  ........c.r...
  ff....f...rr..`, {
  me: [['wellington', 1, 5], ['cadogan', 4, 5]],
  foe: [['loison', 13, 5, 5, 'hold'], ['ferey', 9, 5, 5], ['infantry', 8, 4], ['infantry', 8, 7], ['infantry', 9, 3], ['infantry', 9, 8], ['musket', 7, 2], ['musket', 7, 9], ['cannon', 12, 4, 0, 'hold']],
  size: [5, 6], spots: [[3, 5], [3, 6], [5, 5], [5, 6], [4, 6], [2, 5]], choose: 'williamsW picton spencerB pakenham cameronP mackinnon beckwith guthrie rossH',
  win: 'ferey', bonus: 9,
  turns: [
    [1, [], O(null, '1811년 5월 3일. 굶주리는 알메이다를 구하러 마세나가 돌아왔다. 페레의 사단이 개울 건너 마을의 돌담 골목으로 밀려들었다.'), G('cadogan')('71연대, 저 골목 끝까지 밀고 간다!')],
    [4, [weaken(0.88, 'ferey', 'infantry-1', 'infantry-2')], O(null, '밀려나던 마을을 71연대가 되찾았다. 이튿날 두 군대는 개울 양쪽에서 죽은 사람을 묻으며 쉬었다.')],
  ],
});

// 1811년 5월 5일. 푸엔테스 데 오뇨로. 벌판을 건넌 사단
export const fuentesPlain = fight('벌판을 건너는 네모난 방진', 'france', `
  .cc.........ff
  .cc..........f
  ..............
  ....m.........
  ..........f...
  ..............
  .......f......
  ..............
  ..........f...
  f............f
  ff....f....fff`, {
  me: [['craufurd', 9, 5]],
  foe: [['montbrun', 12, 5, 6], ['marchand', 13, 7, 4], ['cavalry', 11, 3], ['cavalry', 11, 7], ['cavalry', 12, 3], ['cavalry', 12, 8], ['cannon', 13, 4], ['infantry', 13, 6], ['cavalry', 10, 9]],
  names: { cavalry: '몽브룅의 용기병' },
  size: [6, 7], spots: [[8, 5], [8, 4], [9, 4], [8, 6], [9, 6], [7, 5]], choose: 'houstonW ramsayN cotton beckwith napierG kincaid arentsschildt colborne guthrie rossH',
  win: { reach: [[2, 2], [3, 2], [4, 2], [3, 1], [4, 1], [5, 2], [5, 1]], to: '본대의 언덕' },
  turns: [
    [1, [], O(null, '1811년 5월 5일. 몽브룅의 기병 삼천이 외따로 떨어진 7사단을 덮쳤다. 크로퍼드의 경보병 사단이 벌판으로 나가 이들을 빼냈다.'), G('craufurd')('방진을 짠 채 걷는다. 서두르지 마라. 발을 맞춰라. 무너지지 않으면 말은 들어오지 못한다.')],
    [3, [come('cavalry-3', 'cavalry-4')], N(null, '먼지 속에서 노먼 램지의 포대가 튀어나왔다. 말들은 피처럼 붉은 콧김을 뿜었고, 대포는 장난감처럼 튀었다.')],
    [6, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'montbrun')], N(null, '사단은 네모난 방진을 짠 채 삼 마일을 물러났다. 전쟁을 통틀어 영국군이 이보다 위태로운 때는 없었다.')],
  ],
});

// 같은 날. 교회 앞의 마지막 돌격
export const fuentesChurch = fight('교회 앞의 코노트 연대', 'france', `
  f......f..rr..
  ........c.r...
  ..cc....c.rr..
  ..cc.......r..
  ......cc...r..
  ..............
  ..............
  ......cc...r..
  .....c.....r..
  .....c..c.rr..
  ........c.r...
  f......f..rr..`, {
  me: [['wellington', 1, 5], ['mackinnon', 4, 6], ['pakenham', 3, 5]],
  foe: [['massena', 13, 6, 6, 'hold'], ['erlon', 11, 6, 5, 'guard'], ['ferey', 7, 5, 4], ['infantry', 6, 5], ['infantry', 6, 6], ['infantry', 8, 6], ['infantry', 9, 4], ['musket', 7, 3], ['musket', 7, 8], ['cannon', 12, 3, 0, 'hold'], ['infantry', 9, 8]],
  names: { infantry: '프랑스 척탄병' },
  size: [6, 7], spots: [[3, 6], [4, 5], [2, 5], [2, 6], [3, 7]], choose: 'wallaceA grattan cadogan cameronP picton spencerB craufurd guthrie dickson',
  win: 'ferey erlon',
  turns: [
    [1, [], O(null, '오후, 마을은 거의 다 빼앗겼다. 긴 털모자를 쓴 척탄병이 교회 앞까지 올라왔다.'), G('mackinnon')('88연대를 데려왔습니다. 돌격하게 해 주십시오.'), X('pakenham', '장군께서 허락하셨다. 가도 좋다!')],
    [4, [weaken(0.86, 'ferey', 'infantry-1', 'infantry-2')], O(null, '월리스의 88연대가 소리 없이 달려들었다. 막다른 골목으로 몰린 척탄병 백여 명이 거기서 쓰러졌다.')],
    [8, [startle('france'), weaken(0.88, 'erlon')], X('wellington', '보나파르트가 그 자리에 있었다면 우리는 졌을 것이다.')],
  ],
});

// 1811년 5월 16일. 알부에라. 무너진 오른쪽
export const albueraHill = fight('알부에라의 비바람', 'france', `
  ff...f.....rr
  f...........r
  ....m......rr
  ...mm.......r
  ....m....f...
  .............
  ....m....f...
  ...mm........
  ....m......r.
  f..........rr
  ff...f.....rr`, {
  me: [['beresford', 1, 5], ['zayas', 5, 5]],
  foe: [['soult', 12, 5, 6, 'hold'], ['girard', 8, 5, 5], ['gazan', 10, 6, 4], ['infantry', 7, 4], ['infantry', 7, 6], ['cavalry', 8, 2], ['cavalry', 8, 8], ['cannon', 9, 5], ['infantry', 9, 3], ['latourM', 10, 8, 4]],
  names: { cavalry: '폴란드 창기병' },
  size: [6, 7], spots: [[4, 5], [5, 4], [5, 6], [3, 5], [3, 4], [3, 6]], choose: 'colborne stewartW blakeJ castanos lumley hardinge dickson guthrie altenC longR',
  win: { hold: 9 },
  turns: [
    [1, [], O(null, '1811년 5월 16일. 술트가 앞에서 치는 척하며 군대를 숲 뒤로 돌려 오른쪽 옆구리로 나타났다. 사야스의 에스파냐 네 대대가 혼자 돌아서서 막아섰다.'), G('zayas')('두 군단이 와도 물러서지 마라. 뒤에서 줄을 바꿀 때까지 우리가 벽이다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'latourM')], O(null, '갑자기 우박 섞인 비가 쏟아져 앞이 보이지 않았다. 그 속에서 창기병이 콜본의 여단을 옆에서 덮쳤다. 몇 분 만에 천육백 가운데 천이백여 명이 사라졌다.')],
    [7, [weaken(0.88, 'girard', 'infantry-1', 'infantry-2')], X('beresford', '이 창은 내 손으로 막겠다. 물러서지 마라!')],
  ],
});

// 같은 날. 퓨질리어의 진격
export const albueraFusiliers = fight('퓨질리어의 진격', 'france', `
  ff...f....rr
  f.........r.
  .....m....r.
  ....mm......
  .....m......
  ............
  .....m......
  ....mm......
  .....m....r.
  f.........r.
  ff...f....rr`, {
  me: [['cole', 1, 5], ['hoghton', 3, 5], ['inglis', 2, 5], ['hardinge', 2, 4]],
  foe: [['soult', 11, 5, 6, 'hold'], ['werle', 8, 5, 5], ['girard', 7, 3, 4], ['gazan', 7, 7, 4], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 6, 6], ['cannon', 9, 4, 0, 'guard'], ['cannon', 9, 6, 0, 'guard'], ['cavalry', 8, 9], ['infantry', 9, 5]],
  size: [6, 7], spots: [[2, 6], [1, 4], [1, 6], [3, 4]], choose: 'stewartW beresford lumley dickson guthrie zayas altenC colborne',
  win: 'werle girard gazan',
  turns: [
    [1, [], O(null, '호턴의 여단이 언덕 위에서 이십 걸음 거리의 적과 마주 서서 물러나지 않았다. 57연대의 잉글리스는 쓰러진 채 외쳤다.'), H('inglis', '끝까지 버티다 죽어라, 내 군사들아! 끝까지 버텨라!'), X('hardinge', '콜 장군, 지금 4사단이 나아가면 이 싸움을 이길 수 있습니다!')],
    [4, [weaken(0.88, 'werle', 'infantry-1', 'infantry-2')], N(null, '그 보병이 얼마나 굳세게 싸우는지 그때 보았다. 아무것도 그 놀라운 보병을 멈출 수 없었다.'), G('cole')('퓨질리어, 두 줄 그대로 나아간다. 기병은 사라고사 대대가 막는다.')],
    [8, [startle('france'), weaken(0.86, 'werle')], N(null, '빗물에 피가 섞여 흘렀다. 돌이킬 수 없이 용감한 육천 가운데 다치지 않은 천팔백 명이 그 언덕 위에 서 있었다.')],
  ],
});

// 1811년 5월 25일. 우사그레
export const usagre = fight('우사그레의 다리 뒤 언덕', 'france', `
  ff....m..rr..
  f....mm..r...
  .........r.c.
  ....f....r.c.
  .............
  .............
  ....f....r.c.
  .........r...
  f....mm..rr..
  ff....m...r..`, {
  me: [['lumley', 1, 4]],
  foe: [['latourM', 12, 5, 6, 'hold'], ['bron', 8, 4, 5], ['cavalry', 7, 4], ['cavalry', 7, 5], ['cavalry', 8, 5], ['cavalry', 10, 5], ['cannon', 12, 6, 0, 'hold']],
  names: { cavalry: '프랑스 용기병' },
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [2, 3], [2, 6], [1, 3]], choose: 'madden longR cotton vivian ponsonbyF beresford guthrie',
  win: 'bron', bonus: 7,
  turns: [
    [1, [], O(null, '1811년 5월 25일. 럼리는 언덕 뒤에 기병을 숨겼다. 앞서 온 브롱의 여단이 다리를 건너오자 그 앞을 막아섰다.'), G('lumley')('두 연대가 다리를 다 건널 때까지 기다린다. 돌아갈 길은 그 다리 하나뿐이다.')],
    [3, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'bron')], O(null, '달아나려는 연대와 건너오려는 연대가 다리 위에서 부딪쳤다. 이백오십이 넘는 용기병을 잃는 동안 연합군은 스무 명도 잃지 않았다.')],
  ],
});

// 1811년 9월 25일. 엘보돈
export const elBodon = fight('엘보돈의 여섯 마일', 'france', `
  ff.......f...
  f..........f.
  ....f........
  .......m.....
  ......mm.....
  .......m.....
  .............
  ....f........
  f..........f.
  ff......f....`, {
  me: [['colville', 6, 5], ['picton', 6, 3]],
  foe: [['montbrun', 12, 4, 6], ['cavalry', 10, 3], ['cavalry', 10, 5], ['cavalry', 10, 7], ['cavalry', 11, 2], ['cavalry', 11, 6], ['cannon', 12, 5]],
  names: { cavalry: '몽브룅의 용기병' },
  size: [5, 6], spots: [[6, 6], [5, 5], [5, 4], [5, 3], [5, 6]], choose: 'ridge altenV wellington dickson arentsschildt wallaceA grattan guthrie',
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6], [1, 3], [1, 4], [1, 5], [1, 6]], to: '폰테기날도의 진지' },
  turns: [
    [1, [], O(null, '1811년 9월 25일. 몽브룅의 기병 이천오백이 흩어져 있던 3사단 앞에 나타났다. 언덕에는 보병 두 대대와 기병 오백뿐이었다.'), G('colville')('5연대, 기병을 상대로 총검을 들고 앞으로! 놀란 말은 사람을 무서워한다.')],
    [3, [weaken(0.86, 'cavalry-1', 'cavalry-2')], O(null, '리지 소령의 5연대가 언덕을 달려 내려가 빼앗긴 대포를 되찾았다. 보병이 말 탄 군사에게 총검으로 돌격한 드문 일이었다.')],
    [6, [come('cavalry-4', 'cavalry-5')], X('picton', '걱정 마라. 저것은 기병일 뿐이다.')],
  ],
});

// 1811년 9월 27일. 알데아 다 폰테
export const aldea = fight('알데아 다 폰테의 두 번 빼앗긴 마을', 'france', `
  ff....f...ff
  f..........f
  ......cc....
  ......cc....
  ...f........
  ............
  ......cc.f..
  ......cc....
  f..........f
  ff....f...ff`, {
  me: [['pakenham', 1, 4]],
  foe: [['thiebault', 9, 5, 5], ['souhamJ', 11, 4, 5, 'hold'], ['infantry', 7, 4], ['infantry', 7, 5], ['musket', 8, 2], ['cavalry', 9, 7], ['cavalry', 9, 1], ['infantry', 9, 4]],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [1, 3], [1, 6]], choose: 'cole slade ponsonbyF wellington rossH guthrie picton murrayG',
  win: 'thiebault', bonus: 9,
  turns: [
    [1, [], O(null, '1811년 9월 27일. 티에보의 보병이 후위가 지키던 마을을 빼앗았다. 패크넘의 퓨질리어 여단이 되찾으러 내려갔다.'), G('pakenham')('마을을 지키려는 게 아니다. 내일 아침까지 저들을 여기 묶어 두려는 것이다.')],
    [5, [come('infantry-3'), weaken(0.88, 'thiebault')], O(null, '마을은 하루에 여러 번 주인이 바뀌었다. 밤이 되자 웰링턴의 온 군대가 뒤쪽 진지에 모였고, 마르몽은 식량이 없어 돌아갔다.')],
  ],
});

// 1811년 10월 28일. 아로요 도스 몰리노스
export const arroyo = fight('아로요의 아침밥', 'france', `
  mmmm....mmmm
  mm..f.....mm
  ......c....m
  ......c.....
  ....cc......
  ............
  ......c.....
  ...f..c....m
  mm........mm
  mmmm..f.mmmm`, {
  me: [['hill', 1, 5]],
  foe: [['girard', 9, 5, 5], ['bron', 8, 4, 4], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 8, 6], ['cavalry', 9, 3], ['cavalry', 9, 7], ['cannon', 10, 5]],
  size: [6, 7], spots: [[2, 5], [2, 4], [1, 4], [2, 6], [1, 6], [2, 3]], choose: 'cadogan cameronJ stewartW longR morillo alava guthrie lumley ashworth',
  win: 'bron girard', bonus: 8,
  turns: [
    [1, [], O(null, '1811년 10월 28일. 밤새 비바람을 맞으며 걸은 힐의 군대가 새벽 안개 속에서 마을 앞에 섰다. 불도 피우지 않고 북도 울리지 않았다.'), G('hill')('바람이 우리 등 뒤에서 분다. 저쪽 보초는 비를 피해 고개를 돌리고 있을 것이다.')],
    [3, [startle('france'), weaken(0.86, 'bron')], M(null, '고지 연대의 피리가 “어이, 조니 코프, 일어났나?”를 불며 거리로 들어섰다. 브롱은 말에 오르다 사로잡혔다.')],
    [6, [weaken(0.86, 'girard')], O(null, '지라르는 바위산을 기어올라 몇백 명과 함께 달아났다. 삼천 명쯤의 부대에서 천삼백여 명이 사로잡혔다.')],
  ],
});
