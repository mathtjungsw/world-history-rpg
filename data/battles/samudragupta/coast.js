import { COAST, D, G, K, P, X, but, come, fight, startle, weaken } from './kit.js';

// 346~347년 무렵으로 가정한 남쪽 원정. 마헨드라산에서 동쪽 바닷가를 따라 칸치 쪽까지. 기둥 글의 차례가 아니라 땅의 차례로 놓았다

// 기둥 글 19줄. 산의 코투라, 스와미닷타
export const kottura = fight('바다가 보이는 산', 'kalinga', `
  mmm..ccccc.mmm
  mm...c...c..mm
  m....cc.cc...m
  ..............
  ..m........m..
  .mmm......mm..
  .mm........m..
  ..............
  m............m
  mm..........mm
  m.............
  ..............`, {
  name: '코투라',
  me: [['samudragupta', 6, 10], ['dhruvabhutiSG', 7, 10]],
  foe: [['svamidattaSG', 7, 1, 1, 'hold'], ['stoneHeadSG', 7, 4, 1], ['elephant', 5, 5], ['elephant', 9, 5], ['spear', 6, 3, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['archer', 6, 1, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['infantry', 4, 4], ['infantry', 10, 4]],
  size: [5, 6], spots: [[4, 10], [5, 10], [8, 10], [5, 11], [6, 11]], choose: but(COAST, 'dhruvabhutiSG', 'jalakaSG'),
  win: 'stoneHeadSG svamidattaSG',
  turns: [
    [1, [], P(null, '산의 코투라를 다스리는 스와미닷타의 이름이 나온다.'), K(null, '코투라는 마헨드라산 남동쪽의 코투르로 본다. 그 산에서는 바다가 보인다.'), X('dhruvabhutiSG', '이 나이에 산입니다. 전하, 다음에는 내리막에서만 싸우는 전쟁을 하시지요.'), G('돌아가는 길이 다 내리막일세. 저 위에 무엇이 있는지 안 궁금한가?')],
    [3, [come('elephant-1', 'elephant-2')], X('stoneHeadSG', '돌을 굴려라! …누가 산 아래에 쌓아 놨어?')],
    [6, [weaken(0.84, 'svamidattaSG', 'stoneHeadSG')], X('svamidattaSG', '위에서 보면 다 작아 보인다. 그대도 여기서는 개미만 하구나. 아니, 가까이 오니 크구나.')],
  ],
});

// 기둥 글 19줄. 에란다팔라의 다마나
export const eranda = fight('야자 숲의 활', 'kalinga', `
  ..f.....f...ss
  .............s
  .f...f....f.ss
  ............ss
  ...f....f....s
  .............s
  ......f.....ss
  .f..........ss
  .............s
  ....f........s
  ............ss
  ............ss`, {
  name: '에란다팔라',
  me: [['samudragupta', 6, 10], ['tilabhattakaSG', 7, 10]],
  foe: [['damanaSG', 6, 1, 1], ['palmHeadSG', 9, 4, 1], ['archer', 3, 3], ['archer', 7, 3], ['archer', 10, 2], ['archer', 2, 5], ['spear', 5, 3, 0, 'guard'], ['infantry', 8, 5], ['infantry', 4, 5], ['spear', 7, 2, 0, 'guard']],
  size: [5, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: but(COAST, 'tilabhattakaSG', 'jalakaSG'),
  win: 'palmHeadSG damanaSG',
  turns: [
    [1, [], P(null, '에란다팔라의 다마나도 남쪽 왕들 가운데 한 사람이다.'), D(null, '플리트는 서쪽 칸데시로 보았지만, 뒤에 뒤브뢰유가 치카콜 가까운 바닷가로 고쳐 보았다. 여기서는 바닷가를 따랐다.'), X('tilabhattakaSG', '나무마다 활이 하나씩 달린 것 같습니다. 열매가 아니라요.'), G('열매도 떨어지면 아프네. 나무 사이로 뛰지 말고 붙어서 가세.')],
    [3, [come('archer-1', 'archer-3', 'archer-4', 'infantry-1')], X('palmHeadSG', '화살은 아껴라! 야자는 아끼지 마라! 던져!')],
    [6, [weaken(0.84, 'damanaSG', 'palmHeadSG')], X('damanaSG', '내 이름은 길들이는 사람이라는 뜻이다. 그런데 오늘은 바람도 말을 안 듣는구나.')],
  ],
});

// 기둥 글 20줄. 데바라슈트라의 쿠베라
export const devarashtra = fight('곳간 문', 'kalinga', `
  ....ccccccc...
  ....c.....c...
  ....c.....c..f
  ....ccc.ccc...
  ..............
  .f..........f.
  ..............
  .....f...f....
  ..............
  .f............
  ............f.
  ..............`, {
  name: '데바라슈트라',
  me: [['samudragupta', 6, 10], ['harishenaSG', 7, 10]],
  foe: [['kuberaSG', 7, 1, 1, 'hold'], ['storeHeadSG', 7, 3, 1, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 9, 2, 0, 'guard'], ['spear', 6, 2, 0, 'guard'], ['spear', 8, 2, 0, 'guard'], ['infantry', 4, 5], ['infantry', 10, 5], ['cavalry', 2, 4], ['cavalry', 12, 4], ['infantry', 7, 5]],
  size: [5, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: but(COAST, 'harishenaSG', 'jalakaSG'),
  win: 'storeHeadSG kuberaSG',
  turns: [
    [1, [], P(null, '데바라슈트라의 쿠베라. 재물의 신과 이름이 같은 왕이다.'), K(null, '한때 서쪽의 마하라슈트라로 보았지만, 비자가파탐의 엘라만칠리 둘레라는 의견이 더 널리 받아들여진다.'), X('harishenaSG', '재물의 신이 문을 닫아걸었습니다. 시로 쓰기에는 좋은데, 들어가기에는 나쁩니다.'), G('시는 나중에 쓰고 문고리나 찾게.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], X('storeHeadSG', '열쇠는 세 개다! 하나는 왕, 하나는 나, 하나는… 어디 뒀더라?')],
    [6, [weaken(0.84, 'kuberaSG', 'storeHeadSG')], X('kuberaSG', '이름만 재물의 신이지 해마다 빚이다. 가져갈 것이 있거든 빚도 가져가라.')],
  ],
});

// 기둥 글 19줄. 피슈타푸라의 마헨드라기리
export const pishtapura = fight('이름을 잘못 읽은 도시', 'kalinga', `
  ..cccccccccc..
  ..c........c..
  ..c........c..
  ..ccc.cc.ccc..
  ..............
  ....f....f....
  ..............
  .f..........f.
  ..............
  ......f.......
  ..............
  ..............`, {
  name: '피슈타푸라',
  me: [['samudragupta', 6, 10], ['gopalaSG', 8, 10]],
  foe: [['giriSG', 6, 1, 1, 'hold'], ['wallHeadSG', 7, 2, 1, 'guard'], ['spear', 5, 3, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['archer', 4, 2, 0, 'guard'], ['archer', 9, 2, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['infantry', 5, 5], ['infantry', 8, 5], ['elephant', 3, 5], ['elephant', 10, 5]],
  size: [5, 7], spots: [[5, 10], [7, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: but(COAST, 'gopalaSG', 'jalakaSG'),
  win: 'wallHeadSG giriSG',
  turns: [
    [1, [], P(null, '피슈타푸라의 왕 이름은 돌 위에서 마헨드라기리라고도, 마헨드라라고도 읽힌다.'), D(null, '플리트는 ‘기리’를 다음 도시에 붙여 읽었다. 왕의 이름이 마헨드라기리라는 의견이 뒤에 나왔고, 이 열전은 그쪽을 따랐다. 도시는 오늘날의 피타푸람이다.'), X('gopalaSG', '문이 둘입니다. 한쪽을 두드리면 다른 쪽에서 나옵니다. 저희 집 염소가 그렇습니다.'), G('그럼 둘 다 두드리세. 염소는 몇 마리인가?')],
    [3, [come('elephant-1', 'elephant-2', 'infantry-1', 'infantry-2')], X('wallHeadSG', '코투라가 졌다고? 거기는 산이고 여기는 성이다. 산은 안 닫히지만 성은 닫힌다!')],
    [7, [weaken(0.84, 'giriSG', 'wallHeadSG')], X('giriSG', '돌에 적으려거든 내 이름을 띄어 써 다오. 뒷사람이 헷갈리지 않게.')],
  ],
});

// 기둥 글 19줄. 아바묵타의 닐라라자
export const avamukta = fight('갈대와 푸른 왕', 'kalinga', `
  ssss....f..sss
  sss.........ss
  ss...f.......s
  sss......ss...
  .ss.....ssss..
  ........sss...
  ....ss.....f..
  ...ssss.......
  ....ss........
  .f............
  ..............
  ..............`, {
  name: '아바묵타',
  me: [['samudragupta', 7, 10], ['jalakaSG', 6, 10]],
  foe: [['nilaSG', 6, 1, 1, 'hold'], ['reedHeadSG', 6, 4, 1], ['archer', 4, 2], ['archer', 10, 2], ['archer', 7, 0, 0, 'guard'], ['infantry', 5, 4], ['infantry', 11, 5], ['spear', 5, 1, 0, 'guard'], ['spear', 7, 2, 0, 'guard'], ['infantry', 7, 3], ['spear', 12, 6]],
  size: [5, 7], spots: [[5, 10], [8, 10], [9, 10], [6, 11], [7, 11], [8, 11]], choose: but(COAST, 'jalakaSG'),
  win: 'reedHeadSG nilaSG',
  turns: [
    [1, [], P(null, '아바묵타의 닐라라자. 닐라는 푸르다는 뜻이다.'), D(null, '아바묵타가 어디인지는 모른다. 고다바리강 어귀의 옛 항구 닐라팔리가 왕의 이름과 닮았다는 말에 기대어 강어귀에 놓았다.'), X('jalakaSG', '이런 데는 땅처럼 보이는 게 물이고, 물처럼 보이는 게 뻘입니다. 제 발자국만 밟으십시오.'), G('자네 발이 나보다 큰데.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'spear-3')], X('reedHeadSG', '갈대를 흔들어라! 많아 보이게! 아니, 자네는 진짜 많으니까 가만있고.')],
    [7, [startle('kalinga'), weaken(0.84, 'nilaSG', 'reedHeadSG')], X('nilaSG', '물이 들고 나는 걸 막는 왕은 없다. 그대도 들었으니 곧 나겠지.')],
  ],
});

// 기둥 글 20줄. 벵기의 하스티바르만
export const vengi = fight('해를 모시는 도시', 'vengi', `
  .......ccccccc
  .......c.....c
  ..f....c.....c
  .......cc.cccc
  ..............
  ....f.......f.
  ..............
  .f............
  ........f.....
  ..............
  ..............
  ..............`, {
  me: [['samudragupta', 6, 10], ['dhruvabhutiSG', 7, 10]],
  foe: [['hastivarmanSG', 10, 1, 2, 'hold'], ['sunGuardSG', 9, 5, 1], ['elephant', 6, 4], ['elephant', 11, 5], ['elephant', 3, 4], ['spear', 9, 3, 0, 'guard'], ['spear', 9, 2, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['archer', 12, 1, 0, 'guard'], ['archer', 11, 2, 0, 'guard'], ['infantry', 7, 6], ['infantry', 12, 6]],
  size: [5, 7], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: but(COAST, 'dhruvabhutiSG'),
  win: 'sunGuardSG hastivarmanSG',
  turns: [
    [1, [], P(null, '벵기의 하스티바르만. 하스티는 코끼리라는 뜻이다.'), K(null, '크리슈나강과 고다바리강 사이 페다베기를 다스린 살랑카야나 집안의 왕이다. 증손자가 남긴 동판에도 그 이름이 있다.'), X('dhruvabhutiSG', '이름이 코끼리인 왕이 코끼리를 타고 나왔습니다. 부르기는 편하겠습니다.'), G('한 번 부르면 셋이 돌아보겠군. 가운데 있는 것이 왕일세.')],
    [3, [come('elephant-1', 'elephant-2', 'elephant-3', 'infantry-1')], X('sunGuardSG', '해가 우리 등 뒤에 있다! 저쪽은 눈이 부실 거다! …구름이다!')],
    [7, [weaken(0.84, 'hastivarmanSG', 'sunGuardSG')], X('hastivarmanSG', '해는 저물어도 이튿날 다시 뜬다. 왕도 그런지는 겪어 봐야 알지.')],
  ],
});

// 기둥 글 20줄. 팔라카의 우그라세나
export const palakka = fight('먼저 달려 나온 사람', 'pallava', `
  ..f........f..
  ..............
  ....f....f....
  ..............
  ..............
  .f..........f.
  ..............
  ..............
  .....f...f....
  ..............
  ..............
  ..............`, {
  name: '팔라카',
  me: [['samudragupta', 6, 9], ['virakaSG', 7, 9]],
  foe: [['ugrasenaSG', 7, 4, 2], ['dustHeadSG', 5, 3, 1], ['cavalry', 3, 4], ['cavalry', 10, 4], ['cavalry', 1, 3], ['cavalry', 12, 3], ['infantry', 6, 3], ['infantry', 8, 3], ['spear', 7, 2], ['archer', 5, 1], ['archer', 9, 1]],
  size: [5, 7], spots: [[5, 9], [8, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: but(COAST, 'virakaSG'),
  win: 'ugrasenaSG dustHeadSG', bonus: 14,
  turns: [
    [1, [], P(null, '팔라카의 우그라세나. ‘사나운 군대’라는 뜻의 이름이다.'), D(null, '예전에는 서쪽 바닷가의 팔가트로 보았지만, 넬로르 둘레의 팔라카다라는 의견이 유력하다. 칸치의 왕을 섬기던 사람이라고 보는 학자도 있다.'), X('virakaSG', '성에서 기다릴 줄 알았는데 먼지가 이쪽으로 옵니다. 빠릅니다!'), G('마중을 나온 셈이군. 줄을 맞추게. 인사는 서서 받아야지.')],
    [2, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], X('ugrasenaSG', '칸치의 군대를 왜 기다려! 내가 먼저 이기면 그 사람들은 구경이나 하겠지!')],
    [6, [weaken(0.84, 'ugrasenaSG', 'dustHeadSG')], X('dustHeadSG', '대장, 너무 빨리 왔습니다. 밥 먹는 부대가 아직 어제 자리에 있습니다!')],
  ],
});

// 기둥 글 19줄. 칸치의 비슈누고파
export const kanchi = fight('칸치로 가는 길', 'pallava', `
  ..f.......f...
  ..............
  ...sss...sss..
  ...sss...sss..
  ..............
  .f..........f.
  ..............
  .....f...f....
  ..............
  ..............
  ..............
  ..............`, {
  name: '칸치',
  me: [['samudragupta', 6, 10], ['tilabhattakaSG', 7, 10]],
  foe: [['vishnugopaSG', 7, 1, 2, 'hold'], ['bankHeadSG', 7, 4, 1], ['elephant', 5, 5], ['elephant', 9, 5], ['spear', 6, 3, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['archer', 5, 1, 0, 'guard'], ['archer', 9, 1, 0, 'guard'], ['cavalry', 1, 3], ['cavalry', 13, 3], ['infantry', 6, 5], ['infantry', 8, 5]],
  size: [6, 8], spots: [[4, 10], [5, 10], [8, 10], [9, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: but(COAST, 'tilabhattakaSG'),
  win: 'bankHeadSG vishnugopaSG',
  turns: [
    [1, [], P(null, '칸치의 비슈누고파. 남쪽 왕들 가운데 가장 먼 곳의 이름이다.'), D(null, '칸치의 팔라바 왕이 틀림없지만, 왕이 칸치까지 갔다는 증거는 없고 그보다 북쪽에서 맞섰다고 보는 의견이 있다. 그래서 도시가 아니라 길목의 큰 못가에 놓았다.'), X('tilabhattakaSG', '여기서부터는 비의 때도 다르답니다. 우리 달력이 안 맞습니다.'), G('달력이 안 맞는 데까지 왔군. 이쯤이면 멀리 온 셈일세.')],
    [4, [come('elephant-1', 'elephant-2', 'cavalry-1', 'cavalry-2')], X('bankHeadSG', '못에 빠지지 마라! 작년에 내가 판 거다! 깊다!')],
    [7, [weaken(0.84, 'vishnugopaSG', 'bankHeadSG')], X('vishnugopaSG', '북쪽에서 온 사람들은 늘 돌아간다. 비가 데려가기도 하고 집 생각이 데려가기도 하고.')],
  ],
});

// 기둥 글 20줄. 쿠스탈라푸라의 다난자야
export const kusthala = fight('열두 번째 이름', 'pallava', `
  ...m.....m....
  ..mm.....mm...
  ..m.......m...
  ..............
  .f....f.....f.
  ..............
  ...f.......f..
  ..............
  .....f........
  ..............
  ..............
  ..............`, {
  name: '쿠스탈라푸라',
  me: [['samudragupta', 6, 10], ['dhanakaSG', 7, 10]],
  foe: [['dhananjayaSG', 6, 1, 2, 'hold'], ['grassHeadSG', 7, 4, 1], ['archer', 5, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 4, 5], ['archer', 10, 5], ['spear', 5, 3, 0, 'guard'], ['spear', 8, 3, 0, 'guard'], ['cavalry', 1, 5], ['cavalry', 13, 5], ['infantry', 6, 6], ['infantry', 9, 6]],
  size: [6, 8], spots: [[4, 10], [5, 10], [8, 10], [9, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: but(COAST, 'dhanakaSG'),
  win: 'grassHeadSG dhananjayaSG', bonus: 14,
  turns: [
    [1, [], P(null, '남쪽 왕들의 이름은 쿠스탈라푸라의 다난자야로 끝난다. 그 뒤에 ‘남쪽의 다른 모든 왕’이라는 말이 붙었다.'), D(null, '쿠스탈라푸라가 어디인지는 정해지지 않았다. 칸치에서 멀지 않은 폴루르 가까이의 쿠탈루르라는 의견을 골랐다.'), X('dhanakaSG', '저쪽 왕은 이름부터 활잡이입니다. 아르주나의 다른 이름이 다난자야거든요.'), G('그럼 자네가 활줄 소리를 먼저 듣겠군. 귀를 빌려주게.')],
    [3, [come('archer-3', 'archer-4', 'cavalry-1', 'cavalry-2')], X('grassHeadSG', '풀이 마르기 전에 끝내라! 이 풀은 제사에 쓸 거다!')],
    [7, [weaken(0.84, 'dhananjayaSG', 'grassHeadSG')], X('dhananjayaSG', '활은 풀어 두어야 오래 쓴다. 그대의 군대는 언제 풀어 두느냐?')],
  ],
});
