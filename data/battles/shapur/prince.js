import { G, K, R, T, X, come, fight, startle, weaken } from './kit.js';

// 왕자 때의 호르미즈다간부터 즉위 첫해의 원정까지. 비문은 이 싸움들을 적지 않는다.
// 호르미즈다간과 하트라는 9~10세기의 타바리가 전하고, 첫해의 원정은 진짜인지를 두고 학자들의 말이 갈리는 『아르벨라 연대기』에 나온다.

// 224년. 타바리는 샤푸르가 아버지를 지키려고 앞에 나섰고, 아르타바누스의 서기 다드분다드를 제 손으로 죽였다고 적는다.
export const hormozdgan = fight('호르미즈다간 들판', 'parthia', `
  mm.........mm
  m....f......m
  ........f....
  r............
  rr...........
  r............
  ....f........
  .........f...
  m...........m
  mm.........mm`, {
  me: [['shapur', 3, 4], ['ardashirKing', 1, 3]],
  foe: [['artabanus', 11, 4, 4], ['dadbundad', 10, 5, 2], ['cavalry', 9, 3], ['cavalry', 9, 6], ['horsearcher', 8, 2], ['horsearcher', 8, 7], ['spear', 9, 4], ['infantry', 9, 5], ['archer', 11, 6, 0, 'guard']],
  names: { cavalry: '파르티아 철갑기병' },
  size: [5, 6], spots: [[2, 3], [2, 5], [3, 5], [2, 2], [3, 3]], choose: 'abursam rakhshSpahbed karenPeroz surenSasan courtPhysician papakHazaruft',
  win: 'dadbundad artabanus',
  turns: [
    [1, [], T(null, '아르다시르는 약속한 날보다 먼저 들판에 이르러, 진영 둘레에 도랑을 파고 샘을 차지했다.'), G('물은 우리 쪽에 있다. 아버지께서 나서시기 전에 내가 먼저 막겠다. 저들의 갑옷 입은 말이 지칠 때까지 버티다가 쳐라.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('artabanus', '네 할아버지는 불을 지키던 사람이다. 그 손자가 왕 중의 왕에게 창을 겨누느냐?')],
    [5, [], X('ardashirKing', '샤푸르, 등을 보이지 마라. 오늘 물러서면 우리에게는 돌아갈 고향이 없다!')],
    [7, [startle('parthia'), weaken(0.86, 'artabanus')], T(null, '샤푸르는 아르타바누스의 서기 다드분다드를 제 손으로 쓰러뜨렸다.')],
  ],
});

// 240년쯤. 로마의 트라야누스와 세베루스도 빼앗지 못한 사막의 둥근 도시다.
export const hatraWalls = fight('사막의 둥근 성벽', 'hatra', `
  .....f..ccccm
  .......ccc.cc
  ......cc....c
  ......c.....c
  ............c
  ............c
  ......c.....c
  ......cc....c
  .......ccc.cc
  .....f..ccccm`, {
  theme: 'sand',
  me: [['shapur', 2, 4], ['rakhshSpahbed', 3, 5]],
  foe: [['sanatruq', 10, 4, 4, 'hold'], ['hatraBowman', 7, 2, 2, 'guard'], ['spear', 7, 4], ['spear', 7, 5], ['archer', 7, 7, 0, 'guard'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['horsearcher', 8, 3], ['horsearcher', 8, 6], ['cavalry', 9, 5]],
  size: [5, 7], spots: [[2, 5], [2, 3], [3, 4], [2, 6], [3, 3], [1, 4]], choose: 'abursam karenPeroz surenSasan papakHazaruft courtPhysician vahunam andiganNarseh',
  win: 'sanatruq',
  turns: [
    [1, [], T(null, '티그리스와 유프라테스 사이, 티크리트 맞은편에 하트라라는 도시가 있었다. 그 왕의 힘은 시리아에까지 미쳤다.'), G('이 성은 물이 없는 땅으로 자기를 지킨다. 성 밖에 오래 서 있을수록 우리가 진다. 문을 빼앗을 때까지 멈추지 마라.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('hatraBowman', '로마 황제 둘이 이 벽 앞에서 돌아갔다. 셋째 손님도 배웅해 드려라!')],
    [6, [], X('sanatruq', '태양의 신이 이 도시의 주인이시다. 나는 신의 문을 지킬 뿐이다.')],
    [8, [startle('hatra'), weaken(0.85, 'sanatruq')], T(null, '두 해, 어떤 이는 네 해라고 하는 포위 끝에 하트라의 문이 열렸다.')],
  ],
});

// 즉위 첫해. 『아르벨라 연대기』는 새 왕이 화라즘과 산의 메디아 사람들을 치고, 이어 길란과 다일람, 히르카니아를 눌렀다고 적는다.
export const gilanMountains = fight('안개 낀 길란의 산', 'media', `
  mmff...ffmmmm
  mff.....ffmmm
  ff...f...ffmm
  f.........ffm
  ....f........
  .........f...
  f.........ffm
  ff...f...ffmm
  mff.....ffmmm
  mmff...ffmmmm`, {
  me: [['shapur', 1, 4], ['karenPeroz', 2, 5]],
  foe: [['gilanChief', 11, 4, 4, 'hold'], ['daylamSpear', 9, 5, 3], ['spear', 8, 3], ['spear', 8, 6], ['infantry', 7, 4], ['infantry', 9, 3], ['archer', 9, 2, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 10, 5]],
  names: { spear: '다일람 창병' },
  size: [5, 7], spots: [[1, 5], [2, 4], [2, 3], [2, 6], [3, 4], [3, 5]], choose: 'bahramGilan papakHazaruft surenSasan courtPhysician andiganNarseh vahunam perozAspbed',
  win: 'gilanChief daylamSpear',
  turns: [
    [1, [], R(null, '새 왕은 다스린 첫해에 산의 메디아 사람들과 거센 싸움을 벌였다.'), G('바다에서 안개가 올라온다. 말은 숲에서 느리니 골짜기 가운데로만 다녀라. 짧은 투창을 던지고 물러나는 자들을 쫓지 마라.')],
    [3, [come('infantry-1', 'spear-1')], X('gilanChief', '평지의 왕은 산에 이름을 새길 수 없다. 돌아가서 네 궁전이나 지켜라!')],
    [6, [startle('media'), weaken(0.86, 'gilanChief', 'daylamSpear')], R(null, '왕은 카스피 바다 가까운 산에 사는 길란과 다일람, 히르카니아 사람들을 눌렀다.')],
  ],
});

export const khwarazmPlain = fight('화라즘의 바람', 'saka', `
  .........f....
  ....f.........
  ..............
  .......f......
  ..............
  ..............
  ....f.........
  ..........f...
  ..............
  .f............`, {
  theme: 'sand',
  me: [['shapur', 2, 4], ['perozAspbed', 3, 5]],
  foe: [['khwarazmKing', 12, 4, 4], ['steppeCaptain', 10, 2, 3], ['horsearcher', 9, 3], ['horsearcher', 9, 6], ['horsearcher', 10, 7], ['cavalry', 8, 4], ['cavalry', 8, 5], ['archer', 11, 5, 0, 'guard'], ['cavalry', 11, 3], ['horsearcher', 8, 1]],
  size: [6, 7], spots: [[2, 5], [2, 3], [3, 4], [2, 6], [3, 3], [1, 4]], choose: 'surenSasan karenPeroz andiganNarseh papakHazaruft courtPhysician vahunam bahramGilan narsehSaka',
  win: 'khwarazmKing',
  turns: [
    [1, [], R(null, '왕은 화라즘 사람들과 싸워 그들을 이겼다.'), G('저들은 달아나면서 뒤로 활을 쏜다. 파르티아에게서 배운 우리 눈에는 낯설지 않지. 한쪽으로 몰아 달아날 들판을 좁혀라.')],
    [3, [come('horsearcher-3', 'horsearcher-4')], X('steppeCaptain', '무거운 갑옷부터 지치게 해라. 물은 우리만 아는 곳에 있다.')],
    [6, [startle('saka'), weaken(0.86, 'khwarazmKing')], X(null, '모래바람이 가라앉자, 갈라졌던 두 갈래의 페르시아 기병이 들판 끝에서 만났다.')],
  ],
});
