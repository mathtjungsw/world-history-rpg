import { G, K, N, X, Z, come, fight, startle, weaken } from './kit.js';

// 로마와의 세 번째 전쟁(260년)과 그 뒤. 비문은 황제를 사로잡은 일로 끝나고, 돌아오는 길의 패배는 로마와 비잔티움의 기록에만 나온다.

// 비문은 카르하이와 에데사를 “에워싸고 있을 때” 황제가 왔다고 적는다.
export const edessaSiege = fight('카르하이와 에데사', 'rome', `
  mm.....ccccmm
  m......c..ccm
  .......c....c
  .............
  .............
  .......c....c
  .......c....c
  m......c..ccm
  mm.....ccccmm`, {
  me: [['shapur', 2, 4], ['ardashirAdiabene', 3, 3]],
  foe: [['edessaPrefect', 11, 4, 4, 'hold'], ['osrhoeneArcher', 7, 2, 3, 'guard'], ['spear', 7, 3], ['spear', 7, 4], ['infantry', 8, 3], ['infantry', 9, 4], ['archer', 7, 5, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['cavalry', 9, 5], ['cavalry', 9, 2], ['infantry', 10, 3, 0, 'guard']],
  size: [6, 8], spots: [[2, 3], [3, 4], [2, 5], [3, 5], [1, 4], [1, 3], [2, 2]], choose: 'hormizdArdashir perozAspbed papakHazaruft elephantMaster andiganNarseh sapperMaster kartir courtPhysician hormizdScribe surenSasan vahunam',
  win: 'edessaPrefect',
  turns: [
    [1, [], K(null, '세 번째 전쟁에서 우리는 카르하이와 에데사로 나아가 두 도시를 에워쌌다.'), G('이 성을 오늘 다 빼앗지 못해도 좋다. 지키는 대장의 기를 꺾어 두면, 황제가 와도 등 뒤가 조용하다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('edessaPrefect', '황제께서 칠만 명을 이끌고 오신다. 문을 열어 한번 놀라게 해 주자!')],
    [7, [startle('rome'), weaken(0.85, 'edessaPrefect')], X('ardashirAdiabene', '서쪽 언덕에 먼지가 오릅니다. 하나가 아니라, 하늘 끝까지입니다.')],
  ],
});

// 황제가 살아서 적에게 붙잡힌 것은 로마가 생긴 뒤 처음이었다. 조시모스는 싸움이 아니라 만나서 이야기하는 자리에서 붙잡혔다고 한다.
export const valerianField = fight('칠만 명과 황제', 'rome', `
  ..f.......mm..
  ...........m..
  .....f........
  ..............
  ..............
  ..............
  ..............
  .....f........
  ...........m..
  ..f.......mm..`, {
  me: [['shapur', 2, 4], ['hormizdArdashir', 3, 6]],
  foe: [['valerianEmperor', 12, 4, 3, 'hold'], ['successianus', 10, 5, 4], ['moorLancer', 9, 1, 3], ['infantry', 8, 3], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 3], ['spear', 9, 7], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 6, 0, 'guard'], ['horsearcher', 9, 8], ['spear', 11, 5, 0, 'guard']],
  names: { horsearcher: '마우레타니아 창기병', archer: '로도스 투석병' },
  size: [7, 8], spots: [[2, 5], [2, 3], [3, 4], [3, 5], [3, 3], [1, 4], [2, 6]], choose: 'perozAspbed surenSasan papakHazaruft elephantMaster andiganNarseh ardashirAdiabene hamazasp kartir courtPhysician hormizdScribe vahunam karenPeroz',
  win: 'successianus valerianEmperor',
  turns: [
    [1, [], K(null, '발레리아누스 황제가 게르마니아와 판노니아, 시리아와 유대, 마우레타니아까지 온 로마에서 모은 칠만 명을 이끌고 우리에게 왔다.'), G('저들 사이에 병이 돈다고 한다. 서두르지 않아도 된다. 들판을 넓게 쓰고, 황제의 깃발에서 눈을 떼지 마라.')],
    [3, [come('horsearcher-1')], X('moorLancer', '저 무거운 말 옆구리를 찔러라. 우리 말에는 고삐도 없다!')],
    [5, [], X('valerianEmperor', '수케시아누스, 병든 자가 싸울 수 있는 자보다 많구나. 그래도 줄을 세워라.')],
    [8, [startle('rome'), weaken(0.84, 'valerianEmperor', 'successianus')], K(null, '카르하이와 에데사 너머에서 큰 싸움이 벌어졌고, 우리는 발레리아누스 황제를 우리 손으로 사로잡았다.')],
  ],
});

// 카파도키아의 카이사레아. 12세기의 조나라스가 전한다.
export const caesareaGate = fight('카이사레아의 데모스테네스', 'rome', `
  mmm....ccccmm
  mm.....c...cm
  m......c....c
  .......c....c
  .............
  .............
  .......c....c
  m......c....c
  mm.....c...cm
  mmm....ccccmm`, {
  me: [['shapur', 2, 4], ['papakHazaruft', 3, 5]],
  foe: [['demosthenesCaesarea', 10, 5, 5], ['tetrapylonGuard', 7, 5, 3, 'guard'], ['spear', 7, 4], ['infantry', 8, 4], ['infantry', 8, 5], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['cavalry', 9, 3], ['cavalry', 9, 6], ['spear', 9, 5], ['infantry', 11, 4]],
  size: [7, 8], spots: [[2, 5], [2, 3], [3, 4], [3, 3], [1, 4], [2, 6], [1, 5]], choose: 'hormizdArdashir perozAspbed surenSasan elephantMaster sapperMaster andiganNarseh kartir courtPhysician hormizdScribe vahunam karenPeroz bahramGilan',
  win: 'demosthenesCaesarea',
  turns: [
    [1, [], N(null, '카이사레아에는 사십만 명이 산다고 했다. 용감하고 슬기로운 데모스테네스가 성을 지켰다.'), G('황제가 없는 땅에서 혼자 버티는 자가 있구나. 저 사람은 죽이지 말고 데려오너라. 이야기를 나누어 보고 싶다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('demosthenesCaesarea', '벽이 높으면 벽으로, 벽이 무너지면 거리로 막는다. 이 도시는 값을 받고서야 넘어간다!')],
    [7, [startle('rome'), weaken(0.85, 'demosthenesCaesarea')], N(null, '붙잡힌 의사가 고문을 견디지 못하고 약한 곳을 일러 주었다. 밤에 페르시아 군사가 성안으로 쏟아졌다.')],
  ],
});

// 킬리키아의 바닷가. 로마의 발리스타(칼리스투스)가 배를 타고 와서 흩어진 페르시아군을 덮쳤다.
export const ciliciaShore = fight('바다에서 온 발리스타', 'rome', `
  mmff....f..mm
  mf..........m
  .............
  .....f.......
  .............
  .............
  ..........f..
  .............
  ssss.....ssss
  sssssssssssss`, {
  me: [['shapur', 5, 4], ['andiganNarseh', 6, 5]],
  foe: [['ballista', 11, 6, 4], ['valerianFleet', 1, 6, 3], ['infantry', 11, 7], ['infantry', 10, 5], ['infantry', 1, 7], ['spear', 2, 5], ['spear', 12, 5], ['archer', 12, 6], ['archer', 0, 6], ['cavalry', 12, 3], ['infantry', 1, 4]],
  size: [6, 8], spots: [[5, 3], [6, 4], [5, 5], [6, 3], [7, 4], [4, 4], [6, 6]], choose: 'perozAspbed surenSasan papakHazaruft elephantMaster karenPeroz kartir courtPhysician hormizdScribe vahunam bahramGilan sapperMaster',
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '로마 사람들은 흩어진 페르시아군이 두려움 없이 바닷가를 떠도는 것을 보고, 발리스타를 대장으로 세워 배에 올랐다.'), G('전리품에 취해 너무 넓게 퍼졌다. 내 잘못이다. 산길이 열릴 때까지 여기서 뭉쳐라.')],
    [3, [come('cavalry-1', 'spear-2')], X('ballista', '왕은 놓쳐도 좋다. 짐과 천막부터 빼앗아라. 왕의 식구들이 그 안에 있다!')],
    [6, [], X('valerianFleet', '배를 돌려 서쪽에도 군사를 내려라. 양쪽에서 조여라!')],
    [8, [weaken(0.9, 'ballista', 'valerianFleet')], N(null, '발리스타는 왕의 후궁들과 많은 재물을 빼앗아 세바스테로 돌아갔다.')],
  ],
});
