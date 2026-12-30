import { CAMP, D, G, LATE, Q, SIEGE, SYRIA, T, X, come, fight, startle, weaken } from './kit.js';

// 기원전 1340년~1325년 무렵으로 가정. 유프라테스를 건넌 해부터 카스카의 고원까지

// 미탄니 조약 머리말. 이수와
export const isuwa = fight('강을 건넌 사람들', 'isuwa', `
  m...f....f..m
  ....ccc......
  ....c.c......
  .............
  .f.......f...
  .............
  ......f......
  .............
  f...........f
  .............
  .............
  rrr.rrr.rrrrr`, {
  region: 'highland',
  me: [['suppiluliuma', 6, 10], ['himuiliSP', 5, 10]],
  foe: [['isuwaHeadSP', 5, 3, 1, 'hold'], ['runawayHeadSP', 8, 4, 1], ['spear', 4, 4, 0, 'guard'], ['spear', 6, 4, 0, 'guard'], ['archer', 3, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['infantry', 3, 6], ['infantry', 9, 6], ['infantry', 7, 6], ['chariot', 11, 4]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [4, 9], [7, 9]], choose: SYRIA.replace(' antaratliSP', ''),
  win: 'runawayHeadSP isuwaHeadSP',
  turns: [
    [1, [], T(null, '아버지 때에 하티의 여러 고을 사람들이 달아나 이수와에 들어가 살고 있었다. 왕은 유프라테스를 건너 이수와를 단번에 이겼다고 적었다.'), X('himuiliSP', '저쪽 사람들 말씨가 우리하고 같습니다. 어머니 고향 말씨인데요.'), G('원래 우리 고을 사람들일세. 도로 데려가려고 왔네. 저 사람들 생각은 다르겠지만.')],
    [4, [come('infantry-1', 'infantry-2', 'chariot-1')], X('runawayHeadSP', '도시가 탈 때 왕은 어디 계셨소? 우리는 여기서 새로 집을 지었소!')],
    [7, [weaken(0.84, 'isuwaHeadSP', 'runawayHeadSP')], X('isuwaHeadSP', '미탄니 왕이 곧 온다고 했다. 곧이라고. 곧이 언제냐?')],
  ],
});

// 샤티와자 조약 앞면 25~29행. 허구로 붙인 우물과 문은 요새에 들어섰다는 뜻의 게임 목표다.
export const kutmar = fight('문턱 너머의 우물', 'isuwa', `
  ..ccccccccc..
  ..c.......c..
  ..c.......c..
  ..c.......c..
  ..ccc..cccc..
  .............
  .ff.......ff.
  ..f.......f..
  ...m.........
  ...........m.
  .............
  .............`, {
  region: 'highland',
  me: [['suppiluliuma', 6, 10]],
  foe: [['infantry', 5, 4, 1, 'guard'], ['spear', 6, 4, 1, 'guard'], ['archer', 3, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 6, 2, 2, 'guard', '쿠트마르의 수비대장'], ['spear', 4, 5], ['spear', 8, 5], ['archer', 6, 6], ['chariot', 1, 5], ['chariot', 11, 5]],
  size: [4, 6], spots: [[5, 10], [7, 10], [5, 9], [7, 9], [6, 11]], choose: SYRIA.replace(' antaratliSP', ''),
  name: '쿠트마르', win: { reach: [[5, 2], [6, 2], [7, 2]], to: '안뜰 우물가' },
  turns: [
    [1, [], T(null, '이수와를 지나 왕이 알셰 땅에 닿았다. 그곳에 쿠트마르라는 요새가 있었다.'), X(null, '전차병이 고삐를 당겼다. “성문 너머로 두레박이 오르내립니다. 저 안에 물이 있다면, 여기서 버틸 수 있는 쪽은 저들입니다.”'), G('내가 안뜰 우물가까지 들어가겠네. 전차가 지날 문을 열어 주게.')],
    [3, [come('chariot-1', 'chariot-2')], X(null, '성 양쪽으로 달리던 전차들이 먼지를 일으키며 한꺼번에 방향을 틀었다.'), X(null, '전차병이 고삐를 당겼다. “말이 저쪽으로 귀를 세웁니다. 제가 듣기 전에 먼저 들었군요.”')],
    [6, [weaken(0.9, 'infantry-1', 'spear-1')], X(null, '성 안에서 누군가 문지기에게 물동이를 건네려다 놓쳤다. 문턱이 젖었다.'), X('suppiluliuma', '저 젖은 돌을 조심해. 우리는 말을 몰고 저 문을 다시 나와야 해.')],
  ],
});

// 미탄니 조약 머리말. 슈타 성
export const suta = fight('슈타의 문', 'mitanni', `
  .cccccccccc..
  .c........c..
  .c........c..
  .c........c..
  .ccc.cc.ccc..
  .............
  .............
  ..f.......f..
  .............
  .............
  .............
  .............`, {
  region: 'levant',
  name: '슈타',
  me: [['suppiluliuma', 6, 10], ['lupakkiSP', 5, 10]],
  foe: [['sutaLordSP', 5, 2, 1, 'hold'], ['hurriHeadSP', 7, 6, 1], ['spear', 4, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 3, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['infantry', 5, 3, 0, 'guard'], ['chariot', 2, 6], ['chariot', 11, 6], ['infantry', 9, 7]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: SYRIA.replace('lupakkiSP ', ''),
  win: 'hurriHeadSP sutaLordSP',
  turns: [
    [1, [], T(null, '왕은 알셰를 지나 슈타 땅에 이르러 그곳을 약탈했다. 그리고 미탄니의 수도 와슈칸니를 찾아 나섰다.'), X('lupakkiSP', '문이 둘입니다. 저는 왼쪽이 좋습니다. 그늘이 있어서요.'), G('자네가 왼쪽이면 나는 오른쪽일세. 먼저 들어간 사람이 물을 먼저 마시네.')],
    [4, [come('chariot-1', 'chariot-2')], X('hurriHeadSP', '투슈라타 왕께 알려라! 여기가 먼저라고! 여기가 정말로 먼저라고!')],
    [7, [weaken(0.84, 'sutaLordSP', 'hurriHeadSP')], X('sutaLordSP', '성벽은 튼튼하다. 문이 둘인 것만 빼면.')],
  ],
});

// 미탄니 조약 머리말. 아라흐티에 모인 니야의 마리얀누
export const arahti = fight('한 번 붙어 보자', 'canaan', `
  ..f.......f...
  ......ccc.....
  ......c.......
  ..............
  .f..........f.
  ..............
  ..............
  ....f....f....
  ..............
  ..............
  ..............
  ..............`, {
  region: 'levant',
  name: '아라흐티',
  me: [['suppiluliuma', 6, 10], ['zitaSP', 7, 10]],
  foe: [['akiyaSP', 8, 2, 1, 'hold'], ['akitTessubSP', 6, 4, 1], ['hismiyaSP', 3, 3], ['asiriSP', 11, 3], ['spear', 7, 3, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 10, 2, 0, 'guard'], ['infantry', 4, 5], ['infantry', 9, 5]],
  size: [4, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [8, 11]], choose: SYRIA.replace('zitaSP ', ''),
  win: 'akitTessubSP akiyaSP',
  turns: [
    [1, [], T(null, '니야의 왕 타쿠와는 화해하러 갔다. 그 사이 동생 아키트테슈브가 전차 귀족들을 모으고 아라흐티의 왕 아키야와 손을 잡았다.'), T('akitTessubSP', '대왕과 한번 싸워 보자!'), G('형은 화해하고 동생은 싸우자고 하는군. 그 집 저녁상이 궁금하네.')],
    [4, [come('infantry-1', 'infantry-2')], X('hismiyaSP', '누구 전차가 제일 빠른지는 오늘 정하자. 어제도 그 얘기로 밤을 새웠다.')],
    [7, [weaken(0.84, 'akiyaSP', 'akitTessubSP')], X('akiyaSP', '우리 도시에서 회의만 한다고 하지 않았소? 전차는 왜 이렇게 많이 온 거요?')],
  ],
});

// 미탄니 조약 머리말. 킨자(카데시)의 왕과 왕자
export const kadesh = fight('칠 생각이 없던 도시', 'kadesh', `
  ...cccccc.....
  ...c....c.....
  ...cc.ccc..ss.
  ...........ss.
  .f..........s.
  ............ss
  .............s
  ..f......f...s
  .............s
  ............ss
  ............s.
  ............s.`, {
  region: 'levant',
  me: [['suppiluliuma', 6, 10], ['hannuttiSP', 5, 10]],
  foe: [['shuttataraSP', 5, 3, 1, 'hold'], ['aitakamaSP', 8, 5, 1], ['chariot', 3, 5], ['chariot', 10, 5], ['chariot', 6, 5], ['spear', 4, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['archer', 5, 1, 0, 'guard'], ['archer', 6, 1, 0, 'guard'], ['infantry', 2, 6]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: SYRIA.replace('hannuttiSP ', ''),
  win: 'aitakamaSP shuttataraSP',
  turns: [
    [1, [], T(null, '왕은 킨자 땅을 칠 생각이 없었다고 적었다. 그런데 슈타타라 왕이 아들 아이타카마와 전차들을 거느리고 싸우러 나왔다.'), X('hannuttiSP', '여긴 이집트 쪽 도시입니다. 안 건드리기로 하셨는데요.'), G('나는 지나가는 길이었네. 저 사람들이 지나가지 말라는군.')],
    [3, [come('chariot-1', 'chariot-2', 'chariot-3')], X('aitakamaSP', '아버지, 할아버지 때에는 파라오하고도 싸웠잖습니까! 이번에는 제가 앞에 서겠습니다!')],
    [6, [weaken(0.84, 'shuttataraSP', 'aitakamaSP')], X('shuttataraSP', '저 녀석이 앞에 서면 나는 어디에 서야 하나. …옆이구나.')],
  ],
});

// 미탄니 조약 머리말. 아비나(다마스쿠스 둘레)
export const abina = fight('이름 넷이 나온 들판', 'canaan', `
  m.....f.....mm
  ............mm
  ..f.......f..m
  ..............
  ..............
  .f............
  ........f.....
  ..............
  ..............
  ...f.......f..
  ..............
  ..............`, {
  region: 'levant',
  name: '아비나',
  me: [['suppiluliuma', 6, 10], ['himuiliSP', 7, 10]],
  foe: [['ariwanaSP', 6, 1, 1, 'hold'], ['wambaduraSP', 3, 3, 1], ['akparuSP', 9, 3], ['artayaSP', 6, 3], ['chariot', 1, 4], ['chariot', 11, 4], ['spear', 5, 2, 0, 'guard'], ['spear', 7, 2, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['archer', 4, 1, 0, 'guard']],
  size: [4, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [8, 11]], choose: SYRIA.replace('himuiliSP ', ''),
  win: 'wambaduraSP artayaSP akparuSP ariwanaSP',
  turns: [
    [1, [], T(null, '왕이 아비나로 가자 아리와나 왕과 귀족 와바두라, 아크파루, 아르타야가 나와 맞섰다.'), X('himuiliSP', '서기가 저쪽 이름을 다 적고 있습니다. 이기기도 전에요.'), G('이름이 넷이니 점토도 넉넉히 개어 두라고 하게.')],
    [3, [come('chariot-1', 'chariot-2')], X('wambaduraSP', '킨자가 하루 만에 무너졌다고? 우리는 이틀은 버틴다!')],
    [6, [weaken(0.84, 'ariwanaSP', 'wambaduraSP')], X('ariwanaSP', '이집트에 보낸 편지는 답이 안 왔다. 세 번째다.')],
  ],
});

// 『업적』 조각 28. 알미나의 진을 덮친 밤
export const almina = fight('나뉘어 온 밤', 'kaska', `
  mm..f....f..mm
  m............m
  ..............
  .f..........f.
  ..............
  ....cc..cc....
  ....c....c....
  ....c....c....
  ....cc..cc....
  ..............
  .f..........f.
  m.....ff.....m`, {
  region: 'mediterranean', theme: 'night', build: 'stockade',
  me: [['suppiluliuma', 6, 7], ['kuwatnazitiSP', 7, 7]],
  foe: [['nightHeadSP', 6, 2, 2], ['torchHeadSP', 7, 10, 1], ['infantry', 5, 3], ['infantry', 8, 3], ['spear', 2, 6], ['spear', 11, 6], ['archer', 4, 2], ['archer', 9, 2], ['infantry', 4, 10], ['infantry', 9, 10], ['archer', 6, 0, 0, 'hold']],
  size: [4, 6], spots: [[5, 6], [6, 6], [7, 6], [8, 6], [6, 8]], choose: CAMP,
  win: 'torchHeadSP nightHeadSP',
  turns: [
    [1, [], Q(null, '알미나에 성을 쌓던 군대에 병이 돌았다. 카스카가 그것을 보고 밤에 군대를 나누어 모든 진을 한꺼번에 덮쳤다.'), X('kuwatnazitiSP', '쌓다 만 성벽입니다. 허리까지는 옵니다.'), G('그럼 허리를 숙이고 싸우세. 횃불부터 끄게. 우리 건 말고.')],
    [3, [come('spear-1', 'spear-2')], X('torchHeadSP', '저 안에 앓는 사람이 반이라더라! 반이면 된다!')],
    [6, [startle('kaska'), weaken(0.84, 'nightHeadSP', 'torchHeadSP')], X('nightHeadSP', '다른 진은 어떻게 됐어? 왜 아무도 말이 없어?')],
  ],
});

// 『업적』 조각 28. 카르케미시의 여드레째
export const carchemish = fight('여드레째 아침', 'mitanni', `
  sss..cccccc...
  sss..c....c...
  sss..cc.ccc...
  ss...........c
  ss.cccccc.cccc
  ss.c.........c
  sssc.........c
  .s.cccc.cc.ccc
  .s............
  ..............
  ...f......f...
  ..............`, {
  region: 'levant',
  name: '카르케미시',
  me: [['suppiluliuma', 7, 10], ['arnuwandaSP', 6, 10], ['piyasiliSP', 8, 10]],
  foe: [['carchemishKingSP', 7, 1, 2, 'hold'], ['lowerGateSP', 7, 7, 1], ['riverGateSP', 4, 3, 1, 'guard'], ['spear', 10, 7, 0, 'guard'], ['archer', 5, 6, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['spear', 9, 4, 0, 'guard'], ['infantry', 7, 5], ['infantry', 11, 5], ['archer', 9, 1, 0, 'guard'], ['infantry', 8, 3, 0, 'guard'], ['chariot', 11, 9]],
  size: [5, 7], spots: [[5, 10], [9, 10], [5, 11], [6, 11], [7, 11], [8, 11], [9, 11]], choose: SIEGE,
  win: 'lowerGateSP carchemishKingSP',
  turns: [
    [1, [], Q(null, '왕은 이레 동안 도시를 에워싸고, 여드레째에 하루 종일 싸움을 벌였다. 강에는 배도 띄웠다.'), X('piyasiliSP', '이레 동안 저 문만 봤습니다. 이제 눈을 감아도 못이 몇 개인지 압니다.'), G('몇 개인가. …아니, 들어가서 세세.')],
    [4, [come('infantry-1', 'chariot-1')], X('lowerGateSP', '이레를 버텼다. 여드레는 못 버틸 줄 아느냐!')],
    [7, [weaken(0.84, 'carchemishKingSP', 'lowerGateSP')], X('carchemishKingSP', '투슈라타의 군대는 안 온다. 알고 있다. 그래도 문은 내가 지킨다.')],
  ],
});

// 『업적』 조각 34. 사피두와의 피타카탈리
export const sapidduwa = fight('글이 끊긴 곳', 'kaska', `
  mm...f....mmm
  m...........m
  ....m........
  .........f...
  ..f..........
  .............
  mm.........mm
  m...........m
  .............
  ....f...f....
  .............
  .............`, {
  region: 'highland',
  me: [['suppiluliuma', 6, 10], ['hannuttiSP', 5, 10], ['urawanniSP', 7, 10]],
  foe: [['pittakatalliSP', 6, 1, 2, 'hold'], ['sapidHeadSP', 7, 4, 1], ['spear', 5, 2, 0, 'guard'], ['spear', 7, 2, 0, 'guard'], ['archer', 3, 1, 0, 'guard'], ['archer', 9, 1, 0, 'guard'], ['infantry', 4, 4], ['infantry', 9, 5], ['infantry', 2, 5], ['spear', 10, 4], ['archer', 8, 3]],
  size: [5, 7], spots: [[4, 10], [8, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: LATE,
  win: 'sapidHeadSP pittakatalliSP',
  turns: [
    [1, [], D(null, '왕이 다리타라 땅에 이를 무렵의 기록은 깨져 있다. 빈자리에 피타카탈리와 사피두와라는 이름을 넣어 읽는 견해가 있다.'), X(null, '이 전투에서는 피타카탈리가 사피두와에서 군대를 모아 왕과 맞섰다고 가정한다.'), X('hannuttiSP', '기다립니까, 갑니까?'), G('예전 같으면 물어보기 전에 달렸지. …가세.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('sapidHeadSP', '왕자를 잃은 왕이래. 그런 사람하고 싸우는 거 아니라고 우리 할머니가 그랬는데.')],
    [7, [weaken(0.84, 'pittakatalliSP', 'sapidHeadSP')], X('pittakatalliSP', '너희는 해마다 온다. 우리도 해마다 다시 짓는다. 누가 먼저 질리나 보자.')],
  ],
});
