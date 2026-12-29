import { G, H, M, X, come, fight, startle, weaken } from './kit.js';

// 1794년부터 1807년까지. 플랑드르와 인도와 덴마크. 휠러의 『웰링턴 이야기』와 맥스웰의 『웰링턴의 승리』를 따른다.
const INDIA = { build: 'islam', ours: '영국·동인도회사군' };

// 1794년 9월 15일. 복스텔. 첫 싸움
export const boxtel = fight('복스텔의 길을 막은 연대', 'france', `
  ffff......fff
  fff........ff
  ff....f.....f
  .....ff......
  .............
  .............
  .....ff......
  ff....f.....f
  fff........ff
  ffff......fff`, {
  me: [['wellington', 2, 4]],
  foe: [['delmas', 11, 5, 2], ['cavalry', 8, 4], ['cavalry', 8, 5], ['musket', 9, 2], ['infantry', 9, 7]],
  names: { cavalry: '프랑스 후사르' },
  size: [3, 4], spots: [[2, 5], [1, 4], [1, 5], [2, 6]], choose: 'sherbrooke uxbridge abercrombyRa dundas',
  win: { hold: 7 },
  turns: [
    [1, [], H(null, '1794년 9월, 네덜란드 땅 복스텔. 숲을 지나던 영국군 앞에서 숨어 있던 대포가 불을 뿜었다. 물러나는 군대가 뒤엉키는 사이 프랑스 후사르가 달려왔다.'), G('wellington')('길을 가로질러 줄을 서라. 말이 코앞에 올 때까지 쏘지 마라. 보병은 기병에게 강하다.')],
    [4, [weaken(0.88, 'cavalry-1', 'cavalry-2')], H(null, '웰즐리의 대대가 길을 가로질러 늘어서서 후사르를 물리쳤다. 이 재빠른 행동이 없었다면 온 부대가 전멸했을지도 모른다.')],
    [6, [], X('wellington', '하지 말아야 할 일을 배웠다. 그것도 늘 쓸모 있는 배움이다.')],
  ],
});

// 1795년 1월. 헬더말선. 겨울의 후위
export const geldermalsen = fight('얼어붙은 강가의 후위', 'france', `
  ffrrr....ff
  f.rrr.....f
  ...rr......
  ...r...cc..
  .......cc..
  ...r.......
  ...rr......
  f..rrr....f
  ff.rrr...ff`, {
  theme: 'snow',
  me: [['wellington', 1, 4]],
  foe: [['delmas', 9, 4, 3], ['infantry', 6, 3], ['infantry', 6, 5], ['musket', 7, 2], ['musket', 7, 6], ['cavalry', 9, 2], ['cannon', 9, 6]],
  size: [3, 4], spots: [[1, 3], [1, 5], [0, 4], [2, 4]], choose: 'dundas sherbrooke abercrombyRa uxbridge',
  win: { hold: 8 },
  turns: [
    [1, [], H(null, '1795년 1월, 강이 얼어붙자 프랑스군이 얼음 위로 건너왔다. 물러나는 군대의 맨 뒤를 웰즐리가 맡았다.'), G('wellington')('우리가 무너지면 수레에 실린 병자들이 먼저 잡힌다. 한 걸음씩만 물러나라.')],
    [4, [come('infantry-1', 'infantry-2')], X('wellington', '겨울옷도 빵도 오지 않았다. 군대가 굶는 것은 적 때문이 아니라 준비 때문이다.')],
    [7, [weaken(0.88, 'infantry-1', 'infantry-2')]],
  ],
});

// 1799년 3월 27일. 말라벨리
export const malavelly = fight('말라벨리의 육십 걸음', 'mysore', `
  ff....f.....ff
  f............f
  ....f....f....
  ..............
  ........ff....
  ..............
  ...ff.........
  ......f....f..
  f............f
  ff....f.....ff`, {
  ...INDIA,
  me: [['wellington', 2, 4]],
  foe: [['tipu', 12, 4, 4, 'hold'], ['syedGhaffar', 9, 5, 2], ['infantry', 7, 4], ['infantry', 7, 6], ['infantry', 8, 3], ['cavalry', 10, 8], ['musket', 10, 2, 0, 'guard']],
  names: { infantry: '호랑이 군복의 보병', musket: '로켓 부대' },
  size: [4, 5], spots: [[2, 5], [2, 3], [1, 4], [1, 5], [2, 6]], choose: 'floyd sherbrooke harrisG baird bistnapah purneah wallaceW',
  win: 'syedGhaffar',
  turns: [
    [1, [], M(null, '1799년 3월 27일, 티푸가 말라벨리에 진을 치고 기다렸다. 웰즐리는 하이데라바드의 군대와 33연대, 플로이드의 기병을 이끌고 나아갔다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], M(null, '술탄의 가장 좋은 보병 이천이 곧장 33연대로 다가왔다.'), G('wellington')('육십 걸음까지 기다린다. 첫 발을 받아 낸 다음 한꺼번에 나가라.')],
    [6, [weaken(0.88, 'syedGhaffar'), startle('mysore')], M(null, '총검이 달려들자 술탄의 보병이 무너졌고, 플로이드의 기병이 그 위를 덮쳤다.')],
  ],
});

// 1799년 4월 5일 밤. 술탄페타 숲
export const sultanpetNight = fight('길을 잃은 숲의 밤', 'mysore', `
  ffffffffffff
  ff..fff...ff
  f....f..f..f
  ...f....ff..
  ..ff.ff.....
  .....ff..f..
  ...f.....ff.
  f...ff.f...f
  ff..fff...ff
  ffffffffffff`, {
  ...INDIA, theme: 'night',
  me: [['wellington', 1, 4]],
  foe: [['sultanpetCaptain', 9, 4, 3], ['musket', 4, 3], ['musket', 4, 6], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 7, 2], ['infantry', 10, 6]],
  names: { musket: '로켓 부대' },
  size: [3, 4], spots: [[1, 5], [0, 4], [0, 5], [1, 3]], choose: 'sherbrooke wallaceW baird harrisG floyd purneah',
  win: { hold: 7 },
  turns: [
    [1, [], H(null, '1799년 4월 5일 밤. 세링가파탐 앞의 숲과 마을을 빼앗으라는 명령을 받았다. 밤은 아주 어두웠고, 적은 우리가 올 것을 알고 있었다.'), G('wellington')('앞이 보이지 않는다. 흩어지지 말고 서로 등을 대고 버텨라.')],
    [4, [come('infantry-1', 'infantry-2')], X('wellington', '이 숲을 낮에 한 번이라도 보고 왔어야 했다.')],
    [7, [], H('wellington', '미리 대비하고 굳게 자리 잡은 적을, 낮에 살펴보지도 않고 밤에 치는 일은 다시는 허락하지 않기로 마음먹었습니다.')],
  ],
});

// 1799년 4월 6일 아침. 다시 숲으로
export const sultanpetDay = fight('해가 뜬 뒤의 같은 숲', 'mysore', `
  ffff....ffff
  ff...ff...ff
  f..f....f..f
  ...ff..ff...
  ............
  ............
  ...ff..ff...
  f..f....f..f
  ff...ff...ff
  ffff....ffff`, {
  ...INDIA,
  me: [['wellington', 1, 4]],
  foe: [['sultanpetCaptain', 10, 5, 4, 'hold'], ['musket', 4, 3, 0, 'guard'], ['musket', 4, 6, 0, 'guard'], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 9, 3], ['musket', 9, 6], ['cavalry', 10, 4]],
  names: { musket: '로켓 부대' },
  size: [4, 5], spots: [[1, 5], [2, 4], [2, 5], [0, 4], [0, 5]], choose: 'sherbrooke wallaceW baird harrisG floyd purneah bistnapah',
  win: 'sultanpetCaptain', bonus: 8,
  turns: [
    [1, [], H(null, '적은 새벽에 다시 숲으로 돌아왔다. 날이 밝자 우리도 다시 쳤다.'), G('wellington')('오늘은 물길과 나무가 보인다. 옆으로 돌 길도 보인다.')],
    [5, [weaken(0.88, 'sultanpetCaptain')], M(null, '날이 밝은 뒤에는 오른쪽과 왼쪽, 가운데를 한꺼번에 쳤고 모든 곳에서 성공했다.')],
  ],
});

// 1799년 5월 4일. 세링가파탐. 데이비드 베어드
export const seringapatam = fight('세링가파탐의 여섯 분', 'mysore', `
  .....rrccccccc
  ....rrrc.....c
  ....rr.c.....c
  .....r.c..c..c
  .......c..c..c
  ..........c...
  .......c..c...
  .....r.c..c..c
  ....rr.c.....c
  ....rrrc.....c
  .....rrccccccc`, {
  ...INDIA,
  me: [['baird', 2, 5]],
  foe: [['tipu', 11, 5, 5, 'hold'], ['syedGhaffar', 8, 5, 3, 'guard'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['musket', 7, 3, 0, 'hold'], ['musket', 7, 7, 0, 'hold'], ['infantry', 10, 3], ['infantry', 10, 7], ['cannon', 9, 2, 0, 'hold'], ['infantry', 12, 6]],
  names: { musket: '로켓 부대' },
  size: [5, 6], spots: [[2, 4], [2, 6], [3, 5], [1, 5], [3, 3], [3, 7]], choose: 'sherbrooke wallaceW wellington harrisG floyd purneah bistnapah',
  win: 'tipu',
  turns: [
    [1, [], M(null, '1799년 5월 4일 오후 한 시. 이 도시의 감옥에 갇혀 몇 해를 보낸 베어드가 돌격대를 이끌었다. 웰즐리는 예비대에 있었다. 먼저 강을 건너는 부대의 뒤를 지키는 일이었다.'), G('baird')('강바닥에 꽂아 둔 말뚝을 따라 건너라. 깊은 데로 휩쓸리면 표적이 된다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2', 'syedGhaffar')], M(null, '여섯 분 만에 무너진 성벽 위에 깃발이 올랐다. 그 안에 물 찬 해자가 또 있었지만, 일꾼들이 놓아둔 비계를 밟고 건넜다.')],
    [6, [], M(null, '점심을 먹던 티푸는 가장 아끼던 장수가 죽었다는 말을 듣고 말과 무기를 가져오게 했다. 그리고 나가서 돌아오지 않았다.')],
    [8, [weaken(0.88, 'tipu')], X('tipu', '이틀을 살아도 호랑이로 살겠다. 양으로 이백 년을 사느니.')],
  ],
});

// 1800년 7월 30일. 말푸르다 강가
export const malpurda = fight('강가에 버려진 짐', 'mysore', `
  ff......rrrr
  f......rrrrr
  ......f.rrrr
  ........rrrr
  ...f......rr
  ..........rr
  ......f.rrrr
  f......rrrrr
  ff.....rrrrr`, {
  ...INDIA, name: '둔디아의 무리',
  me: [['wellington', 1, 4]],
  foe: [['dhoondiahCaptain', 8, 4, 3, 'hold'], ['cavalry', 5, 3], ['cavalry', 5, 5], ['cavalry', 7, 2], ['infantry', 7, 6], ['musket', 8, 5, 0, 'hold'], ['cannon', 7, 4, 0, 'hold']],
  names: { cavalry: '도적 기병', infantry: '도적 보병', musket: '도적 총병', cannon: '도적의 대포' },
  size: [4, 5], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [2, 3]], choose: 'stevensonJ maxwellP bistnapah gokhale wallaceW floyd purneah',
  win: 'dhoondiahCaptain', bonus: 7,
  turns: [
    [1, [], H(null, '1800년 7월 말, 말푸르다강 가에서 “두 세계의 왕” 둔디아의 짐과 대포를 따라잡았다.'), G('wellington')('강물이 불어 건너지 못한다. 저들은 물을 등지고 있다. 서두르자.')],
    [5, [weaken(0.88, 'dhoondiahCaptain')], H(null, '이 싸움으로 우두머리의 힘이 줄었을 뿐 아니라, 따르던 많은 사람이 그를 버리고 떠났다.')],
  ],
});

// 1800년 9월 10일. 코나굴
export const conagull = fight('두 세계의 왕', 'mysore', `
  mm....f....mm
  m..........mm
  .....f...cc.m
  .........cc..
  .............
  ....f........
  .........f...
  .....f......m
  m..........mm
  mm....f....mm`, {
  ...INDIA, name: '둔디아의 무리',
  me: [['wellington', 1, 4]],
  foe: [['dhoondiah', 10, 4, 5], ['cavalry', 7, 3], ['cavalry', 7, 4], ['cavalry', 7, 5], ['cavalry', 9, 6], ['cavalry', 8, 1], ['cavalry', 8, 8], ['musket', 9, 2, 0, 'hold']],
  names: { cavalry: '도적 기병', musket: '도적 총병' },
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 3], [2, 5], [0, 4]], choose: 'stevensonJ maxwellP bistnapah gokhale wallaceW floyd purneah',
  win: 'dhoondiah', bonus: 9,
  turns: [
    [1, [], H(null, '1800년 9월 10일, 코나굴 마을. 적은 오천쯤, 웰즐리에게는 말 탄 군사 천이백뿐이었다. 적은 굳센 자리에 서서 물러나지 않았다.'), G('wellington')('네 연대를 한 줄로 세운다. 뒤를 받칠 군사는 없다. 그러니 한 번에 끝내야 한다.')],
    [4, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3')], M(null, '웰즐리 대령이 직접 돌격을 이끌었다. 돌격은 훌륭했고, 도적의 운명은 그 자리에서 정해졌다.')],
    [7, [weaken(0.88, 'dhoondiah')], X('dhoondiah', '감옥에서도 살아 나온 몸이다. 두 세계가 다 내 것인데 어디로 달아난단 말이냐!')],
  ],
});

// 1803년 8월 8~12일. 아마드나가르
export const ahmednuggur = fight('아침 먹기 전에 오른 성벽', 'maratha', `
  ff.....cccccc
  f......c....c
  .......c....c
  .......c..c.c
  ........c.c.c
  ........c.c.c
  .......c..c.c
  .......c....c
  f......c....c
  ff.....cccccc`, {
  ...INDIA,
  me: [['wellington', 2, 4], ['campbellC', 4, 5]],
  foe: [['ahmednuggurKeeper', 11, 5, 4, 'hold'], ['infantry', 7, 3, 1, 'hold'], ['infantry', 7, 6, 1, 'hold'], ['musket', 8, 4, 0, 'guard'], ['musket', 8, 5, 0, 'guard'], ['infantry', 9, 2], ['infantry', 9, 7], ['cavalry', 5, 1], ['cannon', 11, 3, 0, 'hold']],
  names: { infantry: '아랍 용병', musket: '성벽의 총병' },
  size: [5, 6], spots: [[3, 4], [3, 5], [2, 5], [4, 4], [3, 6]], choose: 'maxwellP bistnapah gokhale purneah stevensonJ sherbrooke wallaceW',
  win: 'ahmednuggurKeeper',
  turns: [
    [1, [], H(null, '1803년 8월, 신디아와 베라르의 라자에게 전쟁을 선포하고 아마드나가르로 갔다. 벨로르 말고는 이만큼 단단한 성을 본 적이 없었다.'), G('campbellC')('사다리는 제가 먼저 오르겠습니다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2')], H(null, '한 장교가 사다리를 세 번 올랐다가 세 번 다 떠밀려 떨어졌다. 네 번째에 성벽을 넘어, 칼로 길을 내며 도시로 들어갔다.')],
    [7, [weaken(0.86, 'ahmednuggurKeeper')], H(null, '성주는 군사와 제 재산을 데리고 나가게 해 주는 조건으로 성을 내놓았다.')],
  ],
});

// 1803년 9월 23일. 아사예. 아무도 지키지 않은 여울
export const assayeFord = fight('두 마을 사이의 여울', 'maratha', `
  ...f....rr.....
  .......rr..cc..
  ......rr...cc..
  .....rrr.......
  .....rr....f...
  .c...rr........
  .c......cc.....
  .....rr.cc.....
  .....rr........
  .....rrr...f...
  ......rr.......
  ...f...rr......`, {
  ...INDIA,
  me: [['wellington', 1, 7]],
  foe: [['pohlmann', 13, 5, 5, 'hold'], ['cannon', 10, 3, 0, 'guard'], ['cannon', 10, 8, 0, 'guard'], ['infantry', 11, 5], ['infantry', 11, 7], ['musket', 12, 3], ['cavalry', 9, 10], ['cavalry', 11, 0], ['infantry', 13, 7]],
  names: { infantry: '마라타 정규 보병' },
  size: [5, 6], spots: [[2, 6], [2, 7], [1, 8], [3, 7], [2, 8], [0, 7]], choose: 'maxwellP campbellC wallaceW bistnapah gokhale stevensonJ purneah',
  win: { reach: [[8, 5], [8, 8], [9, 5], [9, 6], [9, 7], [9, 8], [10, 5], [10, 6], [10, 7]], to: '강 건너 마을 옆' },
  turns: [
    [1, [], H(null, '1803년 9월 23일. 팔천쯤 되는 군사가 오만이 넘는 신디아와 라자의 군대와 마주쳤다. 스티븐슨의 군대는 아직 하루 거리에 있었다.'), H('wellington', '전쟁의 일도 사람의 일도 모두, 아는 것으로 모르는 것을 알아내려 애쓰는 것이다.'), G('wellington')('강 양쪽에 마을이 마주 보고 있다. 건널 곳도 없는데 저렇게 짓지는 않는다. 저기에 여울이 있다.')],
    [4, [come('infantry-1', 'infantry-2')], M(null, '이 옆 공격에 신디아는 군대의 방향을 돌려야 했다. 생각보다 훨씬 덜 흐트러진 채 움직였다.')],
    [7, [weaken(0.88, 'cannon-1', 'cannon-2')]],
  ],
});

// 같은 날. 아사예 마을과 백 문의 대포
export const assaye = fight('아사예의 백 문', 'maratha', `
  rrrrrrrrrrrrrrr
  ..f......ccc...
  .........c.c...
  .........ccc...
  .....f.........
  ...............
  ...............
  ....f.....f....
  ...............
  ..f............
  rrrrrrrrrrrrrrr`, {
  ...INDIA,
  me: [['wellington', 1, 6], ['maxwellP', 1, 8]],
  foe: [['sindhia', 13, 5, 5, 'hold'], ['pohlmann', 9, 5, 4, 'guard'], ['cannon', 7, 4, 0, 'hold'], ['cannon', 7, 6, 0, 'hold'], ['cannon', 9, 3, 0, 'hold'], ['infantry', 8, 5], ['infantry', 8, 7], ['musket', 10, 1, 0, 'hold'], ['infantry', 10, 6], ['cavalry', 11, 3], ['cavalry', 12, 8], ['raghoji', 13, 7, 4, 'hold']],
  names: { infantry: '마라타 정규 보병', cannon: '신디아의 대포' },
  size: [6, 7], spots: [[2, 5], [2, 6], [2, 7], [1, 5], [1, 7], [2, 4]], choose: 'campbellC wallaceW bistnapah gokhale stevensonJ purneah',
  win: 'pohlmann sindhia',
  turns: [
    [1, [], M(null, '적의 앞줄은 온통 대포였고, 아사예 마을 둘레는 하나의 커다란 포대 같았다. 영국군의 대포는 몇 분 만에 모두 잠잠해졌다.'), M(null, '망설이지 않고 웰즐리는 대포를 버려 둔 채 총검만으로 나아갔다.')],
    [3, [come('cavalry-1', 'cavalry-2')], H(null, '앞선 부대를 맡은 장교가 길을 잘못 잡아 마을 쪽으로 곧장 갔다. 74연대의 사람들이 볼링 핀처럼 쓰러졌다.'), G('maxwellP')('74연대가 말에 짓밟히고 있습니다. 19용기병, 나를 따르라!')],
    [6, [weaken(0.88, 'pohlmann', 'infantry-1', 'infantry-2')], M(null, '신디아의 포수들은 끝까지 대포 곁을 떠나지 않았다. 대포를 버리지 않고 그 둘레에서 총검에 쓰러졌다.')],
    [9, [weaken(0.88, 'sindhia'), startle('maratha')], H(null, '죽은 척 엎드렸던 포수들이 일어나 지나간 군대의 등 뒤에서 다시 대포를 쏘았다. 78연대가 되돌아 나가 마을을 빼앗았다.')],
  ],
});

// 1803년 11월 29일. 아르가움
export const argaum = fight('해 질 녘의 아르가움', 'maratha', `
  ff....f......ff
  f............cc
  ....r........cc
  ....rr....f....
  .....r.........
  ...............
  ....r..........
  ....rr....f....
  .....r.......cc
  f............cc
  ff....f......ff`, {
  ...INDIA,
  me: [['wellington', 1, 5], ['stevensonJ', 1, 3]],
  foe: [['manuBapu', 12, 5, 5, 'hold'], ['infantry', 8, 3, 1], ['infantry', 8, 4, 1], ['cannon', 10, 4, 0, 'hold'], ['cannon', 10, 6, 0, 'hold'], ['infantry', 11, 3], ['infantry', 11, 7], ['cavalry', 9, 8], ['cavalry', 10, 9], ['sindhia', 13, 8, 3]],
  names: { infantry: '페르시아 용병', cavalry: '신디아 기병' },
  size: [6, 7], spots: [[1, 4], [1, 6], [2, 5], [2, 4], [2, 6], [1, 7]], choose: 'campbellC wallaceW bistnapah gokhale purneah harrisG floyd',
  win: 'manuBapu',
  turns: [
    [1, [], H('wellington', '이미 날이 저물 무렵이었지만 나는 곧바로 이 군대를 치기로 했다.'), H(null, '줄을 지을 때 앞서 가던 보병 일부가 흐트러져 시간이 걸렸다.'), X('wellington', '달아나는 게 아니다. 내가 데려다 세워 주겠다. 아사예에서 싸운 군사들이다.')],
    [4, [weaken(0.88, 'infantry-1', 'infantry-2')], H(null, '페르시아 사람들로 보이는 큰 무리가 74연대와 78연대에게 달려들었으나 모두 무너졌다.')],
    [7, [weaken(0.88, 'manuBapu'), startle('maratha')], H(null, '다리에 창을 맞은 랭글랜즈 중위가 창을 뽑아 던진 이에게 되던졌다. 한 세포이가 줄에서 뛰어나와 그의 등을 두드리며 외쳤다. “잘하셨습니다, 아주 잘하셨습니다!”')],
  ],
});

// 1803년 12월 15일. 가윌구르
export const gawilghur = fight('산꼭대기의 가윌구르', 'maratha', `
  mmmmmmmmmmmmm
  mmmccccccccmm
  mm.c......c.m
  m..c.c.cc.c.m
  ...c.c..c.c..
  .......cc.c..
  ...c.c..c....
  m..c.c.cc.c.m
  mm.c......c.m
  mmmccccccccmm
  mmmmmmmmmmmmm`, {
  ...INDIA,
  me: [['stevensonJ', 1, 5], ['campbell94', 1, 4]],
  foe: [['beniSingh', 11, 5, 5, 'hold'], ['manuBapu', 6, 5, 4, 'guard'], ['infantry', 4, 4, 1, 'guard'], ['infantry', 4, 6, 1, 'guard'], ['musket', 7, 3, 0, 'hold'], ['musket', 7, 7, 0, 'hold'], ['cannon', 9, 5, 0, 'hold'], ['infantry', 9, 3], ['infantry', 9, 7], ['infantry', 11, 4, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [0, 5], [1, 6], [0, 4]], choose: 'wellington campbellC wallaceW gokhale bistnapah purneah harrisG',
  win: 'beniSingh',
  turns: [
    [1, [], H(null, '1803년 12월. 무거운 대포를 길도 없는 산과 골짜기 너머로 손으로 끌어 올렸다. 여태껏 본 적 없는 고된 일을 군사들은 더없이 기꺼이 해냈다.'), G('stevensonJ')('장군께서 남쪽 문을 두드려 적의 눈을 끌고 계신다. 우리는 북쪽으로 들어간다.')],
    [5, [weaken(0.88, 'manuBapu', 'infantry-1', 'infantry-2')], H(null, '바깥 성은 뚫렸지만 골짜기 건너에 성이 하나 더 있었다. 94연대의 캠벨 대위가 사다리를 걸고 안쪽 벽을 넘어 문을 열었다.')],
    [8, [weaken(0.86, 'beniSingh')]],
  ],
});

// 1804년 2월. 데칸의 도적 떼
export const longMarch = fight('가장 긴 행군', 'maratha', `
  ff.....f....f
  f............
  .....f....f..
  .............
  ..........cc.
  ......f...cc.
  .............
  ...f......f..
  .............
  ff.....f....f`, {
  ...INDIA, name: '떠도는 무리',
  me: [['wellington', 1, 4]],
  foe: [['deccanRaider', 9, 4, 4], ['cavalry', 7, 3], ['cavalry', 7, 6], ['cavalry', 9, 2], ['cavalry', 9, 7], ['cannon', 11, 5, 0, 'hold'], ['infantry', 10, 5], ['musket', 10, 3], ['cavalry', 6, 5]],
  names: { cavalry: '떠도는 기병', infantry: '떠도는 보병', musket: '떠도는 총병', cannon: '무리의 대포' },
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 3], [2, 5], [0, 4]], choose: 'campbellC gokhale bistnapah stevensonJ wallaceW purneah harrisG',
  win: 'deccanRaider', bonus: 8,
  turns: [
    [1, [], H(null, '전쟁이 끝나자 일자리를 잃은 군사들이 떼를 지어 마을을 털었다. 지친 길을 여러 번 밤새 달려가면, 적은 누군가의 귀띔을 받고 벌써 떠난 뒤였다.'), G('wellington')('이번에는 쉬지 않는다. 저들이 소식을 듣기 전에 우리가 먼저 닿아야 한다.')],
    [5, [weaken(0.88, 'deccanRaider')], H(null, '마침내 무리를 흩뜨리고 대포와 탄약과 짐을 모두 빼앗았다. 웰즐리는 뒷날 이것이 제 생애에서 가장 긴 행군이었다고 말했다.')],
  ],
});

// 1807년 8월 29일. 쾨게. 덴마크
export const kioge = fight('쾨게의 나막신', 'denmark', `
  sssss....fff
  ssss......ff
  sss....cc..f
  ss.....cc...
  ............
  .......c....
  ..f....c....
  .........f..
  .f........ff
  ff.......fff`, {
  me: [['wellington', 1, 5]],
  foe: [['castenskiold', 10, 4, 4, 'hold'], ['oxholm', 8, 5, 3], ['infantry', 6, 4], ['infantry', 6, 6], ['musket', 6, 3], ['infantry', 9, 7], ['cavalry', 10, 6], ['cannon', 9, 2, 0, 'guard']],
  names: { infantry: '나막신 신은 민병', musket: '덴마크 민병 총수' },
  size: [5, 6], spots: [[1, 4], [1, 6], [2, 5], [2, 4], [2, 6], [0, 5]], choose: 'linsingen stewartW crawfordC campbellC fergusonR sherbrooke abercrombyRa',
  win: 'oxholm castenskiold', bonus: 9,
  turns: [
    [1, [], H(null, '1807년 8월. 나폴레옹이 덴마크의 함대를 가져갈까 두려워한 영국이 먼저 군대를 보냈다. 덴마크는 영국과 싸우던 나라가 아니었다.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2')], H(null, '맞선 사람들은 무장한 농부에 가까웠다. 붉고 푸른 줄무늬 털옷을 입고 나막신을 신고 있었다.')],
    [6, [startle('denmark')], H('wellington', '덴마크 사람들은 약하게 버텼을 뿐이다. 새로 뽑은 사람들, 곧 민병이었던 것 같다.')],
  ],
});
