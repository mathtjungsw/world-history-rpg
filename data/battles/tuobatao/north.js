import { C, FRONTIER, FROST, G, H, I, PLATEAU, R, STEPPE, V, W, WINDS, X, come, fight, startle, weaken } from './kit.js';

// 424~430년. 운중의 포위에서 평량의 고원까지

// 424년 8월. 사흘 낮 이틀 밤을 달려온 열일곱 살 황제
export const yunzhong = fight('쉰 겹의 말', 'rouran', `
  .............
  ..f.......f..
  .............
  .............
  .............
  .............
  .............
  .............
  ..f.......f..
  .............
  .............`, {
  build: 'yurt', me: [['tuobatao', 6, 5], ['doudaitianTW', 6, 6]],
  foe: [['yuzhijinTW', 6, 1, 2], ['daetanTW', 10, 0, 1, 'guard'], ['cavalry', 3, 3], ['cavalry', 9, 3], ['cavalry', 2, 6], ['cavalry', 10, 6], ['horsearcher', 4, 1], ['horsearcher', 8, 1], ['horsearcher', 3, 9], ['horsearcher', 9, 9], ['cavalry', 6, 9]],
  size: [5, 6], spots: [[5, 5], [7, 5], [5, 6], [7, 6], [6, 4], [6, 7]], choose: FRONTIER,
  name: '유연', win: 'yuzhijinTW',
  turns: [
    [1, [], R(null, '대단의 기병이 황제를 쉰 겹 넘게 에워쌌다. 말머리가 서로 닿을 만큼 다가와 담처럼 늘어섰다. 병사들은 몹시 두려워했다.'), X('doudaitianTW', '폐하, 저쪽 말이 풀 씹는 소리까지 들립니다.'), G('우리 말도 씹게 해라. 겁먹은 쪽은 풀을 안 먹는다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], R(null, '황제의 얼굴빛은 그대로였다. 그것을 보고 병사들의 마음이 가라앉았다.'), X('daetanTW', '아비를 잃은 아이가 왔다고 들었는데, 저기 있는 건 누구냐?')],
    [5, [weaken(0.85, 'yuzhijinTW', 'cavalry-1', 'cavalry-2')], X('yuzhijinTW', '큰아버지, 제 부족이 앞을 맡겠습니다! 저 깃발까지 백 걸음도 안 됩니다!'), X('doudaitianTW', '앞에서 소리치는 자가 부대장입니다. 활이 닿습니다.')],
  ],
});

// 426년 11월 동짓날. 잔치하던 성
export const solstice = fight('동짓날의 손님', 'helian', `
  cccccccccccc.
  c..........c.
  c..........c.
  c..........c.
  cccccc.ccccc.
  .............
  .............
  ..f.......f..
  .............
  .............
  ......f......`, {
  me: [['tuobatao', 6, 9], ['doudaitianTW', 7, 9]],
  foe: [['helianchangTW', 6, 5, 2], ['spear', 6, 4, 0, 'guard'], ['cavalry', 4, 6], ['cavalry', 8, 6], ['infantry', 5, 5], ['infantry', 7, 5], ['archer', 3, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['horsearcher', 10, 6], ['cavalry', 2, 6]],
  size: [6, 8], spots: [[5, 9], [8, 9], [4, 9], [5, 10], [7, 10], [8, 10]], choose: FROST,
  name: '하나라', win: 'helianchangTW', theme: 'snow',
  turns: [
    [1, [], H(null, '동짓날이었다. 혁련창이 잔치를 벌이는데 위나라 군대가 갑자기 닥쳤다. 성안 위아래가 모두 놀랐다. 혁련창은 그제야 나와 싸웠다.'), X('helianchangTW', '잔칫상에 김이 오르는데 누가 왔다고?'), G('얼음길로 왔다. 자리 하나 더 놓아라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1')], X('doudaitianTW', '저쪽은 갑옷 끈도 못 맸습니다. 매기 전에 가시지요!')],
    [5, [weaken(0.86, 'helianchangTW', 'spear-1')], H(null, '황제가 달려가 치자 혁련창은 성으로 물러났다. 문을 미처 닫지 못해 병사들이 기세를 타고 서궁까지 들어가 문을 불태웠다.'), X('helianchangTW', '문을 닫아라! 아니, 나부터 들이고 닫아라!')],
  ],
});

// 427년 6월. 모래바람 속의 통만성
export const tongwan = fight('물러서는 북소리', 'helian', `
  cccccccccccccc
  c............c
  cccccc.ccccccc
  ..............
  ..............
  .f..........f.
  ..............
  ..............
  .....f..f.....
  ..............
  ..............
  ..............`, {
  me: [['tuobatao', 6, 9], ['tuobaqiTW', 7, 9]],
  foe: [['helianchangTW', 7, 3, 2, 'guard'], ['huliTW', 6, 4, 2], ['infantry', 5, 5], ['infantry', 8, 5], ['spear', 6, 5], ['spear', 7, 5], ['cavalry', 2, 4], ['cavalry', 11, 4], ['cavalry', 3, 5], ['archer', 4, 4], ['archer', 9, 4], ['horsearcher', 12, 3]],
  size: [7, 9], spots: [[5, 9], [8, 9], [4, 9], [9, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: WINDS,
  name: '하나라', win: 'huliTW helianchangTW', theme: 'sand',
  turns: [
    [1, [], H(null, '혁련창이 보병과 기병 삼만을 이끌고 성을 나왔다. 장손한 들이 피하자고 했다.'), H('tuobatao', '아니다. 멀리서 적을 찾아와 나오지 않을까 걱정했다. 나왔는데 피하면 저들은 기운이 오르고 우리는 꺾인다.'), G('물러나는 척해라. 저 줄이 길어질 때까지.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'infantry-1', 'infantry-2')], H(null, '혁련창은 위나라가 달아난다고 여겨 북을 치며 나왔다. 군대가 날개처럼 벌어진 채 오륙 리를 따라왔다.'), X('huliTW', '저 꼴을 봐라, 나물만 먹던 군대가 뛴다!')],
    [5, [startle('tuoba')], H(null, '바람이 일어 모래가 날렸다. 환관 조예가 오늘은 피하자고 하자 최호가 꾸짖었다. 황제는 기병을 좌우로 나누었다.'), X('tuobaqiTW', '눈에 모래가 들어가 폐하 등만 보고 갑니다. 그러니 앞만 보고 가십시오!')],
    [7, [weaken(0.84, 'huliTW', 'helianchangTW')], H(null, '황제가 말에서 떨어졌다. 적이 코앞까지 왔으나 다시 말에 뛰어올라 상서 곡려를 찔러 죽였다. 빗나간 화살이 손바닥에 박혔는데도 싸움을 멈추지 않았다.'), X('tuobaqiTW', '제 뒤에 계십시오! …아니, 벌써 앞에 계시네!')],
  ],
});

// 429년 5월. 안장 두 벌의 추격
export const lishui = fight('불탄 천막', 'rouran', `
  .............
  .f....f....f.
  .............
  .............
  rrrrrrrrrrrrr
  .............
  ..f.......f..
  .............
  .............
  .............
  .............`, {
  build: 'yurt', me: [['tuobatao', 6, 9], ['cuihaoTW', 6, 10]],
  foe: [['tarkhanTW', 6, 1, 2], ['elderTW', 9, 2, 1], ['cavalry', 4, 2], ['cavalry', 8, 2], ['horsearcher', 3, 3], ['horsearcher', 9, 3], ['horsearcher', 6, 3], ['cavalry', 2, 1], ['cavalry', 11, 2], ['archer', 5, 1], ['spear', 7, 2]],
  size: [6, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 10], [7, 10]], choose: STEPPE,
  name: '유연', win: 'tarkhanTW',
  turns: [
    [1, [], W(null, '황제는 사막 남쪽에서 짐을 버리고, 병사마다 말 두 필을 끌게 해 율수에 이르렀다. 유연은 크게 놀라 천막을 불태우고 서쪽으로 달아났다.'), X('cuihaoTW', '저는 붓보다 무거운 걸 들고 이렇게 멀리 온 적이 없습니다.'), G('붓은 버리지 마라. 하늘을 읽던 사람들에게 답장을 써야 한다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1', 'horsearcher-2')], X('tarkhanTW', '가한께서 떠나실 때까지만 막는다! 젖먹이와 양부터 강을 건너보내라!')],
    [6, [weaken(0.85, 'tarkhanTW', 'elderTW')], X('elderTW', '남쪽 사람은 여름에 사막을 안 건넌다더니… 저건 남쪽 사람이 아니구나.')],
  ],
});

// 430년 11월. 물이 없는 네모꼴 진
export const chungu = fight('목마른 고원', 'helian', `
  mm.........mm
  m...........m
  ....f...f....
  .............
  .............
  .............
  m...........m
  mm...mmm...mm
  .............
  .............
  rrrrrrrrrrrrr`, {
  me: [['tuobatao', 6, 9], ['qiujuanTW', 5, 9]],
  foe: [['heliandingTW', 6, 3, 3, 'guard'], ['wushibaTW', 8, 4, 1], ['spear', 5, 5, 0, 'hold'], ['spear', 7, 5, 0, 'hold'], ['spear', 4, 4, 0, 'hold'], ['infantry', 5, 2], ['infantry', 7, 2], ['archer', 6, 4, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['cavalry', 3, 3], ['cavalry', 9, 3], ['horsearcher', 7, 1]],
  size: [6, 8], spots: [[7, 9], [4, 9], [8, 9], [3, 9], [9, 9], [6, 8]], choose: PLATEAU,
  name: '하나라', win: 'heliandingTW wushibaTW',
  turns: [
    [1, [], H(null, '혁련정이 평량을 구하러 왔다가 고원 위에 네모꼴로 진을 치고 버텼다. 황제는 사방을 에워싸고 물과 풀을 끊었다.'), X('qiujuanTW', '올라가서 칠까요?'), G('강을 우리가 깔고 앉았다. 내려오게 두어라.')],
    [3, [weaken(0.9, 'spear-1', 'spear-2', 'spear-3', 'infantry-1', 'infantry-2')], X('heliandingTW', '말에게 먼저 먹여라. …그것도 없나?')],
    [5, [come('spear-1', 'spear-2', 'spear-3', 'infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2', 'wushibaTW')], H(null, '혁련정은 물을 얻지 못하자 군대를 이끌고 고원에서 내려왔다. 황제가 무위장군 구권에게 치게 했다.'), X('qiujuanTW', '옵니다! 칼보다 강을 먼저 봅니다!')],
    [7, [weaken(0.84, 'heliandingTW'), startle('helian')], X('heliandingTW', '음산을 다시 보겠다고 했다! 이런 언덕에서 끝나지 않는다!')],
  ],
});
