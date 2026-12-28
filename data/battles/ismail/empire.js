import { G, LAST, MERV, NORTH, R, V, WEST, X, come, fight, startle, weaken } from './kit.js';

// 1507~1514년. 하르푸트에서 찰디란까지

// 1507년 겨울. 눈이 길을 막기 전에
export const kharput = fight('첫눈이 오기 전에', 'steppe', `
  mm..ccccc..mm
  m...c...c...m
  ....c...c....
  ....c...c....
  ....cc.cc....
  .f.........f.
  .............
  ...f.........
  m.........f.m
  mm.........mm
  mmm..f.f..mmm`, {
  me: [['ismail', 6, 8], ['amirBegIS', 7, 8]],
  foe: [['beqarIS', 6, 1, 5, 'guard'], ['spear', 6, 4, 1, 'guard'], ['spear', 5, 3], ['spear', 7, 3], ['cavalry', 2, 5], ['cavalry', 10, 5], ['horsearcher', 11, 3], ['infantry', 6, 2], ['archer', 5, 1, 0, 'hold'], ['archer', 7, 1, 0, 'hold'], ['archer', 5, 2, 0, 'hold']],
  size: [7, 9], spots: [[4, 8], [5, 8], [8, 8], [5, 9], [6, 9], [7, 9], [4, 9], [3, 8]], choose: WEST,
  name: '둘카디르군', names: { cavalry: '둘카디르 기병', horsearcher: '둘카디르 궁기병', infantry: '둘카디르 보병', spear: '둘카디르 창병', archer: '성벽의 활잡이' }, win: 'beqarIS', theme: 'snow',
  turns: [
    [1, [], V(null, '알라 웃다울라의 아들 베카르베그가 지키는 하르푸트에는 군사도 식량도 넉넉했다. 유프라테스를 건너온 이스마일의 군대에는 식량이 떨어져 갔고, 산에는 벌써 눈이 내렸다.'), G('눈이 더 쌓이면 저 성이 아니라 이 길이 우리를 이긴다. 서두르자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('beqarIS', '아버지는 산으로 가셨지만 나는 여기 남겠다. 겨울이 내 편이다.')],
    [6, [weaken(0.84, 'beqarIS', 'spear-1'), startle('steppe')], X('amirBegIS', '폐하, 성문 쪽이 비었습니다. 저쪽도 불을 쬐러 간 모양입니다!')],
  ],
});

// 1510년 초. 바다와 산 사이를 막은 철문
export const darband = fight('철의 문', 'iran', `
  mmmccccccccss
  mmmc......css
  mm.c......css
  mm.c......css
  mm.cccc.cccss
  mm........sss
  m..........ss
  m..........ss
  ...f.....f..s
  ............s
  m....f......s`, {
  me: [['ismail', 6, 8], ['mansurIS', 5, 8]],
  foe: [['yarAhmadIS', 6, 1, 5, 'guard'], ['muhammadDarIS', 8, 2, 3, 'guard'], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 3], ['spear', 6, 3], ['infantry', 5, 2], ['infantry', 5, 3], ['archer', 4, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['archer', 4, 1, 0, 'hold'], ['archer', 9, 1, 0, 'hold']],
  size: [6, 8], spots: [[4, 8], [7, 8], [8, 8], [5, 9], [6, 9], [7, 9], [8, 9]], choose: NORTH,
  name: '데르벤트 수비대', names: { infantry: '철문의 보병', spear: '철문의 창병', archer: '성벽의 활잡이' }, win: 'yarAhmadIS', theme: 'snow',
  turns: [
    [1, [], V(null, '산에서 바다까지 벽이 이어진 데르벤트를 사람들은 철의 문이라고 불렀다. 도시는 비었고 성채만 남아 창과 깃발을 내걸고 있었다. 먼저 판 굴 두 개는 헛일이 되었다.'), G('이 근처 어딘가에 아버지가 묻혀 계신다. 열쇠가 없으면 문틀을 뜯어서라도 지나가자.')],
    [3, [come('spear-2', 'spear-3', 'infantry-1')], X('yarAhmadIS', '이 문은 천 년 동안 북쪽 사람들을 막았다. 남쪽에서 두드리는 손님은 낯설구나.')],
    [6, [weaken(0.84, 'yarAhmadIS', 'muhammadDarIS'), startle('iran')], V(null, '세 번째 굴은 망루 밑을 통째로 파내고 나무 기둥으로 받쳤다. 그 안에 마른 장작을 채우고 불을 붙였다. 기둥이 타면 망루도 내려앉을 터였다.'), X('mansurIS', '광부들이 울상입니다. 파는 것보다 받치는 게 어렵고, 받친 것을 태우는 게 제일 아깝다는군요.')],
  ],
});

// 1510년 11월 말. 성문 앞의 이레
export const mervGate = fight('메르브의 이레', 'uzbek', `
  .ccccc.ccccc.
  .c.........c.
  .............
  .............
  ...f.....f...
  .............
  .............
  .f.........f.
  .............
  .............
  ..f...f...f..`, {
  me: [['ismail', 6, 7], ['divIS', 6, 5]],
  foe: [['janWafaIS', 6, 1, 5], ['qambarUIS', 7, 2, 4], ['cavalry', 5, 2], ['cavalry', 3, 2], ['cavalry', 9, 2], ['horsearcher', 4, 2], ['horsearcher', 8, 2], ['infantry', 6, 2], ['spear', 6, 0, 0, 'guard'], ['archer', 4, 1, 0, 'hold'], ['archer', 8, 1, 0, 'hold']],
  size: [7, 9], spots: [[4, 5], [8, 5], [5, 6], [7, 6], [3, 6], [9, 6], [6, 8], [5, 8]], choose: MERV,
  name: '우즈베크군', win: { hold: 7 },
  turns: [
    [1, [], R(null, '1510년 11월, 이스마일은 메르브 성 밖에 진을 쳤다. 디브 술탄과 차얀 술탄, 바딘잔 술탄이 성문을 쳤고, 우즈베크의 사나운 군사들이 문을 열고 나와 맞섰다.'), G('오늘 문이 안 열려도 된다. 저쪽이 우리를 세어 보게 놔둬라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1')], X('janWafaIS', '성안에서 굶느니 성 밖에서 싸우겠다. 문을 열어라!')],
    [5, [come('horsearcher-2', 'infantry-1', 'qambarUIS')], X('divIS', '낮에는 싸우고 밤에는 서로 모닥불만 보고 있습니다. 저쪽 불이 우리보다 많군요.')],
    [7, [], X('qambarUIS', '저들은 오래 못 버틴다. 우리 쪽 지원군이 오고 있으니 기다리기만 하면 된다.')],
  ],
});

// 1510년 12월 2일. 달아나는 척한 삼백 기
export const mahmudi = fight('다리에 남긴 삼백 기', 'uzbek', `
  .............
  ..f.......f..
  .............
  .............
  .............
  ...f.....f...
  .............
  .............
  rrrrrrBrrrrrr
  rrrrrrBrrrrrr
  .............
  ..f.......f..`, {
  me: [['ismail', 6, 1], ['amirBegIS', 6, 4]],
  foe: [['shaibaniK', 6, 7, 5], ['janWafaIS', 9, 6, 3], ['qambarUIS', 3, 6, 3], ['cavalry', 5, 6], ['cavalry', 7, 6], ['cavalry', 2, 7], ['cavalry', 10, 7], ['horsearcher', 4, 7], ['horsearcher', 8, 7], ['horsearcher', 1, 6], ['spear', 5, 7], ['spear', 7, 7], ['infantry', 6, 10]],
  size: [7, 9], spots: [[4, 2], [5, 2], [7, 2], [8, 2], [3, 2], [9, 2], [5, 1], [7, 1]], choose: `divIS ${MERV}`,
  name: '우즈베크군', win: 'shaibaniK',
  turns: [
    [1, [], R(null, '이스마일은 하루 길을 물러나 마흐무디 마을에 숨고, 아미르 베그의 삼백 기만 다리에 남겼다. “적이 까맣게 보이거든 달아나라.” 1510년 12월 2일, 샤이바니 칸이 검은 물을 건너왔다.'), X('amirBegIS', '달아나는 연기를 하라고 하셨는데, 저만큼 오니 연기가 필요 없었습니다.'), G('이제 그 다리를 건널 사람은 우리가 정한다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1', 'horsearcher-2', 'qambarUIS')], X('janWafaIS', '칸, 저것이 도망치는 군대로 보이십니까? 저희가 뭐라고 말씀드렸습니까!')],
    [6, [weaken(0.84, 'shaibaniK', 'janWafaIS'), startle('uzbek')], R(null, '이스마일은 두건을 벗어 붉은 모자만 남기고 칼을 뽑아 달려 나갔다.'), X('shaibaniK', '왕의 자리는 칼끝에 입 맞추는 사람의 것이라고 내가 썼지. 그럼, 와라.')],
  ],
});

// 1514년 8월 23일. 일곱 번 닿은 사슬
export const chaldiran = fight('일곱 번 닿은 사슬', 'osman', `
  mm.........mm
  m...........m
  .............
  .............
  .............
  .............
  ..f.......f..
  .............
  rrr.rrr.rrrrr
  .............
  .f....f......
  mm.........mm`, {
  me: [['ismail', 6, 4], ['khizrIS', 7, 5], ['aliAfsharIS', 5, 5]],
  foe: [['selimIS', 6, 0, 6, 'guard'], ['malkocIS', 5, 3, 4], ['mahalIS', 9, 5, 3], ['cannon', 4, 1, 0, 'hold'], ['cannon', 6, 1, 0, 'hold'], ['cannon', 8, 1, 0, 'hold'], ['musket', 5, 1, 0, 'guard'], ['musket', 7, 1, 0, 'guard'], ['cavalry', 2, 5], ['cavalry', 10, 7], ['cavalry', 3, 7], ['infantry', 8, 6], ['infantry', 4, 6], ['spear', 6, 7]],
  size: [7, 9], spots: [[5, 4], [7, 4], [4, 4], [8, 4], [6, 5], [4, 5]], choose: LAST,
  name: '오스만군', win: { reach: [[4, 10], [5, 10], [7, 10], [8, 10]], to: '검은 물 건너편' },
  turns: [
    [1, [], R(null, '1514년 8월 23일, 찰디란. 오스만군은 대포를 사슬로 이어 성을 쌓고 그 안에서 총을 쏘았다. 이스마일은 일곱 번 대포 앞까지 달려가 사슬을 쳤고, 일곱 번 밀려났다. 어느새 사방이 적이었다.'), X('malkocIS', '거기 붉은 모자의 왕! 내가 누군지 들어 보고 죽어라. 나로 말할 것 같으면…'), G('나팔을 불어라. 살아 있는 사람은 다 이리 모여, 저 물을 건넌다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'mahalIS', 'infantry-1')], R(null, '나팔 소리에 삼백 기가 모였다. 언덕 위에서는 예니체리 천 명이 쉬지 않고 총을 쏘았다.'), X('aliAfsharIS', '제 갑옷이 폐하 것과 비슷합니다. 오늘은 그게 쓸모가 있겠군요.')],
    [5, [weaken(0.86, 'mahalIS', 'spear-1')], R(null, '이스마일의 말이 검은 물에 빠졌다. 히즈르 아가가 제 말을 끌고 왔다.'), X('khizrIS', '이 말은 성질이 고약합니다. 그러니 절대로 안 넘어집니다. 타십시오!')],
  ],
});
