import { BALKAN, D, E, G, J, M, S, X, YOUTH, come, fight, startle, weaken } from './kit.js';

// 471년 무렵~480년대. 도나우강 언저리와 마케도니아

// 471~472년 무렵. 아버지 몰래 강을 건너 사르마티아 왕 바바이의 진영을 친 싸움
export const babai = fight('아버지 몰래 건넌 강', 'sarmatia', `
  ..f......f...
  ....c...c....
  .............
  .f..c...c..f.
  .............
  ...f.....f...
  .............
  rrrr...rrrrrr
  ssss...ssssss
  .............
  .............`, {
  build: 'yurt',
  me: [['theodoric', 5, 10], ['astatTH', 6, 9]],
  foe: [['babaiTH', 6, 2, 2, 'hold'], ['lancerTH', 6, 4, 1], ['cavalry', 3, 4], ['cavalry', 9, 4], ['horsearcher', 5, 5], ['horsearcher', 8, 6], ['spear', 5, 6, 0, 'guard'], ['infantry', 4, 2], ['infantry', 8, 2]],
  size: [4, 6], spots: [[4, 9], [5, 9], [4, 10], [6, 10], [7, 10], [3, 10]], choose: YOUTH,
  win: 'babaiTH lancerTH',
  turns: [
    [1, [], J(null, '열여덟 살이 된 테오도리크는 아버지를 따르던 사람들을 모았다. 따라나선 이가 거의 육천이었다. 아버지는 알지 못했다.'), J(null, '사르마티아의 왕 바바이는 로마 장군 카문두스를 이기고 우쭐해 있었다.'), X('astatTH', '도련님, 아버님께는 사냥 간다고 했습니다. 육천 명이 사냥을 간다고요.'), G('곰이 크다고 해 두자.')],
    [4, [come('lancerTH', 'cavalry-1', 'cavalry-2')], X('lancerTH', '강 건너에서 누가 온다! 로마 사람은 아니다. 로마 사람은 밤에 안 다닌다!')],
    [7, [weaken(0.86, 'babaiTH', 'lancerTH')], X('babaiTH', '저 어린것이 대장이라고? 대장은 뒤에 있겠지. …뒤에 아무도 없잖아!')],
  ],
});

// 바바이를 이긴 뒤. 사르마티아 사람이 차지하고 있던 국경 도시 싱기두눔(베오그라드)
export const singidunum = fight('두 강이 만나는 성', 'sarmatia', `
  ssssssssssss.
  sccccccccc.f.
  sc.......c...
  sc.......c...
  sc.......c.f.
  sc.......c...
  sccccc.ccc...
  ss...........
  sss......f...
  ss...........
  ss..f........
  s............`, {
  me: [['theodoric', 6, 10], ['inviliaTH', 5, 9]],
  foe: [['cityTH', 5, 2, 2, 'hold'], ['gateTH', 6, 6, 1], ['archer', 4, 5, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 6, 4], ['infantry', 5, 4], ['infantry', 7, 3], ['cavalry', 11, 4], ['cavalry', 11, 6], ['horsearcher', 4, 3]],
  size: [5, 7], spots: [[4, 9], [6, 9], [7, 9], [5, 10], [7, 10], [8, 10]], choose: YOUTH,
  win: 'cityTH gateTH',
  turns: [
    [1, [], J(null, '테오도리크는 사르마티아 사람이 차지하고 있던 싱기두눔으로 쳐들어갔다.'), S(null, '이 도시는 본디 로마 제국의 국경 도시였다. 사바강이 도나우강에 들어오는 언덕에 섰다.'), X('inviliaTH', '성 뒤는 강, 옆도 강입니다. 들어갈 문은 하나고 나갈 문도 하나입니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-1')], X('gateTH', '문을 두드리는 걸 보니 로마 사람은 아니군. 로마 사람은 편지부터 보내지.')],
    [7, [weaken(0.85, 'cityTH', 'gateTH')], X('cityTH', '바바이께 사람을 보내라! …바바이가 어떻게 됐다고?')],
  ],
});

// 479년. 약속한 군대도 돈도 오지 않자 돌아선 테오도리크가 스토비를 덮친 싸움
export const stobi = fight('두 강 사이의 스토비', 'byzantium', `
  .f.......mmm.
  ..........mm.
  ..ccccccc....
  ..c.....c..rr
  ..c.....c.rrs
  ..c.....c..rs
  ..ccc.ccc..rs
  ...........rr
  .f.....f....r
  .............
  ....f........
  .............`, {
  name: '스토비 수비대', names: { infantry: '스토비 보병', spear: '스토비 창병', archer: '스토비 궁병', cavalry: '스토비 기병' },
  me: [['theodoric', 5, 10], ['soasTH', 6, 9]],
  foe: [['stobiTH', 5, 3, 2, 'hold'], ['centurionTH', 5, 6, 1], ['spear', 4, 5, 0, 'guard'], ['spear', 6, 5, 0, 'guard'], ['archer', 3, 5, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 4, 4], ['infantry', 6, 4], ['cavalry', 9, 5], ['cavalry', 1, 5]],
  size: [5, 7], spots: [[3, 9], [4, 9], [5, 9], [7, 9], [4, 11], [6, 10]], choose: BALKAN,
  win: 'stobiTH centurionTH',
  turns: [
    [1, [], M(null, '화가 난 테오도리크는 마케도니아로 밀고 들어왔다. 도시들을 불태우고 스토비의 수비대를 죽였다.'), X('soasTH', '겨울을 날 곡식은 저 안에 있고, 우리 수레에는 빈 자루뿐입니다. 약속한 사람은 끝내 안 왔고요.'), G('문을 연 사람은 해치지 마라. …연 사람이 있다면.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('centurionTH', '작년에는 저자에게 황제의 상을 전하러 갔었다. 올해는 창을 들고 만나는군!')],
    [7, [weaken(0.85, 'stobiTH', 'centurionTH')], X('stobiTH', '테살로니카에 불을 올려라! 거기라도 문을 닫게!')],
  ],
});

// 480년대. 해를 알 수 없음. 도나우강 남쪽에 처음 나타난 불가르 사람들과의 싸움
export const bulgar = fight('처음 보는 기마대', 'bulgar', `
  ...f.........
  ........f....
  .............
  .f...........
  ...........f.
  .............
  ....f........
  .............
  .........f...
  .f...........
  .............
  .............`, {
  build: 'yurt',
  me: [['theodoric', 6, 10], ['theudimundTH', 5, 10]],
  foe: [['bulgarTH', 6, 2, 3], ['scoutTH', 9, 4, 1], ['horsearcher', 3, 3], ['horsearcher', 8, 3], ['horsearcher', 11, 5], ['cavalry', 5, 4], ['cavalry', 7, 4], ['cavalry', 2, 5], ['archer', 6, 4, 0, 'guard'], ['infantry', 4, 2]],
  size: [5, 7], spots: [[4, 9], [5, 9], [6, 9], [7, 9], [4, 10], [7, 10]], choose: BALKAN,
  win: 'bulgarTH scoutTH',
  turns: [
    [1, [], S(null, '두 테오도리크가 트라키아를 휩쓸자 황제는 새 동맹을 불렀다. 불가르 사람들의 이름이 이때 처음 기록에 나온다.'), D(null, '이 싸움이 언제 어디서 있었는지는 엔노디우스의 찬사만으로 정하기 어렵다.'), X('theudimundTH', '형님, 저 사람들은 달아나면서도 뒤로 쏩니다. 이기는 건지 지는 건지 모르겠습니다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'horsearcher-3', 'cavalry-1', 'cavalry-2')], E(null, '세상 모든 땅이 제 것인 줄 알던 그들이었다.'), X('scoutTH', '수레를 노려라! 저 사람들은 수레가 서면 다 선다!')],
    [7, [weaken(0.85, 'bulgarTH', 'scoutTH')], E(null, '불가르의 우두머리가 그대의 오른손에 쓰러졌다. 그러나 죽지는 않았다.'), G('말에서 내려라. 여기까지면 됐다.')],
  ],
});

// 488년 겨울 무렵. 이탈리아로 가는 길을 게피다이가 막아선 울카의 늪
export const ulca = fight('떨리는 늪', 'gepid', `
  ..f......f...
  .............
  ...f....f....
  .............
  rrrrrr.rrrrrr
  ssrrrr.rrrrss
  ssssrr.rrssss
  rrrrrr.rrrrrr
  .............
  .f.........f.
  .............
  .............`, {
  build: 'timber',
  me: [['theodoric', 6, 10], ['soasTH', 5, 9], ['wambaTH', 4, 10]],
  foe: [['traustilaTH', 6, 1, 2, 'hold'], ['fenTH', 6, 3, 1], ['storeTH', 10, 1, 1, 'hold'], ['spear', 5, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['archer', 3, 3, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['infantry', 4, 2], ['infantry', 8, 2], ['cavalry', 2, 1]],
  size: [6, 8], spots: [[4, 9], [6, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: 'theudimundTH fredericTH pitziaTH ibbaTH ragnarisTH hildeTH leontiaTH',
  win: 'traustilaTH fenTH',
  turns: [
    [1, [], E(null, '굶주림과 병이 뒤에서 떠밀었다. 앞에는 달아나는 사람도 피할 길, 떨리는 늪이 있었다.'), S(null, '울카강이 어디인지는 확실하지 않다. 치발리스 옆의 큰 늪이라는 추측이 가장 그럴듯하다.'), X('traustilaTH', '사신은 돌려보냈다. 지나가고 싶으면 늪을 지나와 보라고 해라!')],
    [3, [come('infantry-1', 'infantry-2')], E(null, '앞장선 사람들은 흙탕물에 삼켜졌고, 건너간 사람들은 쏟아지는 창 앞에 쓰러졌다.'), G('적과 싸우려는 사람은 나를 따라라! 다른 대장은 보지 마라. 내 깃발이 가는 곳만 보고 달려라!')],
    [7, [weaken(0.84, 'traustilaTH', 'fenTH'), startle('gepid')], E(null, '불어난 강이 보리밭을 지나듯, 그는 게피다이의 줄을 지나갔다.'), X('wambaTH', '곡식 수레다! 저쪽 수레 바퀴는 멀쩡하네! 바퀴부터 챙겨!')],
  ],
});
