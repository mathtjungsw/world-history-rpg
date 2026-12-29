import { B, G, K, KIN, X, come, fight, startle, weaken } from './kit.js';

// 715~716년 무렵. 한 해에 다섯 번, 그리고 봄의 진영

// 715년 무렵. 헤엄쳐 건넌 톨라강.
export const togu = fight('토구 발릭, 헤엄친 강', 'oguz', `
  ....f......f...
  ..cc.......cc..
  ..c.........c..
  ...............
  ...............
  ssssrrrssrrrsss
  ssssrrrssrrrsss
  ...............
  ...............
  ..f.........f..
  ...............`, {
  us: '돌궐군',
  me: [['kultegin', 5, 8], ['bilgeKT', 10, 8]],
  foe: [['toguKT', 7, 1, 2, 'guard'], ['spear', 5, 4], ['spear', 10, 4], ['archer', 7, 4], ['archer', 4, 3], ['infantry', 6, 3], ['horsearcher', 11, 3], ['cavalry', 9, 2]],
  size: [6, 8], spots: [[4, 8], [6, 8], [9, 8], [11, 8], [5, 9], [10, 9], [7, 8]], choose: KIN,
  win: 'toguKT',
  turns: [
    [1, [], K(null, '토구즈 오구즈 사람들은 나의 백성이었다. 하늘과 땅이 어지러워지자 우리의 적이 되었다. 우리는 한 해에 다섯 번 싸웠다.'), B(null, '첫 번째는 토구 발릭이었다. 군대를 톨라강으로 헤엄쳐 건너게 했다.'), G('아즈만, 너 헤엄은 배웠니? 나도 처음이야. 꼬리 잡고 갈 테니까 앞장서 줘!')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'cavalry-1')], K(null, '퀼 테긴은 흰 말 아즈만을 타고 돌격했다. 여섯 사람을 창으로 찔렀고, 일곱째는 서로 뒤엉킨 데서 칼로 쳤다.'), X('toguKT', '강을 건넜다고? 톨라강을? 저 물은 우리 양도 안 건너는데!')],
    [6, [startle('oguz'), weaken(0.84, 'toguKT')], X('toguKT', '퀼 테긴! 우리 할머니가 너희 할머니와 한 샘에서 물을 길었다! 그건 알고 싸우느냐!')],
  ],
});

// 715년 무렵. 에디즈.
export const kushlagak = fight('쿠실라각의 에디즈', 'oguz', `
  ...f......f...
  ..............
  ..............
  f............f
  ..............
  ......ff......
  ..............
  ..............
  .f..........f.
  ..............`, {
  us: '돌궐군', name: '에디즈',
  me: [['kultegin', 6, 8]],
  foe: [['edizKT', 6, 1, 2, 'guard'], ['cavalry', 3, 2], ['cavalry', 10, 2], ['cavalry', 5, 2], ['cavalry', 8, 2], ['horsearcher', 2, 3], ['horsearcher', 11, 3], ['infantry', 7, 3], ['spear', 6, 3]],
  size: [5, 7], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [6, 9], [7, 9], [5, 9]], choose: KIN,
  win: 'edizKT',
  turns: [
    [1, [], K(null, '두 번째는 쿠실라각에서 에디즈 사람들과 싸웠다. 퀼 테긴은 갈색 말 아즈를 타고 돌격했다.'), X('edizKT', '아즈만은 쉬게 하고 왔나? 말은 바꿔 타면서 사람은 왜 안 바꾸나. 자네 형은 뭐 하고?'), G('형은 톨라강에서 젖은 신발 말리고 있어! 나 하나면 된다, 그렇지, 아즈?')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], K(null, '한 사람을 창으로 찌르고, 뒤엉킨 데서 아홉 사람을 칼로 쳤다.'), X('kultegin', '창이 부러졌다! 아즈, 붙어! 칼이 닿게 붙어!')],
    [6, [startle('oguz'), weaken(0.84, 'edizKT')], X('edizKT', '열 명이 둘러쌌는데 왜 아직 말 위에 있는 거냐…')],
  ],
});

// 715년 무렵. 이름이 지워진 들판.
export const bo = fight('이름이 떨어져 나간 들판', 'oguz', `
  .............
  ..f.......f..
  .............
  ......f......
  .............
  .............
  f...........f
  .............
  .............
  ...f.....f...`, {
  us: '돌궐군', theme: 'sand',
  me: [['kultegin', 6, 7]],
  foe: [['boKT', 6, 0, 2, 'guard'], ['horsearcher', 3, 1], ['horsearcher', 9, 1], ['archer', 5, 2], ['archer', 7, 2], ['cavalry', 1, 2], ['cavalry', 11, 2], ['spear', 6, 2]],
  size: [5, 7], spots: [[5, 7], [7, 7], [4, 7], [8, 7], [6, 8], [5, 8], [7, 8]], choose: KIN,
  win: 'boKT',
  turns: [
    [1, [], K(null, '세 번째는 보…에서 오구즈와 싸웠다. 돌이 떨어져 나가 땅 이름은 첫 글자만 남았다. 퀼 테긴은 다시 흰 말 아즈만을 탔다.'), X('boKT', '또 왔군. 봄에 보고 여름에 보고 이제 가을이네. 이러다 친해지겠어.'), G('원래 친했잖아요. 올해만 이래요. …아즈만, 천천히. 오늘은 바람이 저쪽 편이야.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], X(null, '마른 바람이 모래를 일으켰다. 양쪽 모두 눈을 가늘게 뜨고 같은 욕을 같은 말로 했다.'), X('boKT', '방금 그 욕, 너희도 쓰냐? 하기야 우리가 가르쳐 준 말이지!')],
    [6, [startle('oguz'), weaken(0.84, 'boKT')], X('kultegin', '아저씨, 이제 그만해요! 겨울 오기 전에 다들 천막 고쳐야 하잖아요!')],
  ],
});

// 715년 무렵. 장례와 열 사람.
export const chush = fight('추시바시, 지친 군대', 'oguz', `
  ....f.....f....
  ...............
  f.............f
  ...............
  ....f.....f....
  ...............
  ...............
  .....mm.mm.....
  ....mm...mm....
  ....m.....m....
  ...............
  ...............`, {
  us: '지친 돌궐군', theme: 'fog',
  me: [['kultegin', 7, 9], ['bilgeKT', 7, 10]],
  foe: [['tongraKT', 7, 2, 2], ['alpaguKT', 4, 3, 1], ['cavalry', 2, 4], ['cavalry', 12, 4], ['horsearcher', 6, 3], ['horsearcher', 9, 3], ['spear', 7, 4], ['infantry', 3, 5], ['infantry', 11, 5]],
  size: [6, 8], spots: [[6, 9], [8, 9], [6, 10], [8, 10], [5, 10], [9, 10], [7, 11]], choose: KIN,
  win: { hold: 7 }, names: { cavalry: '통라 기병', horsearcher: '통라 궁기병', spear: '통라 창병', infantry: '통라 보병' },
  turns: [
    [1, [], K(null, '네 번째는 추시바시에서 싸웠다. 돌궐 사람들은 발이 흔들리고 겁을 먹기 직전이었다.'), X('tongraKT', '저쪽은 다 지쳤다. 오늘 한 번만 더 밀면 끝난다!'), G('다들 앉지 마! 앉으면 못 일어나. 서 있기만 해. 서 있는 건 내가 옆에서 같이 해 줄게!')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2', 'tongraKT')], B(null, '우리를 흩으러 앞질러 온 군대를 몰아냈다. 거의 죽을 뻔한 많은 이가 다시 살았다.'), X('bilgeKT', '퀼, 뒤에서 누가 운다. 달래 주고 오면 네 자리는 내가 맡으마.')],
    [6, [startle('oguz'), weaken(0.84, 'tongraKT', 'alpaguKT')], X('alpaguKT', '왜 안 무너지지? 저 사람들, 서서 자는 것 같은데 왜 안 쓰러져?')],
  ],
});

// 715년 무렵. 다섯 번째.
export const ezginti = fight('에즈겐티 카다즈, 다섯 번째', 'oguz', `
  mmm...........
  mm.........f..
  m.............
  ........f.....
  ..............
  ....f.........
  ..............
  ...........mmm
  .f........mmmm
  ..............`, {
  us: '돌궐군', theme: 'snow',
  me: [['kultegin', 5, 8]],
  foe: [['azgantiKT', 8, 0, 2, 'guard'], ['cavalry', 5, 1], ['cavalry', 11, 2], ['spear', 7, 2], ['spear', 9, 2], ['archer', 6, 2], ['archer', 10, 1], ['horsearcher', 4, 2], ['infantry', 8, 2]],
  size: [5, 7], spots: [[4, 8], [6, 8], [3, 8], [7, 8], [5, 9], [6, 9], [4, 9]], choose: KIN,
  win: 'azgantiKT',
  turns: [
    [1, [], K(null, '다섯 번째는 에즈겐티 카다즈에서 오구즈와 싸웠다. 퀼 테긴은 검은 갈색 말 아즈를 타고 돌격했다.'), X('azgantiKT', '첫눈이 왔는데도 왔구나. 양은 누가 몰고 있나?'), G('양은 어머니가 모신다! 그러니까 빨리 끝내야 해. 늦으면 혼난다!')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1', 'spear-1')], K(null, '두 사람을 창으로 찔렀다.'), X('kultegin', '…손이 얼어서 창이 안 놓아져. 잘됐네. 안 놓치겠다.')],
    [6, [startle('oguz'), weaken(0.84, 'azgantiKT')], X('azgantiKT', '우리 쪽 아이들도 손이 얼었다. 이게 다 누구 때문인지, 자네는 아나?')],
  ],
});

// 716년 무렵 봄. 진영을 지킨 사람.
export const amga = fight('봄의 진영', 'oguz', `
  ...............
  ..f.........f..
  ...............
  ...............
  ...............
  ..c.........c..
  ...............
  .....c...c.....
  ...............
  ..c.........c..
  ...............
  ...............`, {
  us: '진영에 남은 사람들',
  me: [['kultegin', 7, 7]],
  foe: [['raidKT', 7, 0, 2], ['plunderKT', 11, 1, 1], ['cavalry', 3, 1], ['cavalry', 5, 2], ['cavalry', 9, 2], ['cavalry', 12, 2], ['horsearcher', 1, 2], ['horsearcher', 13, 3], ['infantry', 7, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: 'kunKT bughaKT temirKT tokanKT yamtarKT tadikKT yeginKT apaKT',
  win: 'plunderKT raidKT',
  turns: [
    [1, [], K(null, '암가 요새에서 겨울을 나고, 봄에 오구즈를 치러 군대가 나갔다. 퀼 테긴은 진영에 남았다. 적인 오구즈가 진영을 덮쳤다.'), X('raidKT', '젊은 놈들은 다 나갔다! 남은 건 여자와 노인과 굶은 말뿐이다!'), G('그리고 나도 있지. 외그시즈, 너도 어미가 없지? 저 천막에 우리 어머니가 계셔. 빌려줄게. 지키자!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4', 'plunderKT', 'raidKT')], B(null, '흉년이 들어 말이 여위었다. 오구즈의 세 군대가 우리에게 말이 없고 약하다고 여겨 쳐들어왔다.'), X('kultegin', '천막 문을 다 묶어 주세요, 어머니! 안에서 묶으세요! 제가 밖에 있어요!')],
    [6, [startle('oguz'), weaken(0.82, 'raidKT', 'plunderKT')], K(null, '퀼 테긴은 흰 말 외그시즈를 타고 아홉 사람을 찔렀다. 진영을 내주지 않았다.'), X('raidKT', '한 사람뿐이잖아! 왜 천막 하나를 못 가져와!')],
  ],
});
