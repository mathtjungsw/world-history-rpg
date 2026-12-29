import { E, G, K, N, X, come, fight, startle, weaken } from './kit.js';

// 작센의 싸움. 아인하르트는 왕이 작센 사람과 들판에서 맞선 큰 싸움이 데트몰트와 하제강의 두 번뿐이었다고 적었다.
// 나머지는 요새를 빼앗거나, 강을 건너거나, 달아나는 군대를 뒤쫓은 일이다. 적장의 이름은 연대기에 없는 곳이 많아 각색했다.

// 772년. 첫 작센 원정에서 빼앗은 요새
export const eresburg = fight('에레스부르크', 'saxon', `
  fff...fmmmmf
  ff....mccccm
  f.....mc..cm
  ......mc..cm
  ...f...c..cm
  .......cccmm
  f.....mmmmmf
  ff.....fffff
  fff..f..ffff`, {
  build: 'timber',
  me: [['charlemagne', 1, 4]],
  foe: [['eresKeeper', 9, 2, 3, 'hold'], ['saxonPriest', 10, 3, 1, 'guard'], ['infantry', 7, 4, 0, 'hold'], ['infantry', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'hold'], ['spear', 7, 5, 0, 'hold']],
  size: [4, 6], spots: [[2, 3], [2, 5], [1, 3], [3, 4], [1, 5], [2, 4]], choose: 'roland bernard isembard fulrad eggihard anselm kingHunter theodericK',
  win: 'eresKeeper',
  turns: [
    [1, [], K(null, '왕은 보름스에서 회의를 연 뒤 처음으로 작센에 들어갔다.'), X('eresKeeper', '언덕 위에 통나무 벽을 둘렀다. 겨울까지 밖에서 떨고 있어라!'), G('올라가는 길은 서쪽 하나다. 문 앞을 활로 비운 뒤 언덕으로 올라가라.')],
    [3, [come('infantry-2')], X('saxonPriest', '기둥이 우리를 지켜본다. 물러서면 하늘이 무너진다!')],
    [6, [weaken(0.9, 'eresKeeper', 'spear-1')], E(null, '두 나라의 경계는 거의 어디나 들판이라, 양쪽에서 죽이고 빼앗고 불 지르는 일이 끊이지 않았다.')],
  ],
});

// 775년. 루르강 가의 요새. 연대기는 첫 공격에 빼앗았다고 적었다.
// 생갈의 수도사가 전한, 튼튼한 성벽을 넘은 이름 모를 두 사람의 이야기를 여기에 놓은 것은 각색이다.
export const sigiburg = fight('지기부르크의 벽', 'saxon', `
  ff....f..mmmm
  f........cccm
  ......f..c.cm
  ....m....cccc
  ........cc..c
  ....m....cccc
  ......f..c.cm
  f........cccm
  rrr....f.mmmm
  .rrrrrrrrrrrr`, {
  build: 'timber',
  me: [['charlemagne', 1, 4]],
  foe: [['sigiKeeper', 11, 4, 4, 'hold'], ['westChief', 7, 6, 1, 'guard'], ['infantry', 6, 3, 0, 'guard'], ['infantry', 8, 4, 0, 'hold'], ['spear', 9, 3, 0, 'hold'], ['spear', 9, 5, 0, 'hold'], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 5, 0, 'hold']],
  size: [5, 7], spots: [[2, 3], [2, 5], [1, 3], [3, 4], [1, 5], [3, 6]], choose: 'roland isembard fulrad wallClimber theodericK geilo kingHunter anselm martinDeacon audulf eggihard bernard',
  win: 'sigiKeeper', bonus: 12,
  turns: [
    [1, [], K(null, '왕은 작센 사람들이 그리스도교를 받아들이거나 모두 없어질 때까지 싸움을 멈추지 않겠다고 마음먹었다.'), X('sigiKeeper', '그 말을 들었다. 그러니 우리도 멈출 까닭이 없다!'), G('바깥의 족장과 문을 지키는 병사를 갈라놓아라. 우리가 노리는 것은 성 안의 수비장이다.')],
    [3, [come('westChief', 'infantry-1')], N(null, '이름을 밝히지 않은 병사 둘이 돌격대를 모아, 아주 튼튼한 요새의 벽을 용감하게 무너뜨렸다고 한다.')],
    [7, [weaken(0.88, 'sigiKeeper', 'spear-1', 'spear-2')], X('charlemagne', '에레스부르크는 벌써 한 번 빼앗겼다. 저 벽에 누가 남아 지킬 것인지도 생각해 두어라.')],
  ],
});

// 775년. 베저강의 브루니스베르크. 작센 사람들이 강을 건너지 못하게 막았다.
export const weserCrossing = fight('베저강을 건너', 'saxon', `
  ff...rr...mmm
  f....rr...fmm
  .....r.....fm
  ....rr.......
  ..f.r....f...
  ....rr.......
  .....rr....f.
  f.....rr...ff
  ff....rr..fff`, {
  me: [['charlemagne', 1, 4]],
  foe: [['hessi', 10, 4, 4, 'hold'], ['westChief', 8, 2, 2, 'guard'], ['infantry', 7, 3, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['cavalry', 10, 6]],
  size: [5, 7], spots: [[2, 3], [2, 5], [1, 3], [3, 5], [1, 5], [2, 2]], choose: 'roland isembard geilo fulrad wallClimber theodericK kingHunter anselm martinDeacon audulf eggihard adalgisK',
  win: 'hessi',
  turns: [
    [1, [], K(null, '브루니스베르크라는 곳에서 작센군이 프랑크군의 도하를 막으려 했다.'), X('hessi', '강은 우리 편이다. 물속에서는 갑옷이 무거울수록 빨리 가라앉는다!'), G('물에 서 있으면 약해진다. 활로 강가를 비우고 한꺼번에 건너라.')],
    [3, [come('cavalry-1', 'infantry-1')], X('charlemagne', '물이 허리까지 온다. 창을 머리 위로 들어라!')],
    [6, [come('westChief')], X('charlemagne', '강 양쪽을 서로 볼 수 있어야 한다. 물가를 등지면 뒤가 보이지 않는다!')],
    [9, [weaken(0.88, 'hessi', 'spear-1')], X('hessi', '…싸우는 법은 우리가 알고, 이기는 법은 저자가 아는 모양이다.')],
  ],
});

// 775년. 낮잠을 자던 진영이 습격당했다는 말을 듣고 달려가, 물러나는 작센 군대를 뒤쫓았다.
export const lidbachRescue = fight('뤼베케로 달려가다', 'saxon', `
  mmff...ffmmm
  mf........fm
  f...f....f..
  .......f....
  .....f......
  ..f.........
  ........f...
  f..f........
  ff......f.ff
  mff...ffffmm`, {
  me: [['charlemagne', 10, 4], ['geilo', 10, 5]],
  foe: [['brunoA', 2, 4, 4, 'guard'], ['westChief', 4, 5, 2], ['saxonPriest', 1, 4, 1, 'guard'], ['infantry', 5, 3], ['infantry', 5, 6], ['spear', 3, 3, 0, 'guard'], ['archer', 3, 6, 0, 'guard'], ['cavalry', 6, 2], ['cavalry', 6, 7]],
  size: [6, 7], spots: [[9, 3], [9, 5], [8, 4], [9, 6], [10, 6], [10, 3]], choose: 'roland isembard fulrad wallClimber theodericK kingHunter anselm martinDeacon audulf eggihard adalgisK bernard',
  win: 'brunoA', bonus: 14,
  turns: [
    [1, [], K(null, '진영의 군대가 기습을 막아 냈다. 왕은 보고를 받자마자 달려가 물러나는 작센군을 쫓았다.'), X('brunoA', '빠르기도 하구나. 동쪽 끝에 있다고 들었는데!'), G('숲이 많아 말이 느리다. 달려드는 기병부터 막고, 브루노가 숲으로 숨기 전에 따라잡아라.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('geilo', '진영에 남은 사람들이 버텨 주었습니다. 이제 우리 차례라고 나팔을 불겠습니다!')],
    [6, [come('spear-1', 'archer-1')], X('charlemagne', '낮잠을 잔 것은 저들이지만, 망보는 법을 가르치지 않은 것은 나다.')],
    [9, [weaken(0.88, 'brunoA', 'westChief')], X('geilo', '후미가 숲에 가려집니다. 맨 앞에서 쓰러진 나무에 표식을 해 두겠습니다.')],
  ],
});

// 779년. 보홀트의 진지
export const bocholt = fight('보홀트의 진지', 'saxon', `
  ff....f...fff
  f........cc.f
  ....f....c...
  .........c...
  ..f.....cc...
  .........c...
  ....f....c...
  f........cc.f
  ff....f...fff`, {
  build: 'timber',
  me: [['charlemagne', 1, 4]],
  foe: [['westChief', 10, 4, 4, 'hold'], ['brunoA', 7, 2, 2, 'guard'], ['saxonPriest', 11, 5, 1, 'guard'], ['infantry', 8, 4, 0, 'hold'], ['infantry', 7, 6, 0, 'guard'], ['spear', 9, 3, 0, 'hold'], ['spear', 9, 5, 0, 'hold'], ['archer', 10, 2, 0, 'hold'], ['archer', 10, 6, 0, 'hold']],
  size: [5, 7], spots: [[2, 3], [2, 5], [1, 3], [3, 4], [1, 5], [3, 6]], choose: 'geroldB isembard fulrad wallClimber hessi theodericK geilo kingHunter martinDeacon adalgisK audulf bernard',
  win: 'westChief',
  turns: [
    [1, [], K(null, '프랑크군이 라인강을 건너자 작센 사람들은 보홀트에서 길을 막으려 했다.'), X('westChief', '비두킨트가 돌아올 때까지 이 흙벽만 지키면 된다!'), G('흙벽 뒤의 적은 단단하다. 밖에 나온 브루노를 먼저 끌어내라.')],
    [3, [come('brunoA', 'infantry-2')], X('charlemagne', '비두킨트. 그 이름이 어디서나 들리는구나.')],
    [6, [startle('saxon')], X('charlemagne', '저 벽에 가까이 서면 시야가 좁아진다. 숲으로 난 길도 잘 살펴라.')],
    [9, [weaken(0.88, 'westChief', 'spear-1')], X('westChief', '벽을 버려라! 숲으로 들어가면 다시 싸울 수 있다!')],
  ],
});

// 783년. 아인하르트가 적은 두 번의 들판 싸움 가운데 첫째. 오스닝산 가까운 데트몰트.
// 비두킨트가 이 자리에 있었다는 기록은 없다. 각색이다.
export const detmold = fight('데트몰트의 들판', 'saxon', `
  mmmff....ffmmm
  mmf........fmm
  mf..........fm
  ....f....f....
  ..............
  ..............
  ....f....f....
  f............f
  ff....ff....ff`, {
  me: [['charlemagne', 1, 4], ['theodericK', 1, 5]],
  foe: [['widukind', 12, 4, 4, 'hold'], ['abbio', 10, 2, 2, 'guard'], ['brunoA', 10, 6, 2, 'guard'], ['saxonPriest', 12, 5, 1, 'guard'], ['infantry', 9, 3], ['infantry', 9, 6], ['spear', 10, 4, 0, 'guard'], ['spear', 10, 5, 0, 'guard'], ['archer', 11, 3, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 7]],
  size: [6, 8], spots: [[2, 3], [2, 6], [3, 4], [3, 5], [2, 2], [2, 7]], choose: 'geroldB isembard fulrad wallClimber hessi kingHunter angilbert martinDeacon audulf bernard',
  win: 'widukind',
  turns: [
    [1, [], K(null, '봄이 웃기 시작하자마자 왕은 작센으로 갔다. 데트몰트에서 그들이 싸울 채비를 한다는 말을 듣고 몹시 빠르게 덮쳤다.'), X('widukind', '페르덴에서 사천오백 명을 베었다지. 오늘 여기 있는 것은 그 형제들과 아들들이다.'), G('적은 숲도 벽도 없이 들판에 섰다. 양쪽 끝을 단단히 하고 가운데를 활로 비워라.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('charlemagne', '…알고 있다.')],
    [6, [come('abbio', 'infantry-1', 'infantry-2')], E(null, '이 전쟁에서 왕이 들판에서 적과 맞선 것은 두 번뿐이었다. 두 번 모두 같은 달에, 며칠 사이를 두고 일어났다.')],
    [9, [weaken(0.88, 'widukind', 'spear-1', 'spear-2')], X('charlemagne', '흩어지지 마라! 돌아온 수레에 부상자를 먼저 태워라.')],
  ],
});

// 783년. 며칠 뒤의 하제강
export const haseRiver = fight('하제강의 두 번째 싸움', 'saxon', `
  ff....f...rr.f
  f.........r..f
  ....f....rr...
  .........r....
  ..............
  .........r....
  ..f......rr...
  .....f....r...
  f.........rr.f
  ff...ff....r.f`, {
  me: [['charlemagne', 1, 4]],
  foe: [['widukind', 12, 4, 5, 'hold'], ['abbio', 10, 4, 3, 'guard'], ['brunoA', 7, 7, 1], ['saxonPriest', 12, 5, 1, 'guard'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 10, 3, 0, 'guard'], ['spear', 10, 5, 0, 'guard'], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 5, 0, 'guard'], ['cavalry', 7, 1]],
  size: [6, 8], spots: [[2, 3], [2, 5], [3, 4], [1, 3], [1, 5], [2, 7], [3, 6]], choose: 'geroldB isembard fulrad wallClimber hessi theodericK kingHunter angilbert martinDeacon audulf bernard',
  win: 'widukind abbio',
  turns: [
    [1, [], K(null, '파더보른에서 뒤따라오는 군대를 기다리던 왕은, 작센 사람들이 하제강 가에 다시 모였다는 말을 들었다. 곧바로 달려갔다.'), X('widukind', '한 번 더다. 한 번만 더 이기면 저들도 강 너머로 돌아간다!'), G('강 가운데의 여울목이 길이다. 아비오를 먼저 끌어내면 비두킨트가 혼자 남는다.')],
    [3, [come('cavalry-1', 'infantry-1', 'infantry-2')], X('abbio', '어제 온 군대와 오늘 온 군대를 합쳤다고? 며칠을 못 기다리는 왕이로군!')],
    [6, [come('brunoA', 'spear-1')], X('charlemagne', '지난번에 저들을 보았을 때만 해도 이 강까지 올 줄은 몰랐다.')],
    [9, [weaken(0.86, 'widukind', 'abbio')], X('widukind', '아비오, 강을 건너라. 엘베강 너머에 아직 우리 불이 켜져 있다.')],
  ],
});

// 797년. 둑과 도랑으로 둘러싸인 하델른. 네 조각으로 나눈 배를 말에 싣고 갔다.
export const hadeln = fight('둑과 도랑의 땅', 'saxon', `
  ssssssssssssss
  ss..rr..rr..ss
  f...r....r....
  ....r....r.cc.
  .........r.cc.
  ....r......cc.
  ....r....r.cc.
  f...rr...rr...
  .....r....r.f.
  ff...r....r.ff`, {
  build: 'timber',
  me: [['charlemagne', 1, 4], ['charlesYounger', 1, 5]],
  foe: [['nordChief', 12, 4, 5, 'hold'], ['saxonPriest', 12, 5, 2, 'guard'], ['infantry', 5, 4, 1, 'guard'], ['infantry', 10, 5, 1, 'guard'], ['spear', 11, 5, 0, 'hold'], ['spear', 11, 4, 0, 'hold'], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['archer', 11, 3, 0, 'hold'], ['cavalry', 7, 5]],
  size: [6, 8], spots: [[2, 3], [2, 5], [3, 4], [1, 3], [1, 6], [2, 6], [2, 4]], choose: 'geroldB isembard hildebold wallClimber hessi kingHunter angilbert audulf theodericK',
  win: 'nordChief',
  turns: [
    [1, [], K(null, '왕은 늪과 길 없는 곳을 지나 바다까지 나아가, 하델른 사람들의 항복을 받았다.'), X('nordChief', '여기는 땅의 끝이다. 뒤에는 바다뿐이고, 앞에는 네가 지나온 잿더미뿐이다.'), G('도랑마다 활이 겨누고 있다. 두 여울목으로 나누지 말고 한쪽씩 건너라.')],
    [3, [come('cavalry-1', 'infantry-1')], X('charlesYounger', '아버지, 배를 네 조각으로 나누어 말에 싣고 오자는 생각은 누가 하셨습니까?')],
    [5, [], X('charlemagne', '강을 만날 때마다 투덜거리던 사람이 했지. 바로 나다.')],
    [9, [weaken(0.86, 'nordChief', 'spear-1', 'spear-2')], X('nordChief', '스물다섯 해다. 아이였던 사람이 할아버지가 되었다. …이제 불을 꺼도 되겠느냐.')],
  ],
});
