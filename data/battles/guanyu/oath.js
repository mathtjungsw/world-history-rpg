import { G, J, N, S, X, come, fight, startle, weaken } from '../liubei/kit.js';

// 184년부터 200년까지. 젊은 관우의 싸움은 『삼국지』에 자세히 나오지 않아 『삼국지연의』를 많이 따랐다.
// 화웅은 『삼국지』에서는 손견의 군대에게 죽었고, 호뢰관에서 세 형제가 여포와 싸운 일도 연의의 이야기다.

// 탁군 대흥산. 의병을 일으키고 처음 싸웠다.
export const daxingBlade = fight('대흥산의 첫 칼', 'yellow', `
  mmmm.....mmm
  mmf.......mm
  mf....f....m
  f...........
  ............
  ............
  f...........
  mf....f....m
  mmf.......mm
  mmmm.....mmm`, {
  me: [['guanyu', 2, 4], ['liubei', 1, 5]],
  foe: [['chengyuanzhi', 9, 4, 2, 'hold'], ['dengmao', 7, 5, 1], ['infantry', 6, 3], ['spear', 6, 6], ['infantry', 8, 3], ['cavalry', 8, 7]],
  size: [4, 5], spots: [[2, 5], [1, 4], [2, 3]], choose: 'zhangfei jianyong zouding zhangshiping',
  win: 'chengyuanzhi', bonus: 9,
  turns: [
    [1, [], J(null, '황건이 일어나자 고을마다 의병을 일으켰다. 유비는 무리를 이끌고 교위 추정을 따라 황건을 쳐 공을 세웠다.'), G('liubei')('운장, 기병은 한 번에 멀리 가지만 숲에서는 느리고 산에는 오르지 못하네. 혼자 앞서지 말고 우리와 발을 맞추게.')],
    [3, [come('chengyuanzhi')], N(1)(null, '정원지가 등무를 잃고 말을 달려 나왔다. 관우가 큰 칼을 휘두르며 맞섰다.')],
    [5, [], N(1)(null, '정원지는 관우를 보자 먼저 놀라 손을 쓰지 못했다.')],
  ],
});

// 사수관 앞. 화웅은 정사에서는 양인에서 손견의 군대에게 죽었다.
export const warmWine = fight('식지 않은 술', 'dong', `
  mmmm....mmmm
  mm..cc.ccmmm
  m...c...c.mm
  m...c...c.mm
  m...........
  f..........m
  ............
  m..f.....f.m
  m..........m
  ff........ff
  fff.....ffff`, {
  me: [['guanyu', 5, 9]],
  foe: [['huaxiong', 6, 4, 4, 'hold'], ['lisu', 6, 2, 1, 'hold'], ['cavalry', 4, 5], ['cavalry', 8, 5], ['spear', 5, 5], ['spear', 7, 5], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold']],
  size: [4, 5], spots: [[6, 9], [4, 9], [5, 10], [7, 9]], choose: 'liubei zhangfei gongsunzan caocao jianyong',
  win: 'huaxiong', bonus: 8,
  turns: [
    [1, [], S('손견전')(null, '정사에서는 손견이 양인에서 동탁의 군대를 크게 깨뜨리고 도독 화웅의 목을 내걸었다.'), N(5)('guanyu', '술은 따라 두십시오. 곧 다녀오겠습니다.')],
    [4, [come('huaxiong')], N(5)(null, '화웅은 긴 장대에 손견의 붉은 두건을 매달고 영채 앞에서 싸움을 걸었다.'), X('huaxiong', '이번에는 누구냐? 이름이라도 대고 죽어라!')],
    [7, [], X('guanyu', '아직 김이 오르고 있을 것이다. 서두르자.')],
  ],
});

// 호뢰관. 장비가 쉰 합 넘게 싸우고, 관우와 유비가 차례로 뛰어들었다.
export const hulaoGate = fight('여포를 둘러싼 세 사람', 'dong', `
  mmcccc.ccccmm
  mmc.......cmm
  mm.........mm
  mm..........m
  m...........m
  m...f...f...m
  ............m
  .............
  m...f...f....
  m............
  mmf.......fmm`, {
  me: [['guanyu', 5, 8], ['zhangfei', 6, 7], ['liubei', 7, 8]],
  foe: [['lvbu', 6, 4, 7], ['cavalry', 4, 3], ['cavalry', 8, 3], ['cavalry', 2, 4], ['cavalry', 10, 4], ['spear', 5, 2, 0, 'hold'], ['spear', 7, 2, 0, 'hold'], ['archer', 6, 2, 0, 'hold']],
  size: [5, 6], spots: [[6, 9], [4, 9], [8, 9]], choose: 'gongsunzan kongrong jianyong caocao',
  win: 'lvbu',
  turns: [
    [1, [], N(5)(null, '여포는 적토마를 타고 방천화극을 들었다. 여덟 제후의 군사가 잇달아 졌다.'), N(5)('zhangfei', '성이 셋인 종놈아, 달아나지 마라! 연나라 사람 장비가 여기 있다!')],
    [3, [], N(5)(null, '쉰 합을 넘겨도 승부가 나지 않았다. 관우가 말을 박차 여든두 근 청룡언월도를 휘두르며 끼어들고, 유비도 쌍고검을 뽑아 비스듬히 달려들었다.')],
    [6, [weaken(0.86, 'lvbu')], N(5)(null, '세 사람이 여포를 둘러싸고 주마등처럼 돌며 싸웠다. 여포는 막아 내지 못하고 극을 끌며 달아났다.')],
  ],
});

// 북해. 태사자가 홀로 빠져나와 도움을 청했다. 관우가 관해를 벤 것은 연의의 이야기다.
export const beihaiSiege = fight('북해의 누런 물결', 'yellow', `
  ff........fff
  f....f......f
  ........cccc.
  ........c..c.
  ........c....
  ........c....
  ........c..c.
  ........cccc.
  f....f......f
  ff........fff`, {
  me: [['guanyu', 1, 4]],
  foe: [['guanhai', 6, 5, 4], ['infantry', 4, 3], ['infantry', 4, 7], ['spear', 5, 4], ['spear', 6, 2], ['cavalry', 7, 7], ['archer', 7, 4], ['infantry', 11, 1], ['cavalry', 10, 8]],
  size: [4, 5], spots: [[1, 5], [2, 3], [2, 6], [1, 3], [1, 6]], choose: 'taishici liubei zhangfei kongrong jianyong',
  win: 'guanhai', bonus: 10,
  turns: [
    [1, [], S('태사자전')(null, '공융이 황건의 관해에게 에워싸였다. 태사자가 홀로 포위를 뚫고 평원의 유비에게 도움을 청했다. 유비는 날랜 군사 3천을 보냈다.')],
    [3, [], N(11)(null, '관해가 말을 몰아 나오자 태사자보다 관우가 먼저 달려 나갔다. 두 말이 어우러지고 군사들이 크게 소리쳤다.')],
    [6, [startle('yellow')], N(11)(null, '수십 합을 겨룬 끝에 푸른 칼이 번쩍 들렸다. 황건은 우두머리를 잃고 흩어졌다.')],
  ],
});

// 서주. 유대와 왕충이 왔다. 관우가 왕충을 사로잡은 것은 연의의 이야기다.
export const snowWangzhong = fight('눈 속에 거둔 칼', 'wei', `
  ff.......mmmm
  f.........mmm
  ....f......mm
  ............m
  .............
  .............
  ............m
  ....f......mm
  f.........mmm
  ff.......mmmm`, {
  theme: 'snow', me: [['guanyu', 2, 4]],
  foe: [['wangzhong', 9, 5, 4], ['spear', 7, 3], ['spear', 7, 6], ['cavalry', 8, 2], ['cavalry', 8, 7], ['infantry', 8, 4], ['archer', 10, 3], ['archer', 10, 6]],
  size: [4, 5], spots: [[1, 4], [2, 5], [1, 3], [2, 3]], choose: 'zhangfei chendeng mizhu xiahoubo jianyong',
  win: 'wangzhong', bonus: 9,
  turns: [
    [1, [], J(null, '조조가 유대와 왕충을 보내 유비를 쳤으나 이기지 못했다.'), N(22)(null, '초겨울이라 구름이 낮고 눈송이가 어지러이 날렸다. 군사들이 눈을 맞으며 늘어섰다.')],
    [4, [], N(22)('guanyu', '승상께서 오셨다면 나와 보시라 하시오. 내 드릴 말씀이 있소.'), N(22)('wangzhong', '승상이 어찌 너 같은 자를 가볍게 만나시겠느냐!')],
    [7, [weaken(0.88, 'wangzhong')], N(22)(null, '관우가 달아나는 척 산모퉁이를 돌았다가 되돌아섰다. 칼은 거꾸로 들고, 빈손으로 왕충의 갑옷 띠를 움켜쥐었다.')],
  ],
});
