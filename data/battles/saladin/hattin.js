import { A, N, X, come, fight, startle, weaken } from './kit.js';

// 1187년. 티베리아스에서 예루살렘과 티레까지

// 티베리아스. 한 시간 만에 도시가 넘어왔다.
export const tiberias = fight('티베리아스의 한 시간', 'frank', `
  ff......f..sss
  f...........ss
  ....ccccccc.ss
  ....c.....c.ss
  ....c.....csss
  ..........csss
  ....c.....csss
  ....c.....c.ss
  ....ccccccc.ss
  f...........ss
  ff......f..sss`, {
  bonus: 10,
  me: [['saladin', 1, 5], ['kukburi', 2, 4]],
  foe: [['tiberiasCaptain', 9, 5, 4, 'guard'], ['spear', 4, 5], ['spear', 3, 3], ['infantry', 5, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 5, 7, 0, 'guard'], ['cavalry', 5, 1], ['cavalry', 5, 9], ['infantry', 7, 4, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['spear', 8, 5, 0, 'hold']],
  size: [6, 7], spots: [[2, 6], [1, 4], [1, 6], [2, 3], [2, 7]], choose: 'taqi isaHakkari qaymaz dildirim afdal isfahani jurdik jawali mashtub yazkush zahir ibnMuqaddam',
  win: 'tiberiasCaptain',
  turns: [
    [1, [], N(null, '1187년 7월 2일, 살라딘은 프랑크가 물 많은 사푸리야에서 움직이지 않자 티베리아스를 쳤다. 그들을 끌어내려는 것이었다.'), X('saladin', '성을 얻으려는 것이 아니다. 저 언덕 너머 사람들이 연기를 보게 해라.')],
    [4, [come('infantry-2', 'infantry-3')], N(null, '도시는 한 시간 만에 넘어왔다. 레몽의 부인은 성채로 들어가 버텼다.')],
    [7, [come('spear-3')], X('tiberiasCaptain', '성채로 들어가라! 백작께서 군대를 데리고 오신다!')],
  ],
});

// 하틴의 샘. 물을 막고 하룻밤을 기다렸다.
export const hattinWells = fight('막힌 샘', 'frank', `
  mmm...fff..mm
  mm..........m
  m...........m
  ....f...f....
  .............
  ......f......
  .............
  ...f.....f...
  .............
  ...rrrrrrr...
  ..rrrrrrrrr..`, {
  me: [['saladin', 6, 8], ['afdal', 5, 7], ['qaymaz', 8, 7]],
  foe: [['raymond', 6, 1, 4], ['guy', 8, 0, 4, 'hold'], ['balian', 4, 1, 4, 'hold'], ['cavalry', 5, 2], ['cavalry', 7, 2], ['spear', 6, 3], ['archer', 4, 3], ['archer', 9, 3], ['cavalry', 1, 4], ['cavalry', 11, 4], ['spear', 9, 1, 0, 'hold'], ['infantry', 3, 2, 0, 'hold']],
  size: [7, 8], spots: [[4, 8], [7, 8], [9, 8], [3, 8], [6, 7]], choose: 'taqi isaHakkari kukburi mashtub isfahani dildirim jurdik jawali yazkush zahir ibnMuqaddam',
  win: { hold: 9 },
  turns: [
    [1, [], A(null, '레몽은 자기 아내가 티베리아스에 갇혀 있는데도 가지 말자고 했다. 물 없는 들에서 싸우면 진다는 것이었다. 르노가 비웃었다. “불은 땔감이 많다고 두려워하지 않소.”'), X('qaymaz', '정말로 옵니다. 한여름 대낮에, 물도 없이 갑옷을 입고.')],
    [3, [weaken(0.94, 'cavalry-1', 'cavalry-2', 'spear-1')], A(null, '빗물 웅덩이는 메워지고 샘으로 가는 길은 막혔다. 프랑크는 목이 말라 걸음을 멈추었다.')],
    [6, [come('guy', 'balian', 'infantry-1', 'spear-2')], X('raymond', '샘이 저기 있다! 뚫지 못하면 우리는 밤을 넘기지 못한다!')],
    [9, [], N(null, '밤이 되었다. 두 군대는 서로의 말소리가 들릴 만큼 가까이에서 무기를 쥔 채 밤을 새웠다.')],
  ],
});

// 하틴의 뿔
export const hattin = fight('하틴의 뿔', 'frank', `
  ff.........mm.
  f...........mm
  .....f...mm...
  .........m....
  ...f..........
  ..............
  ...f..........
  .........m....
  .....f...mm...
  f...........mm
  ff.........mm.`, {
  bonus: 14,
  me: [['saladin', 2, 5], ['afdal', 1, 4], ['taqi', 4, 2]],
  foe: [['guy', 12, 5, 5, 'hold'], ['reynald', 10, 4, 5, 'hold'], ['gerardTemplar', 10, 6, 4, 'hold'], ['raymond', 7, 3, 4], ['cavalry', 6, 5], ['cavalry', 7, 7], ['spear', 8, 4], ['spear', 8, 6], ['archer', 9, 5], ['cavalry', 11, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'], ['spear', 11, 5, 0, 'hold'], ['balian', 13, 7, 3, 'hold']],
  size: [7, 8], spots: [[3, 4], [3, 7], [2, 3], [2, 7], [1, 6]], choose: 'kukburi isaHakkari qaymaz isfahani mashtub dildirim jurdik jawali yazkush zahir ibnMuqaddam',
  win: 'guy reynald',
  turns: [
    [1, [], A(null, '1187년 7월 4일. 누군가 마른풀에 불을 놓았다. 바람이 프랑크 쪽으로 불어, 목마름과 더위와 연기가 한꺼번에 덮쳤다.')],
    [3, [], A(null, '레몽이 죽기로 달려들었다. 타키 앗딘은 막을 수 없는 기세임을 알고 길을 열어 주게 했다. 그들이 지나가자 길을 다시 닫았다.')],
    [5, [come('gerardTemplar', 'reynald'), weaken(0.94, 'cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], A(null, '프랑크는 하틴의 언덕 위로 올라가 왕의 천막 하나만 겨우 세웠다. 그러고도 거듭 돌격해 와서 살라딘 앞까지 밀어냈다.'), A('saladin', '악마는 거짓말쟁이다!')],
    [8, [come('guy', 'cavalry-3', 'cavalry-4', 'spear-3')], A('afdal', '우리가 이겼습니다!'), A('saladin', '조용히 해라. 저 천막이 쓰러지기 전에는 이긴 것이 아니다.')],
    [11, [startle('frank')], A(null, '말하는 사이에 천막이 쓰러졌다. 살라딘은 말에서 내려 땅에 엎드려 울었다.')],
  ],
});

// 아크레
export const acre1187 = fight('아크레의 성문', 'frank', `
  sssssss......f
  ssscccccc.....
  sssc....c...f.
  sssc....c.....
  sscc..........
  ssc.....c.....
  ssc.....c.....
  sscccccccc..f.
  ssss..........
  sssss.......f.
  ssssss.......f`, {
  bonus: 10,
  me: [['saladin', 12, 4], ['taqi', 11, 5]],
  foe: [['acreCaptain', 5, 4, 4, 'guard'], ['spear', 9, 3], ['spear', 9, 5], ['infantry', 8, 4], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 8], ['infantry', 6, 4, 0, 'hold'], ['spear', 5, 6, 0, 'hold'], ['infantry', 5, 2, 0, 'hold']],
  size: [6, 7], spots: [[12, 5], [12, 3], [11, 3], [13, 4], [12, 6]], choose: 'isaHakkari kukburi qaymaz afdal isfahani dildirim jurdik jawali mashtub yazkush zahir ibnMuqaddam',
  win: 'acreCaptain',
  turns: [
    [1, [], N(null, '하틴에서 이긴 지 닷새째, 살라딘은 아크레 성벽 앞에 섰다. 성안에는 사로잡힌 이가 사천 명쯤 갇혀 있었다.')],
    [4, [weaken(0.92, 'infantry-1', 'spear-1', 'spear-2')], X('acreCaptain', '왕도 기사단도 없다. 우리끼리 무엇을 지킨단 말이냐...')],
    [6, [come('infantry-2', 'infantry-3')], A(null, '아크레 사람들이 목숨과 재물을 약속받고 문을 열었다. 살라딘은 갇힌 이들부터 풀어 주었다. 얻은 것은 알아프달과 장수들이 곧 다 나누어 주었다.')],
  ],
});

// 티브닌
export const tibnin = fight('티브닌의 산성', 'frank', `
  mmmmm..mmmmmm
  mmm.cccccmmmm
  mm..c...c.mmm
  mm..c...c..mm
  m...cc.cc...m
  m...........m
  ..f...f...f..
  .............
  .............
  f.....f.....f
  mm.........mm`, {
  bonus: 11,
  me: [['saladin', 6, 8], ['taqi', 5, 7]],
  foe: [['tibninLord', 6, 2, 5, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 6, 4], ['archer', 5, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['cavalry', 2, 5], ['cavalry', 10, 5], ['infantry', 6, 3, 0, 'hold'], ['spear', 3, 3, 0, 'hold'], ['spear', 9, 3, 0, 'hold']],
  size: [6, 7], spots: [[7, 8], [4, 8], [8, 8], [5, 8], [6, 9]], choose: 'qaymaz isaHakkari kukburi isfahani afdal dildirim jurdik jawali mashtub yazkush zahir ibnMuqaddam',
  win: 'tibninLord',
  turns: [
    [1, [], N(null, '티브닌은 높은 산 위의 단단한 성이었다. 타키 앗딘이 먼저 에워쌌다가 살라딘에게 와 달라고 했다.'), X('taqi', '혼자서는 안 되겠습니다. 저 안의 사람들은 정말로 싸웁니다.')],
    [4, [come('spear-3', 'spear-4')], N(null, '투석기를 세우고 밤낮으로 몰아붙였다. 성안의 용감한 이들은 제 믿음을 굳게 지키며 버텼다.')],
    [7, [come('infantry-2')], A(null, '성안 사람들은 가둬 두었던 포로 백여 명을 풀어 말을 전하게 했다. 약속을 받고 성을 비웠다.')],
  ],
});

// 아스칼론. 사로잡힌 왕이 문을 열라고 했다.
export const ascalon = fight('아스칼론의 두 주', 'frank', `
  sssss........f
  ssss..........
  sssccccccc....
  sssc.....c....
  ssc......c..f.
  ssc...........
  ssc......c..f.
  sssc.....c....
  sssccccccc....
  ssss..........
  sssss........f`, {
  bonus: 12,
  me: [['saladin', 12, 5], ['aladil', 11, 6]],
  foe: [['ascalonCaptain', 4, 5, 5, 'guard'], ['spear', 10, 4], ['spear', 10, 6], ['infantry', 9, 5], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 7, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 9], ['infantry', 7, 4, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['spear', 6, 5, 0, 'hold'], ['archer', 5, 4, 0, 'guard']],
  size: [6, 7], spots: [[13, 5], [12, 7], [12, 3], [11, 3], [13, 6]], choose: 'taqi isaHakkari qaymaz kukburi isfahani afdal dildirim jawali mashtub yazkush zahir jurdik',
  win: 'ascalonCaptain',
  turns: [
    [1, [], A(null, '살라딘은 사로잡힌 왕에게 말했다. 이 도시들을 넘겨주면 풀어 주겠다고. 왕이 사람을 보냈으나 아스칼론은 왕의 말을 듣지 않고 모욕했다.'), X('ascalonCaptain', '갇힌 왕의 명령은 명령이 아니다!')],
    [4, [come('infantry-2', 'infantry-3')], A(null, '굴 파는 이들이 바깥담을 뚫었다. 이쪽의 큰 장수 하나가 죽었다.')],
    [8, [come('spear-3')], N(null, '9월 5일, 열나흘 만에 도시가 넘어왔다. 가자와 다룸, 라믈라가 뒤를 이었다. 바닷가의 군대가 모두 모여 예루살렘으로 향했다.')],
  ],
});

// 예루살렘
export const jerusalem = fight('예루살렘의 북쪽 성벽', 'frank', `
  ..f.........f..
  .f...........f.
  ...............
  ...............
  ..f.........f..
  ...............
  cccccc.c.cccccc
  c..c.......c..c
  c.............c
  c....c...c....c
  ccccccccccccccc`, {
  bonus: 14,
  me: [['saladin', 7, 2], ['aladil', 5, 3], ['taqi', 9, 3]],
  foe: [['balian', 7, 8, 5, 'guard'], ['jerusalemKnight', 7, 6, 3, 'hold'], ['spear', 6, 5], ['spear', 8, 5], ['infantry', 5, 5], ['infantry', 9, 5], ['cavalry', 3, 4], ['cavalry', 11, 4], ['archer', 5, 7, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 6, 8, 0, 'hold'], ['infantry', 8, 8, 0, 'hold'], ['spear', 7, 9, 0, 'hold']],
  size: [7, 8], spots: [[6, 2], [8, 2], [7, 1], [4, 2], [10, 2]], choose: 'qaymaz isaHakkari kukburi isfahani mashtub afdal dildirim jawali yazkush zahir jurdik',
  win: 'balian',
  turns: [
    [1, [], A(null, '1187년 9월, 살라딘은 닷새 동안 도시를 돌며 약한 곳을 찾다가 북쪽으로 옮겼다. 투석기를 세우고 싸움이 시작되었다.'), X('balian', '기사가 모자라면 열여섯 살이 넘은 아들들에게 칼을 채워라. 오늘부터 그들이 기사다.')],
    [4, [come('jerusalemKnight', 'infantry-3')], A(null, '날마다 프랑크의 기병이 나와 싸웠다. 장수 이사 이븐 말리크가 죽자 사람들은 그가 아까워 몸을 던져 해자를 건넜다.')],
    [8, [weaken(0.92, 'archer-1', 'archer-2', 'infantry-1', 'infantry-2')], A(null, '화살이 성벽을 덮고 굴 파는 이들이 벽 밑을 뚫었다. 프랑크의 어른들이 모여 목숨을 약속받고 도시를 넘기기로 뜻을 모았다.')],
    [11, [come('balian', 'infantry-4', 'spear-3')], X('balian', '마지막 한 번이다! 약속을 얻으려면 우리가 아직 싸울 수 있다는 걸 보여야 한다!')],
  ],
});

// 티레. 콘라트가 막아 낸 도시. 살라딘이 처음으로 멈춘 곳이라 버티기로 했다.
export const tyre = fight('티레의 겨울', 'frank', `
  sssssssss....ff
  ssssccss......f
  sssc..cs.......
  sssc..cc.......
  ssc............
  ssc............
  ssc............
  sssc..cc.......
  sssc..cs.......
  ssssccss......f
  sssssssss....ff`, {
  me: [['saladin', 12, 5], ['zahir', 13, 4], ['aladil', 11, 6]],
  foe: [['conrad', 5, 5, 6, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['infantry', 7, 5], ['infantry', 8, 5], ['cavalry', 7, 4], ['cavalry', 7, 6], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['cavalry', 4, 4, 0, 'hold'], ['cavalry', 4, 6, 0, 'hold'], ['spear', 6, 5, 0, 'hold']],
  size: [7, 8], spots: [[12, 4], [12, 6], [13, 6], [11, 4], [13, 5]], choose: 'taqi isaHakkari afdal qaymaz isfahani kukburi mashtub dildirim jawali yazkush jurdik',
  win: { hold: 10 },
  turns: [
    [1, [], A(null, '티레는 손바닥이 바다에 놓이고 팔만 뭍에 닿은 도시였다. 콘라트가 그 팔을 바다에서 바다까지 해자로 끊었다. 새도 날아 넘기 어렵다고 했다.'), X('conrad', '늦으셨소, 술탄. 이제 이 도시는 섬이오.')],
    [4, [come('cavalry-3', 'cavalry-4')], A(null, '살라딘과 아들들, 아우, 조카가 번갈아 쳤다. 바다에서는 프랑크의 작은 배가 옆에서 화살을 쏘았다.')],
    [7, [come('conrad', 'spear-3')], A(null, '어느 새벽, 망을 보다 잠든 이집트의 배 다섯 척이 프랑크에게 빼앗겼다.'), X('zahir', '아버지, 바다가 막혔습니다. 한쪽만으로는 이 도시를 못 조입니다.')],
    [10, [], A(null, '비와 추위가 닥치고 장수들은 지쳤다. 살라딘은 1188년 첫날 물러났다. 이븐 알아시르는 이 잘못은 다른 누구도 아닌 살라딘의 것이라고 적었다.')],
  ],
});
