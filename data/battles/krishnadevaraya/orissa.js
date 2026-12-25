import { EAST, G, N, R, V, X, come, fight, startle, weaken } from './kit.js';

// 1513~1514년. 가자파티의 산성 우다야기리. 한 사람씩만 지날 수 있는 길뿐이어서 바위를 부수고 길을 냈다. 누니스는 한 해 반을 에워쌌다고 한다.
export const boulderRoad = fight('바위를 깨는 길', 'gajapati', `
  mmm.......mmm
  mm.ccc.ccc.mm
  mm.c.....c.mm
  mm.ccc.ccc.mm
  mmm.......mmm
  mmmmm...mmmmm
  mmm.m...m.mmm
  mm..mm.mm..mm
  m...........m
  .............
  ..f.......f..`, {
  me: [['krishnadevaraya', 6, 9], ['stonecutterVj', 6, 8]],
  foe: [['raghavaVj', 6, 2, 2, 'hold'], ['towerUdVj', 6, 3, 1], ['spear', 5, 4], ['spear', 7, 4], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['infantry', 4, 4], ['infantry', 8, 4], ['cavalry', 6, 4]],
  size: [5, 7], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [5, 8], [7, 8]], choose: EAST,
  win: 'raghavaVj towerUdVj',
  turns: [
    [1, [], N(null, '굶기지 않고는 빼앗을 수 없다는 성이었다. 지키는 군사는 만 명에 기병이 사백이었다. 왕은 큰 바위를 부수며 산에 길을 여럿 냈다.'), X('stonecutterVj', '폐하, 저 바위는 열이틀째인데 꿈쩍도 안 합니다. 이름까지 붙였습니다. 장모님이라고.'), G('길이 좁아 한 사람씩 가야 했던 곳에 이제 셋이 나란히 선다. 장모님께는 인사만 드리고 돌아가자.')],
    [4, [come('spear-1', 'spear-2', 'cavalry-1')], X('towerUdVj', '한 해 넘게 망치 소리에 잠을 못 잤다! 오늘은 저 석공부터 쏘아라!')],
    [8, [weaken(0.84, 'raghavaVj', 'towerUdVj')], N(null, '왕은 성을 힘으로 빼앗고, 가자파티의 고모를 사로잡았다.')],
  ],
});

// 1515년. 콘다비두를 두고 네 레구아를 더 나아가 짠물이 드는 강의 여울에서 가자파티 왕의 군대와 만났다.
export const saltFord = fight('짠물 강의 여울', 'gajapati', `
  ..............
  ..f........f..
  ..............
  ....f....f....
  ..............
  rrrrr....rrrrr
  rrrrr....rrrrr
  ..............
  ..............
  .f..........f.
  ..............`, {
  me: [['krishnadevaraya', 7, 9], ['timmarasuVj', 6, 10]],
  foe: [['prataparudraVj', 7, 1, 2], ['kasavaVj', 6, 4, 1], ['elephant', 5, 3], ['elephant', 8, 3], ['infantry', 5, 4], ['infantry', 8, 4], ['cavalry', 3, 3], ['cavalry', 10, 3], ['archer', 6, 2], ['archer', 8, 2], ['spear', 7, 4]],
  size: [5, 7], spots: [[5, 9], [6, 9], [8, 9], [9, 9], [5, 8], [8, 8]], choose: EAST,
  win: 'prataparudraVj kasavaVj',
  turns: [
    [1, [], N('krishnadevaraya', '나와 싸우고 싶다면 강에서 두 레구아 물러나 주겠다. 마음 놓고 건너오라. 다 건너면 그때 싸우자.'), N(null, '가자파티의 왕은 대답하지 않고 싸울 채비를 했다. 왕은 그 뜻을 보고 코끼리와 온 군대를 이끌어 강을 건넜다.'), X('timmarasuVj', '예의 바르게 초대했는데 답장이 없군요. 그럼 우리가 손님이 되어야겠습니다.')],
    [4, [come('elephant-1', 'elephant-2', 'cavalry-1', 'cavalry-2')], X('kasavaVj', '물 한가운데서 맞아라! 젖은 화살은 멀리 못 난다!')],
    [8, [weaken(0.84, 'prataparudraVj', 'kasavaVj')], N(null, '강가에서 용감하게 싸워 가자파티 왕을 이기고 쫓아냈으며, 말과 코끼리를 많이 얻었다.')],
  ],
});

// 1515년. 두 달을 에워싸 콘다비두를 얻고 왕자 비라바드라와 여러 장수를 사로잡았다. 잡힌 사람들의 이름은 비문에 있다. 누니스는 왕자가 다른 성에서 잡혔다고 적었다.
export const kondavidu = fight('콘다비두의 두 달', 'gajapati', `
  mm..........mm
  m..cccccccc..m
  ...c......c...
  ...c......c...
  ...cccc.ccc...
  ..............
  .f..........f.
  ..............
  ....f....f....
  ..............
  ..............`, {
  me: [['krishnadevaraya', 7, 9], ['gopaVj', 6, 9]],
  foe: [['virabhadraVj', 7, 3, 2, 'hold'], ['narahariVj', 7, 4, 1], ['uddandaVj', 9, 4, 1, 'guard'], ['spear', 6, 5], ['spear', 8, 5], ['infantry', 6, 3], ['infantry', 8, 3], ['archer', 4, 4, 0, 'guard'], ['archer', 6, 4, 0, 'guard'], ['cavalry', 2, 5], ['cavalry', 11, 5]],
  size: [5, 7], spots: [[5, 9], [8, 9], [9, 9], [5, 8], [6, 8], [8, 8]], choose: EAST,
  win: 'virabhadraVj narahariVj',
  turns: [
    [1, [], N('krishnadevaraya', '아직 내 힘을 겪어 보지 못한 저 성으로 이제 돌아가자.'), X('gopaVj', '외삼촌께서 이 성을 얻으면 저에게 맡기신답니다. 그러니 되도록 덜 부서지게 싸워 주십시오.'), G('왕자를 다치게 하지 마라. 이름 있는 칼잡이라 들었다. 산 채로 만나고 싶다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-1')], X('narahariVj', '전하, 물이 줄고 있습니다. 새벽에 문을 열고 나가 한 번 휘젓겠습니다!')],
    [8, [weaken(0.84, 'virabhadraVj', 'narahariVj')], V(null, '왕은 콘다비두에서 가자파티의 아들 비라바드라와 나라하리 파트라, 우단다 칸, 카사바 파트라, 발라찬드라 마하파트라를 산 채로 잡았다.')],
  ],
});

// 1515~1516년. 석 달을 에워싸 힘보다 수로 얻은 콘다팔리
export const kondapalli = fight('콘다팔리의 석 달', 'gajapati', `
  mmm........mmm
  mm.cccccccc.mm
  mm.c......c.mm
  mm.ccc.cccc.mm
  m............m
  ..m........m..
  ..............
  ...f......f...
  ..............
  .......f......
  ..............`, {
  me: [['krishnadevaraya', 6, 9], ['kondamarasuVj', 6, 8]],
  foe: [['praharesvaraVj', 6, 2, 2, 'hold'], ['bodajannaVj', 6, 3, 1], ['bijiliVj', 4, 3, 1, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 5, 2], ['infantry', 7, 2], ['archer', 9, 3, 0, 'guard'], ['elephant', 9, 4], ['cavalry', 2, 4], ['cavalry', 11, 4]],
  size: [5, 7], spots: [[4, 9], [5, 9], [8, 9], [5, 8], [7, 8], [8, 8]], choose: EAST,
  win: 'praharesvaraVj bodajannaVj',
  turns: [
    [1, [], N(null, '가자파티의 높은 사람이 모두 모인 도시였다. 왕은 석 달을 에워싸고도 빼앗지 못했다.'), X('praharesvaraVj', '석 달 동안 성벽 밖에서 시 읊는 소리가 들렸다. 싸우러 온 것이냐, 잔치하러 온 것이냐!'), X('kondamarasuVj', '장부로는 이겼습니다. 저쪽 곡식은 열하루 치, 우리는 넉 달 치입니다. 다만 저쪽이 장부를 안 믿는 것 같습니다.')],
    [4, [come('elephant-1', 'cavalry-1', 'cavalry-2')], X('bodajannaVj', '문을 열어라! 코끼리도 굶으면 사납다!')],
    [8, [weaken(0.84, 'praharesvaraVj', 'bodajannaVj')], N(null, '마침내 성을 얻었다. 힘보다는 사람 수로 이긴 것이었다. 왕비 한 사람과 높은 장수 일곱이 그 안에 있었다.')],
  ],
});

// 산고개에서 시타프 칸의 궁수 육만과 싸웠다는 이야기. 한 갈래가 산을 넘어 등 뒤를 쳤다.
export const ghatArchers = fight('고갯길의 궁수들', 'gajapati', `
  .............
  mm..f...f..mm
  mmm.......mmm
  mmmm.....mmmm
  mmm..f.f..mmm
  mm.........mm
  mmm.......mmm
  mmmm.....mmmm
  mmm.......mmm
  mm.........mm
  .............
  .............`, {
  name: '시타프 칸군',
  me: [['krishnadevaraya', 6, 10], ['ramalingaVj', 5, 10], ['timmarasuVj', 6, 11]],
  foe: [['chitapVj', 6, 2, 2], ['passVj', 6, 5, 1], ['archer', 4, 4], ['archer', 8, 4], ['archer', 3, 5], ['archer', 9, 5], ['archer', 5, 2], ['archer', 7, 2], ['cavalry', 5, 1], ['cavalry', 7, 1], ['infantry', 6, 4]],
  size: [5, 7], spots: [[4, 10], [7, 10], [8, 10], [5, 9], [6, 9], [7, 9]], choose: EAST,
  win: 'chitapVj passVj', bonus: 12,
  turns: [
    [1, [], R('timmarasuVj', '이미 적을 모두 이기고 땅도 얻으셨습니다. 더 깊이 들어가면 술탄들이 옆을 치고 양식 길을 끊을지 모릅니다.'), R(null, '왕은 듣지 않고 나아갔다. 군대가 고개를 지날 때 시타프 칸이 궁수를 이끌고 길을 막았다.'), G('아파지의 말이 맞았다는 것은 이기고 나서 인정하겠다. 라말링가, 산을 넘어 뒤로 돌아갈 사람을 골라라.')],
    [4, [come('archer-3', 'archer-4', 'infantry-1')], X('passVj', '고개는 하나, 화살은 육만! 저쪽은 방패가 몇 개냐?')],
    [7, [startle('gajapati'), weaken(0.83, 'chitapVj', 'passVj')], R(null, '한 부대가 고개를 넘어 시타프 칸의 등 뒤를 쳤다. 궁수들이 가운데에 갇혔다.')],
  ],
});

// 누니스가 ‘카투이르’라고 적은 곳. 어디인지는 모른다. 물에 둘러싸인 성 앞에서 강을 쉰 갈래로 나누었다.
export const fiftyChannels = fight('쉰 갈래의 물길', 'ummattur', `
  ..............
  .rrrrrrrrrrrr.
  .r..........r.
  .r.ccc..ccc.r.
  .r.c......c.r.
  .r.ccc..ccc.r.
  .r..........r.
  .rrr.rrrr.rrr.
  ..............
  ..r..r..r..r..
  ..............
  ..............`, {
  name: '카투이르',
  me: [['krishnadevaraya', 6, 10], ['trimbakaVj', 7, 10]],
  foe: [['catuirVj', 6, 4, 2, 'hold'], ['moatVj', 7, 5, 1], ['spear', 4, 6], ['spear', 9, 6], ['infantry', 6, 6], ['infantry', 7, 6], ['archer', 4, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['cavalry', 5, 4], ['cavalry', 8, 4], ['elephant', 3, 6]],
  size: [6, 8], spots: [[4, 10], [5, 10], [8, 10], [9, 10], [6, 11], [7, 11]], choose: EAST,
  win: 'catuirVj moatVj',
  turns: [
    [1, [], N(null, '쉰 해 동안 맞서 온 영주의 땅이었다. 겨울이라 성을 두른 강이 불어 다가갈 수 없었다. 왕은 새 물길을 여럿 파게 했다.'), X('trimbakaVj', '물길이 쉰 개입니다. 군사들이 싸우러 왔는지 논에 물 대러 왔는지 헷갈려 합니다.'), G('강을 이길 수는 없다. 그래도 나누어 놓으면 쉰 개의 개울이다. 개울은 건널 수 있지.')],
    [4, [come('elephant-1', 'spear-1', 'spear-2')], X('moatVj', '물이… 물이 줄고 있다! 어제는 코끼리 키였는데 오늘은 오리가 걸어 다닌다!')],
    [8, [weaken(0.83, 'catuirVj', 'moatVj')], N(null, '강바닥이 드러나 성벽까지 닿았다. 성안의 군사들은 매우 용감하게 싸웠다.')],
  ],
});
