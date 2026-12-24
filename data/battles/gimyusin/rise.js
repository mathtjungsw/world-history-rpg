import { fight as open, come, startle, weaken } from '../liubei/kit.js';
import { adapted as X, guideBy as G, record } from '../lines.js';

// 629년 낭비성부터 649년 도살성까지. 싸운 해와 곳, 함께 간 장수, 말의 줄거리는 『삼국사기』 김유신전과 신라본기를 따른다.
// 맵과 배치, 병력, 턴, 고르는 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-gimyusin.js)에서 정한다.
export const YU = (by, text) => record('삼국사기 김유신전', by, text);
export const SIL = (by, text) => record('삼국사기 신라본기', by, text);
export const LIVES = (by, text) => record('삼국사기 열전', by, text);
export const fight = (title, side, map, data) => open(title, side, map, { mine: 'silla', ...data });

// 서른다섯의 유신이 아버지를 따라간 싸움. 홀로 말을 달려 적장의 머리를 들고 돌아왔다. 고구려 장수의 이름은 전하지 않는다.
export const nangbi = fight('낭비성의 구덩이', 'goguryeo', `
  mm....f..mmmm
  m..........mm
  .........ccc.
  ..f....r.c.c.
  .......r...c.
  .......r.c.c.
  .......r.ccc.
  ..f..........
  m..........mm
  mm...f...mmmm`, {
  me: [['gimyusin', 2, 4], ['gimseohyeon', 1, 5]],
  foe: [['nangbiLord', 10, 4, 3, 'hold'], ['nangbiCaptain', 8, 4, 2], ['infantry', 8, 3], ['spear', 8, 5], ['archer', 9, 2, 0, 'hold'], ['cavalry', 8, 7]],
  size: [5, 6], spots: [[2, 5], [1, 4], [2, 3], [1, 6]], choose: 'yongchun heumsun immalli baengnyong daein',
  win: 'nangbiLord', bonus: 11,
  turns: [
    [1, [startle('goguryeo')], YU(null, '가을 8월, 고구려의 낭비성을 쳤다. 고구려 군사가 나와 맞받아치니 죽은 사람이 많고, 군사들은 다시 싸울 마음이 없었다.'), G('gimseohyeon')('적이 놀라 한 차례를 쉰다. 그 틈에 나아가라. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르면 된다.'), G('gimseohyeon')('지더라도 겪은 만큼 강해진다. ‘자동 전투’보다 네가 직접 움직이는 편이 낫다.')],
    [2, [], YU('gimyusin', '옷깃을 떨치면 옷이 바르게 되고, 벼리를 당기면 그물이 펴진다고 들었습니다. 제가 그 벼리와 옷깃이 되겠습니다.')],
    [3, [come('nangbiCaptain', 'infantry-1', 'spear-1', 'cavalry-1')], X('nangbiCaptain', '구덩이를 말로 뛰어넘는 자가 있다! 저 하나를 막지 못하느냐!')],
    [6, [weaken(0.9, 'nangbiLord')], SIL(null, '세 번 들어가 세 번 나오니, 들어갈 때마다 장수를 베거나 깃발을 뽑아 왔다. 군사들이 이긴 기세를 타고 북을 치며 나아갔다.')],
  ],
});

// 상장군이 되어 처음 이끈 싸움. 가혜성 등 일곱 성을 빼앗고 가혜 나루를 열었다. 성주의 이름은 전하지 않는다.
export const gahye = fight('가혜 나루를 열다', 'baekje', `
  ..f...rr..f...
  ......rr..ccc.
  ..........c.c.
  .f....rr....c.
  ......rr..c.c.
  ......rr..ccc.
  ..............
  .f....rr......
  ......rr..f...
  ..f...rr.....f`, {
  me: [['gimyusin', 2, 4], ['heumsun', 2, 5]],
  foe: [['gahyeLord', 11, 3, 3, 'hold'], ['infantry', 9, 2], ['infantry', 9, 6], ['spear', 9, 4], ['archer', 10, 1, 0, 'hold'], ['archer', 10, 5, 0, 'hold'], ['cavalry', 10, 7]],
  size: [5, 6], spots: [[3, 3], [3, 5], [1, 4], [2, 6], [1, 5]], choose: 'cheonjon jinchun gimchunchu milbon alcheon',
  win: 'gahyeLord', bonus: 11,
  turns: [
    [1, [], YU(null, '가을 9월, 왕이 상장군으로 삼아 백제의 가혜성, 성열성, 동화성 등 일곱 성을 치게 했다.'), X('gimyusin', '마른 길은 두 군데다. 물속에서 싸우지 말고 저들이 물에 들어서게 하라.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('gahyeLord', '대야성을 얻은 뒤로 신라는 막기만 했다. 이번엔 저쪽에서 왔구나.')],
    [7, [weaken(0.9, 'gahyeLord')], YU(null, '크게 이겼다. 이로써 가혜 나루가 열렸다.')],
  ],
});

// 돌아와 왕을 뵙기도 전에 다시 나간 싸움. 백제 장수의 이름은 없어, 대야성을 무너뜨린 윤충으로 각색했다.
export const maeripo = fight('매리포성으로 되돌린 말', 'baekje', `
  f.....f....mm
  ............m
  .cccc......f.
  .c..c........
  ....c....f...
  .c..c........
  .cccc......f.
  ............m
  f....f.....mm`, {
  me: [['gimyusin', 5, 4], ['cheonjon', 3, 4]],
  foe: [['yunchung', 11, 4, 4], ['cavalry', 8, 2], ['cavalry', 8, 6], ['infantry', 8, 4], ['spear', 9, 3], ['spear', 9, 5], ['archer', 10, 4], ['infantry', 7, 7]],
  size: [5, 6], spots: [[5, 3], [5, 5], [4, 2], [4, 6], [3, 3]], choose: 'heumsun jinchun milbon gimchunchu alcheon',
  win: 'yunchung', bonus: 9,
  turns: [
    [1, [], YU(null, '정월, 돌아와 아직 왕을 뵙지 못했는데 급한 소식이 왔다. 백제의 큰 군사가 매리포성을 친다는 것이었다. 유신은 명을 듣고 곧 떠나 처자도 만나지 않았다.'), X(null, '이 싸움의 백제 장수는 기록에 이름이 없다. 세 해 전 대야성을 빼앗은 윤충으로 각색했다.')],
    [3, [come('yunchung', 'archer-1')], X('yunchung', '김유신은 막 돌아갔다 들었다. 갑옷도 벗지 않고 되돌아왔단 말이냐?')],
    [6, [weaken(0.9, 'yunchung')], YU(null, '맞받아쳐 달아나게 하고 이천 명을 베었다.')],
  ],
});

// 서라벌 안에서 벌어진 싸움. 열흘을 서로 치고 막다가 유신이 반란군을 깨뜨렸다.
export const myeonghwal = fight('명활성의 반란', 'bidam', `
  ..f.......mmmm
  .........ccc.m
  .f......cc.c.m
  ........c..c..
  ...........c..
  ........c..c..
  .f......cc.c.m
  .........ccc.m
  ..f.......mmmm`, {
  theme: 'night', me: [['gimyusin', 2, 4], ['alcheon', 2, 5]],
  foe: [['bidam', 10, 4, 4, 'hold'], ['yeomjong', 8, 3, 3], ['infantry', 7, 4], ['infantry', 7, 5], ['spear', 7, 2], ['spear', 7, 6], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 6, 0, 'hold']],
  size: [5, 6], spots: [[2, 3], [1, 4], [2, 6], [1, 5], [1, 3]], choose: 'heumsun cheonjon gimchunchu milbon jinchun',
  win: 'bidam', bonus: 11,
  turns: [
    [1, [], YU(null, '비담 등은 명활성에 머물고 왕의 군사는 월성에 진을 쳐, 열흘을 치고 막아도 결판이 나지 않았다.'), X('gimyusin', '어제 떨어진 별은 하늘로 돌아갔다. 저들도 그 이야기를 들었다. 지금이다.')],
    [3, [come('yeomjong', 'infantry-1', 'infantry-2', 'spear-1', 'spear-2')], X('yeomjong', '별이 도로 올라가다니, 그럴 리가 없다! 흔들리지 마라!')],
    [7, [weaken(0.88, 'bidam')], YU(null, '장수와 군사들을 다그쳐 힘껏 치니 비담 등이 져서 달아났다.')],
  ],
});

// 힘이 다한 싸움을 비녕자와 아들 거진, 종 합절이 되살렸다. 백제 장수 의직의 이름은 백제본기에 있다.
export const musan = fight('무산성 아래의 소나무', 'baekje', `
  mmm...f...ccc
  mm........c.c
  m..........cc
  ...f.........
  ......f......
  .............
  ...f.....f...
  m............
  mm........f..
  mmm...f...mmm`, {
  me: [['gimyusin', 2, 5], ['binyeongja', 3, 5]],
  foe: [['uijik', 11, 5, 4], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 3], ['spear', 9, 7], ['cavalry', 7, 2], ['cavalry', 7, 8], ['archer', 10, 4], ['archer', 10, 6]],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 5], [3, 3], [3, 7], [1, 4]], choose: 'geojin hapjeol heumsun cheonjon milbon jinchun alcheon',
  win: 'uijik', bonus: 10,
  turns: [
    [1, [], YU(null, '겨울 10월, 백제 군사가 무산, 감물, 동잠의 세 성을 에워쌌다. 유신이 보병과 기병 일만으로 막았으나 힘겨운 싸움에 기운이 다했다.'), LIVES('gimyusin', '날이 추워진 뒤에야 소나무와 잣나무가 늦게 시드는 것을 안다 했네. 오늘 일이 급하네. 그대가 아니면 누가 여러 사람의 마음을 일으키겠는가?')],
    [2, [], LIVES('binyeongja', '이 많은 사람 가운데 저에게 일을 맡기시니 저를 알아주신 것입니다. 마땅히 죽음으로 갚겠습니다.')],
    [4, [come('uijik', 'archer-1', 'archer-2')], X('uijik', '한 사람이 창을 비껴들고 온다. 저자를 막아라! 뒤에 또 오느냐?')],
    [7, [weaken(0.88, 'uijik')], YU(null, '군사들이 이를 보고 감격하여 다투어 나아가 삼천 명을 베었다.')],
  ],
});

// 의직이 요거성 등 십여 성을 빼앗자 세 길로 나누어 협공했다.
export const yogeo = fight('세 길로 나눈 군사', 'baekje', `
  ..f......f...
  .............
  .....mm......
  .....mm...f..
  .............
  ..f.......f..
  .............
  .....mm......
  .....mm...f..
  .............
  ..f......f...`, {
  me: [['gimyusin', 1, 5]],
  foe: [['uijik', 10, 5, 4], ['cavalry', 8, 2], ['cavalry', 8, 8], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 8, 5], ['archer', 9, 4], ['archer', 9, 6], ['infantry', 11, 5]],
  size: [6, 7], spots: [[2, 1], [3, 1], [2, 9], [3, 9], [2, 4], [2, 6]], choose: 'heumsun cheonjon jinchun milbon alcheon gimchunchu pumil',
  win: 'uijik', bonus: 9,
  turns: [
    [1, [], SIL(null, '3월, 백제 장군 의직이 서쪽 변경을 쳐 요거 등 십여 성을 빼앗았다. 유신은 군사를 세 길로 나누어 끼고 쳤다.'), X('gimyusin', '산 북쪽과 남쪽, 가운데. 셋이 한꺼번에 닿으면 저들은 돌아볼 곳이 없다.')],
    [3, [come('uijik', 'archer-1', 'archer-2')], X('uijik', '무산에서 진 빚을 갚으려 했더니, 또 저 깃발이냐.')],
    [6, [weaken(0.88, 'uijik')], SIL(null, '백제 군사가 져서 달아나자 뒤쫓아 거의 다 죽였다.')],
  ],
});

// 대량성 밖에서 거짓으로 져서 옥문곡으로 꾀어냈다. 백제 장군 여덟을 사로잡았으나 이름은 전하지 않는다.
export const okmun = fight('옥문곡의 매복', 'baekje', `
  mmmmmmmmmmmm
  mm...ff..mmm
  m..........m
  m..........c
  ...........c
  ...........c
  m..........c
  m..........m
  mm..ff...mmm
  mmmmmmmmmmmm`, {
  me: [['gimyusin', 2, 4]],
  foe: [['daeryangLord', 10, 4, 4], ['baekjeCaptain', 8, 5, 3], ['cavalry', 6, 4], ['cavalry', 6, 5], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 8, 3], ['archer', 9, 5], ['archer', 9, 3]],
  size: [6, 7], spots: [[5, 1], [6, 1], [4, 8], [5, 8], [2, 5], [2, 3]], choose: 'heumsun cheonjon jinchun milbon alcheon gimchunchu pumil',
  win: 'daeryangLord baekjeCaptain', bonus: 10,
  turns: [
    [1, [startle('baekje')], YU(null, '대량성 밖에 이르자 백제가 맞서 막았다. 거짓으로 져서 이기지 못하는 체하며 옥문곡에 이르렀다. 백제는 얕보고 크게 몰려왔다.'), X('gimyusin', '아직이다. 저들의 꼬리까지 골짜기에 들어오면 북을 친다.')],
    [3, [come('daeryangLord', 'baekjeCaptain', 'archer-1', 'archer-2')], X('baekjeCaptain', '수풀이 움직인다…? 함정이다, 물러서라!')],
    [7, [weaken(0.88, 'daeryangLord', 'baekjeCaptain')], YU(null, '숨은 군사가 일어나 앞뒤를 쳐 크게 이겼다. 백제 장군 여덟을 사로잡고 천 명을 베었다.')],
  ],
});

// 악성 등 열두 성을 빼앗은 싸움
export const akseong = fight('악성에 오른 깃발', 'baekje', `
  mmm...f...mmm
  mm........mmm
  m.....cccc.mm
  ......c..c...
  ..f......c...
  .........c...
  ..f...c..c...
  m.....cccc.mm
  mm........mmm
  mmm...f...mmm`, {
  me: [['gimyusin', 1, 4]],
  foe: [['akseongLord', 8, 4, 4, 'hold'], ['infantry', 5, 4], ['infantry', 5, 5], ['spear', 6, 3, 0, 'hold'], ['spear', 6, 6, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 7, 0, 'hold'], ['cavalry', 10, 4], ['cavalry', 10, 6]],
  size: [6, 7], spots: [[2, 3], [2, 6], [1, 3], [1, 5], [0, 4], [1, 6]], choose: 'heumsun cheonjon jinchun milbon alcheon gimchunchu pumil',
  win: 'akseongLord', bonus: 11,
  turns: [
    [1, [], YU(null, '이긴 기세를 타고 백제 땅으로 들어가 악성 등 열두 성을 쳐서 빼앗았다.'), X('gimyusin', '두 분의 뼈는 고향으로 돌아갔다. 이제 산 사람들의 땅을 찾을 차례다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('akseongLord', '장군 여덟을 돌려받자마자 성을 잃을 수는 없다. 문을 닫아걸어라!')],
    [8, [weaken(0.88, 'akseongLord')], YU(null, '이만여 명을 베고 구천 명을 사로잡았다. 왕은 공을 따져 이찬으로 올렸다.')],
  ],
});

// 상주행군대총관이 되어 다시 진례 등 아홉 성을 친 싸움
export const jinrye = fight('진례의 아홉 성', 'baekje', `
  ..ccc...f....f
  ..c.c.........
  ....c....ccc..
  ..ccc....c.c..
  ...........c..
  .f.......c.c..
  .........ccc..
  ..............
  ..f...f.....f.
  ..............`, {
  me: [['gimyusin', 1, 8]],
  foe: [['jinryeCastle', 10, 4, 4, 'hold'], ['baekjeCaptain', 3, 2, 3], ['infantry', 5, 3], ['infantry', 8, 4], ['spear', 7, 6], ['archer', 2, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 7, 2], ['cavalry', 12, 7]],
  size: [6, 7], spots: [[2, 9], [3, 8], [1, 7], [0, 8], [2, 7], [4, 9]], choose: 'heumsun cheonjon jinchun milbon alcheon gimchunchu pumil',
  win: 'jinryeCastle baekjeCaptain', bonus: 12,
  turns: [
    [1, [], YU(null, '상주행군대총관이 되어 다시 적의 땅에 들어가 진례 등 아홉 성을 무찔렀다.'), X('gimyusin', '성이 둘이면 서로 바라본다. 가까운 쪽의 눈부터 가려라.')],
    [4, [come('baekjeCaptain', 'cavalry-1', 'cavalry-2')], X('jinryeCastle', '봉화를 올려라! 저쪽 성에서 군사가 나오면 함께 친다!')],
    [8, [weaken(0.88, 'jinryeCastle', 'baekjeCaptain')], YU(null, '구천여 명을 베고 육백 명을 사로잡았다.')],
  ],
});

// 열흘을 싸운 끝에 첩자에게 거짓 소식을 흘려 이긴 싸움
export const dosal = fight('도살성의 거짓 소식', 'baekje', `
  .cccc...f....f
  .c..c.........
  ....c..rr.....
  .c..c..rr..f..
  .cccc.........
  .......rr.....
  ..f....rr.....
  ...........f..
  .......rr.....
  ...f...rr....f`, {
  me: [['gimyusin', 4, 2], ['jukji', 3, 5]],
  foe: [['eunsang', 12, 4, 5], ['jeongjung', 10, 2, 3], ['jagyeon', 10, 7, 3], ['infantry', 9, 4], ['infantry', 9, 6], ['spear', 10, 4], ['cavalry', 9, 1], ['cavalry', 9, 8], ['archer', 11, 3], ['archer', 11, 6]],
  size: [6, 7], spots: [[5, 1], [5, 3], [5, 5], [4, 5], [3, 1], [2, 5]], choose: 'cheonjon jinchun heumsun milbon alcheon gimchunchu',
  win: 'eunsang', bonus: 11,
  turns: [
    [1, [startle('baekje')], YU(null, '첩자가 돌아가 은상에게 알렸다. 은상 등은 군사가 더 온다 여겨 의심하고 두려워하지 않을 수 없었다.'), X('gimyusin', '올 구원군은 없다. 저들이 뒤를 돌아보는 동안이 우리의 구원군이다. 모두 나가자!')],
    [3, [come('jeongjung', 'jagyeon', 'cavalry-1', 'cavalry-2')], X('eunsang', '하루만 늦게 쳤어야 했나. 아니, 하루 먼저 쳤어야 했나…!')],
    [8, [weaken(0.86, 'eunsang')], YU(null, '달솔 정중을 사로잡고 좌평 은상과 달솔 자견을 베었다. 말 일만 마리와 갑옷 천팔백 벌을 얻었다.')],
  ],
});
