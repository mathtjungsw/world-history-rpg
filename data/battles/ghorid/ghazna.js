import { D, F, G, N, P, SOUTH, X, YOUNG, come, fight, startle, weaken } from './kit.js';
// 1163년 무렵~1179년. 고르의 들판에서 구자라트의 사막, 페샤와르까지
// 1163년 무렵. 라그이자리르.
export const raghzar = fight('노란 풀의 들판', 'iran', `
  mm...........mm
  m.............m
  ....f.....f....
  ...............
  ...............
  ...............
  ...............
  ....f.....f....
  m.............m
  mm...........mm`, {
  me: [['ghorid', 7, 8], ['ghiyathGH', 9, 8]],
  foe: [['yalduzHeratGH', 7, 1, 1, 'guard'], ['heratFlagGH', 9, 2], ['cavalry', 4, 3], ['cavalry', 10, 3], ['spear', 7, 3], ['archer', 5, 2], ['infantry', 8, 4]],
  size: [3, 4], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [7, 9], [8, 9]], choose: 'oathGH karwahGH doctorGH guideGH kharnakGH',
  win: 'heratFlagGH yalduzHeratGH',
  turns: [
    [1, [], N(null, '숙부 파흐르 웃딘이 고르의 옥좌를 노려 발흐와 헤라트의 군대를 불렀다. 두 형제는 피루즈쿠에서 나와 노란 물감 풀이 자라는 들판에 군사를 모았다.'), X('yalduzHeratGH', '남들보다 먼저 왔다. 저 산골 아이들만 치우면 피루즈쿠의 잔칫상은 내 차지다.'), G('…형, 저 사람들 다 양산 하나만 보고 서 있어. 저 그늘 밑이 대장이야.')],
    [3, [come('cavalry-1', 'spear-1', 'heratFlagGH')], N(null, '고르의 두 전사가 말에서 내려 땅에 얼굴을 대고 말했다. 저희 둘이 헤라트의 군대를 흩어 놓겠습니다. 둘은 칼을 뽑고 달려가며 외쳤다. 얄두즈가 어디 있느냐!'), X('heratFlagGH', '두 명? 두 명이라고? 나머지는 언제 오는데?')],
    [5, [startle('iran'), weaken(0.84, 'yalduzHeratGH', 'heratFlagGH')], X('yalduzHeratGH', '대답하지 마라! 아무도 나를 쳐다보지 마라! …쳐다보지 말라니까!')],
  ],
});
// 1173년. 가즈니의 구즈.
export const ghazna = fight('빼앗긴 깃발', 'oguz', `
  ...............
  ..f.........f..
  ...............
  ....c.c.c.c....
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............
  ...............`, {
  build: 'mud', theme: 'sand',
  me: [['ghorid', 7, 9]],
  foe: [['ghuzzChiefGH', 7, 1, 1, 'guard'], ['ghuzzBannerGH', 9, 2], ['horsearcher', 3, 3], ['horsearcher', 11, 3], ['cavalry', 5, 4], ['cavalry', 9, 4], ['archer', 7, 2], ['infantry', 7, 4]],
  size: [4, 6], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 10], [8, 10], [7, 10]], choose: YOUNG,
  win: 'ghuzzBannerGH ghuzzChiefGH',
  turns: [
    [1, [], N(null, '구즈는 열두 해 동안 가즈니를 차지하고 있었다. 들판에서 맞설 수 없자 참호를 파고 버텼다. 고르 군대는 거의 무너질 뻔했고, 형은 구원군을 데리러 물러났다.'), X('ghuzzChiefGH', '파는 건 우리가 양치기 시절부터 잘한다. 겨울까지 파도 된다.'), G('참호 밖에서 기다리면 우리가 먼저 마른다. 깃발을 앞에 세워. 다들 나 말고 저걸 보고 움직여.')],
    [3, [come('horsearcher-1', 'cavalry-1', 'ghuzzBannerGH')], N(null, '구즈의 전사들이 갑자기 달려들어 고르 왕의 깃발을 빼앗아 참호 안으로 가져갔다.'), X('ghuzzBannerGH', '가졌다! 이거 봐라, 내가 가졌다! …그런데 왜 다들 이쪽으로 오지?')],
    [6, [startle('oguz'), weaken(0.82, 'ghuzzChiefGH', 'ghuzzBannerGH')], N(null, '오른쪽과 왼쪽의 고르 군대는 깃발이 보이자 가운데가 참호를 넘은 줄 알았다. 사방에서 한꺼번에 밀고 들어갔다.'), X('ghuzzChiefGH', '그 깃발 당장 밖으로 던져라! 네가 저놈들을 다 불러들였어!')],
  ],
});
// 1174~1175년. 가르데즈.
export const gardez = fight('가르데즈의 흙 언덕', 'ghaznavid', `
  mm...........mm
  m.............m
  ...............
  mccccc.ccccc.cm
  ...............
  ....f.....f....
  ...............
  ...............
  m.............m
  mm...........mm`, {
  name: '가르데즈', build: 'mud',
  me: [['ghorid', 7, 8]],
  foe: [['gardezGH', 7, 1, 1, 'guard'], ['gardezBowGH', 5, 2], ['archer', 9, 2], ['spear', 6, 4], ['spear', 12, 4], ['infantry', 8, 4], ['cavalry', 10, 5]],
  size: [4, 6], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 7], [8, 7], [7, 9]], choose: YOUNG,
  win: 'gardezBowGH gardezGH',
  turns: [
    [1, [], N(null, '가즈니의 옥좌에 앉은 이듬해, 무이즈 웃딘은 가즈니 둘레의 고을을 거두고 가르데즈를 얻었다.'), X('gardezGH', '이 언덕은 주인이 여섯 번 바뀌었다. 흙은 그대로다. 일곱 번째라고 다를까.'), G('성벽이 높은 게 아니라 언덕이 높은 거야. 천천히 올라가자. 숨찬 사람은 문 앞에서 창을 못 들어.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], X('gardezBowGH', '방패가 걸어온다! 사람은 안 보이고 방패만 걸어온다고!')],
    [6, [startle('ghaznavid'), weaken(0.84, 'gardezGH', 'gardezBowGH')], X('gardezGH', '…세금은 어느 쪽에 내면 되는지만 말해라. 나는 이 흙을 쌓는 데 평생을 썼다.')],
  ],
});
// 1175년. 물탄.
export const multan = fight('물탄의 먼지', 'fatimid', `
  ...............
  .f...........f.
  ...............
  ccccc.ccc.ccccc
  ...............
  sssrrsssssrrsss
  ...............
  ....f.....f....
  ...............
  ...............`, {
  build: 'mud', theme: 'sand',
  me: [['ghorid', 7, 8]],
  foe: [['multanGH', 7, 1, 1, 'guard'], ['canalGH', 9, 2], ['archer', 5, 2], ['archer', 7, 2], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 7, 4], ['cavalry', 12, 4]],
  size: [4, 6], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9]], choose: YOUNG,
  win: 'canalGH multanGH',
  turns: [
    [1, [], N(null, '가즈니를 다스린 셋째 해, 무함마드는 카라미타가 다스리는 물탄으로 군대를 이끌고 갔다.'), X('multanGH', '백칠십 년 전에 마흐무드가 우리를 이단이라며 쳤다. 그런데 우리는 아직 여기 있다. 너희 책에는 그걸 뭐라고 적었지?'), G('…몰라. 우리 책에는 이쪽 얘기가 한 줄도 없어. 여울은 양쪽에 있다. 넓게 서자.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'canalGH')], X('canalGH', '물길 문을 열어라! 이 먼지를 진흙으로 만들어 주마!')],
    [6, [startle('fatimid'), weaken(0.84, 'multanGH', 'canalGH')], X('multanGH', '성자의 무덤은 건드리지 마라. 거기 누운 사람은 어느 편도 아니었다.')],
  ],
});
// 1175년. 우츠.
export const uch = fight('다섯 강의 우츠', 'chauhan', `
  ...............
  ...f.......f...
  ...............
  ccccc.cccc.cccc
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............`, {
  name: '우츠', build: 'mud',
  me: [['ghorid', 7, 8]],
  foe: [['uchRajaGH', 7, 1, 1, 'guard'], ['uchGateGH', 10, 2], ['archer', 5, 2], ['archer', 8, 2], ['spear', 5, 4], ['spear', 10, 4], ['infantry', 7, 5], ['cavalry', 12, 5]],
  size: [4, 6], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9]], choose: YOUNG,
  win: 'uchGateGH uchRajaGH',
  turns: [
    [1, [], F(null, '물탄 다음은 바로 아래의 우츠였다. 바티족의 라자가 성에 들어가 문을 닫았다.'), X('uchRajaGH', '강이 다섯이나 모이는 땅이다. 목마른 산사람들이 실컷 마시고 배탈이나 나거라.'), G('마시지 말고 끓여. 물길잡이가 셋째 우물 말고는 다 짜다고 했어.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1', 'uchGateGH')], X('uchGateGH', '문은 안에서만 열린다! 바깥에서 부르는 말에는 아무도 대답하지 마라!')],
    [6, [startle('chauhan'), weaken(0.84, 'uchRajaGH', 'uchGateGH')], D(null, '우츠를 차지한 경위가 책마다 다르다. 래버티의 주석에는 공격으로 점령했다는 설명도 실렸다.'), X('uchRajaGH', '왜 다들 내 얼굴을 보지 않는 거냐. 성안에서 무슨 말이 오간 거냐?')],
  ],
});
// 1176년. 산쿠란.
export const sankuran = fight('산쿠란의 천막들', 'oguz', `
  mmm.........mmm
  mm...........mm
  m....c...c....m
  ...............
  ...f.......f...
  ...............
  ...............
  m...f.....f...m
  mm...........mm
  mmm.........mmm`, {
  name: '산쿠란', build: 'yurt',
  me: [['ghorid', 7, 8]],
  foe: [['sankuranGH', 7, 1, 1, 'guard'], ['sankuranAuntGH', 8, 2], ['horsearcher', 4, 3], ['horsearcher', 10, 3], ['cavalry', 5, 4], ['cavalry', 9, 4], ['spear', 7, 3], ['infantry', 7, 4]],
  size: [4, 6], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 7], [8, 7], [7, 9]], choose: YOUNG,
  win: 'sankuranAuntGH sankuranGH',
  turns: [
    [1, [], N(null, '1175년 무렵(이슬람력 571년)에 산쿠란 사람들이 들고일어났다. 이듬해 그가 군대를 이끌고 갔다. 많은 산쿠란이 겉으로도 쿠란을 믿는 사람들이었다고 주즈자니는 일부러 적어 두었다.'), X('sankuranGH', '우리도 같은 쪽을 보고 절한다. 세금 걷는 방향만 다를 뿐이다.'), G('…알아. 어제 새벽에 저쪽에서 기도 소리가 들렸어. 우리 군사들이 따라 하더라.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'sankuranAuntGH')], X('sankuranAuntGH', '젊은 왕! 자네 어머니도 이러는 거 아시나? 양은 두고 사람만 데려가겠다는 건가, 사람은 두고 양만 데려가겠다는 건가!')],
    [6, [startle('oguz'), weaken(0.84, 'sankuranGH', 'sankuranAuntGH')], X('sankuranGH', '천막은 접었다. 아이들은 산으로 올렸다. 이제 남은 건 우리 늙은이들 고집뿐이다.')],
  ],
});
// 1178년. 카사흐라다.
export const kayadara = fight('카사흐라다의 고개', 'solanki', `
  mmm....r....mmm
  mm.....r.....mm
  m..f...r...f..m
  .......r.......
  .......r.......
  ...............
  ...f.......f...
  m.............m
  mm...........mm
  mm...........mm`, {
  build: 'indic',
  me: [['ghorid', 7, 8]],
  foe: [['naikiGH', 7, 1, 1], ['solankiGH', 9, 2], ['elephant', 5, 3], ['elephant', 10, 3], ['cavalry', 3, 3], ['cavalry', 12, 3], ['archer', 6, 2], ['archer', 8, 2], ['spear', 7, 3]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 7]], choose: SOUTH,
  win: { hold: 8 },
  turns: [
    [1, [], N(null, '1178년(이슬람력 574년)에 그는 우츠와 물탄을 거쳐 나흐르왈라로 갔다. 그 나라의 왕은 나이가 어렸으나 군대가 많고 코끼리가 많았다.'), X('solankiGH', '모래를 건너온 말들이 고개 아래서 물 냄새를 맡고 있습니다. 왕비마마, 지금입니다.'), G('앞에는 코끼리, 뒤에는 모래. …방패를 겹쳐! 물부터 마시지 마! 마시러 몰려가면 끝이야!')],
    [3, [come('elephant-1', 'elephant-2', 'solankiGH')], P(null, '왕비 나이키는 어린 아들을 무릎에 안고 가다라라가타라는 고개에서 싸웠다.'), X('naikiGH', '아가, 귀를 막으렴. 엄마가 조금 크게 말할 거란다. …나아가라!')],
    [5, [come('cavalry-1', 'cavalry-2', 'spear-1', 'naikiGH')], P(null, '철이 아닌데도 비구름이 몰려왔다. 사람들은 왕비의 덕에 하늘이 끌려왔다고 했다.'), X('ghorid', '물통을 비운 날에 비라니. …이쪽으로 모여! 흩어지면 길을 못 찾는다!')],
    [7, [], X('naikiGH', '저 젊은 왕에게도 어머니가 있겠지. 그러니 더욱, 돌아가라고 가르쳐 주어야지.')],
  ],
});
// 1179~1180년. 푸르쇼르.
export const peshawar = fight('페샤와르의 새 아침', 'ghaznavid', `
  mm...........mm
  m.............m
  ...............
  cccc.ccccc.cccc
  ...............
  ...f.......f...
  ...............
  ...............
  m.............m
  mm...........mm`, {
  me: [['ghorid', 7, 8]],
  foe: [['peshawarGH', 7, 1, 1, 'guard'], ['peshawarOldGH', 10, 2], ['archer', 4, 2], ['archer', 8, 2], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 7, 5], ['cavalry', 12, 5]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 7], [8, 7], [7, 9]], choose: SOUTH,
  win: 'peshawarOldGH peshawarGH',
  turns: [
    [1, [], N(null, '이듬해인 1179년(이슬람력 575년), 무함마드는 북쪽으로 길을 바꿔 푸르쇼르로 군대를 이끌고 갔다.'), X('peshawarGH', '구자라트에서 코가 깨진 임금이라더니, 일 년 만에 이쪽 문을 두드리는군.'), G('모래로 가는 길은 이제 안 가. 이 고개로 가면 우물이 하루에 하나씩 있어. 진작 물어볼걸.')],
    [3, [come('spear-1', 'spear-2', 'peshawarOldGH')], X('peshawarOldGH', '내 할아버지가 마흐무드 왕의 말고삐를 잡으셨다. 그 고삐가 아직 우리 집에 있단 말이다!')],
    [6, [startle('ghaznavid'), weaken(0.84, 'peshawarGH', 'peshawarOldGH')], X('peshawarGH', '라호르에서는 답장이 없다. 후스라우 왕께서는… 편지를 읽지 않으신 모양이다.')],
  ],
});
