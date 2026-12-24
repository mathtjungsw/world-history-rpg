import { C, G, S, X, come, fight, startle, weaken } from './kit.js';

// 왕이 된 뒤 직접 이끈 싸움. 고을과 우두머리의 이름은 사르미엔토의 책에 나온 차례를 따랐다.

// 쿠스코 가까이에서 오래 맞서 온 아야마르카
export const huanancancha = fight('아야마르카의 왕', 'sinchi', `
  mm.........mm
  m...........m
  ....f....cc..
  .........ccc.
  .........ccc.
  .........ccc.
  ....f....cc..
  m...........m
  mm.........mm`, {
  them: '아야마르카',
  me: [['pachacuti', 1, 4]],
  foe: [['tocayCapac', 10, 4, 5, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 4], ['spear', 8, 2], ['spear', 8, 6], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 7, 1], ['infantry', 7, 7]],
  size: [6, 7], spots: [[2, 3], [2, 5], [2, 4], [1, 3], [1, 5], [3, 4]], choose: 'incaRocca apuMayta vicaquirau mamacuna chananCuricoca urcoHuaranca chimaChaui paucarViracocha micoymana',
  win: 'tocayCapac', bonus: 11,
  turns: [
    [1, [], S(null, '아야마르카의 우두머리 토카이 카팍은 잘살고 콧대가 높아 쿠스코에 오지 않았다. 파차쿠티는 위쪽 쿠스코와 아래쪽 쿠스코, 두 무리로 군대를 짰다.'), G('두 무리가 서로 지지 않으려고 다툴 것이다. 그 마음을 이용하자. 양쪽에서 함께 마을로 들어간다.')],
    [3, [come('infantry-3', 'infantry-4')], X('tocayCapac', '이 땅에 카팍이 하나뿐이라고? 우리 집안은 너희 할아버지 때부터 카팍이었다!')],
    [7, [startle('sinchi'), weaken(0.86, 'tocayCapac')], S(null, '완안칸차의 싸움이 끝났다. 토카이 카팍은 사로잡혀 쿠스코로 끌려갔고, 죽을 때까지 풀려나지 못했다.')],
  ],
});

// 낭떠러지 위의 도시 탐푸. 뒷날의 오얀타이탐보다.
export const ollantayTampu = fight('탐푸의 두 신치', 'sinchi', `
  ....fmmmmmmmm
  .....mmccmmmm
  ......mcccmmm
  ..f....ccccm.
  .......ccccc.
  ..f....ccccm.
  ......mcccmmm
  rr...mmccmmmm
  rrr.fmmmmmmmm`, {
  them: '탐푸',
  me: [['pachacuti', 1, 4], ['incaRocca', 2, 2]],
  foe: [['paucarAncho', 10, 4, 5, 'hold'], ['tocoriTupac', 8, 5, 4, 'guard'], ['spear', 7, 4, 1, 'guard'], ['spear', 7, 3, 0, 'guard'], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['archer', 8, 1, 0, 'hold'], ['infantry', 5, 3], ['infantry', 5, 5], ['infantry', 9, 4, 0, 'guard']],
  size: [7, 8], spots: [[2, 4], [1, 3], [1, 5], [2, 5], [3, 4], [2, 6], [1, 2]], choose: 'apuMayta vicaquirau mamacuna chananCuricoca mamaAnahuarqui chimaChaui paucarViracocha urcoHuaranca micoymana',
  win: 'paucarAncho tocoriTupac',
  turns: [
    [1, [], S(null, '쿠스코에서 여섯 레과 떨어진 탐푸에는 파우카르 안초와 토코리 투팍이라는 두 우두머리가 있었다. 둘 다 쿠스코에 고개를 숙이지 않았다.'), G('바위 위에서 돌이 쏟아진다. 문 앞에 뭉쳐 서지 마라. 먼저 문을 지키는 창병을 걷어 내고 차례로 올라가자.')],
    [4, [come('infantry-3')], X('tocoriTupac', '저 아래 개미 떼를 봐라. 돌은 얼마든지 있다!')],
    [6, [weaken(0.87, 'tocoriTupac')], S(null, '형 로카가 크게 다쳤다. 그래도 군대는 물러서지 않았다.')],
    [9, [startle('sinchi'), weaken(0.87, 'paucarAncho')], X(null, '해 질 무렵 맨 위의 담이 뚫렸다. 파차쿠티는 절벽 위의 도시를 오래 둘러보았다.')],
  ],
});

// 창으로 가져가라고 대답한 세 우두머리
export const huataTowns = fight('와타의 세 신치', 'sinchi', `
  mmmf......fmmm
  mm...ccc...mmm
  m....ccc....mm
  .............m
  ..f.......cc..
  .........ccc..
  ..f.......cc..
  .............m
  m....ccc....mm
  mm...ccc...mmm
  mmmf......fmmm`, {
  them: '와타',
  me: [['pachacuti', 1, 5]],
  foe: [['illacumpi', 11, 5, 5, 'hold'], ['paucarTupac', 6, 2, 3, 'guard'], ['pumaLloqui', 6, 8, 3, 'guard'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 5, 3], ['infantry', 5, 7], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['archer', 7, 1, 0, 'guard'], ['infantry', 9, 5]],
  size: [6, 7], spots: [[2, 5], [1, 4], [1, 6], [2, 4], [2, 6], [3, 5]], choose: 'apuMayta vicaquirau mamacuna incaRocca chananCuricoca mamaAnahuarqui urcoHuaranca chimaChaui paucarViracocha micoymana',
  win: 'illacumpi paucarTupac pumaLloqui',
  turns: [
    [1, [], S('illacumpi', '우리도 너희만큼 훌륭하고 자유로운 사람이다. 바라는 것이 있으면 창으로 가져가 보아라.'), G('세 우두머리가 세 곳에 나뉘어 있다. 하나씩 치자. 가까운 마을부터 조용히 끝내고 다음으로 간다.')],
    [4, [come('paucarTupac', 'pumaLloqui')], X('illacumpi', '북을 울려라! 쿠그마와 와타가 함께 내려간다!')],
    [8, [startle('sinchi'), weaken(0.86, 'illacumpi', 'paucarTupac', 'pumaLloqui')], S(null, '세 우두머리가 모두 졌다. 불길이 마을을 삼켰다. 받아 적은 사람은 “아주 잔인했다”고 썼다.')],
  ],
});

// 서쪽 산골의 완카라
export const huancaraTown = fight('완카라의 대답', 'sinchi', `
  mmmm....mmmmm
  mm.......mmmm
  m....f....ccm
  .........ccc.
  ..f......ccc.
  .........ccc.
  m....f....ccm
  mm.......mmmm
  mmmm....mmmmm`, {
  them: '완카라',
  me: [['pachacuti', 1, 4]],
  foe: [['ascasCahuana', 10, 4, 5, 'hold'], ['urcuCuna', 7, 3, 4], ['spear', 6, 4], ['spear', 7, 5], ['infantry', 5, 1], ['infantry', 5, 7], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['spear', 9, 4, 0, 'guard'], ['infantry', 6, 2]],
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [3, 4], [2, 6]], choose: 'incaRocca apuMayta vicaquirau mamaAnahuarqui mamacuna chananCuricoca urcoHuaranca chimaChaui paucarViracocha micoymana',
  win: 'ascasCahuana urcuCuna', bonus: 11,
  turns: [
    [1, [], S('ascasCahuana', '우리는 섬기러 갈 사람들이 아니다. 여기는 우리가 태어난 땅이다. 찾아오는 자가 있으면 스스로 지키겠다.'), G('양옆이 산이라 길이 하나뿐이다. 앞줄이 지치면 바로 바꾸어 서라. 서두르지 않아도 된다.')],
    [3, [come('infantry-1', 'infantry-2')], X('urcuCuna', '산이 우리 편이다. 옆구리를 쳐라!')],
    [7, [weaken(0.86, 'ascasCahuana', 'urcuCuna')], S(null, '두 우두머리가 쓰러졌다. 남은 사람들은 포로가 되어 쿠스코로 걸어갔다.')],
  ],
});

// 서쪽으로 마흔 레과. 소라스 사람들이 들로 나와 막았다.
export const sorasField = fight('소라스의 들', 'soras', `
  mm...........mm
  m.............m
  ....f.....f....
  ...............
  .......f.......
  ...............
  ....f.....f....
  m.............m
  mm...........mm`, {
  me: [['pachacuti', 2, 4], ['tupacUasco', 3, 6]],
  foe: [['huacralla', 12, 4, 5, 'hold'], ['chalcoPusaycu', 9, 3, 4], ['spear', 8, 4], ['spear', 8, 6], ['spear', 8, 2], ['infantry', 7, 1], ['infantry', 7, 7], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 5, 0, 'guard'], ['infantry', 10, 5], ['archer', 9, 5]],
  size: [7, 8], spots: [[3, 3], [3, 4], [3, 5], [2, 3], [2, 5], [4, 4]], choose: 'apuMayta vicaquirau mamaAnahuarqui incaRocca ancoAyllo capacYupanqui lloqueYupanqui chananCuricoca chimaChaui mamacuna paucarViracocha villacUma',
  win: 'huacralla chalcoPusaycu', bonus: 12,
  turns: [
    [1, [], S(null, '소라스 사람들이 나와서 물었다. “왜 우리 땅에 왔소? 돌아가시오. 아니면 힘으로 내쫓겠소.”'), X('tupacUasco', '우리 찬카가 잉카의 옆에서 싸울 날이 올 줄은 몰랐소. 왼쪽은 내게 맡기시오.')],
    [3, [come('infantry-1', 'infantry-2')], C(null, '거센 싸움이었다. 양쪽 모두 많은 사람이 쓰러졌다고 기억하는 이들은 말한다.')],
    [7, [weaken(0.86, 'huacralla', 'chalcoPusaycu')], C(null, '진 사람들은 울면서 집으로 달려가 짐을 꾸렸다. 그러고는 식구들을 데리고 빌카스강 가의 큰 바위로 올라갔다.')],
  ],
});

// 동굴과 샘이 있는 바위산
export const vilcasRock = fight('빌카스의 바위', 'soras', `
  f....mmmmmmmm
  ......mmccmmm
  .......mcccmm
  ..f....ccccmm
  .......cccccm
  ..f....ccccmm
  rr.....mcccmm
  rrr...mmccmmm
  rrrr.mmmmmmmm`, {
  me: [['pachacuti', 1, 4]],
  foe: [['vilcasElder', 11, 4, 5, 'hold'], ['spear', 7, 4, 2, 'guard'], ['spear', 7, 3, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['archer', 8, 1, 0, 'hold'], ['infantry', 9, 4, 1, 'guard'], ['infantry', 5, 2], ['infantry', 5, 6], ['archer', 9, 5, 0, 'guard']],
  size: [7, 8], spots: [[2, 4], [1, 3], [1, 5], [2, 5], [3, 4], [2, 2], [3, 3]], choose: 'vicaquirau apuMayta incaRocca mamaAnahuarqui tupacUasco ancoAyllo capacYupanqui lloqueYupanqui chananCuricoca chimaChaui mamacuna villacUma paucarViracocha',
  win: 'vilcasElder',
  turns: [
    [1, [], C(null, '소라스 사람들뿐 아니라 이웃 고을 사람들까지 바위산에 모였다. 동굴이 많고 물이 나는 곳이었다. 사람을 보내 타일러도 웃으며 돌만 던졌다.'), G('바위 위의 돌팔매가 멀리 닿는다. 한 겹씩 오르자. 먹을 것이 떨어지면 저쪽도 오래 버티지 못한다.')],
    [4, [come('infantry-2', 'infantry-3')], X('vilcasElder', '여기에는 아이들도 있다. 한 걸음도 물러설 수 없다!')],
    [7, [weaken(0.84, 'vilcasElder')], C(null, '에워싼 지 오래되어 마침내 바위 위의 먹을 것이 떨어졌다.')],
  ],
});

// 파차쿠티의 머리에 돌이 날아든 아코스
export const acosSling = fight('아코스의 돌팔매', 'sinchi', `
  ff....mmmmmmm
  f.....m..ccmm
  .........cccm
  ...f....cccc.
  ........cccc.
  ...f....cccc.
  .........cccm
  f.....m..ccmm
  ff....mmmmmmm`, {
  them: '아코스',
  me: [['pachacuti', 1, 4], ['incaRocca', 2, 5]],
  foe: [['ocacique', 11, 4, 5, 'hold'], ['utuHuasi', 7, 4, 4], ['archer', 8, 3, 1, 'guard'], ['archer', 8, 5, 1, 'guard'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 9, 4, 0, 'guard'], ['archer', 8, 2], ['archer', 8, 6]],
  size: [7, 8], spots: [[2, 4], [1, 3], [1, 5], [2, 3], [3, 4], [2, 6]], choose: 'apuMayta vicaquirau mamaAnahuarqui tupacUasco ancoAyllo capacYupanqui lloqueYupanqui chananCuricoca chimaChaui mamacuna villacUma paucarViracocha',
  win: 'ocacique utuHuasi',
  turns: [
    [1, [], S(null, '아코스의 두 우두머리 오카시케와 우투 와시는 잉카의 요구를 단호하게 물리쳤다. 이제까지 만난 상대 가운데 가장 끈질겼다.'), G('아코스의 돌은 빗나가는 법이 없다고 한다. 활보다 무서운 돌이다. 숲을 끼고 다가가라.')],
    [4, [come('archer-1', 'archer-2')], S(null, '날아온 돌이 파차쿠티의 머리를 맞혔다. 피가 흘렀지만 그는 돌아가지 않았다.')],
    [6, [come('utuHuasi', 'spear-1')], X('utuHuasi', '잉카가 맞았다! 봐라, 태양의 아들도 피를 흘린다!')],
    [9, [startle('sinchi'), weaken(0.85, 'ocacique', 'utuHuasi')], S(null, '오랜 싸움 끝에 아코스가 무너졌다. 살아남은 사람들은 먼 우아망가 땅으로 옮겨졌다. 그곳은 지금도 아코스라고 불린다.')],
  ],
});

// 서남쪽 깊은 골짜기의 부족들
export const condesuyoGorge = fight('콘데수요의 협곡', 'sinchi', `
  mmm....r...mmm
  mm.....rr...mm
  m...f...r....m
  ........r.....
  ..............
  ....f...r.....
  ..............
  ........r.....
  m...f...r....m
  mm.....rr...mm
  mmm....r...mmm`, {
  them: '콘데수요',
  me: [['pachacuti', 1, 5]],
  foe: [['chumpiChief', 12, 5, 5, 'hold'], ['yanahuaraChief', 9, 4, 4, 'guard'], ['spear', 9, 6, 1, 'guard'], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['infantry', 6, 2], ['infantry', 6, 8], ['spear', 6, 4], ['spear', 6, 6], ['infantry', 11, 4, 0, 'guard'], ['archer', 11, 6, 0, 'guard']],
  size: [7, 8], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6], [3, 5], [3, 4]], choose: 'vicaquirau apuMayta incaRocca mamaAnahuarqui capacYupanqui tupacUasco lloqueYupanqui ancoAyllo chananCuricoca villacUma chimaChaui mamacuna paucarViracocha',
  win: 'chumpiChief yanahuaraChief', bonus: 13,
  turns: [
    [1, [], C(null, '파차쿠티는 다시 군대를 모아 콘데수요로 갔다. 야나와라와 춤비빌카스 사람들이 거세게 맞섰다.'), G('건널목은 두 곳뿐이다. 한쪽에서 시끄럽게 싸우는 동안 다른 쪽으로 건너자.')],
    [4, [come('yanahuaraChief', 'spear-1')], X('yanahuaraChief', '다리를 끊었더니 물을 건너오는구나. 물속에서 맞아라!')],
    [7, [weaken(0.86, 'chumpiChief', 'yanahuaraChief')], C(null, '많은 것을 잃은 뒤에야 그들은 파차쿠티를 임금으로 받아들였다. 그는 고을마다 다스리는 이를 두고, 아무도 해치지 말라고 했다.')],
  ],
});

// 티티카카 호수 가까이, 코야의 큰 왕 추치 카팍
export const hatunColla = fight('아툰코야의 왕', 'colla', `
  .......f.......
  .............cc
  ...f.....f..ccc
  ...........cccc
  ............ccc
  ...........cccc
  ...f.....f..ccc
  .............cc
  .......f.......`, {
  me: [['pachacuti', 1, 4], ['apuMayta', 2, 2]],
  foe: [['chuchiCapac', 12, 4, 6, 'hold'], ['collaCaptain', 9, 5, 4], ['spear', 8, 3], ['spear', 8, 5], ['spear', 10, 4], ['infantry', 7, 1], ['infantry', 7, 7], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 5, 0, 'guard'], ['infantry', 9, 2], ['infantry', 13, 3, 1, 'guard'], ['spear', 13, 5, 1, 'guard']],
  size: [8, 9], spots: [[2, 3], [2, 4], [2, 5], [2, 6], [1, 3], [1, 5], [3, 4]], choose: 'vicaquirau incaRocca mamaAnahuarqui capacYupanqui tupacUasco chananCuricoca lloqueYupanqui mamacuna ancoAyllo villacUma chimaChaui paucarViracocha',
  win: 'chuchiCapac',
  turns: [
    [1, [], S(null, '코야의 왕 추치 카팍은 아툰코야에서 기다렸다. 두 군대가 서로 보이자마자 부딪쳤고, 오래도록 어느 쪽도 이기지 못했다.'), G('저쪽이 더 많다. 하지만 왕 하나를 바라보고 선 군대다. 추치 카팍이 어디 있는지 눈을 떼지 마라.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], S('pachacuti', '쿠스코의 잉카들아! 우리보다 무기도 못한 사람들이 이렇게 오래 버티는데 부끄럽지도 않으냐!')],
    [7, [weaken(0.86, 'chuchiCapac', 'collaCaptain')], S(null, '꾸짖음을 들은 군사들이 다시 밀어붙였다. 코야의 줄이 마침내 갈라졌다.')],
    [9, [weaken(0.86, 'chuchiCapac')], S(null, '파차쿠티는 싸우면서도 줄곧 추치 카팍을 찾았다. 사람들 한가운데 선 왕이 보이자, 호위병을 이끌고 곧장 뛰어들었다.')],
  ],
});

// 추치 카팍의 아들들이 일으킨 큰 반란
export const lampaPlain = fight('람파의 들', 'colla', `
  ..f.........f..
  ...............
  .....f...f.....
  ...............
  ...............
  ...............
  ...............
  .....f...f.....
  ...............
  ..f.........f..`, {
  me: [['pachacuti', 1, 5], ['amaruTupac', 2, 3], ['paucarUsnu', 2, 6]],
  foe: [['collaPrince', 13, 5, 6, 'hold'], ['collaYounger', 10, 3, 5], ['spear', 9, 4], ['spear', 9, 5], ['spear', 9, 6], ['infantry', 8, 1], ['infantry', 8, 8], ['archer', 12, 4, 0, 'guard'], ['archer', 12, 6, 0, 'guard'], ['infantry', 10, 7], ['archer', 11, 5], ['spear', 13, 3, 1, 'guard']],
  size: [9, 10], spots: [[3, 4], [3, 5], [2, 4], [2, 5], [1, 4], [1, 6], [3, 3]], choose: 'vicaquirau mamaAnahuarqui apuMayta incaRocca tupacUasco chananCuricoca mamacuna lloqueYupanqui villacUma chimaChaui paucarViracocha',
  win: 'collaPrince collaYounger',
  turns: [
    [1, [], S(null, '한쪽은 목숨과 자유를 위해, 다른 쪽은 명예를 위해 싸웠다. 코야 사람들은 다시 사로잡히느니 싸우다 죽겠다고 했다.'), X('amaruTupac', '아버지, 저 사람들의 눈을 보십시오. 이번에는 겁을 주는 것만으로 끝나지 않겠습니다.')],
    [3, [come('infantry-1', 'infantry-2')], X('collaPrince', '우리 아버지의 머리가 어느 집에 놓여 있는지 다들 알 것이다! 다시는 저 돌을 나르지 않겠다!')],
    [6, [come('archer-3', 'infantry-3')], S(null, '왕의 두 아들이 그날 손수 큰일을 해냈다. 쿠스코의 군대는 수가 더 많고 줄이 흐트러지지 않았다.')],
    [9, [weaken(0.84, 'collaPrince', 'collaYounger')], S(null, '코야의 군대가 무너졌다. 이긴 군대는 람파라는 곳에서 다친 사람을 돌보고 숨을 골랐다.')],
  ],
});
