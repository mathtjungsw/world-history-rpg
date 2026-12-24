import { A, G, X, come, fight, startle, weaken } from './kit.js';

// 엘람의 끝과 아라비아 사막. 라삼 원통의 7차에서 9차 원정을 따랐다.

export const bitImbi = fight('비트임비의 겹성벽', 'elam', `
  mm...cc..ccmm
  mf...c....ccm
  f....c.....cc
  .......c....c
  .......c....c
  .......c....c
  .......c....c
  f....c.....cc
  mf...c....ccm
  mm...cc..ccmm`, {
  me: [['ashurbanipal', 1, 4], ['tammaritu', 1, 6]],
  foe: [['imbappi', 11, 4, 6, 'hold'], ['spear', 7, 3, 1, 'guard'], ['spear', 7, 6, 1, 'guard'], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 5, 3], ['infantry', 5, 6], ['infantry', 6, 4], ['archer', 9, 5, 0, 'guard'], ['spear', 10, 5, 0, 'guard'], ['chariot', 4, 5], ['archer', 9, 3, 0, 'guard'], ['infantry', 9, 6, 0, 'guard']],
  size: [7, 9], spots: [[1, 5], [2, 4], [2, 5], [2, 6], [1, 3], [2, 3], [1, 7]], choose: 'belIbni mushezib mardukSharUsur aqarBel nabuUshabshi kudurruUruk nabuSharUsur balasiA uradNanaya nabuAhheEriba adadShum sinTabni',
  win: 'imbappi',
  turns: [
    [1, [], A(null, '비트임비는 큰 벽처럼 엘람의 길목을 막은 성이었다. 할아버지 센나케립이 무너뜨리자, 엘람은 새 성을 쌓고 바깥벽을 더 높였다.'), G('벽이 두 겹이다. 바깥에 나온 자들을 먼저 치우고, 안쪽 벽은 위아래 두 틈으로 동시에 들어가라.')],
    [4, [come('infantry-4')], X('imbappi', '나는 엘람 왕의 사위다. 이 벽을 넘은 사람은 아직 없다!')],
    [8, [startle('elam'), weaken(0.83, 'imbappi')], A(null, '임밥피가 산 채로 붙잡혔다. 엘람 왕 움마날다시는 도읍 마다크투를 버리고 산으로 올라갔다.')],
  ],
});

export const ididaTorrent = fight('이디데의 급류', 'elam', `
  ff...rrr...ff
  f....rrr....f
  .....rrr.....
  .......r.....
  .............
  .....r.......
  .....rrr.....
  f....rrr....f
  ff...rrr...ff`, {
  me: [['ashurbanipal', 1, 4], ['belIbni', 2, 5]],
  foe: [['ummanaldash', 11, 4, 7, 'hold'], ['idideWarden', 9, 4, 5], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['spear', 8, 4], ['infantry', 9, 3], ['infantry', 9, 5], ['chariot', 10, 2], ['chariot', 10, 6], ['archer', 10, 5, 0, 'guard']],
  size: [7, 8], spots: [[1, 3], [2, 4], [1, 5], [2, 3], [3, 4], [3, 5], [0, 4]], choose: 'mushezib nabuUshabshi mardukSharUsur aqarBel nabuSharUsur kudurruUruk uradNanaya balasiA nabuAhheEriba adadShum sinTabni',
  win: 'ummanaldash idideWarden',
  turns: [
    [1, [], A(null, '군사들은 이디데강의 사나운 물살을 보고 건너기를 두려워했다. 그날 밤 이슈타르가 온 군대의 꿈에 나타나 “내가 왕의 앞에서 가겠다”고 말했다.'), G('여울은 비스듬히 이어진 한 줄뿐이다. 건너편 궁병이 숨을 돌릴 틈을 주지 말고 이어서 건너라.')],
    [4, [come('chariot-1', 'chariot-2')], X('ummanaldash', '강이 우리 편이다. 물에서 나오는 자부터 쏘아라!')],
    [8, [startle('elam'), weaken(0.82, 'ummanaldash', 'idideWarden')], A(null, '군대가 무사히 강을 건넜다. 움마날다시는 빈손으로 산을 향해 달아났다.')],
  ],
});

// 수사. 연대기는 싸움 없이 짧게 “돌아오는 길에 수사를 빼앗았다”고만 적었다. 성안의 저항은 각색이다.
export const susaLast = fight('수사의 마지막 날', 'elam', `
  .f..cccc.cccc
  ....c.......c
  ....c..ccc..c
  .f.....ccc..c
  .......ccc...
  ............c
  .f..c..f....c
  ....c.......c
  .f..cccc.cccc`, {
  me: [['ashurbanipal', 1, 4], ['nabuSharUsur', 1, 5]],
  foe: [['susaKeeper', 10, 4, 7, 'hold'], ['susaPriest', 9, 3, 5, 'guard'], ['spear', 5, 3, 0, 'guard'], ['spear', 5, 5, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['infantry', 4, 4], ['infantry', 4, 5], ['archer', 7, 2, 0, 'guard'], ['chariot', 8, 6], ['infantry', 9, 5], ['archer', 11, 4, 0, 'guard'], ['spear', 10, 2]],
  size: [7, 9], spots: [[1, 3], [2, 4], [2, 5], [1, 6], [2, 3], [0, 4], [0, 5]], choose: 'belIbni mushezib mardukSharUsur aqarBel nabuUshabshi kudurruUruk uradNanaya balasiA nabuAhheEriba adadShum sinTabni',
  win: 'susaKeeper susaPriest',
  turns: [
    [1, [], A(null, '수사는 엘람의 큰 도읍이자 신들이 사는 곳이었다. 아시리아 군대는 돌아오는 길에 그 도시로 들어섰다.'), G('신전의 언덕에 활잡이가 모여 있다. 언덕 아래로 돌아 들어가 성지기를 먼저 만나라.')],
    [4, [come('chariot-1', 'infantry-3')], X('susaPriest', '이곳은 누구도 신의 얼굴을 본 적이 없는 성소다. 왕이여, 신을 두려워하지 않는가!')],
    [8, [startle('elam'), weaken(0.82, 'susaKeeper', 'susaPriest')], X('susaKeeper', '숲이 탄다……. 삼천 년을 산 도시가 하루에 저무는구나.')],
  ],
});

export const kurasitiWells = fight('쿠라시티의 우물', 'arab', `
  m...........m
  ....m........
  .............
  ......f......
  .....f.f.....
  ......f......
  .............
  .......m.....
  ..m..........
  m...........m`, {
  theme: 'sand',
  me: [['ashurbanipal', 1, 4], ['mushezib', 2, 5]],
  foe: [['uaite', 11, 4, 7], ['atarChief', 10, 7, 5], ['horsearcher', 9, 3], ['horsearcher', 9, 5], ['horsearcher', 10, 1], ['cavalry', 8, 4], ['cavalry', 8, 6], ['cavalry', 10, 5], ['infantry', 7, 3, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['horsearcher', 11, 6], ['cavalry', 10, 3]],
  size: [7, 8], spots: [[1, 3], [2, 4], [1, 5], [2, 3], [0, 4], [3, 4], [1, 6]], choose: 'kamashalta nabuSharUsur belIbni aqarBel nabuUshabshi sinTabni mardukSharUsur uradNanaya balasiA kudurruUruk nabuAhheEriba adadShum',
  win: 'uaite atarChief',
  turns: [
    [1, [], A(null, '새도 날지 않고 들나귀도 풀을 뜯지 않는 목마른 땅이었다. 군대는 아잘라에서 물을 마시고 쿠라시티까지 마른 들을 걸었다.'), G('낙타를 탄 사람은 멀리서 쏘고 달아난다. 쫓아가지 말고 가운데 우물을 차지하자. 목마른 쪽이 먼저 온다.')],
    [4, [], X('uaite', '사막에는 성벽이 없다. 목마름이 우리 성벽이다!')],
    [8, [startle('arab'), weaken(0.82, 'uaite', 'atarChief')], A(null, '아타르사마인의 부족과 게달 사람들이 에워싸였다. 천막과 낙타와 식구들이 다마스쿠스 길로 끌려갔다.')],
  ],
});

export const hukkurinaPeak = fight('후쿠리나의 비탈', 'arab', `
  mmmf.....fmmm
  mmf.......fmm
  mf....m....fm
  f....mmm....f
  ......m......
  .............
  ..f.......f..
  .............
  .............
  ....f...f....`, {
  theme: 'sand',
  me: [['ashurbanipal', 6, 9], ['belIbni', 5, 8], ['nabuSharUsur', 7, 8]],
  foe: [['abiyate', 6, 1, 7, 'hold'], ['aimu', 8, 2, 6], ['horsearcher', 4, 2], ['horsearcher', 8, 3], ['horsearcher', 5, 1, 0, 'guard'], ['cavalry', 3, 4], ['cavalry', 9, 4], ['infantry', 4, 3], ['infantry', 8, 4], ['archer', 7, 1, 0, 'guard'], ['cavalry', 10, 3], ['archer', 5, 2, 0, 'guard'], ['horsearcher', 2, 4]],
  size: [7, 9], spots: [[6, 8], [5, 9], [7, 9], [4, 8], [8, 8], [6, 7], [3, 9]], choose: 'mushezib kamashalta aqarBel mardukSharUsur nabuUshabshi sinTabni uradNanaya balasiA kudurruUruk nabuAhheEriba adadShum',
  win: 'abiyate aimu',
  turns: [
    [1, [], A(null, '아부달 사흗날, 군대는 다마스쿠스를 떠나 밤새 걸어 훌훌리티에 이르렀다. 험한 후쿠리나산에 아비야테의 부족이 있었다.'), G('가운데 바위를 돌아 양쪽으로 올라가자. 샘은 모두 우리가 지키고 있으니 서두를 까닭이 없다.')],
    [4, [come('horsearcher-3', 'archer-1')], X('abiyate', '약속을 깬 값이라고? 약속은 늘 너희가 정하지 않았느냐!')],
    [8, [startle('arab'), weaken(0.82, 'abiyate', 'aimu')], A(null, '아비야테와 아이무 형제가 싸움 한가운데서 산 채로 붙잡혔다. 샘을 빼앗긴 사람들은 목마름에 쓰러졌다.')],
  ],
});
