import { B, C, G, S, X, come, fight, startle, weaken } from './kit.js';

// 쿠스코의 왕자에서 왕이 되기까지. 사르미엔토(1572)의 줄거리를 따르고, 베탄소스(1551)와 시에사 데 레온(1550년대)의 이야기를 더했다.
// 카이토의 싸움에서는 아직 이름이 쿠시 유팡키였다. 게임에서는 처음부터 파차쿠티로 적는다.

// 아버지 비라코차 잉카의 군대를 따라간 첫 출전
export const caytoTown = fight('카이토의 신치', 'sinchi', `
  mmf......fmm
  mf........mm
  ........cc.m
  ...f....cc..
  .......ccc..
  ...f....cc..
  ........cc.m
  mf........mm
  mmf......fmm`, {
  them: '카이토',
  me: [['pachacuti', 1, 4]],
  foe: [['caytoChani', 9, 4, 3, 'hold'], ['spear', 6, 3], ['infantry', 6, 5], ['archer', 8, 3, 0, 'guard'], ['infantry', 5, 4], ['archer', 8, 5, 0, 'guard']],
  size: [3, 4], spots: [[2, 3], [2, 5], [1, 3], [1, 5]], choose: 'apuMayta vicaquirau incaRocca mamacuna micoymana',
  win: 'caytoChani',
  turns: [
    [1, [], S(null, '왕 비라코차는 맏아들 로카에게 군대를 맡기고, 이름난 두 장수와 어린 쿠시도 함께 보냈다. 쿠스코에서 네 레과 떨어진 카이토에는 카팍 차니라는 우두머리가 있었다.'), G('이 땅에서 멀리 치는 무기는 돌팔매다. 두 칸 밖에서 날아오니, 창을 든 사람을 앞세우고 한꺼번에 다가가자.')],
    [3, [come('archer-1')], X('caytoChani', '쿠스코가 이제 아이까지 보내는구나. 돌을 메겨라!')],
    [6, [startle('sinchi'), weaken(0.88, 'caytoChani')], X(null, '카이토의 담이 뚫렸다. 가장 먼저 담을 넘은 사람은 셋째 왕자였다.')],
  ],
});

// 찬카의 첫 공격. 구덩이와 말뚝으로 비탈을 막고 버텼다.
export const carmencaHill = fight('카르멘카의 함정', 'chanca', `
  mmf...f...fmm
  mf.........fm
  f...........f
  .............
  ..f.......f..
  .............
  .....ccc.....
  f....ccc....f
  .............
  mf.........fm`, {
  me: [['pachacuti', 6, 6], ['apuMayta', 6, 5]],
  foe: [['astoHuaraca', 6, 0, 5, 'hold'], ['tomayHuaraca', 9, 1, 3], ['infantry', 4, 2], ['infantry', 8, 2], ['spear', 6, 2], ['spear', 3, 3], ['spear', 9, 3], ['archer', 5, 1], ['archer', 7, 1], ['infantry', 1, 5], ['infantry', 11, 5]],
  size: [6, 7], spots: [[5, 5], [7, 5], [5, 6], [7, 6], [4, 6], [8, 6]], choose: 'vicaquirau incaRocca mamacuna urcoHuaranca chimaChaui paucarViracocha micoymana chananCuricoca',
  win: { hold: 8 },
  turns: [
    [1, [], C(null, '찬카의 군대가 쿠스코가 내려다보이는 카르멘카 언덕에 천막을 쳤다. 쿠스코에는 성벽이 없었다.'), G('여기서 물러설 곳은 태양의 집뿐이다. 담 가까이 모여서 버티자. 언덕길에는 우리가 숨겨 둔 것이 있다.')],
    [3, [startle('chanca')], C(null, '쿠스코 사람들은 길목마다 깊은 구덩이를 파고 위를 감쪽같이 덮어 두었다. 비탈을 달려 내려오던 사람들이 그 속으로 떨어졌다.')],
    [5, [come('infantry-3', 'infantry-4')], S(null, '찬카는 도시를 네 방향에서 쳤다. 젊은 왕자는 무너지는 곳마다 사람을 보내면서 자기도 앞에서 싸웠다.')],
    [7, [weaken(0.86, 'tomayHuaraca')], C(null, '밤이 되자 찬카는 천막으로 돌아갔다. 도시 사람들은 사방을 지키며 밤을 새웠다.')],
  ],
});

// 우스코빌카의 상을 빼앗은 날
export const uscovilcaStatue = fight('우스코빌카의 상', 'chanca', `
  mmff......ffmm
  mf..........fm
  f...........f.
  ....f.........
  ..............
  ..........f...
  ....f.........
  f...........f.
  mf..........fm
  mmff......ffmm`, {
  me: [['pachacuti', 2, 4], ['chananCuricoca', 3, 6]],
  foe: [['statueBearer', 10, 4, 5, 'hold'], ['tomayHuaraca', 8, 6, 3], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 6, 2], ['infantry', 6, 7], ['infantry', 8, 4], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['spear', 11, 4, 0, 'guard'], ['infantry', 11, 7]],
  size: [6, 7], spots: [[2, 3], [2, 5], [3, 4], [1, 4], [2, 6], [3, 3]], choose: 'vicaquirau apuMayta incaRocca mamacuna urcoHuaranca chimaChaui paucarViracocha micoymana',
  win: 'statueBearer',
  turns: [
    [1, [], S(null, '찬카 사람들은 나라를 세운 우스코빌카의 상을 메고 다녔다. 싸움에 이기는 것은 모두 그 상 덕분이라고 믿었다.'), G('저 상이 넘어지면 찬카의 마음도 넘어진다. 다른 싸움은 벗들에게 맡기고, 나는 상을 향해 곧장 가겠다.')],
    [3, [come('infantry-4')], S('chananCuricoca', '(초코스차코나 거리에서) 여기는 우리 집 앞이다. 한 사람도 들여보내지 마라!'), S(null, '차냔 쿠리 코카라는 여인이 사내들보다 앞에서 싸웠다. 거리로 들어온 찬카는 물러날 수밖에 없었다.')],
    [5, [startle('chanca'), weaken(0.84, 'statueBearer', 'tomayHuaraca')], S(null, '산 위에서 구경하던 사람들이 떼 지어 내려오기 시작했다. 뒷날 쿠스코 사람들은 그들이 신이 보낸 군사였다고 말했다.')],
    [8, [weaken(0.86, 'statueBearer')], S(null, '상을 멘 사람들이 겁에 질려 비틀거렸다. 찬카의 줄이 뒤로 밀리기 시작했다.')],
  ],
});

// 전리품을 아버지에게 바치고 돌아오던 길의 매복
export const dryGrass = fight('마른 풀 골짜기', 'panaka', `
  mmmmffmmmffmm
  mmff..ff..fmm
  mf.........fm
  f...f...f....
  .............
  f....f...f...
  mf..........m
  mmff..f..ffmm
  mmmmffmmmmmmm`, {
  me: [['pachacuti', 2, 4], ['vicaquirau', 4, 4]],
  foe: [['ambushChief', 10, 3, 4], ['infantry', 6, 1], ['infantry', 6, 7], ['spear', 7, 3], ['spear', 8, 5], ['archer', 9, 2, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 1, 2], ['infantry', 1, 6], ['spear', 11, 5]],
  size: [5, 6], spots: [[3, 3], [3, 5], [2, 3], [2, 5], [5, 4]], choose: 'urcoHuaranca apuMayta mamacuna incaRocca chananCuricoca chimaChaui micoymana paucarViracocha',
  win: 'ambushChief', bonus: 10,
  turns: [
    [1, [], B(null, '산과 키 큰 마른 풀이 우거진 골짜기였다. 앞서 보낸 군사 하나가 신발 끈을 고쳐 매는 척했다. 적이 숨어 있다는 신호였다.'), G('숨은 곳을 이미 안다. 모르는 척 걸어 들어가서, 돌이 날아오면 그때 한꺼번에 덮치자.')],
    [2, [startle('panaka')], B(null, '산속에서 날아온 돌이 가마를 멘 사람을 맞혔다. 왕자와 벗들이 큰 소리로 외쳤다. “저들에게로! 저들에게로!”')],
    [4, [come('archer-1', 'archer-2')], X('ambushChief', '들켰다! 왕께서 시키신 일이다. 여기서 끝내야 한다!')],
    [7, [weaken(0.86, 'ambushChief')], B(null, '산을 둘러싸고 있던 쿠스코의 군사가 뒤에서 나타났다. 숨어 있던 사람들은 빠져나갈 길을 잃었다.')],
  ],
});

// 다시 모인 찬카와 벌인 마지막 싸움
export const ichupampa = fight('이추팜파의 도끼', 'chanca', `
  mm...........mm
  m.............m
  .....f....f....
  ...............
  ...............
  .......f.......
  ...............
  ...............
  .....f....f....
  m.............m
  mm...........mm`, {
  me: [['pachacuti', 2, 5], ['apuMayta', 3, 3], ['vicaquirau', 3, 7]],
  foe: [['astoHuaraca', 12, 5, 5, 'hold'], ['tomayHuaraca', 10, 6, 4], ['mallma', 9, 2, 3], ['rapa', 9, 8, 3], ['yanaVilca', 12, 3, 2, 'guard'], ['tecloVilca', 12, 7, 2, 'guard'], ['spear', 8, 4], ['spear', 8, 6], ['spear', 10, 4], ['infantry', 7, 3], ['infantry', 7, 7], ['archer', 11, 4, 0, 'guard']],
  size: [8, 9], spots: [[3, 4], [3, 5], [3, 6], [2, 4], [2, 6], [4, 4], [4, 6]], choose: 'chananCuricoca urcoHuaranca mamacuna incaRocca chimaChaui paucarViracocha micoymana',
  win: 'astoHuaraca tomayHuaraca',
  turns: [
    [1, [], S(null, '두 군대가 이추팜파에서 뒤섞였다. 찬카는 긴 창으로 찌르고, 잉카는 돌팔매와 몽둥이, 도끼로 맞섰다.'), G('긴 창 앞에 그냥 서면 진다. 돌팔매로 줄을 흩뜨리고 틈이 난 곳으로 들어가자. 우두머리 둘만 쓰러지면 끝난다.')],
    [3, [come('mallma', 'rapa')], B(null, '멀리 남쪽과 동쪽의 숲까지 갔던 찬카의 네 장수도 돌아와 있었다. 가는 곳마다 이긴 사람들이라 이번에도 질 리가 없다고 여겼다.')],
    [5, [come('yanaVilca', 'tecloVilca', 'spear-3')], X('astoHuaraca', '가난한 쿠스코의 꼬마야! 내 창이 잉카의 피로 물드는 것을 보여 주마!')],
    [8, [weaken(0.84, 'astoHuaraca', 'tomayHuaraca')], S(null, '파차쿠티가 아스토 와라카가 있는 곳까지 길을 뚫었다. 손에는 도끼가 들려 있었다.')],
  ],
});

// 배다른 형 우르코와 벌인 강가의 싸움
export const pacaRiver = fight('파카의 강가', 'panaka', `
  mmf.......rrm
  mf........rr.
  f....f...rrr.
  .........rr..
  .............
  .........rr..
  f....f...rrr.
  mf........rr.
  mmf.......rrm`, {
  me: [['pachacuti', 2, 4], ['incaRocca', 2, 5]],
  foe: [['incaUrco', 8, 4, 5, 'hold'], ['ambushChief', 6, 3, 2], ['infantry', 5, 4], ['infantry', 6, 5], ['spear', 7, 3], ['spear', 7, 5], ['archer', 8, 2, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 11, 4], ['spear', 11, 3]],
  size: [6, 7], spots: [[3, 3], [3, 5], [2, 3], [1, 4], [3, 4], [2, 6]], choose: 'apuMayta vicaquirau mamacuna chananCuricoca urcoHuaranca chimaChaui paucarViracocha micoymana',
  win: 'incaUrco', bonus: 10,
  names: { infantry: '유카이 보병', spear: '유카이 창병', archer: '유카이 돌팔매병' },
  turns: [
    [1, [], S(null, '우르코가 유카이 골짜기에서 사람을 모으고 있었다. 파차쿠티는 자기를 치려는 것이라 여기고 군대를 이끌고 갔다.'), G('형은 강을 등지고 섰다. 물러날 곳이 없는 사람은 무섭게 싸운다. 양쪽 돌팔매부터 떼어 놓자.')],
    [3, [come('infantry-3', 'spear-3')], X('incaUrco', '왕의 술은 아버지께서 내게 주신 것이다. 쿠시, 네가 훔쳐 간 것을 돌려받겠다!')],
    [6, [weaken(0.82, 'incaUrco')], S(null, '형 로카가 던진 돌이 우르코의 목을 맞혔다. 우르코는 골짜기 아래 강물로 떨어졌고, 손에 도끼를 쥔 채 물살을 타고 헤엄쳐 내려갔다.')],
  ],
});
