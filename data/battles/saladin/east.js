import { A, N, X, come, fight, startle, weaken } from './kit.js';

// 1182년부터 1185년. 요르단강에서 티그리스강까지

// 카우카브 언덕 아래. 서쪽에서는 벨부아르의 싸움이라 부른다.
export const belvoir = fight('카우카브 언덕 아래', 'frank', `
  mmmff......r..
  mm.........rr.
  m...f.......r.
  ............r.
  ...f.....f.rr.
  ...........r..
  ...f.....f.rr.
  ............r.
  m...f.......r.
  mm.........rr.
  mmmff......r..`, {
  bonus: 11,
  me: [['saladin', 10, 5], ['taqi', 9, 3], ['farrukhshah', 9, 7]],
  foe: [['baldwin4', 3, 5, 5, 'hold'], ['raymond', 4, 7, 4, 'hold'], ['spear', 6, 4], ['spear', 6, 6], ['cavalry', 6, 2], ['cavalry', 6, 8], ['archer', 5, 5], ['archer', 5, 3], ['infantry', 5, 7, 0, 'hold'], ['cavalry', 2, 6, 0, 'hold'], ['spear', 3, 3, 0, 'hold'], ['spear', 3, 8, 0, 'hold']],
  size: [6, 7], spots: [[10, 4], [10, 6], [10, 3], [10, 7], [8, 5]], choose: 'dildirim isaHakkari buri jurdik ibnMuqaddam isfahani jawali mashtub yazkush',
  win: 'raymond',
  turns: [
    [1, [], A(null, '1182년 여름, 살라딘이 요르단강을 건너자 프랑크가 카우카브 언덕 아래로 내려와 진을 쳤다. 화살을 퍼부어도 움직이지 않았다.'), X('saladin', '저들이 안 오면 우리가 간다. 조카 둘이 양쪽에서 들어가라.')],
    [4, [come('raymond', 'cavalry-3')], A(null, '타키 앗딘과 파루크샤가 달려들어 거센 싸움이 벌어졌다.')],
    [7, [come('baldwin4', 'infantry-1', 'spear-3')], X('baldwin4', '나를 가마에 태워라. 말에 오를 수 없어도 보이는 곳에 있어야 한다.'), A(null, '프랑크는 서로 등을 붙인 채 물러났고, 살라딘도 더 쫓지 않고 다마스쿠스로 돌아갔다.')],
  ],
});

// 베이루트. 바다와 땅에서 함께 에워쌌다.
export const beirut = fight('베이루트의 사흘', 'frank', `
  sssss........mm
  ssss..........m
  sss.cccc......m
  sss.c..c.......
  ss..c..........
  ss..c..c.......
  sss.c..c.......
  sss.cccc......m
  ssss..........m
  sssss........mm
  ssssss..f...mmm`, {
  bonus: 10,
  me: [['saladin', 12, 5], ['aladil', 11, 4]],
  foe: [['beirutCaptain', 5, 4, 4, 'guard'], ['spear', 9, 4], ['spear', 9, 6], ['infantry', 8, 5], ['archer', 7, 4], ['archer', 7, 6], ['cavalry', 8, 1], ['cavalry', 8, 9], ['archer', 6, 3, 0, 'guard'], ['infantry', 6, 5, 0, 'hold'], ['spear', 5, 6, 0, 'hold']],
  size: [6, 7], spots: [[12, 4], [12, 6], [11, 6], [13, 5], [11, 3]], choose: 'farrukhshah taqi isaHakkari dildirim jurdik buri isfahani jawali mashtub yazkush',
  win: 'beirutCaptain',
  turns: [
    [1, [], A(null, '이집트 함대가 바다로, 살라딘이 땅으로 와서 베이루트를 에워쌌다.'), X('aladil', '배에서 깃발이 올랐습니다. 형님, 지금입니다.')],
    [4, [come('infantry-1', 'spear-3')], X('beirutCaptain', '성벽만 믿어라. 사흘만 버티면 트리폴리에서 배가 온다!')],
    [6, [], A(null, '며칠을 쳤으나 성은 넘어오지 않았다. 그때 하란의 쿠크부리에게서 편지가 왔다. “유프라테스강을 건너십시오. 제가 돕겠습니다.”')],
    [8, [], X('saladin', '베이루트는 달아나지 않는다. 강을 건너자.')],
  ],
});

// 모술. 너무 큰 도시였다. 공을 세우지 못하고 물러난 싸움이라 버티기로 했다.
export const mosul = fight('모술의 성벽', 'zengid', `
  cccccccccccccc
  c.....cc.....c
  c............c
  cccc..cc..cccc
  ..............
  ..............
  f...f....f...f
  ..............
  ..f........f..
  ..............
  rrrr......rrrr`, {
  names: { infantry: '모술 시민' },
  me: [['saladin', 7, 8], ['kukburi', 6, 7], ['jawali', 8, 7]],
  foe: [['mujahid', 7, 2, 4, 'hold'], ['izzMasud', 5, 2, 5, 'hold'], ['infantry', 4, 4], ['infantry', 9, 4], ['spear', 5, 5], ['spear', 8, 5], ['archer', 4, 2, 0, 'guard'], ['archer', 9, 2, 0, 'guard'], ['cavalry', 2, 5], ['cavalry', 11, 5], ['infantry', 6, 4], ['infantry', 7, 4, 0, 'hold']],
  size: [7, 8], spots: [[5, 8], [9, 8], [7, 9], [6, 9], [5, 7]], choose: 'taqi buri isaHakkari dildirim isfahani jurdik yazkush ibnMuqaddam mashtub',
  win: { hold: 9 },
  turns: [
    [1, [], A(null, '1182년 가을, 살라딘은 몇 사람만 데리고 모술 가까이 가 보았다. 성가퀴마다 싸울 사람이 서 있고, 구경 나온 시민까지 벽을 메웠다.'), A('saladin', '너희가 나를 속였다. 될 일이 아닌 것을 된다고 했구나.')],
    [3, [], A(null, '타키 앗딘이 우겨 투석기 하나를 세우자 성안에서 아홉 대를 세웠고, 시민들이 뛰어나와 그 하나마저 빼앗아 갔다.')],
    [5, [come('infantry-4', 'mujahid')], A(null, '한 시민이 쇠못 박힌 신을 벗어 자왈리의 가슴에 던졌다.'), A('jawali', '모술 사람들은 듣도 보도 못한 것으로 싸웁니다. 신발에 맞고는 다시 싸울 수 없습니다!')],
    [7, [come('izzMasud', 'cavalry-1', 'cavalry-2')], X('izzMasud', '하마에서 진 빚을 여기서 갚자!')],
    [9, [], A(null, '살라딘은 모술을 얻지 못하고 신자르로 떠났다.')],
  ],
});

// 신자르. 밤에 한쪽 담이 열렸다.
export const sinjar = fight('신자르의 밤', 'zengid', `
  mmmmff....ffm
  mmm.........m
  mm..ccccc...m
  m...c...c....
  m...c...c....
  m.......c....
  m...c...c....
  mm..ccccc....
  mmm..........
  mmmm........m
  mmmmmf....fmm`, {
  name: '신자르', bonus: 10,
  me: [['saladin', 10, 8], ['kukburi', 9, 9]],
  foe: [['sharafSinjar', 6, 4, 4, 'guard'], ['spear', 9, 5], ['spear', 6, 8], ['infantry', 9, 3], ['archer', 7, 6, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['cavalry', 11, 3], ['cavalry', 4, 8], ['infantry', 5, 5, 0, 'hold'], ['spear', 3, 5, 0, 'hold']],
  size: [5, 6], spots: [[11, 7], [8, 9], [10, 9], [11, 8], [9, 8]], choose: 'taqi isaHakkari buri dildirim jurdik isfahani jawali yazkush ibnMuqaddam mashtub',
  win: 'sharafSinjar',
  turns: [
    [1, [], A(null, '신자르는 모술 임금의 아우 샤라프 앗딘이 지키고 있었다. 살라딘은 도우러 오던 모술 군대부터 길에서 깨뜨렸다.')],
    [4, [weaken(0.93, 'archer-1', 'archer-2', 'infantry-2')], A(null, '성안의 쿠르드 장수 하나가 몰래 편지를 보내, 자기가 맡은 쪽으로 오라고 했다. 살라딘은 밤에 그쪽 담을 넘겨받았다.'), X('kukburi', '문이 정말 열려 있습니다. 함정이 아니었군요.')],
    [6, [come('sharafSinjar', 'spear-3')], X('sharafSinjar', '담이 넘어갔다고? 안쪽 성채는... 아니, 안전을 약속받아라.')],
  ],
});

// 아미드. 화살에 편지를 묶어 쏘았다.
export const amid = fight('아미드의 검은 성벽', 'zengid', `
  ccccccccccccc
  c...........c
  c....c.c....c
  c...........c
  ccccc...ccccc
  .............
  ..f.......f..
  .............
  rr.........rr
  rrr.......rrr
  .rrrr...rrrr.`, {
  name: '아미드', bonus: 12,
  me: [['saladin', 6, 8], ['taqi', 5, 7]],
  foe: [['ibnNisan', 6, 1, 4, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 6, 4], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['cavalry', 3, 5], ['cavalry', 9, 5], ['infantry', 5, 2, 0, 'hold'], ['infantry', 7, 2, 0, 'hold'], ['spear', 6, 3, 0, 'hold']],
  size: [6, 7], spots: [[7, 7], [4, 7], [8, 7], [5, 8], [7, 8]], choose: 'kukburi isaHakkari buri dildirim isfahani jurdik jawali fadil mashtub yazkush ibnMuqaddam',
  win: 'ibnNisan',
  turns: [
    [1, [], A('ibnNisan', '스스로를 위해 싸워라! 곡식도 돈도 내줄 것은 없다.'), A(null, '이븐 니산은 창고가 가득한데도 성안 사람들에게 한 줌도 나누지 않았다. 사람들은 오래전부터 그를 미워했다.')],
    [4, [weaken(0.92, 'infantry-1', 'spear-1', 'spear-2', 'archer-1', 'archer-2')], A(null, '살라딘은 화살에 글을 묶어 쏘게 했다. 따르면 잘 대해 주겠다는 약속이었다. 사람들이 싸움을 멈추기 시작했다.')],
    [7, [come('infantry-2', 'infantry-3')], A(null, '굴 파는 이들이 벽에 닿자 이븐 니산은 집안 여인들을 카디 알파딜에게 보내 목숨을 빌었다.')],
    [9, [], A(null, '성을 넘겨받은 살라딘은 약속대로 도시를 누르 앗딘 이븐 카라 아르슬란에게 주었다. 백만 디나르가 넘는 물건이 들어 있다는 말을 듣고도 그대로 주었다.'), A('saladin', '뿌리를 주면서 가지를 아끼겠느냐.')],
  ],
});

// 알레포의 푸른 광장. 아우를 잃었다.
export const aleppoGreen = fight('푸른 광장', 'zengid', `
  ccc..ccc..ccc
  c...........c
  c..c.....c..c
  ccc..ccc..ccc
  .............
  f...f...f...f
  .............
  ..f.......f..
  .............
  .............
  rrrrrr.rrrrrr`, {
  name: '알레포', bonus: 11,
  me: [['saladin', 6, 8], ['buri', 7, 7]],
  foe: [['imadZengi', 6, 2, 4, 'hold'], ['spear', 4, 4], ['spear', 8, 4], ['infantry', 6, 5], ['archer', 5, 4], ['archer', 7, 4], ['cavalry', 3, 5], ['cavalry', 9, 5], ['infantry', 4, 2, 0, 'hold'], ['infantry', 8, 2, 0, 'hold'], ['spear', 6, 1, 0, 'hold']],
  size: [6, 7], spots: [[5, 7], [4, 8], [8, 8], [5, 9], [7, 9]], choose: 'taqi isaHakkari kukburi dildirim isfahani jurdik jawali mashtub fadil yazkush ibnMuqaddam',
  win: 'imadZengi',
  turns: [
    [1, [], A(null, '1183년, 살라딘은 알레포 앞 푸른 광장에 진을 치고 며칠을 싸웠다. 그러고는 언덕으로 옮겨 집을 짓겠다는 듯 벽돌을 나르게 했다.'), X('buri', '형님, 제가 앞에 서겠습니다. 오늘은 말이 아주 가볍습니다.')],
    [4, [come('infantry-2', 'infantry-3')], A(null, '살라딘의 막내아우 부리가 무릎을 찔렸다. 용감하고 너그럽고 참을성 있는 젊은이였다.')],
    [7, [come('imadZengi', 'spear-3')], X('imadZengi', '병사들에게 줄 돈이 없다. 옷까지 팔란 말이냐... 차라리 신자르로 돌아가겠다.')],
    [9, [], A(null, '이마드 앗딘은 알레포를 내주고 신자르를 받았다. 시리아의 주인이 하나가 되었다.')],
  ],
});

// 알풀라의 보병. 싸우러 나오지 않는 적을 닷새 동안 두드렸다.
export const fula = fight('알풀라의 닷새', 'frank', `
  ff....mmmm...f
  f...mmm..mmm..
  ....m......m..
  ....f......f..
  ..............
  ..............
  ..f...f...f...
  ..............
  .........f....
  f............f
  ff....f.....ff`, {
  bonus: 12,
  me: [['saladin', 7, 9], ['jurdik', 6, 8], ['jawali', 8, 8]],
  foe: [['guy', 7, 2, 4, 'guard'], ['humphrey', 11, 6, 3], ['spear', 6, 4], ['spear', 9, 4], ['infantry', 7, 5], ['infantry', 8, 5], ['archer', 6, 3], ['archer', 9, 3], ['cavalry', 12, 5], ['cavalry', 12, 7], ['reynald', 8, 2, 4, 'hold'], ['spear', 7, 3, 0, 'hold'], ['spear', 8, 3, 0, 'hold']],
  size: [7, 8], spots: [[5, 9], [9, 9], [4, 8], [10, 9], [6, 9]], choose: 'taqi isaHakkari kukburi dildirim isfahani mashtub yazkush ibnMuqaddam zahir fadil',
  win: 'guy',
  turns: [
    [1, [], N(null, '1183년 가을, 살라딘이 요르단강을 건너 베이산을 불태우고 아인 잘루트에 진을 쳤다. 자르디크와 자왈리가 앞서 가다가 카라크에서 오던 군대를 만났다.'), X('jurdik', '저기 카라크의 깃발입니다. 아직 우리를 못 봤습니다.')],
    [3, [weaken(0.92, 'humphrey', 'cavalry-1', 'cavalry-2')], N(null, '카라크의 군대는 거의 다 죽거나 사로잡혔고, 이쪽에서는 한 사람만 돌아오지 못했다.')],
    [6, [], N(null, '프랑크는 보병이 기병을 에워싼 채 걸었다. 화살을 맞아도 줄을 풀지 않았다.'), X('saladin', '저 껍데기를 깨지 못하면 기사는 다치지도 않는다.')],
    [9, [come('guy', 'reynald', 'spear-3', 'spear-4')], N(null, '적은 끝내 산에 기대어 나오지 않았다. 살라딘은 먹을 것이 떨어져 돌아갔다.')],
  ],
});

// 카라크. 두 해에 걸쳐 두드린 성이다.
export const karak = fight('카라크의 투석기 일곱 대', 'frank', `
  mmmcccccccmmm
  mmmc.....cmmm
  mm.c.....c.mm
  mm.cc...cc.mm
  mm..c...c..mm
  m...........m
  m..f.....f..m
  m...........m
  ....f...f....
  .............
  f...........f`, {
  bonus: 13,
  me: [['saladin', 6, 8], ['aladil', 7, 8]],
  foe: [['reynald', 6, 2, 5, 'guard'], ['humphrey', 5, 4, 3, 'hold'], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 6, 5], ['archer', 4, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['infantry', 7, 4, 0, 'hold'], ['cavalry', 3, 5], ['cavalry', 9, 5], ['infantry', 6, 3, 0, 'hold'], ['archer', 6, 1, 0, 'guard']],
  size: [6, 7], spots: [[5, 8], [6, 9], [8, 9], [4, 9], [8, 7]], choose: 'taqi isaHakkari kukburi dildirim jurdik isfahani jawali mashtub yazkush zahir fadil ibnMuqaddam',
  win: 'reynald',
  turns: [
    [1, [], A(null, '카라크의 주인 르노는 휴전 때에도 대상을 덮치고 홍해에 배를 띄웠다. 살라딘은 바깥 마을을 빼앗고 투석기 일곱 대로 밤낮없이 돌을 던졌다.'), X('reynald', '술탄이 또 오셨군! 술은 없고 돌은 많다!')],
    [4, [come('infantry-2', 'cavalry-1')], X('aladil', '이집트에서 온 병사들이 도랑을 메우고 있습니다. 화살이 비처럼 옵니다.')],
    [7, [come('humphrey', 'infantry-3')], A(null, '성과 마을 사이에는 깊이 예순 자쯤 되는 도랑이 있었다. 돌과 흙으로 메우려 했으나 성벽의 화살이 막았다.')],
    [10, [], A(null, '프랑크의 왕이 군대를 모아 달려왔다. 살라딘은 이번에도 성을 얻지 못하고 돌아섰다.')],
  ],
});

// 마야파리킨. 주인을 잃은 성을 지키는 사람이 있었다.
export const mayyafariqin = fight('마야파리킨', 'zengid', `
  mmm..cccc..mm
  mm...c..c...m
  m....c..c...m
  .....cc.c....
  .............
  ..f.......f..
  .............
  .....f.......
  .............
  m...........m
  mm..f....f.mm`, {
  name: '마야파리킨', bonus: 11,
  me: [['saladin', 6, 8], ['mashtub', 5, 7]],
  foe: [['yarnaqash', 6, 2, 5, 'guard'], ['spear', 5, 4], ['spear', 8, 4], ['infantry', 7, 4], ['archer', 7, 2, 0, 'guard'], ['archer', 6, 1, 0, 'guard'], ['cavalry', 2, 4], ['cavalry', 10, 4], ['infantry', 7, 3, 0, 'hold'], ['spear', 3, 2, 0, 'hold'], ['spear', 10, 2, 0, 'hold']],
  size: [6, 7], spots: [[7, 8], [4, 8], [8, 8], [6, 9], [5, 9]], choose: 'taqi isaHakkari dildirim kukburi jurdik isfahani jawali fadil yazkush zahir ibnMuqaddam',
  win: 'yarnaqash',
  turns: [
    [1, [], A(null, '1185년 여름, 마야파리킨의 임금이 죽었다. 어린 아들과 부인이 남았고, 장수 야르나카시가 성을 지켰다.'), X('yarnaqash', '내 임금의 집에 여인과 아이뿐이라고 쉽게 보지 마라!')],
    [4, [come('spear-3', 'spear-4')], A(null, '야르나카시는 잘 싸웠고, 살라딘의 병사가 많이 다쳤다.')],
    [7, [startle('zengid')], A(null, '살라딘은 부인에게 사람을 보내 딸들을 자기 아들들과 혼인시키자고 했다. 그러고는 야르나카시에게 전했다. “그대는 누구를 위해 싸우는가? 부인은 이미 나와 약속했다.”')],
  ],
});
