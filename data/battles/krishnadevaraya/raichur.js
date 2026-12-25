import { G, N, WEST, X, come, fight, startle, weaken } from './kit.js';

// 1520년. 라이추르를 석 달 에워쌌다. 대장들이 성벽에서 빼 온 돌을 돈을 주고 샀다.
export const stonePrice = fight('성벽 돌 하나에 얼마', 'bijapur', `
  ......mm......
  .cccccccccccc.
  .c..........c.
  .c..........c.
  .ccccc..ccccc.
  ..............
  ..f........f..
  ..............
  ..............
  .....f..f.....
  ..............`, {
  build: 'islam',
  me: [['krishnadevaraya', 6, 9], ['kamaVj', 6, 8]],
  foe: [['trabucoVj', 3, 4, 1, 'guard'], ['gateRaVj', 7, 5, 2], ['cannon', 10, 4, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['musket', 6, 4], ['infantry', 5, 5], ['infantry', 8, 5], ['spear', 6, 5], ['cavalry', 3, 5], ['cavalry', 10, 5], ['elephant', 7, 3]],
  size: [6, 8], spots: [[4, 9], [7, 9], [9, 9], [5, 8], [7, 8], [8, 8]], choose: WEST,
  win: 'trabucoVj gateRaVj',
  turns: [
    [1, [], N(null, '경비대장 카마 나야카가 해자 바로 앞에 진을 쳤다. 성에서는 대포와 총과 화살이 쏟아졌고, 큰 돌을 던지는 투석기가 서른 대 있었다. 군사들이 물러서려 하자 왕이 허락하지 않았다.'), N(null, '대장들은 성벽에서 빼낸 돌을 값을 쳐서 샀다. 돌 하나에 열 파남에서 쉰 파남이었다.'), X('kamaVj', '폐하, 어제는 도망치던 녀석이 오늘은 성벽에 매달려 있습니다. 모서리 돌이 비싸다고요.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('trabucoVj', '저놈들이 우리 성벽을 팔아먹는다! 그 돌은 우리 돌이다! 던질 돌도 우리 돌이고!')],
    [8, [weaken(0.84, 'trabucoVj', 'gateRaVj')], N(null, '성벽은 여러 군데가 헐렸다. 그래도 안에는 굳센 군사가 있어 싸움은 석 달을 끌었고, 그때 아딜 샤가 왔다.')],
  ],
});

// 1520년 5월, 새 달이 뜨는 날(누니스는 1522년이라 적었으나 시웰은 1520년으로 고쳐 보았다). 앞선 부대가 대포에 무너져 달아나자 왕이 반지를 시종에게 맡기고 나섰다.
export const ringOath = fight('반지를 맡긴 왕', 'bijapur', `
  rrrrrr...rrrrrr
  ...............
  ...............
  ..cccc...cccc..
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...f.......f...
  ...............
  ...............`, {
  build: 'stockade',
  me: [['krishnadevaraya', 7, 10], ['kumaraVj', 5, 8]],
  foe: [['gunnerBjVj', 7, 3, 2], ['asadVj', 7, 1, 1, 'guard'], ['cannon', 4, 3, 0, 'guard'], ['cannon', 10, 3, 0, 'guard'], ['musket', 5, 3], ['musket', 9, 3], ['cavalry', 5, 5], ['cavalry', 9, 5], ['cavalry', 6, 5], ['infantry', 6, 4], ['infantry', 8, 4], ['archer', 7, 2], ['sallyVj', 13, 4, 1]],
  size: [6, 8], spots: [[6, 9], [7, 9], [8, 9], [9, 8], [5, 9], [9, 9]], choose: WEST,
  win: 'gunnerBjVj asadVj',
  turns: [
    [1, [], N(null, '감춰 둔 대포가 한꺼번에 불을 뿜었다. 앞선 두 부대가 무너져 반 레구아를 쫓겼다. 왕은 저들이 배신자라 외치고, 누가 제 편에 서는지 보겠다고 했다.'), N('krishnadevaraya', '오늘 아딜 샤가 세상에서 가장 큰 왕을 죽였다고 자랑할지는 모른다. 그러나 이겼다고 자랑하지는 못한다. 누가 나와 함께 서겠느냐?'), N(null, '왕은 반지를 빼어 시종에게 주며, 제가 죽으면 왕비들에게 보이라 하고 말에 올랐다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'infantry-1')], X('kumaraVj', '아들 서른 명을 데려왔는데 지금 보이는 게 열둘이오! 얘들아, 뒤로 뛰는 놈은 저녁이 없다!')],
    [8, [startle('bijapur'), weaken(0.83, 'gunnerBjVj', 'asadVj')], N(null, '달아나던 군사들이 돌아섰다. 쫓느라 흩어진 비자푸르 군대는 하나도 버티지 못하고, 그토록 단단히 지은 진영을 지킬 생각도 없이 강으로 뛰어들었다.')],
  ],
});

// 같은 날. 총대장 살라바트 칸이 돌아선 포르투갈인 오백 명과 함께 왕의 호위대 앞까지 뚫고 들어왔다. 기록에서는 끝내 쓰러져 사로잡혔고 포르투갈인은 모두 죽었다.
export const lastFiveHundred = fight('살라바트 칸의 오백 명', 'bijapur', `
  ..............
  ..f........f..
  ..............
  ..............
  .....f..f.....
  ..............
  ..............
  .f..........f.
  ..............
  ..............
  ....f....f....
  ..............`, {
  build: '',
  me: [['krishnadevaraya', 6, 9], ['kamaVj', 6, 7]],
  foe: [['salabatVj', 6, 3, 3], ['renegadeVj', 7, 3, 2], ['musket', 5, 3], ['musket', 8, 3], ['musket', 4, 2], ['musket', 9, 2], ['infantry', 6, 4], ['infantry', 7, 4], ['cavalry', 3, 3], ['cavalry', 10, 3], ['spear', 6, 2], ['spear', 7, 2]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 7], [7, 7], [8, 9], [4, 9]], choose: WEST,
  win: 'salabatVj renegadeVj',
  turns: [
    [1, [], N(null, '총대장 살라바트 칸은 군대가 진 것을 보고 사람을 모으려 했으나, 모두 제 몸을 구할 생각뿐이었다. 그는 지느니 죽는 것이 낫다고 여기고 왕의 군대 속으로 뛰어들었다.'), X('renegadeVj', '고향에서는 죄인, 고아에서는 배신자. 여기서라도 끝까지 가 봅시다, 대장.'), X('kamaVj', '폐하 뒤로! …또 제 앞에 계십니다! 오늘만은 제발!')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], N(null, '그의 말이 쓰러졌다. 포르투갈인들이 싸워 다른 말을 얻어 주었다. 말에 다시 오르자 그는 양 떼 속의 성난 늑대 같았다.')],
    [8, [weaken(0.83, 'salabatVj', 'renegadeVj')], G('저 사람을 죽이지 마라. 이긴 날에 저렇게 싸우는 사람은 많다. 진 날에 저렇게 싸우는 사람은 처음 본다.')],
  ],
});

// 싸움이 끝나고 스무 날. 크리스토방 드 피게이레두가 총수 스무 명과 함께 성벽 위의 군사를 쏘아 물러나게 했다.
export const twentyMuskets = fight('스무 자루의 총', 'bijapur', `
  .....mmmm.....
  .cccccccccccc.
  .c..cccccc..c.
  .c..c....c..c.
  .c..cc..cc..c.
  .c..........c.
  .cccc....cccc.
  ..............
  ..f........f..
  ..............
  ..............
  ..............`, {
  build: 'islam',
  me: [['krishnadevaraya', 6, 10], ['figueiredoVj', 7, 9]],
  foe: [['raichurCapVj', 6, 5, 2], ['citadelVj', 6, 3, 1, 'hold'], ['spear', 5, 6], ['spear', 8, 6], ['infantry', 6, 6], ['infantry', 7, 6], ['archer', 3, 6, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['musket', 5, 5], ['musket', 8, 5], ['cannon', 4, 4, 0, 'guard'], ['cannon', 9, 4, 0, 'guard']],
  size: [6, 8], spots: [[5, 10], [7, 10], [8, 10], [5, 9], [6, 9], [8, 9]], choose: WEST,
  win: 'raichurCapVj citadelVj',
  turns: [
    [1, [], N('figueiredoVj', '포르투갈 사람이 하는 일은 오로지 전쟁입니다. 가서 보게 해 주시는 것이 저에게 베푸실 가장 큰 은혜입니다.'), N(null, '그는 몸을 숨기고 해자에 다가가, 성벽 위에 겁 없이 서 있던 군사들을 쏘았다. 왕의 군사들이 그 틈에 성벽에 붙어 돌을 헐었다.'), G('대포가 너무 높이 있어 성벽 밑은 쏘지 못한다. 벽에 붙을수록 안전하다. 이상한 말이지만 뛰어라.')],
    [4, [come('infantry-1', 'infantry-2', 'spear-1', 'spear-2')], X('raichurCapVj', '물러서지 마라! 저 바깥 나라 총수들이 어디 있다는 것이냐? 내가 직접 보겠다!')],
    [8, [weaken(0.82, 'raichurCapVj', 'citadelVj')], N(null, '군사들은 바깥 성벽을 버렸고, 여자와 아이는 안쪽 성으로 들어갔다. 성안에서 큰 울음소리가 났다.')],
  ],
});

// 1523년 무렵. 속은 것을 안 왕이 데칸으로 들어가 굴바르가를 부수었다. 성에는 바흐마니의 세 왕자가 갇혀 있었다. 성의 장수는 이름이 전하지 않는다.
export const gulbargaFort = fight('굴바르가의 성', 'bijapur', `
  ..............
  ..cccccccccc..
  ..c........c..
  ..c..cccc..c..
  ..c..c..c..c..
  ..c........c..
  ..cccc..cccc..
  ..............
  .f..........f.
  ..............
  ....f....f....
  ..............`, {
  name: '굴바르가', build: 'islam',
  me: [['krishnadevaraya', 6, 10], ['adapaVj', 7, 10]],
  foe: [['gulbargaVj', 6, 4, 2, 'hold'], ['gulgunVj', 4, 6, 1, 'guard'], ['spear', 6, 7], ['spear', 7, 7], ['infantry', 6, 5], ['infantry', 7, 5], ['archer', 9, 6, 0, 'guard'], ['archer', 3, 6, 0, 'guard'], ['cavalry', 3, 7], ['cavalry', 10, 7], ['elephant', 9, 7], ['musket', 5, 5]],
  size: [6, 8], spots: [[4, 10], [5, 10], [8, 10], [5, 9], [6, 9], [7, 9], [8, 9]], choose: WEST,
  win: 'gulbargaVj gulgunVj',
  turns: [
    [1, [], N(null, '왕은 이 모든 것이 아사드 칸의 꾀임을 알았다. 크게 노하여 데칸으로 들어가 굴바르가를 쳤다.'), X('gulbargaVj', '강가에서 만나자던 손님이 왜 우리 집 문을 두드리시오? 약속한 사람은 저 아래에 있소!'), G('약속한 사람이 오지 않으니 지나는 길에 들렀다. 문은 열어도 되고, 부서져도 된다.')],
    [4, [come('elephant-1', 'cavalry-1', 'cavalry-2')], X('adapaVj', '저 안쪽 탑의 창에서 누가 손을 흔듭니다! 셋이요! 항복일까요, 인사일까요?')],
    [8, [weaken(0.82, 'gulbargaVj', 'gulgunVj')], N(null, '왕은 굴바르가를 부수고 성채를 땅까지 헐었다.')],
  ],
});
