import { G, J, N, S, X, come, fight, weaken } from './kit.js';

// 184년부터 194년까지. 『삼국지』 선주전과 배송지 주의 전략, 태사자전을 따르고, 첫 싸움에는 『삼국지연의』 제1회를 더했다.

// 탁군. 추정을 따라 황건을 쳤다. 정원지와 등무, 대흥산은 연의의 이야기다.
export const daxing = fight('대흥산의 누런 두건', 'yellow', `
  mmmf.....fmm
  mmf.......mm
  mf.........f
  ....f.......
  ............
  ............
  ....f.......
  mf.........f
  mmf.......mm
  mmmf.....fmm`, {
  me: [['liubei', 1, 4], ['guanyu', 2, 5], ['zhangfei', 2, 4]],
  foe: [['chengyuanzhi', 9, 4, 2, 'hold'], ['dengmao', 7, 5, 1], ['infantry', 6, 3], ['infantry', 6, 6], ['spear', 7, 2], ['cavalry', 8, 7]],
  size: [4, 5], spots: [[1, 5], [2, 3]], choose: 'jianyong zouding zhangshiping',
  win: 'chengyuanzhi dengmao', bonus: 9,
  turns: [
    [1, [], J(null, '황건이 일어나자 고을마다 의병을 일으켰다. 유비는 무리를 이끌고 교위 추정을 따라 황건을 쳐 공을 세웠다.'), G('liubei')('장수를 누르면 갈 수 있는 곳이 보입니다. 숲에서는 덜 다치고, 산은 말이 오르지 못합니다. 서두르지 말고 함께 나아갑시다.')],
    [3, [come('chengyuanzhi')], N(1)('zhangfei', '저 두건 쓴 놈들은 내게 맡기시오!')],
    [6, [], N(1)(null, '유비가 말했다. “적은 많고 우리는 적으니, 뜻밖의 군사를 내야 이긴다.”')],
  ],
});

// 평원의 들판. 장순을 치러 가다 도적을 만나 크게 다쳤다.
export const deadField = fight('죽은 척 누운 들판', 'warlord', `
  ff.......f...
  f............
  ....f.....f..
  .............
  ......f......
  .............
  .............
  ....f.....f..
  f............
  ff.....f...ff`, {
  name: '장순', me: [['liubei', 5, 5]],
  foe: [['zhangchunWu', 11, 5, 3], ['cavalry', 9, 3], ['cavalry', 9, 7], ['horsearcher', 11, 3], ['horsearcher', 11, 7], ['infantry', 8, 5], ['spear', 1, 1], ['spear', 1, 8]],
  size: [4, 5], spots: [[4, 5], [5, 4], [5, 6], [4, 6]], choose: 'zhangfei guanyu jianyong zouding liuziping',
  win: { hold: 7 },
  turns: [
    [1, [], S('주 전략')(null, '장순이 배반하자 청주에 조서가 내려왔다. 평원 사람 유자평이 유비가 용맹하다고 천거하여 함께 갔다. 들에서 적을 만났다.')],
    [4, [come('zhangchunWu', 'horsearcher-1', 'horsearcher-2')], X('liubei', '말발굽 소리가 너무 많다. 서로 등을 맞대라!')],
    [7, [], S('주 전략')(null, '유비는 상처를 입고 죽은 척 누웠다. 적이 떠난 뒤 옛 친구가 수레에 실어 날라 살아났다.')],
  ],
});

// 하비. 관구의를 따라 단양에서 군사를 모으러 가는 길에 도적을 만났다.
export const danyangRoad = fight('단양 가는 길의 도적', 'bandit', `
  rrrr......fff
  rrr........ff
  rr....f.....f
  r............
  .............
  .......f.....
  .............
  r............
  rr....f.....f
  rrr........ff
  rrrr......fff`, {
  name: '하비 도적', me: [['liubei', 2, 5]],
  foe: [['xiapiBandit', 10, 5, 3], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 8, 3], ['spear', 8, 7], ['archer', 9, 4], ['cavalry', 10, 2], ['cavalry', 10, 8]],
  size: [4, 5], spots: [[2, 4], [2, 6], [3, 5], [1, 5]], choose: 'zhangfei guanyu jianyong guanqiuyi zouding',
  win: 'xiapiBandit',
  turns: [
    [1, [], J(null, '대장군 하진이 도위 관구의를 단양으로 보내 군사를 모으게 했다. 유비도 함께 가다가 하비에서 도적을 만났다.')],
    [5, [], J(null, '유비는 힘껏 싸워 공을 세우고 하밀현의 승이 되었다가, 다시 벼슬을 버렸다.')],
  ],
});

// 고당. 도적에게 깨져 공손찬에게 갔다.
export const gaotang = fight('고당을 잃던 날', 'bandit', `
  ff...ccccc...ff
  f....c...c....f
  .....c...c.....
  .....c...c.....
  .....cc.cc.....
  ...............
  ..f.........f..
  ...............
  f.............f
  ff....f....f...
  fff...........f`, {
  name: '도적', me: [['liubei', 7, 3], ['guanyu', 7, 4]],
  foe: [['gaotangBandit', 7, 7, 3], ['infantry', 5, 6], ['infantry', 9, 6], ['spear', 3, 4], ['spear', 11, 4], ['cavalry', 2, 8], ['cavalry', 12, 8], ['archer', 6, 8], ['archer', 8, 8]],
  size: [5, 6], spots: [[6, 3], [8, 3], [7, 2], [6, 2]], choose: 'zhangfei jianyong zouding sunqian liuziping',
  win: { hold: 7 },
  turns: [
    [1, [], J(null, '유비는 고당의 위가 되었다가 현령으로 올랐다. 그러나 도적에게 깨져, 함께 노식에게 배우던 중랑장 공손찬에게 달아났다.')],
    [4, [], X('guanyu', '성문은 제가 막겠습니다. 백성들이 북쪽으로 나갈 틈을 벌어야 합니다.')],
    [7, [], X('liubei', '성은 잃었으나 사람은 남았다. 북쪽의 백규 형에게 가자.')],
  ],
});

// 청주. 공손찬의 별부사마가 되어 전해와 함께 원소를 막았다.
export const qizhou = fight('제 땅의 원소군', 'hebei', `
  f....rr.....ff
  .....rr......f
  ......rr......
  ..f...........
  ..............
  .......f......
  ..............
  ..f...........
  ......rr......
  .....rr......f
  f....rr.....ff`, {
  ours: '공손찬 편', me: [['liubei', 2, 5], ['tiankai', 2, 4], ['zhaoyun', 2, 6]],
  foe: [['yuantan', 11, 5, 3, 'hold'], ['spear', 8, 4], ['spear', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 10, 3], ['archer', 10, 7], ['infantry', 11, 4, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [1, 6], [3, 5]], choose: 'zhangfei guanyu jianyong gongsunzan zouding',
  win: 'yuantan', bonus: 10,
  turns: [
    [1, [], J(null, '공손찬은 유비를 별부사마로 삼아 청주자사 전해와 함께 기주목 원소를 막게 했다. 유비는 여러 번 공을 세워 평원의 상이 되었다.')],
    [3, [], S('조운전')('zhaoyun', '천하가 어지러워 누가 옳은지 알 수 없고, 백성은 거꾸로 매달린 듯 괴롭습니다. 저는 어진 정치가 있는 곳을 따르겠습니다.')],
    [5, [come('yuantan', 'infantry-1')]],
  ],
});

// 도창. 태사자가 에움을 뚫고 와서 구원을 청했다.
export const duchang = fight('북해를 에워싼 황건', 'yellow', `
  ff.........fff
  f....f......ff
  ........ccc..f
  ........c.c...
  .f......c.....
  ........c.....
  .f......c.....
  ........c.c...
  ........ccc..f
  f....f......ff
  ff.........fff`, {
  me: [['liubei', 1, 5], ['taishici', 2, 5]],
  foe: [['guanhai', 6, 5, 3], ['infantry', 6, 3], ['infantry', 6, 7], ['spear', 7, 4], ['spear', 7, 6], ['cavalry', 7, 1], ['cavalry', 7, 9], ['archer', 11, 3], ['archer', 11, 7], ['infantry', 11, 5]],
  size: [6, 7], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [2, 3]], choose: 'guanyu zhangfei zhaoyun jianyong kongrong zouding tiankai',
  win: 'guanhai',
  turns: [
    [1, [], S('태사자전')(null, '북해상 공융이 황건 관해에게 에워싸였다. 태사자가 홀로 말을 달려 에움을 뚫고 평원으로 와서 구원을 청했다.'), S('태사자전')('liubei', '공북해가 세상에 유비가 있는 줄을 안단 말인가!')],
    [4, [come('archer-1', 'archer-2', 'infantry-3')], X('taishici', '저쪽 성벽 위에 공북해의 깃발이 아직 서 있습니다!')],
    [6, [weaken(0.88, 'guanhai')], S('태사자전')(null, '유비는 곧바로 날랜 군사 3천을 내어 태사자를 따르게 했다. 도적은 구원병이 온다는 말을 듣고 흩어져 달아났다.')],
  ],
});
