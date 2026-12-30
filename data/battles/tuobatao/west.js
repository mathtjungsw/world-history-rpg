import { C, DESERT, EAST, G, I, PATROL, R, RIVER, V, W, WEST, X, come, fight, startle, weaken } from './kit.js';

// 432~446년. 화룡의 참호에서 분수 물굽이까지

// 432년 8월. 화룡성을 두른 참호
export const helong = fight('삼만 명의 참호', 'yan', `
  .cccccccccccc.
  .c..........c.
  .c..........c.
  .c..........c.
  .cccccc.ccccc.
  ..............
  ..............
  ccc..cccc..ccc
  ..............
  ..............
  ..............`, {
  me: [['tuobatao', 6, 9], ['tuobaqiTW', 7, 9]],
  foe: [['sallyTW', 7, 5, 3], ['spear', 7, 4, 0, 'guard'], ['cavalry', 5, 5], ['cavalry', 9, 5], ['infantry', 6, 5], ['infantry', 8, 5], ['cavalry', 4, 6], ['cavalry', 10, 6], ['spear', 7, 6], ['archer', 4, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['horsearcher', 11, 6]],
  size: [7, 9], spots: [[3, 8], [4, 8], [5, 8], [8, 8], [9, 8], [10, 8], [5, 9], [8, 9]], choose: EAST,
  name: '북연', win: { hold: 8 },
  turns: [
    [1, [], W(null, '열 고을이 넘게 항복해 왔다. 황제는 그 백성 삼만 명을 보내 화룡성을 두르는 참호를 파게 했다. 8월, 성에서 수만 명이 나와 싸움을 걸었다.'), X('sallyTW', '저 도랑이 이어지면 우리는 우물 안 개구리다! 메워라!'), G('도랑은 여덟 고비만 지키면 이어진다. 삽 든 사람 앞을 막아라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4', 'infantry-1', 'infantry-2')], X('tuobaqiTW', '삽질하던 사람들이 뒤로 뜁니다. 저도 뒤로 뛰고 싶은 걸 참고 있습니다!')],
    [6, [weaken(0.86, 'sallyTW', 'cavalry-1', 'infantry-1')], W(null, '창려공 탁발구와 하간공 탁발제가 나온 군대를 쳐서 깨뜨렸다.'), X('sallyTW', '성문까지 가자! 풍씨의 성은 아직 서 있다!')],
  ],
});

// 432년 8월 기묘일부터 사흘. 고소의 산채
export const hugu = fight('만 집이 올라간 산', 'yan', `
  mmmcccccccmmm
  mmc.......cmm
  mc.........cm
  mc.........cm
  mcccccccc.ccm
  mm.........mm
  mmmf......mmm
  mmff.....fmmm
  mm.........mm
  m...........m
  .............`, {
  build: 'stockade', me: [['tuobatao', 6, 9], ['tuobaqiTW', 7, 9]],
  foe: [['gaoshaoTW', 6, 2, 3, 'guard'], ['spear', 9, 4, 0, 'guard'], ['spear', 8, 5], ['infantry', 9, 5], ['infantry', 7, 2], ['archer', 4, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['archer', 5, 1, 0, 'hold'], ['spear', 4, 6], ['cavalry', 6, 6]],
  size: [6, 8], spots: [[5, 9], [8, 9], [4, 9], [5, 10], [6, 10], [7, 10]], choose: EAST,
  name: '북연', names: { infantry: '산채의 보병', spear: '산채의 창병', archer: '산채의 활잡이', cavalry: '고소의 기병' }, win: 'gaoshaoTW',
  turns: [
    [1, [], W(null, '북연의 상서 고소가 만여 집을 이끌고 강호고라는 산채에 들어가 버텼다. 기묘일에 황제가 몸소 치러 갔다.'), X('gaoshaoTW', '성은 임금이 지키고, 백성은 내가 지킨다. 내려가지 않는다!'), G('고소만 나오면 된다. 부엌 연기 나는 쪽은 건드리지 마라.')],
    [3, [come('spear-2', 'infantry-1', 'spear-3', 'cavalry-1')], X('tuobaqiTW', '위에서 솥뚜껑까지 던집니다. 살림을 통째로 들고 올라왔나 봅니다!')],
    [6, [weaken(0.85, 'gaoshaoTW', 'spear-1')], W(null, '사흘째인 신사일, 산채가 무너지고 고소가 베였다.')],
  ],
});

// 434년 7월. 얕본 산
export const bailong = fight('수십 기로 오른 산', 'tribe', `
  mmmmmmmmmmmmm
  m..f......f.m
  m...........m
  mm...ff....mm
  mmm.......mmm
  mmmm.....mmmm
  mmm..f....mmm
  mm.........mm
  mm..f...f..mm
  m...........m
  .............`, {
  me: [['tuobatao', 6, 2], ['chenjianTW', 5, 2]],
  foe: [['bailongTW', 10, 2, 2], ['chiefTW', 6, 6, 1], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 4, 4], ['infantry', 8, 4], ['archer', 3, 3], ['archer', 9, 3], ['infantry', 6, 8], ['spear', 3, 8], ['archer', 9, 8], ['cavalry', 9, 7]],
  size: [5, 6], spots: [[7, 2], [6, 3], [5, 1], [6, 1], [7, 1], [7, 3]], choose: PATROL,
  name: '산호', win: { reach: [[4, 10], [5, 10], [6, 10], [7, 10], [8, 10]], to: '산 아래의 본대' },
  turns: [
    [1, [], V('진건전')(null, '황제는 백룡을 가볍게 여겨 날마다 수십 기만 데리고 산에 올라 진지를 살폈다. 백룡이 장사들을 열 곳 넘게 숨겨 두었다가 덮쳤다.'), X('chenjianTW', '폐하, 숲이 일어섭니다!'), G('나무가 아니었군. …내 잘못이다. 내려가자.')],
    [2, [weaken(0.8, 'tuobatao')], V('진건전')(null, '황제가 말에서 떨어져 거의 잡힐 뻔했다. 진건이 몸으로 막으며 큰 소리로 싸웠다.'), X('chenjianTW', '제 등은 넓습니다! 뒤에 계십시오!')],
    [5, [come('infantry-3', 'spear-3', 'archer-3', 'cavalry-1')], X('bailongTW', '저 사람이 황제다! 옷이 저렇게 낡았는데 황제라고? 아무튼 잡아라!')],
  ],
});

// 439년 8~9월. 풀이 무성한 고장성
export const guzang = fight('풀이 있는 성', 'juqu', `
  .ccccccccccc.
  .c.........c.
  .c.........c.
  .c.........c.
  .ccccc.ccccc.
  .............
  rr.........rr
  .rrr.....rrr.
  ...rrrbrrr...
  .............
  ..f.......f..
  .............`, {
  me: [['tuobatao', 6, 10], ['yuanheTW', 5, 10]],
  foe: [['mujianTW', 6, 1, 2, 'guard'], ['donglaiTW', 6, 5, 2], ['spear', 6, 4, 0, 'guard'], ['infantry', 4, 5], ['infantry', 8, 5], ['cavalry', 3, 5], ['cavalry', 9, 5], ['archer', 3, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['spear', 5, 2], ['horsearcher', 10, 5]],
  size: [6, 8], spots: [[7, 10], [4, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: WEST,
  name: '북량', win: 'donglaiTW mujianTW',
  turns: [
    [1, [], W(null, '저거목건은 아우 동래에게 만여 명을 주어 성 남쪽에서 막게 했다. 황제가 고장에 이르러 군대를 나누어 성을 에워쌌다.'), X('yuanheTW', '성 밖의 네 부족은 제 할아버지를 섬기던 이들입니다. 제가 가서 말하겠습니다.'), G('가라. 말로 되는 곳에는 말을 보내지 않겠다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2', 'donglaiTW')], X('donglaiTW', '유연이 북쪽에서 온다고 했다. 며칠만 버티면 저들이 집 걱정을 한다!')],
    [6, [weaken(0.84, 'mujianTW', 'spear-1'), startle('juqu')], W(null, '저거목건의 조카 조가 성을 넘어 항복했고, 조카 만년도 군대를 이끌고 나왔다.'), X('mujianTW', '성 밖의 풀이라도 태워 둘 것을 그랬다.')],
  ],
});

// 443년 9월. 먼지를 쫓아 알근하까지
export const egen = fight('늦은 추격', 'rouran', `
  .............
  ..f.......f..
  .............
  .............
  rrrrrrrrrrrrr
  .............
  .............
  .f.........f.
  .............
  .............
  .............`, {
  build: 'yurt', me: [['tuobatao', 6, 9], ['huangTW', 7, 9]],
  foe: [['rearTW', 6, 1, 3], ['elderTW', 3, 2, 2], ['cavalry', 5, 2], ['cavalry', 7, 2], ['cavalry', 10, 2], ['horsearcher', 4, 3], ['horsearcher', 8, 3], ['horsearcher', 2, 3], ['horsearcher', 11, 3], ['archer', 6, 0], ['spear', 6, 3]],
  size: [6, 8], spots: [[5, 9], [8, 9], [4, 9], [5, 10], [6, 10], [7, 10]], choose: DESERT,
  name: '유연', win: 'rearTW',
  turns: [
    [1, [], I('위서 공종기와 유연전', null, '공종기는 녹혼곡에서 머뭇거리는 사이 유연이 멀리 갔다고 적었다. 유연전은 황제가 알근하까지 뒤쫓아 깨뜨렸다고 적었다. 이 싸움은 유연전을 따른다.'), X('huangTW', '발자국이 마른 지 이틀입니다, 아버지.'), G('…안다. 네 말을 들을 걸 그랬다. 그래도 간다.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], X('rearTW', '안 쫓아온다더니 왔구나! 가한은 벌써 사흘 길 앞이시다!')],
    [6, [weaken(0.85, 'rearTW', 'elderTW')], X('huangTW', '저 뒤에는 짐수레와 노인들뿐입니다. 이쯤에서 멈추시지요.')],
  ],
});

// 446년 1월 경오일. 북풍이 부는 분수 물굽이
export const fenqu = fight('바람이 등을 밀 때', 'tribe', `
  .............
  .............
  ..f.......f..
  .............
  .............
  .ccccc.ccccc.
  .c.........c.
  .c.........c.
  .c.........c.
  .ccccccccccc.
  ssssssssssssr
  ssssssssssssr`, {
  build: 'stockade', me: [['tuobatao', 6, 1], ['cuihaoTW', 7, 1]],
  foe: [['xueyongzongTW', 6, 8, 3, 'guard'], ['spear', 6, 5, 0, 'guard'], ['cavalry', 4, 4], ['cavalry', 8, 4], ['cavalry', 10, 4], ['infantry', 5, 4], ['infantry', 7, 4], ['archer', 3, 6, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['spear', 5, 7], ['spear', 7, 7], ['infantry', 2, 4]],
  size: [6, 8], spots: [[5, 1], [8, 1], [4, 1], [5, 0], [6, 0], [7, 0]], choose: RIVER,
  name: '설영종의 군대', names: { infantry: '하동의 보병', spear: '하동의 창병', archer: '하동의 활잡이', cavalry: '훔친 군마를 탄 기병' }, win: 'xueyongzongTW',
  turns: [
    [1, [], V('최호전')(null, '최호가 말했다. “영종은 폐하께서 몸소 오신 줄 모릅니다. 북풍이 세차니 급히 치면 순식간에 깨집니다.”'), X('cuihaoTW', '바람은 오래 기다려 주지 않습니다. 저도 이제 무릎이 시리고요.'), G('늙었다고 엄살은. 북을 쳐라!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'infantry-1', 'infantry-2')], X('xueyongzongTW', '관청 말 수천 필이 다 내 것이다! 황제 말이라도 두렵지 않다!')],
    [6, [weaken(0.84, 'xueyongzongTW', 'spear-1')], W(null, '설영종이 나와 싸우다 크게 졌다. 군대가 밀어붙이자 그의 무리가 무너졌다.')],
  ],
});
