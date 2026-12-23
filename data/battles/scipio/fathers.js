import { saguntumSiege } from '../hannibal/young.js';
import { ELDER, G, L, P, X, come, fight, mirror, startle, weaken } from './kit.js';

// 기원전 218년부터 211년까지. 아버지와 삼촌이 에스파냐에서 싸운 여덟 해. 리비우스 21권부터 26권까지를 따른다.
const LOCAL = { infantry: '에스파냐 보병', archer: '돌팔매꾼' };

// 기원전 218년 가을. 키사(리비우스는 스키시스라고 적었다).
export const cissa = fight('키사의 첫 승리', 'carthage', `
  .f......f...
  .......mm..f
  ..f.....m...
  ..........cc
  .f.......c.c
  .........c.c
  ..f.......cc
  ........m...
  .f.....mm..f
  ....f.......`, {
  me: [['gnaeusScipio', 2, 4], ['marciusL', 2, 5]],
  foe: [['hannoCissa', 10, 4, 4, 'hold'], ['indibilis', 8, 5, 3], ['infantry', 6, 3], ['infantry', 6, 6], ['archer', 8, 3], ['archer', 9, 6, 0, 'hold'], ['spear', 7, 5], ['infantry', 10, 5, 0, 'hold']],
  names: LOCAL,
  size: [4, 5], spots: [[2, 3], [2, 6], [1, 4]], choose: ELDER,
  win: 'hannoCissa',
  turns: [
    [1, [], L(21)(null, '집정관은 이탈리아로 돌아가면서 군대 대부분을 형 그나이우스에게 맡겨 에스파냐로 보냈다. 그나이우스는 엠포리아이에 내려 이베루스강까지 바닷가를 하나씩 벗으로 만들었다.'),
      G('gnaeusScipio')('한노와 하스드루발을 한꺼번에 만나면 어렵다. 한노 하나만 있을 때 끝낸다.')],
    [4, [come('infantry-3', 'archer-2')], P(3)(null, '카르타고의 한노는 에스파냐 왕 인디빌리스와 함께 키사 앞에서 맞섰다.')],
    [7, [weaken(0.88, 'infantry-1', 'infantry-2', 'spear-1')], L(21)(null, '싸움은 어렵지 않았다. 진영에는 한니발의 군대가 피레네를 넘으며 두고 간 값진 짐이 가득했다. 한노와 인디빌리스는 사로잡혔다.')],
  ],
});

// 같은 해 겨울. 눈 속의 아우세타니 포위. 밤에 도우러 오던 라케타니 사람들을 덮쳤다.
export const ausetani = fight('넉 자나 쌓인 눈', 'tribe', `
  ff....f....ff
  f...........f
  ....ccc......
  ....c.c...f..
  ....c.c......
  ....ccc......
  ..f.......f..
  .............
  f.....f.....f
  ff.........ff`, {
  me: [['gnaeusScipio', 3, 7], ['trebellius', 4, 7]],
  foe: [['amusicus', 11, 4, 4, 'hold'], ['infantry', 9, 3], ['infantry', 9, 5], ['infantry', 10, 7], ['archer', 10, 2], ['archer', 11, 6], ['infantry', 5, 3, 0, 'hold'], ['archer', 5, 4, 0, 'hold']],
  name: '아우세타니족', names: { infantry: '라케타니 전사', archer: '아우세타니 투창병' },
  theme: 'snow',
  size: [4, 5], spots: [[5, 7], [3, 6], [6, 7]], choose: ELDER,
  win: 'amusicus',
  turns: [
    [1, [], L(21)(null, '하스드루발의 꾐에 넘어간 아우세타니 사람들의 성을 에워쌌다. 이웃 라케타니 사람들이 밤에 도우러 오자, 그나이우스는 성 가까이에서 숨어 기다렸다.'),
      G('gnaeusScipio')('눈 때문에 발소리가 안 들린다. 저쪽도 우리도 마찬가지야. 먼저 본 쪽이 이긴다.')],
    [3, [come('infantry-4', 'archer-3')]],
    [6, [startle('tribe')], L(21)(null, '포위는 서른 날. 눈이 넉 자 아래로 내려간 날이 드물었다. 그 눈이 로마군의 가리개를 덮어, 적이 던진 불을 꺼 주었다.')],
  ],
});

// 기원전 217년 여름. 이베루스강 어귀의 해전.
export const ebroMouth = fight('강어귀의 배 마흔 척', 'carthage', `
  ssssssssss....
  sssssssssss...
  sssssssssss.f.
  ssssssssssss..
  sssssssssssss.
  ssssssssssss..
  sssssssssss.f.
  sssssssssss...
  ssssssssss....`, {
  me: [['gnaeusScipio', 2, 4], ['massiliaCaptain', 2, 3]],
  foe: [['himilcoFleet', 10, 4, 4, 'hold'], ['trireme', 7, 3], ['trireme', 7, 5], ['trireme', 8, 1], ['trireme', 8, 7], ['quinquereme', 9, 3, 0, 'hold'], ['quinquereme', 9, 5, 0, 'hold']],
  sea: true, ship: 'trireme',
  size: [4, 5], spots: [[2, 5], [1, 4], [2, 2]], choose: 'marciusL fonteius trebellius digitius archagathos',
  win: 'himilcoFleet',
  turns: [
    [1, [], L(22)(null, '하스드루발의 함대 마흔 척이 이베루스강 어귀에 닻을 내리고 있었다. 그나이우스는 서른다섯 척으로 갔다. 마실리아의 배 두 척이 먼저 보고 와서 알렸다.'),
      G('massiliaCaptain')('저쪽 뱃사람은 지금 뭍에서 낮잠을 자고 있습니다. 노를 멈추지 마십시오!')],
    [3, [come('quinquereme-1', 'quinquereme-2')], L(22)(null, '망루에서 먼저 신호가 올랐다. 말 탄 사람들이 바닷가를 달리며 배에 오르라고 외쳤다. 닻줄을 푸는 배와 끊는 배가 서로 엉켰다.')],
    [6, [startle('carthage')], L(22)(null, '카르타고 배는 앞다투어 뭍으로 올라앉았다. 로마군은 물가에 늘어선 적군이 보는 앞에서 스물다섯 척을 끌고 나왔다.')],
  ],
});

// 같은 여름. 호노스카와 롱군티카, 에부수스까지 바닷가를 훑었다.
export const oakumCoast = fight('롱군티카의 밧줄 창고', 'carthage', `
  sss....f...mm
  ssss......mmm
  ssss..f..ccm.
  sss.....c.c..
  ssss....c.cc.
  sss.....c.c..
  ssss..f..cc..
  sssss.......f
  sssss...f....`, {
  me: [['gnaeusScipio', 5, 4], ['digitius', 4, 5]],
  foe: [['coastCaptain', 9, 4, 4, 'hold'], ['infantry', 7, 2], ['infantry', 7, 6], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 7, 4], ['cavalry', 11, 7, 0, 'hold']],
  names: LOCAL,
  size: [4, 5], spots: [[4, 3], [5, 5], [5, 3]], choose: ELDER,
  win: 'coastCaptain', bonus: 8,
  turns: [
    [1, [], L(22)(null, '바다의 주인이 된 로마 함대는 호노스카를 빼앗고 새 카르타고의 성문 앞까지 불을 놓은 뒤, 롱군티카로 갔다. 하스드루발이 배에 쓸 밧줄감을 산더미처럼 쌓아 둔 곳이었다.'),
      G('digitius')('가져갈 만큼만 싣고 나머지는 태우랍니다. 뱃사람이 제일 싫어하는 명령이지요.')],
    [4, [come('cavalry-1')], L(22)(null, '에부수스섬에서는 이틀을 애쓰고도 도시를 얻지 못했다. 그래도 전리품은 뭍에서 얻은 것보다 많았고, 발레아레스섬 사람들이 화친을 청하러 왔다.')],
  ],
});

// 기원전 215년. 데르토사 곁 이베라. 하스드루발이 이탈리아로 가는 길을 막은 싸움.
export const ibera = fight('이베라의 두 싸움', 'carthage', `
  rrr....f.......
  ..rrr..........
  f...rr....f....
  .....r.........
  ...............
  ...............
  ..f.........f..
  ...............
  .f.....f.......
  ...........f...
  .....f.......ff`, {
  me: [['scipioElder', 2, 5], ['gnaeusScipio', 2, 6]],
  foe: [['hasdrubalBarca', 12, 5, 5, 'hold'], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 9, 3], ['infantry', 9, 8, 0, undefined, '아프리카 보병'], ['horsearcher', 10, 2], ['cavalry', 10, 9], ['elephant', 11, 4, 0, 'hold'], ['elephant', 11, 7, 0, 'hold']],
  names: { infantry: '에스파냐 보병', spear: '카르타고 창병' },
  size: [5, 6], spots: [[2, 4], [2, 7], [1, 5], [1, 6]], choose: ELDER,
  win: 'hasdrubalBarca',
  turns: [
    [1, [], L(23)(null, '칸나이의 이듬해, 카르타고는 하스드루발에게 이탈리아로 가라고 했다. 형 한니발과 만나면 로마는 끝이었다. 다시 만난 스키피오 형제가 이베루스강을 건너 그 앞을 막았다.'),
      G('scipioElder')('우리 군사는 이탈리아를 지키는 마음으로 여기 서 있다. 저쪽 에스파냐 사람들은 이탈리아에 끌려가고 싶지 않지. 가운데를 밀면 무너진다.')],
    [3, [weaken(0.85, 'infantry-1', 'infantry-2')], L(23)(null, '창을 다 던지기도 전에 적의 가운데가 물러섰다. 로마군은 양쪽 날개에 끼였지만, 한데 모여 두 쪽을 따로따로 밀어냈다.')],
    [5, [come('elephant-1', 'elephant-2')]],
    [8, [startle('carthage')], L(23)(null, '누미디아 기병이 코끼리를 몰고 달아났다. 하스드루발은 끝까지 남았다가 몇 사람과 빠져나갔다. 이탈리아로 가는 길이 막혔다.')],
  ],
});

// 기원전 215년. 세 진영에 에워싸인 일리투르기.
export const iliturgiCamps = fight('세 진영 사이의 곡식', 'carthage', `
  ..f.....f....
  ......cc.....
  .....c..c....
  .....c..c..f.
  ......cc.....
  .............
  .f.........f.
  .............
  ...f....f....
  ..........f..`, {
  me: [['scipioElder', 2, 6], ['gnaeusScipio', 2, 5]],
  foe: [['hasdrubalBarca', 11, 7, 4, 'hold'], ['mago', 11, 2, 3, 'hold'], ['hamilcarBomilcar', 6, 7, 3], ['infantry', 5, 5], ['infantry', 7, 6], ['spear', 9, 6], ['elephant', 10, 5], ['cavalry', 9, 1, 0, 'hold'], ['archer', 9, 8]],
  size: [5, 6], spots: [[1, 6], [1, 5], [2, 7], [2, 4]], choose: ELDER,
  win: 'hasdrubalBarca hamilcarBomilcar',
  turns: [
    [1, [], L(23)(null, '로마 편이 된 일리투르기를 카르타고의 세 군대가 에워쌌다. 스키피오 형제는 세 진영 사이를 뚫고 들어가 굶주린 도시에 곡식을 넣었다.'),
      G('gnaeusScipio')('성 안 사람들에게 우리가 어떻게 싸우는지 보여 주자. 가장 큰 진영부터다.')],
    [4, [come('mago', 'cavalry-1')], L(23)(null, '다른 두 장군도 군사를 이끌고 달려왔다. 적은 육만, 로마군은 만 육천쯤이었다.')],
    [7, [startle('carthage')], L(23)(null, '그날 로마군은 세 진영을 모두 빼앗았다.')],
  ],
});

// 이어진 인티빌리의 싸움.
export const intibili = fight('인티빌리의 두 번째 싸움', 'carthage', `
  f....mm....ff
  ....mm......f
  .f.......f...
  .............
  ...f.....ccc.
  .........c.c.
  .f.......ccc.
  .............
  ..mm....f....
  .mmm.......ff`, {
  me: [['gnaeusScipio', 2, 4], ['fonteius', 2, 5]],
  foe: [['hamilcarBomilcar', 10, 5, 4, 'hold'], ['mago', 8, 3, 3], ['infantry', 7, 4], ['infantry', 7, 6], ['archer', 9, 4, 0, 'guard'], ['elephant', 8, 7], ['elephant', 8, 2], ['cavalry', 11, 7, 0, 'hold']],
  names: { infantry: '새로 뽑은 보병' },
  size: [5, 6], spots: [[2, 3], [2, 6], [1, 4], [1, 5]], choose: 'scipioElder marciusL trebellius digitius massiliaCaptain abilyx archagathos',
  win: 'hamilcarBomilcar',
  turns: [
    [1, [], L(23)(null, '진 군대는 물러나 인티빌리를 에워쌌다. 전쟁과 전리품을 좋아하는 땅이라 새 군사는 얼마든지 모였다.'),
      G('fonteius')('어제 이긴 상대라고 얕보지 마시오. 얼굴이 다 바뀌었소.')],
    [5, [come('cavalry-1')]],
    [7, [weaken(0.86, 'elephant-1', 'elephant-2')], L(23)(null, '두 번째 싸움도 첫 번째처럼 끝났다. 에스파냐의 거의 모든 사람이 로마 편으로 돌아섰다.')],
  ],
});

// 기원전 214년. 승리의 언덕 곁에서 에워싸인 푸블리우스.
export const victoryHill = fight('언덕에 갇힌 집정관', 'carthage', `
  f.....f....rr
  .........rrr.
  ..f....rrr...
  .....m.r.....
  ....m..mr....
  ....m...rr...
  .....mm..rr..
  ..f.......rr.
  ...........rr
  f....f......r`, {
  me: [['scipioElder', 5, 4], ['digitius', 6, 4]],
  foe: [['hasdrubalGisgo', 10, 4, 4], ['cavalry', 2, 3], ['cavalry', 2, 6], ['horsearcher', 6, 1], ['infantry', 9, 3], ['infantry', 7, 8], ['spear', 11, 5, 0, 'hold'], ['infantry', 11, 3, 0, 'hold']],
  size: [5, 6], spots: [[5, 5], [6, 5], [6, 3], [7, 5]], choose: 'marciusL fonteius trebellius massiliaCaptain abilyx archagathos',
  win: { hold: 9 },
  turns: [
    [1, [], L(24)(null, '푸블리우스는 가벼운 군사 몇과 함께 땅을 살피러 나왔다가 적의 눈에 띄었다. 가까운 언덕을 먼저 차지하지 못했다면 들판에서 당했을 것이다.'),
      G('scipioElder')('형이 올 것이다. 언덕 위에서 등을 맞대고 기다린다.')],
    [3, [come('spear-1', 'infantry-3')]],
    [7, [weaken(0.85, 'cavalry-1', 'cavalry-2', 'infantry-1')], L(24)(null, '그나이우스가 달려와 에워싼 군사를 흩어 버렸다.')],
  ],
});

// 다시 일리투르기. 그나이우스가 한 군단으로 두 진영 사이를 지나 들어갔다.
export const iliturgiRun = fight('두 진영 사이로', 'carthage', `
  ff.....f....ff
  f............f
  .....f....ccc.
  ..........c.cc
  .............c
  .............c
  ..........c.cc
  .....f....ccc.
  f............f
  ff.....f....ff`, {
  me: [['gnaeusScipio', 1, 4], ['marciusL', 1, 5]],
  foe: [['mago', 6, 1, 4], ['hasdrubalGisgo', 6, 8, 4], ['infantry', 5, 3], ['infantry', 5, 6], ['spear', 7, 4], ['cavalry', 8, 2], ['cavalry', 8, 7], ['archer', 9, 5]],
  size: [5, 6], spots: [[0, 4], [0, 5], [1, 3], [1, 6]], choose: 'scipioElder fonteius trebellius digitius massiliaCaptain abilyx archagathos',
  win: { reach: [[11, 4], [11, 5], [12, 4], [12, 5], [11, 3], [11, 6]], to: '일리투르기의 성문 안' },
  turns: [
    [1, [], L(24)(null, '일리투르기의 로마 수비대가 굶고 있었다. 그나이우스는 짐을 가볍게 한 군단 하나만 이끌고 적의 두 진영 사이로 지나갔다.'),
      G('gnaeusScipio')('멈춰서 이기려고 하지 마라. 성문 안 노란 칸까지 들어가는 것이 이기는 것이다.')],
    [5, [startle('carthage')], L(24)(null, '그는 많은 적을 쓰러뜨리며 도시로 들어갔고, 이튿날 치고 나와 또 이겼다.')],
  ],
});

// 문다. 허벅지에 창을 맞은 그나이우스.
export const munda = fight('문다의 네 시간', 'carthage', `
  .f.......f....
  ....f........f
  ..........ccc.
  .........cc.c.
  ..f......c....
  .........c....
  .........cc.c.
  ....f.....ccc.
  .f...........f
  .......f......`, {
  me: [['gnaeusScipio', 2, 4], ['scipioElder', 2, 5]],
  foe: [['hasdrubalGisgo', 11, 4, 4, 'hold'], ['mago', 8, 6, 3], ['elephant', 7, 3], ['elephant', 7, 5], ['elephant', 7, 7], ['infantry', 6, 2], ['infantry', 6, 6], ['spear', 10, 5, 0, 'hold'], ['archer', 9, 3, 0, 'guard']],
  size: [5, 6], spots: [[2, 3], [2, 6], [1, 4], [1, 5]], choose: ELDER,
  win: 'hasdrubalGisgo',
  turns: [
    [1, [], L(24)(null, '카르타고군은 문다로 옮겼고 로마군이 곧 뒤따랐다. 들판에서 네 시간 가까이 싸웠다.'),
      G('scipioElder')('코끼리에게는 투창병을 붙이시오. 가까이서 막지 말고 옆에서.')],
    [4, [come('spear-1')], L(24)(null, '이기고 있을 때 물러나라는 나팔이 울렸다. 그나이우스의 허벅지를 투창이 꿰뚫은 것이다. 둘러선 군사들은 장군이 죽는 줄 알고 얼어붙었다.')],
    [6, [], X('gnaeusScipio', '누가 나팔을 불었느냐? 다리 하나가 아프다고 군대가 절뚝거려서야 되겠느냐.')],
    [8, [weaken(0.85, 'elephant-1', 'elephant-2', 'elephant-3')], L(24)(null, '코끼리들은 진영의 울타리까지 밀려가, 그 위에서 서른아홉 마리가 창에 맞았다.')],
  ],
});

// 아우링기스. 들것에 누워 지휘했다.
export const auringis = fight('들것 위의 장군', 'carthage', `
  mm...f.....mmm
  m.........cccm
  .....f....c.cm
  ..........c..m
  ..f......cc..m
  ..........c..m
  .....f....c.cm
  m.........cccm
  mm...f.....mmm`, {
  me: [['gnaeusScipio', 2, 4], ['trebellius', 2, 3]],
  foe: [['moenicaptus', 8, 3, 4], ['civismarus', 8, 6, 4], ['mago', 11, 4, 3, 'hold'], ['infantry', 6, 2], ['infantry', 6, 6], ['infantry', 7, 4], ['elephant', 9, 2, 0, 'hold'], ['elephant', 9, 7, 0, 'hold'], ['archer', 10, 5, 0, 'guard']],
  names: { infantry: '갈리아 전사' },
  size: [5, 6], spots: [[2, 5], [1, 4], [1, 3], [1, 5]], choose: 'scipioElder marciusL fonteius digitius massiliaCaptain abilyx archagathos',
  win: 'moenicaptus civismarus',
  turns: [
    [1, [], L(24)(null, '로마군은 겁먹은 적을 아우링기스까지 뒤쫓았다. 걷지 못하는 그나이우스는 작은 들것에 실려 싸움터로 나갔다.'),
      G('trebellius')('장군님 들것은 제가 앞에서 듭니다. 물러서면 장군님이 떨어지니까, 물러설 수가 없지요.')],
    [4, [come('elephant-1', 'elephant-2')]],
    [7, [startle('carthage')], L(24)(null, '갈리아의 이름난 두 족장 모이니캅투스와 키비스마루스가 쓰러졌다. 금목걸이와 팔찌가 산처럼 쌓였다.')],
  ],
});

// 기원전 212년 무렵. 전쟁의 까닭이 된 사군툼을 되찾았다. 한니발 편의 맵을 쓴다.
export const saguntumBack = fight('여덟 해 만의 사군툼', 'carthage', saguntumSiege.rows.join('\n'), {
  me: [['scipioElder', 2, 5], ['gnaeusScipio', 2, 4]],
  foe: [['saguntumGuard', 10, 5, 4, 'hold'], ['spear', 6, 5, 0, 'hold'], ['infantry', 5, 3], ['infantry', 5, 7], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 7, 0, 'hold']],
  size: [5, 6], spots: [[2, 6], [1, 5], [1, 4], [2, 3]], choose: ELDER,
  win: 'saguntumGuard',
  turns: [
    [1, [], L(24)(null, '일이 잘 풀리자 로마 사람들은 부끄러워졌다. 이 전쟁이 사군툼 때문에 시작되었는데, 그 사군툼이 여덟 해째 적의 손에 있었다.'),
      G('scipioElder')('늦어서 미안하다고 말할 사람들이 저 안에 아직 살아 있다. 성문 앞부터 연다.')],
    [4, [come('infantry-3', 'infantry-4')]],
    [7, [weaken(0.86, 'saguntumGuard', 'archer-1', 'archer-2')], L(24)(null, '로마군은 카르타고 수비대를 몰아내고, 전쟁에서 살아남은 옛 주민들에게 도시를 돌려주었다.')],
  ],
});

// 기원전 211년. 푸블리우스의 마지막 밤.
export const nightMarch = fight('한밤의 마지막 행군', 'carthage', `
  ff....f.....ff
  f............f
  ....f.....f...
  ..............
  ..f.......f...
  ..............
  ....f.....f...
  ..............
  f.....f......f
  ff..........ff`, {
  me: [['scipioElder', 5, 4], ['trebellius', 5, 5]],
  foe: [['indibilis', 9, 4, 4], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 9, 6], ['masinissa', 7, 1, 3, 'hold'], ['horsearcher', 5, 1, 0, 'hold'], ['horsearcher', 5, 8, 0, 'hold'], ['mago', 12, 5, 4, 'hold'], ['cavalry', 12, 3, 0, 'hold']],
  names: { infantry: '수에세타니 전사' },
  theme: 'night',
  size: [5, 6], spots: [[4, 4], [4, 5], [5, 3], [5, 6]], choose: 'marciusL digitius massiliaCaptain abilyx archagathos',
  win: { hold: 9 },
  turns: [
    [1, [], L(25)(null, '마시니사의 기병이 밤낮으로 진영을 괴롭혔다. 인디빌리스가 칠천오백 명을 이끌고 온다는 소식에, 조심스럽던 푸블리우스가 한밤중에 그를 맞으러 나갔다.'),
      G('scipioElder')('셋이 모이면 살 수 없다. 하나씩 만날 수 있는 밤은 오늘뿐이다.')],
    [3, [come('masinissa', 'horsearcher-1', 'horsearcher-2')], L(25)(null, '따돌린 줄 알았던 누미디아 기병이 갑자기 양옆에 나타났다.')],
    [6, [come('mago', 'cavalry-1')], L(25)(null, '카르타고의 두 장군까지 뒤에서 나타났다. 로마군은 어느 쪽을 먼저 쳐야 할지 알 수 없었다.')],
    [8, [], L(25)(null, '가장 위험한 곳마다 나타나 군사를 북돋우던 푸블리우스 스키피오가 오른쪽 옆구리에 창을 맞고 말에서 떨어졌다. 밤이 와서야 싸움이 그쳤다.')],
  ],
});

// 스무아흐레 뒤. 짐으로 쌓은 울타리.
export const saddleWall = fight('안장으로 쌓은 울타리', 'carthage', `
  ..f........f..
  ..............
  .....mmm......
  ....m...m.....
  ....m...m..f..
  ....m...m.....
  .....m.m......
  ..............
  .f..........f.
  .....f........`, {
  me: [['gnaeusScipio', 6, 4], ['fonteius', 6, 6]],
  foe: [['hasdrubalBarca', 12, 4, 5, 'hold'], ['mago', 10, 7, 4], ['hasdrubalGisgo', 6, 9, 4, 'hold'], ['horsearcher', 2, 2], ['horsearcher', 2, 6], ['horsearcher', 10, 2], ['infantry', 8, 8], ['infantry', 11, 5, 0, 'hold'], ['spear', 5, 9, 0, 'hold']],
  size: [5, 6], spots: [[5, 4], [7, 4], [6, 3], [6, 5]], choose: 'marciusL digitius massiliaCaptain abilyx archagathos trebellius',
  win: { hold: 9 },
  turns: [
    [1, [], L(25)(null, '돈에 넘어간 켈티베리아 사람들이 떠난 뒤 그나이우스는 물러나고 있었다. 언덕은 맨땅이라 울타리로 벨 나무도, 쌓아 올릴 흙도 없었다. 그는 짐 실은 안장을 둘러 쌓게 했다.'),
      G('gnaeusScipio')('동생에게서 소식이 없다. 적의 군대만 늘었다. ……말하지 마라. 나도 안다.')],
    [3, [come('infantry-2')], L(25)(null, '적들은 이상한 울타리 앞에 멈춰 섰다. 장군들이 소리쳤다. “아이들 장난 같은 저것을 왜 치우지 못하느냐?”')],
    [5, [come('hasdrubalGisgo', 'spear-1')]],
    [7, [come('hasdrubalBarca')], L(25)(null, '에스파냐에 온 지 여덟 해째, 동생이 죽은 지 스무아흐레 만에 그나이우스도 쓰러졌다. 많은 군사가 숲으로 빠져나가 폰테이우스의 진영에 이르렀다.')],
  ],
});

// 마르키우스. 군사들이 뽑은 장군.
export const marciusWall = fight('울다가 달려 나간 군대', 'carthage', `
  .f....f......
  ........f....
  cccc.......f.
  ...c.........
  ........f....
  .............
  ...c.........
  cccc.......f.
  ........f....
  .f....f......`, {
  me: [['marciusL', 2, 4], ['fonteius', 2, 5]],
  foe: [['hasdrubalGisgo', 10, 4, 5, 'hold'], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 8, 5], ['archer', 8, 2], ['archer', 8, 7], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [1, 5], [3, 4], [3, 5]], choose: 'trebellius digitius massiliaCaptain abilyx archagathos',
  win: 'hasdrubalGisgo',
  turns: [
    [1, [], L(25)(null, '두 군대가 사라지고 에스파냐를 잃은 듯하던 때, 한 사람이 일으켜 세웠다. 로마의 기사 루키우스 마르키우스. 군사들은 투표로 그를 장군으로 뽑았다.'),
      L(25)(null, '새 장군의 싸움 신호를 보자 군사들은 죽은 두 장군이 떠올라 한꺼번에 울음을 터뜨렸다.')],
    [2, [startle('carthage')], L(25)(null, '적의 나팔 소리가 울타리 앞에서 들리자, 슬픔이 갑자기 노여움으로 바뀌었다.'), G('marciusL')('울면서라도 좋다. 달려라!')],
    [5, [come('cavalry-1', 'cavalry-2')], X('hasdrubalGisgo', '다 죽인 군대가 어디서 나왔단 말이냐! 저 앞에 선 자는 또 누구냐?')],
  ],
});

// 그날 밤 가까운 진영.
export const marciusNear = fight('잠든 진영의 짚 지붕', 'carthage', `
  fffff.....ffff
  ff..........ff
  f....cccc....f
  ....c....c....
  ....c....c....
  .............f
  ....c....c....
  ....c....c....
  f....cccc....f
  fff.......ffff`, {
  me: [['marciusL', 2, 5], ['trebellius', 2, 4]],
  foe: [['hasdrubalGisgo', 8, 5, 5, 'hold'], ['infantry', 6, 4, 0, 'hold'], ['infantry', 6, 6, 0, 'hold'], ['spear', 7, 3, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['cavalry', 11, 4, 0, 'hold'], ['infantry', 5, 5, 0, 'hold']],
  theme: 'night',
  size: [5, 6], spots: [[1, 5], [1, 4], [2, 6], [1, 6]], choose: 'fonteius digitius massiliaCaptain abilyx archagathos',
  win: 'hasdrubalGisgo', bonus: 8,
  turns: [
    [1, [], L(25)('marciusL', '낮에도 밤에도 두 스키피오가 내 꿈에 나타나, 군사와 나라의 원수를 갚아 달라고 합니다. 어제 여러분은 스스로 용감했습니다. 오늘은 제가 부탁합니다.'),
      G('trebellius')('문에 보초가 한 명도 없습니다. 제집처럼 걸어 들어갑시다.')],
    [2, [startle('carthage'), come('infantry-3', 'infantry-1')], L(25)(null, '나팔과 함성이 함께 울렸다. 짚을 덮은 막사에 불이 붙었고, 군사들은 서로의 말을 들을 수 없었다.')],
    [4, [come('infantry-2', 'spear-1', 'archer-1', 'cavalry-1')]],
  ],
});

// 이어서 먼 진영.
export const marciusFar = fight('피 묻은 방패', 'carthage', `
  ff....fff....f
  f..........f..
  ........cccc..
  .f.....c....c.
  ............c.
  ............c.
  .f.....c....c.
  ........cccc..
  f..........f..
  ff....fff....f`, {
  me: [['marciusL', 1, 4], ['fonteius', 1, 5]],
  foe: [['mago', 10, 4, 5, 'hold'], ['infantry', 5, 3], ['infantry', 5, 6], ['infantry', 8, 4], ['spear', 9, 5, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['cavalry', 10, 6, 0, 'hold'], ['archer', 6, 5]],
  names: { infantry: '무기를 내려놓은 보병' },
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: 'trebellius digitius massiliaCaptain abilyx archagathos',
  win: 'mago',
  turns: [
    [1, [], L(25)(null, '여섯 마장 떨어진 곳에 다른 진영이 있었다. 사이의 숲에 숨겨 둔 군사가 소식을 전하러 가는 사람을 모두 막았다.'),
      G('marciusL')('해가 뜬다. 저들은 아직 모른다. 땀이 식기 전에 한 번 더!')],
    [4, [come('spear-1', 'archer-1', 'cavalry-1')], L(25)(null, '진영 안에서는 치열하게 맞섰다. 그러나 로마군의 방패에 묻은 피를 본 순간, 다른 진영이 어떻게 되었는지 모두가 알아차렸다.')],
    [6, [startle('carthage')], L(25)(null, '하룻밤 하루 낮에 두 진영이 떨어졌다. 전리품 가운데는 하스드루발의 얼굴을 새긴 은 방패가 있었다.')],
  ],
});

// 기원전 211년 말. 검은 돌의 골짜기.
export const blackStones = fight('안개 낀 검은 돌', 'carthage', `
  mmmmm...mmmmmm
  mmm......mmmmm
  mm...f.....mmm
  m............m
  ..............
  .....f........
  m..........f..
  mm...........m
  mmm...f....mmm
  mmmmm....mmmmm`, {
  me: [['nero', 2, 4], ['marciusL', 2, 5]],
  foe: [['hasdrubalBarca', 12, 4, 5, 'hold'], ['elephant', 9, 3], ['elephant', 9, 6], ['cavalry', 7, 2], ['cavalry', 7, 7], ['horsearcher', 8, 5], ['horsearcher', 10, 5], ['infantry', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[2, 3], [2, 6], [1, 4], [1, 5]], choose: 'fonteius trebellius digitius massiliaCaptain abilyx archagathos',
  win: 'rout', bonus: 12,
  turns: [
    [1, [], L(26)(null, '새로 온 네로가 검은 돌이라 부르는 골짜기 어귀를 막아 하스드루발을 가두었다. 하스드루발은 에스파냐를 떠나겠다며 이야기하자고 했고, 낮마다 말을 끌면서 밤마다 군사를 조금씩 빼냈다.'),
      G('nero')('오늘은 거룩한 날이라 이야기할 수 없다고? ……안개가 걷히면 저 진영에 몇 명이나 있는지 보자.')],
    [3, [], L(26)(null, '해가 안개를 걷어 내자 적의 진영은 비어 있었다. 네로는 그제야 속은 줄 알고 뒤쫓았다.')],
    [5, [come('hasdrubalBarca', 'infantry-1')], X('nero', '이 빚은 잊지 않겠다, 하스드루발. 어느 강가에서든 다시 만나자.')],
  ],
});
