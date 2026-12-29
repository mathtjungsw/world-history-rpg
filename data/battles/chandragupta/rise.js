import { G, H, J, M, X, come, fight, startle, weaken } from './kit.js';

// 기원전 4세기 말. 거병과 난다 정복의 순서에는 이견이 있다. 알렉산드로스가 두고 간 군대와의 첫 싸움, 그리고 난다의 나라 한가운데로 뛰어들었다가 진 싸움.
// 유스티누스는 야생 코끼리를 탄 찬드라굽타가 알렉산드로스의 장군들과 싸웠다고만 적었다. 싸움터와 상대 장수는 각색이다.

// 야생 코끼리를 타고 나선 첫 싸움
export const wildElephant = fight('등을 내준 코끼리', 'macedon', `
  ff....f....ff
  f...........f
  ....f........
  ........f....
  .............
  ..f..........
  .......f.....
  f...........f
  ff..f.....fff`, {
  me: [['chandragupta', 2, 4], ['chanakya', 1, 5]],
  foe: [['garrisonChief', 10, 4, 2, 'hold'], ['spear', 8, 3], ['spear', 8, 5], ['cavalry', 9, 2], ['cavalry', 9, 6], ['archer', 10, 5, 0, 'guard']],
  size: [4, 5], spots: [[3, 3], [3, 5], [1, 3]], choose: 'simhabala hunterC jivasiddhi balagupta',
  win: 'garrisonChief',
  turns: [
    [1, [], J(null, '유스티누스는 알렉산드로스의 장군들과 싸우러 가는 길에 야생 코끼리가 앞장섰다고 썼다.'), X('garrisonChief', '저 코끼리는 어디서 난 것이냐? 임자 없는 짐승이라더니!'), G('궁병의 사거리를 살피며 다가가 앞을 막는 수비대장을 제압하라.')],
    [3, [startle('macedon')], X('chanakya', '말은 코끼리 냄새를 두려워합니다. 히다스페스강에서 저들이 배운 것을 다시 가르쳐 줍시다.')],
    [5, [come('garrisonChief', 'archer-1')], X('chandragupta', '너희 왕은 바빌론에서 죽었다. 너희도 이제 집으로 가라.')],
    [7, [weaken(0.88, 'garrisonChief')], X('garrisonChief', '집이라…… 여기서 집까지는, 걸어서 두 해가 걸린다.')],
  ],
});

// 변두리를 두고 한가운데로 뛰어든 첫 공격. 이길 수 없는 싸움에서 버티고 빠져나온다
export const fourWalls = fight('한가운데로 뛰어든 군대', 'nanda', `
  ff..........ff
  f....f........
  ..............
  ...........f..
  ..............
  ..f...........
  .........f....
  ..............
  f...f........f
  ff........f.ff`, {
  me: [['chandragupta', 6, 4], ['chanakya', 6, 5]],
  foe: [['dhanananda', 12, 4, 3, 'guard'], ['pandugati', 11, 2, 2], ['bhutapala', 1, 6, 2], ['infantry', 10, 6], ['infantry', 2, 3], ['elephant', 11, 5], ['cavalry', 6, 9], ['cavalry', 7, 0], ['archer', 11, 7, 0, 'guard']],
  size: [5, 7], spots: [[7, 4], [7, 5], [5, 4], [5, 5], [6, 3]], choose: 'simhabala purushadatta hunterC dingarata jivasiddhi balagupta rajasena',
  win: { hold: 9 },
  victory: { title: '포위를 뚫고 빠져나왔다', verb: '버팀', report: '흩어진 군대를 모아 숲으로 물러남' },
  turns: [
    [1, [], M(null, '차나키야는 묻어 둔 돈으로 군대를 모아 찬드라굽타에게 맡겼다. 두 사람은 마을과 도시를 치며 나라 한가운데로 뛰어들었다.'), H('dhanananda', '염소 떼로구나. 놀이 삼아 쓸어버려라.'), G('사방이 적이다. 서로를 엄호할 수 있게 뭉쳐 아홉 턴을 버텨라.')],
    [3, [come('dhanananda')], M(null, '사람들이 한꺼번에 일어나 그들을 에워싸고 쳤다. 군대는 무너졌다.')],
    [5, [], X('chanakya', '내가 서둘렀다. 적의 심장만 보고, 등 뒤의 마을은 보지 않았어.')],
    [8, [weaken(0.9, 'pandugati', 'bhutapala')], X('chandragupta', '스승님, 제 코끼리에 타십시오. 연못이 있는 숲까지만 가면 됩니다!')],
  ],
});
