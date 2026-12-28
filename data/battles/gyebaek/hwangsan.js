import { fight as open, come, startle, weaken } from '../liubei/kit.js';
import { adapted as X, guideBy as G, record } from '../lines.js';

// 660년 7월 황산벌. 『삼국사기』에는 네 번 싸워 모두 이기고, 반굴과 관창이 뛰어들고, 마지막에 힘이 다해 졌다고만 적혀 있다.
// 네 싸움을 세 진영과 가운데 벌판으로 나눈 것, 맵과 배치, 병력, 턴, 고르는 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-gyebaek.js)에서 정한다.
const SIL = (by, text) => record('삼국사기 신라본기', by, text);
const BAEK = (by, text) => record('삼국사기 백제본기', by, text);
const LIVES = (by, text) => record('삼국사기 열전', by, text);
const fight = (title, map, data) => open(title, 'silla', map, { mine: 'baekje', ...data });

// 첫 싸움. 흠순의 군사가 왼쪽 진영으로 올라온다.
export const leftCamp = fight('첫 번째 싸움, 산 위의 진영', `
  mm...f....mmm
  m.........fmm
  .ccc...f....m
  .c...........
  .c........f..
  .ccc.........
  .....f.......
  f.........fmm
  mm....f...mmm`, {
  me: [['gyebaek', 3, 3], ['chungsang', 3, 4]],
  foe: [['heumsun', 11, 4, 3, 'hold'], ['spear', 9, 3, 0, 'advance'], ['spear', 9, 5, 0, 'advance'], ['infantry', 8, 6, 0, 'advance'], ['archer', 10, 3], ['cavalry', 10, 6]],
  size: [4, 5], spots: [[2, 3], [2, 4], [3, 5]], choose: 'sangyeong dochim jisusin satak boksin',
  win: 'heumsun', bonus: 9,
  turns: [
    [1, [startle('silla')], SIL(null, '7월 9일, 유신 등이 황산벌로 나아갔다. 계백이 먼저 험한 곳을 차지하고 세 군데에 진영을 세워 기다리니, 유신 등은 군사를 세 길로 나누었다.'), G('chungsang')('산길을 오르느라 신라군의 숨이 찼습니다. 한 차례는 움직이지 못합니다. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르십시오.'), G('chungsang')('지더라도 겪은 만큼 강해집니다. ‘자동 전투’보다 장군께서 몸소 지휘하시는 편이 낫습니다.')],
    [2, [come('cavalry-1')], X('heumsun', '겨우 저만한 수로 길을 막았는가. 밀어 올려라!')],
    [5, [weaken(0.9, 'heumsun')], LIVES(null, '드디어 무찔러 싸우니 한 사람이 천 사람을 당하지 않는 이가 없었다.')],
  ],
});

// 둘째 싸움. 품일의 군사가 오른쪽 골짜기로 돌아온다.
export const rightValley = fight('두 번째 싸움, 오른쪽 골짜기', `
  mmmm...f...mm
  mm..........m
  m...f.....f..
  ......mm.....
  .cc...mm.....
  .c.......f...
  .cc..........
  ......mm.....
  m...f.mm....f
  mmm........mm`, {
  me: [['gyebaek', 2, 5], ['sangyeong', 3, 4]],
  foe: [['pumil', 11, 5, 4, 'hold'], ['munyeong', 9, 2, 2], ['infantry', 8, 2, 0, 'advance'], ['infantry', 8, 6, 0, 'advance'], ['spear', 9, 7, 0, 'advance'], ['archer', 10, 4], ['cavalry', 9, 8]],
  size: [4, 6], spots: [[2, 4], [2, 6], [3, 5], [3, 6]], choose: 'chungsang dochim jisusin heukchi satak boksin',
  win: 'pumil', bonus: 10,
  turns: [
    [1, [], X('gyebaek', '골짜기 가운데 바위산이 있다. 저들은 둘로 갈라져 올 수밖에 없다. 먼저 온 쪽부터 맞아라.'), X('pumil', '흠순 장군이 물러났다고? 그렇다면 오른쪽 길은 내가 연다.')],
    [3, [come('munyeong', 'cavalry-1')], X('munyeong', '열흘에는 당나라 군사와 만나야 합니다. 여기서 날을 보낼 수 없습니다!')],
    [6, [weaken(0.9, 'pumil', 'munyeong')], LIVES(null, '신라 군사가 이에 물러났다.')],
  ],
});

// 셋째 싸움. 밤에 태자 법민의 군사가 냇물을 건너 가운데 진영을 친다.
export const middleCamp = fight('세 번째 싸움, 냇가의 가운데 진영', `
  mm..f...rr....
  m.......rr..f.
  ..ccc...rr....
  ..c...........
  ..c.....rr..f.
  ..c.....rr....
  ..ccc.........
  ....f...rr....
  m.......rr..f.
  mmm..f..rr..mm`, {
  me: [['gyebaek', 4, 4]],
  foe: [['beopmin', 12, 5, 4, 'hold'], ['cheonjon', 11, 3, 3], ['infantry', 10, 3, 0, 'advance'], ['infantry', 10, 6, 0, 'advance'], ['cavalry', 11, 6, 0, 'advance'], ['spear', 11, 2], ['archer', 11, 7], ['cavalry', 12, 8]],
  size: [4, 6], spots: [[4, 3], [4, 5], [3, 4], [3, 3], [3, 5]], choose: 'dochim sangyeong chungsang jisusin heukchi boksin satak',
  win: 'beopmin', bonus: 10,
  turns: [
    [1, [], X('beopmin', '스무 해 전 대야성에서 누이를 잃었다. 저 진영 너머가 사비다. 냇물을 건너라!'), X('gyebaek', '냇물은 두 곳만 얕다. 건너는 자를 하나씩 맞아라.')],
    [4, [come('cheonjon', 'spear-1', 'archer-1', 'cavalry-2')], X('cheonjon', '화살을 아끼지 마라. 저들은 화살이 떨어지면 끝이다.')],
    [7, [weaken(0.9, 'beopmin', 'cheonjon')], LIVES(null, '이렇게 나아가고 물러나기를 거듭하였다.')],
  ],
});

// 넷째 싸움. 유신이 세 길의 군사를 한꺼번에 움직인다.
export const fourVictories = fight('네 번째 싸움, 유신과 마주 서다', `
  mmm...f....mmmm
  m...........f.m
  .ccc...........
  .c......f......
  .c.............
  ....f......f...
  .c.............
  .c......f......
  .ccc...........
  m...........f.m
  mmm...f....mmmm`, {
  me: [['gyebaek', 3, 5], ['chungsang', 3, 3], ['sangyeong', 3, 7]],
  foe: [['gimyusin', 12, 5, 5, 'hold'], ['heumsun', 11, 2, 3], ['pumil', 11, 8, 3], ['infantry', 9, 4, 0, 'advance'], ['infantry', 9, 6, 0, 'advance'], ['spear', 10, 3, 0, 'advance'], ['spear', 10, 7, 0, 'advance'], ['archer', 11, 4], ['archer', 11, 6], ['cavalry', 12, 3]],
  size: [6, 7], spots: [[2, 4], [2, 6], [2, 3], [2, 7]], choose: 'dochim jisusin heukchi boksin satak heungsu',
  win: 'gimyusin', bonus: 11,
  turns: [
    [1, [], X('gimyusin', '세 번을 따로 가서 세 번을 졌다. 이번에는 세 길이 한꺼번에 간다.'), X('gyebaek', '김유신이 몸소 나왔다. 저 사람만 물리치면 신라군은 오늘 더 오지 못한다.')],
    [3, [come('heumsun', 'pumil')], X('heumsun', '왼쪽은 내가 간다!'), X('pumil', '오른쪽은 내가 맡겠소!')],
    [6, [come('cavalry-1')], BAEK(null, '신라 군사와 싸워 네 번 맞붙어 모두 이겼다.')],
    [9, [weaken(0.88, 'gimyusin', 'heumsun', 'pumil')], SIL(null, '유신 등은 네 번 싸웠으나 이롭지 못하였고, 군사들의 힘이 다하였다.')],
  ],
});

// 힘이 빠진 신라군에서 두 젊은이가 뛰어든다. 반굴은 전사하고 관창은 사로잡힌다.
export const twoYouths = fight('홀로 달려온 두 젊은이', `
  mmm....f...mmm
  m............m
  ..ccc.....f...
  ..c...........
  ..c....f......
  ..............
  ..c....f......
  ..ccc.....f...
  m............m
  mmm....f...mmm`, {
  me: [['gyebaek', 4, 5]],
  foe: [['gwanchang', 9, 5, 4, 'advance'], ['bangul', 9, 3, 4, 'advance'], ['cavalry', 10, 4, 1, 'advance'], ['cavalry', 10, 6, 1, 'advance'], ['spear', 10, 2], ['spear', 10, 8], ['infantry', 11, 5], ['archer', 12, 4]],
  size: [4, 6], spots: [[4, 4], [4, 6], [3, 4], [3, 6], [3, 5]], choose: 'sangyeong chungsang dochim jisusin heukchi boksin heungsu',
  win: 'bangul gwanchang', bonus: 9,
  turns: [
    [1, [], LIVES('bangul', '예.'), LIVES(null, '반굴은 아버지의 명을 받고 곧장 백제군의 진영으로 뛰어들었다.'), X('gyebaek', '이번에는 군사가 아니라 아이들을 보냈다. 유신이 노리는 것은 땅이 아니다.')],
    [2, [], LIVES(null, '관창은 말에 올라 창을 비껴들고 적진으로 곧장 달려들었다.')],
    [4, [come('spear-1', 'spear-2', 'infantry-1')], X('gwanchang', '장수를 베지 못하면 깃발이라도 뽑아 가겠다!')],
  ],
});

// 마지막 싸움. 이길 수 없는 싸움에서 버틴다. 버티고 나면 이야기에서 힘이 다한다.
export const lastStand = fight('마지막 싸움, 힘이 다할 때까지', `
  mmmm...f...mmmm
  mm...........mm
  m...f......f..m
  .....ccccc.....
  .....c...c.....
  .f...........f.
  .....c...c.....
  .....ccccc.....
  m...f......f..m
  mm...........mm
  mmmm...f...mmmm`, {
  me: [['gyebaek', 7, 5], ['chungsang', 6, 4], ['sangyeong', 6, 6]],
  foe: [['gimyusin', 13, 5, 5], ['heumsun', 11, 3, 4, 'advance'], ['pumil', 11, 7, 4, 'advance'], ['cheonjon', 3, 2, 3], ['infantry', 11, 5, 0, 'advance'], ['infantry', 2, 5, 0, 'advance'], ['spear', 10, 1, 0, 'advance'], ['spear', 10, 9, 0, 'advance'], ['cavalry', 3, 8, 0, 'advance'], ['archer', 12, 4], ['archer', 12, 6]],
  size: [6, 8], spots: [[7, 4], [7, 6], [8, 4], [8, 6], [6, 5]], choose: 'dochim jisusin heukchi boksin satak heungsu',
  win: { hold: 9 },
  turns: [
    [1, [], SIL(null, '온 군사가 이를 보고 강개하여 죽을 마음을 먹고, 북을 치고 소리 지르며 나아왔다.'), X('gyebaek', '오늘 이기려는 것이 아니다. 하루를 늦추면 사비가 하루를 더 산다. 자리를 지켜라!')],
    [3, [come('gimyusin', 'cheonjon')], X('gimyusin', '저 사람을 쉬게 해 주어라. 북을 멈추지 마라.')],
    [6, [come('archer-1', 'archer-2')], X('chungsang', '왼쪽 진영도 오른쪽 진영도 깃발이 보이지 않습니다. 남은 것은 여기뿐입니다.'), X('gyebaek', '그러면 여기가 백제다.')],
    [8, [], BAEK(null, '군사가 적고 힘이 다하여 마침내 졌다.')],
  ],
});
