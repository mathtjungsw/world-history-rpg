import { B, L, X, come, fight, startle, weaken } from './kit.js';

// 1798년과 1799년. 이집트와 시리아

// 알렉산드리아. 상륙한 이튿날 새벽 성벽을 올랐다.
export const fortAlexandria = fight('알렉산드리아의 성벽', 'mamluk', `
  ssssssssssssss
  ss.......ccccc
  s........c...c
  ....f....c...c
  .............c
  .........c...c
  ..f..........c
  .........c...c
  .........c...c
  ....f....ccccc
  ..............`, {
  theme: 'sand', name: '알렉산드리아', names: { cavalry: '아랍 기마대' },
  me: [['napoleon', 1, 5], ['kleber', 2, 5]],
  foe: [['koraim', 12, 5, 3, 'hold'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 7, 0, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['infantry', 10, 4], ['musket', 10, 6], ['cannon', 11, 5, 0, 'guard'], ['cavalry', 4, 1], ['cavalry', 4, 10], ['infantry', 12, 3, 0, 'hold'], ['musket', 12, 7, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: 'bon caffarelli junot marmont berthier desgenettes sulkowski larrey',
  win: 'koraim',
  turns: [
    [1, [], L(null, '1798년 7월, 넬슨의 함대가 바로 얼마 전 알렉산드리아를 다녀갔다는 말에 나폴레옹은 파도가 높은데도 곧바로 군사를 내렸다.')],
    [3, [weaken(0.88, 'musket-1', 'musket-2', 'cannon-1')], X('kleber', '이마를 스쳤을 뿐이오. 사다리를 더 가져오시오!')],
    [5, [come('infantry-4', 'musket-4')], X('koraim', '이 도시는 이 땅 사람들의 것이다. 거리마다 막아라!')],
  ],
});

// 슈브라키트. 나일강의 배와 맘루크 기병을 처음 만났다.
export const shubra = fight('슈브라키트의 네모 진', 'mamluk', `
  ff............
  f.....f.......
  ..........cc..
  ..f.......c...
  ..............
  ......f.......
  ..............
  ..f.......c...
  ..........cc..
  ..............
  rrrrrrrrrrrrrr
  rrrrrrrrrrrrrr`, {
  theme: 'sand',
  me: [['napoleon', 2, 5]],
  foe: [['muradbey', 12, 5, 3, 'hold'], ['cavalry', 8, 3], ['cavalry', 8, 7], ['cavalry', 9, 1], ['cavalry', 9, 9], ['infantry', 10, 4], ['cannon', 11, 3, 0, 'guard'], ['cannon', 11, 7, 0, 'guard'], ['musket', 11, 9, 0, 'hold'], ['cavalry', 12, 4], ['cavalry', 12, 6, 0, 'hold'], ['infantry', 10, 6, 0, 'guard'], ['infantry', 11, 5, 0, 'guard']],
  size: [5, 6], spots: [[3, 5], [3, 4], [3, 6], [2, 4], [2, 6]], choose: 'desaix reynier bon marmont lannes murat larrey caffarelli rapp',
  win: 'muradbey',
  turns: [
    [1, [], L(null, '사막을 걷는 동안 물도 그늘도 없었다. 란과 뮈라 같은 용감한 장교들마저 모자의 띠를 뜯어 모래에 짓밟았다.'), L(null, '7월 13일, 맘루크 기병이 처음으로 프랑스군에게 달려들었다.')],
    [3, [come('cavalry-6')], L('napoleon', '네모꼴로 모여라! 학자와 당나귀는 가운데로!'), L(null, '병사들은 “당나귀에게 자리를 비켜라, 학자님들 오신다” 하고 웃었다.')],
    [5, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3'), come('muradbey')], X(null, '맘루크는 네모 진의 어느 쪽으로 돌아도 총검을 만났다.')],
  ],
});

// 피라미드 전투
export const pyramids = fight('피라미드의 그늘', 'mamluk', `
  ...........f..r
  ..f........c..r
  ...........cc.r
  ......f.....c.r
  .............cr
  ..............r
  .............cr
  ......f.....c.r
  ...........cc.r
  ..f........c..r
  ...........f..r`, {
  theme: 'sand',
  me: [['napoleon', 2, 5], ['desaix', 4, 4]],
  foe: [['muradbey', 9, 4, 4], ['ibrahimbey', 13, 7, 2, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 6], ['cavalry', 8, 1], ['cavalry', 8, 9], ['cavalry', 9, 6], ['cannon', 12, 4, 0, 'guard'], ['cannon', 12, 6, 0, 'guard'], ['infantry', 13, 3, 0, 'hold'], ['musket', 13, 5, 0, 'hold'], ['cavalry', 10, 2]],
  size: [6, 7], spots: [[4, 6], [3, 5], [3, 3], [3, 7], [2, 6]], choose: 'reynier bon murat lannes marmont rapp larrey berthier caffarelli',
  win: 'muradbey ibrahimbey',
  turns: [
    [1, [], L('napoleon', '병사들이여, 저 피라미드 꼭대기에서 마흔 시대가 그대들을 내려다보고 있다!')],
    [3, [come('cavalry-6')], X('desaix', '가까이 올 때까지 쏘지 마라. …아직이다. …지금!')],
    [5, [weaken(0.88, 'cannon-1', 'cannon-2'), come('ibrahimbey')], L(null, '맘루크는 말을 뒤로 몰아 총검의 벽을 부수려 했고, 쓰러지면서도 권총과 칼을 던졌다. 싸움이 끝나자 병사들은 나일강에서 금은을 건져 올렸다.')],
  ],
});

// 살라히에. 달아나는 이브라힘을 기병만으로 쫓았다.
export const salahieh = fight('살라히에의 뒤쫓기', 'mamluk', `
  ff...........f
  ....f.......ff
  ........f.....
  ..f...........
  .........c....
  ..............
  .........c....
  ..f...........
  ........f.....
  ....f.......ff
  ff...........f`, {
  theme: 'sand',
  me: [['napoleon', 1, 5], ['sulkowski', 3, 5]],
  foe: [['ibrahimbey', 13, 5, 4, 'hold'], ['cavalry', 8, 5], ['cavalry', 9, 3], ['cavalry', 9, 7], ['cavalry', 10, 1], ['cavalry', 10, 9], ['musket', 10, 4, 0, 'guard'], ['musket', 10, 6, 0, 'guard'], ['cannon', 11, 5, 0, 'guard'], ['cavalry', 12, 3, 0, 'hold'], ['cavalry', 12, 7, 0, 'hold'], ['infantry', 12, 4, 0, 'hold'], ['infantry', 12, 6, 0, 'hold'], ['infantry', 12, 5, 0, 'hold']],
  size: [4, 5], spots: [[2, 4], [2, 6], [3, 4]], choose: 'murat lasalle rapp junot duroc reynier larrey',
  win: 'ibrahimbey',
  turns: [
    [1, [], B(null, '카이로를 떠난 이브라힘 베이를 뒤쫓아 살라히에에서 따라잡았다.')],
    [3, [], X('sulkowski', '짐을 버리고 돌아섰습니다! 칼을 피할 생각이 없는 자들입니다!')],
    [5, [come('cavalry-6')], B(null, '싸움이 끝나고 나폴레옹은 부관 술코프스키를 잃은 줄 알았다. “그의 고결한 마음과 굳센 용기는 아무리 칭찬해도 모자란다.”')],
  ],
});

// 카이로 봉기
export const cairo = fight('카이로의 좁은 골목', 'mamluk', `
  ccc.cc.cc.ccc
  c.....f.....c
  c..cc...cc..c
  ...c.....c...
  c...........c
  c...ccccc...c
  ....c...c....
  c...c...c...c
  c...........c
  ...cc...cc...
  c...........c
  ccc.cc.cc.ccc`, {
  name: '카이로 봉기군', names: { infantry: '성난 시민', musket: '골목의 총잡이', cavalry: '베두인 기마대' }, theme: 'sand',
  me: [['napoleon', 6, 9]],
  foe: [['cairoLeader', 6, 6, 3, 'hold'], ['infantry', 5, 6, 0, 'guard'], ['infantry', 7, 6, 0, 'guard'], ['musket', 4, 5, 0, 'guard'], ['musket', 8, 5, 0, 'guard'], ['infantry', 3, 4], ['infantry', 9, 4], ['musket', 2, 3], ['musket', 10, 3], ['infantry', 1, 8], ['infantry', 11, 8], ['cavalry', 6, 1]],
  size: [5, 6], spots: [[5, 9], [7, 9], [5, 10], [7, 10], [6, 10]], choose: 'bon lannes junot kleber caffarelli marmont larrey berthier rapp',
  win: 'cairoLeader',
  turns: [
    [1, [], L(null, '카이로에서 큰 봉기가 일어났다. 프랑스군은 이탈리아에서와 똑같이 무자비하게 진압했다.')],
    [3, [come('infantry-1')], X('cairoLeader', '우리 도시의 문을 부순 것은 누구인가! 사원을 지켜라!')],
    [5, [weaken(0.87, 'cairoLeader', 'infantry-1', 'infantry-2', 'musket-1', 'musket-2')], X(null, '언덕의 대포가 알아즈하르 사원을 향해 불을 뿜었다. 이 봉기에서 부관 술코프스키가 죽었다.')],
  ],
});

// 엘아리시 요새
export const elarish = fight('엘아리시 요새', 'ottoman', `
  ..............
  ...f......f...
  .......ccccc..
  .......c...c..
  ..f...........
  .......c...c..
  ..............
  ..f....c...c..
  .......ccccc..
  ...f......f...
  ..............`, {
  theme: 'sand',
  me: [['napoleon', 1, 5]],
  foe: [['arishCommander', 9, 5, 3, 'hold'], ['infantry', 7, 4, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['musket', 7, 3, 0, 'guard'], ['musket', 7, 7, 0, 'guard'], ['cannon', 8, 5, 0, 'guard'], ['musket', 10, 4, 0, 'hold'], ['infantry', 10, 6, 0, 'hold'], ['cavalry', 12, 2], ['cavalry', 12, 8], ['cavalry', 13, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: 'reynier kleber caffarelli lannes junot bon murat larrey berthier',
  win: 'arishCommander',
  turns: [
    [1, [], X(null, '1799년 2월, 오스만 군대가 시리아에 모인다는 소식에 나폴레옹은 만 삼천 명을 이끌고 사막을 건넜다. 병사들은 낙타와 말을 잡아먹으며 걸었다.')],
    [4, [come('cavalry-3'), weaken(0.87, 'infantry-1', 'infantry-2', 'musket-1', 'musket-2')], X(null, '대포가 요새의 탑 하나를 무너뜨렸다.')],
    [6, [], L(null, '수비대는 거세게 싸운 뒤, 전쟁이 끝날 때까지 다시 싸우지 않겠다고 약속하고 시리아로 물러났다.')],
  ],
});

// 야파
export const jaffa = fight('야파의 성벽', 'ottoman', `
  sss...........
  ss..cccccc....
  s...c....c..f.
  ....c....c....
  ....c.........
  s........c....
  ss..c....c..f.
  s...c....c....
  s...cccccc....
  ss............
  sss...f....f..`, {
  theme: 'sand',
  me: [['napoleon', 12, 5], ['lannes', 11, 5]],
  foe: [['jaffaCommander', 5, 5, 3, 'hold'], ['infantry', 9, 4, 1, 'guard'], ['infantry', 9, 6, 1, 'guard'], ['musket', 9, 2, 0, 'guard'], ['musket', 9, 8, 0, 'guard'], ['cannon', 8, 5, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['musket', 6, 3], ['musket', 6, 7], ['cavalry', 7, 9], ['cavalry', 8, 0]],
  size: [5, 6], spots: [[11, 4], [11, 6], [12, 4], [12, 6]], choose: 'bon junot kleber caffarelli murat larrey desgenettes berthier',
  win: 'jaffaCommander',
  turns: [
    [1, [], L(null, '3월, 프랑스군은 야파를 단숨에 빼앗았다. 성안에서 끔찍한 약탈과 살육이 벌어졌다.')],
    [3, [weaken(0.88, 'infantry-1', 'infantry-2')], X('lannes', '성벽에 구멍이 났다! 척탄병, 나를 따르라!')],
    [5, [come('jaffaCommander')], X('jaffaCommander', '마지막 탑까지 지킨다!')],
  ],
});

// 타보르산. 클레베르의 네모 진을 구하러 갔다.
export const tabor = fight('타보르산 아래', 'ottoman', `
  mmmm......mmmm
  mmm........mmm
  f............f
  ....f....f....
  ..............
  ......ff......
  ..............
  ....f....f....
  f............f
  ..............`, {
  theme: 'sand', names: { cavalry: '다마스쿠스 기병' },
  me: [['napoleon', 1, 9], ['kleber', 7, 6]],
  foe: [['abdullahPasha', 12, 5, 4], ['cavalry', 9, 5], ['cavalry', 9, 7], ['cavalry', 5, 5], ['cavalry', 10, 3], ['infantry', 8, 3], ['musket', 10, 6], ['cavalry', 11, 8], ['cannon', 13, 4, 0, 'hold'], ['infantry', 13, 6, 0, 'hold'], ['cavalry', 4, 3], ['ibrahimbey', 11, 4, 2]],
  size: [5, 6], spots: [[6, 6], [6, 7], [2, 9], [2, 8]], choose: 'junot bon murat rapp lannes larrey caffarelli duroc',
  win: 'abdullahPasha ibrahimbey',
  turns: [
    [1, [], L(null, '4월 15일, 나사렛에서 쥐노가 이긴 며칠 뒤, 클레베르의 부대가 타보르산 아래에서 엄청난 수의 기병에게 에워싸였다.'), X('kleber', '탄약이 떨어져 간다. 한 발도 헛되이 쏘지 마라.')],
    [3, [startle('ottoman')], L(null, '클레베르는 네모 진으로 온종일 버텼다. 이튿날 나폴레옹이 도착해 적을 흩어 버렸다.')],
    [5, [come('infantry-2', 'cannon-1')], X('abdullahPasha', '저 뒤의 대포는 어디서 왔단 말이냐!')],
  ],
});

// 아크레. 옛 동창 필리포와 시드니 스미스가 성을 지켰다.
export const acre = fight('아크레의 무너진 탑', 'ottoman', `
  sssssss.......
  ss.cccccc...f.
  s..c....cc....
  s..c.....c....
  s.....c..c..f.
  s.......cc....
  s.....c.......
  s..c.....c..f.
  s..c....cc....
  ss.cccccc...f.
  sssssss.......`, {
  theme: 'sand',
  me: [['napoleon', 12, 5]],
  foe: [['jezzar', 5, 5, 3, 'hold'], ['phelippeaux', 7, 4, 2, 'hold'], ['sidneysmith', 7, 6, 2, 'hold'], ['infantry', 9, 4, 1, 'guard'], ['infantry', 9, 6, 1, 'guard'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 7, 0, 'guard'], ['cannon', 8, 5, 0, 'guard'], ['infantry', 10, 2], ['musket', 10, 8], ['infantry', 5, 3, 0, 'hold'], ['infantry', 5, 7, 0, 'hold']],
  size: [6, 7], spots: [[11, 5], [11, 4], [11, 6], [12, 3], [12, 7], [13, 5]], choose: 'kleber lannes bon caffarelli junot murat rapp larrey duroc',
  win: { hold: 9 },
  turns: [
    [1, [], L(null, '필리포는 브리엔에서 나폴레옹과 함께 공부하고 같은 날 임관했던 공병 장교였다. 이제 그가 아크레의 성벽을 손보고 있었다.')],
    [3, [weaken(0.9, 'infantry-1', 'infantry-2')], L(null, '시드니 스미스는 프랑스군의 공성포를 실은 배를 빼앗아 그 대포를 성벽에 올렸다.')],
    [5, [come('infantry-4', 'infantry-5')], L(null, '제자르는 성안에 앉아 적의 머리를 가져오는 병사마다 상을 주었다. 프랑스군은 여러 번 성벽 틈으로 들어갔지만 그때마다 밀려났다.')],
    [7, [come('sidneysmith')], B(null, '예순 날이 지났다. 우리는 삼천 명 가까이 잃었고, 성은 떨어지지 않았다.')],
  ],
});

// 아부키르. 상륙한 오스만군을 바다로 밀어냈다.
export const aboukir = fight('아부키르의 바닷가', 'ottoman', `
  sssssssssssss
  ....f......ss
  ........c...s
  .....c..c....
  ..f...c...cc.
  ......c...c..
  ..f...c...cc.
  .....c..c....
  ........c...s
  ....f......ss
  sssssssssssss`, {
  theme: 'sand',
  me: [['napoleon', 1, 5], ['murat', 2, 5]],
  foe: [['mustafaPasha', 11, 5, 4, 'hold'], ['infantry', 5, 4], ['infantry', 5, 6], ['musket', 6, 3], ['musket', 6, 7], ['cannon', 7, 5, 0, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['cannon', 9, 5, 0, 'guard'], ['musket', 10, 3, 0, 'hold'], ['musket', 10, 7, 0, 'hold'], ['sidneysmith', 12, 3, 1, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6]], choose: 'lannes bessieres kleber rapp larrey duroc junot marmont eugene',
  win: 'mustafaPasha',
  turns: [
    [1, [], L(null, '7월, 오스만군 만 팔천이 아부키르에 내렸다. 나폴레옹이 뮈라에게 말했다. “이 싸움이 세계의 운명을 정할 것이다.”')],
    [3, [], L('murat', '적어도 이 군대의 운명은 정하겠지요. 적에게는 기병이 없습니다. 보병이 기병에게 단단히 당하는 날이 있다면, 내일 제 기병에게 당할 것입니다.')],
    [5, [weaken(0.86, 'infantry-3', 'infantry-4', 'cannon-2'), come('infantry-3')], L(null, '뮈라의 기병이 참호를 뚫자 수천 명이 바다로 뛰어들었다. 무스타파 파샤가 사로잡혔다.')],
  ],
});
