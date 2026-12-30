import { BOATS, G, HILL, J, N, NORTH, RELIEF, RING, RIVER, SCOUT, T, V, X, come, fight, startle, weaken } from './kit.js';

// 915~919년. 위현의 갈대숲에서 황하의 불타는 배까지

// 915년 7월. 백여 기의 정찰
export const weixian = fight('비웃음 살 뻔한 정찰', 'houliang', `
  ..ff.....ff..
  .fff.....fff.
  .............
  .............
  ff.........ff
  ff.........ff
  .............
  .............
  .fff.....fff.
  ..ff.....ff..
  .............`, {
  me: [['licunxu', 6, 4], ['luqiLX', 7, 4]],
  foe: [['ambushLX', 6, 7, 2, 'guard'], ['infantry', 3, 2], ['infantry', 9, 2], ['spear', 3, 7], ['spear', 9, 7], ['infantry', 2, 4], ['infantry', 10, 5], ['archer', 4, 8], ['archer', 8, 8], ['cavalry', 6, 8], ['spear', 6, 1]],
  size: [5, 6], spots: [[5, 4], [6, 5], [7, 5], [5, 5], [6, 3]], choose: SCOUT,
  name: '양나라', win: { reach: [[4, 10], [5, 10], [6, 10], [7, 10], [8, 10]], to: '남쪽 풀밭의 우리 편 길' }, theme: 'fog',
  turns: [
    [1, [], T(null, '날이 흐리고 어두웠다. 유심이 물굽이의 숲에 오천 명을 숨겨 두었다. 백여 기로 적진을 살피던 진왕을 북소리와 함께 여러 겹으로 에워쌌다.'), X('luqiLX', '대왕, 풀이 전부 일어섭니다.'), G('유심답군. 갈대까지 부하로 쓰네. 뚫자!')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'infantry-4')], T(null, '왕은 말을 몰며 크게 소리쳤다. 하노기는 짧은 칼을 들고 왕의 곁에서 싸웠다. 온몸을 다치면서도 백여 명을 쓰러뜨렸다.'), X('luqiLX', '왼쪽은 안 보셔도 됩니다. 제가 있습니다.')],
    [6, [weaken(0.84, 'ambushLX', 'spear-1', 'spear-2')], J(null, '한참 뒤 구원군이 이르러 포위가 풀렸다.'), X('ambushLX', '저 먼지는 또 누구냐! 오천이면 넉넉하다고 했잖나!')],
  ],
});

// 916년 2월. 청평으로 달려간 날
export const qingping = fight('열 명의 옆구리', 'houliang', `
  .............
  .ccccc.......
  .c...c.......
  .c....r......
  .ccccc.......
  .............
  .............
  ..f.......f..
  .............
  .............
  .............`, {
  me: [['licunxu', 9, 9], ['jingtangLX', 10, 9]],
  foe: [['raiderLX', 7, 5, 2], ['cavalry', 8, 6], ['cavalry', 11, 6], ['cavalry', 5, 7], ['infantry', 6, 6], ['infantry', 9, 5], ['spear', 8, 4], ['spear', 7, 2], ['archer', 9, 3], ['archer', 10, 4], ['cavalry', 12, 5]],
  size: [6, 7], spots: [[8, 9], [11, 9], [7, 9], [9, 10], [10, 10], [8, 10]], choose: RELIEF,
  name: '양나라', win: 'raiderLX',
  turns: [
    [1, [], V('고조기')(null, '유심이 청평을 급히 쳤다. 진왕이 달려가 구하려 했으나 줄을 다 세우기도 전에 많은 군사가 적에게 휩쓸렸다.'), X('jingtangLX', '줄은 제가 벌어 드리겠습니다. 열 명이면 됩니다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1')], V('고조기')(null, '석경당이 십여 기를 이끌고 창을 비껴든 채 깊이 뛰어들었다. 동서로 달리는데 앞을 막는 사람이 없었다.'), G('저 과묵한 사람이 저렇게 시끄럽게 싸울 줄이야.')],
    [5, [weaken(0.85, 'raiderLX', 'cavalry-1', 'cavalry-2')], X('raiderLX', '열 명이다! 열 명을 못 막아?'), X('jingtangLX', '…열한 명째는 대왕이십니다.')],
  ],
});

// 916년 2월. 옛 원성의 서쪽
export const yuancheng = fight('둥근 진과 네모난 진', 'houliang', `
  ..............
  ..............
  ...f......f...
  ..............
  ..............
  ..............
  ..............
  ..............
  ...f......f...
  ..............
  ..............
  ..............`, {
  me: [['licunxu', 2, 2], ['siyuanLX', 3, 3]],
  foe: [['liuxunLX', 7, 5, 3, 'guard'], ['yangyanzhiLX', 7, 7, 2], ['spear', 6, 4], ['spear', 8, 4], ['spear', 6, 7], ['spear', 8, 7], ['infantry', 5, 5], ['infantry', 9, 5], ['infantry', 5, 6], ['infantry', 9, 6], ['archer', 7, 4, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['cavalry', 10, 3]],
  size: [8, 9], spots: [[1, 2], [2, 3], [3, 2], [2, 1], [11, 9], [12, 9], [11, 10], [12, 10]], choose: RING,
  name: '양나라', win: 'yangyanzhiLX liuxunLX',
  turns: [
    [1, [], J(null, '진왕은 진양으로 돌아간다고 소문을 냈다. 유심은 그 말을 믿고 위주로 왔다가 왕을 보았다. “진왕이 아닌가!”'), T(null, '왕은 서북쪽에, 이존심은 동남쪽에 네모난 진을 쳤다. 유심은 그 사이에 둥근 진을 쳤고 네 방향에서 적을 맞았다.'), G('돌아가긴 했소. 반나절 만에 다시 왔을 뿐이지.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], X('liuxunLX', '둥글게 서라. 모서리가 없으면 무너질 귀퉁이도 없다.')],
    [6, [weaken(0.84, 'liuxunLX', 'yangyanzhiLX'), startle('houliang')], J(null, '이사원이 천 기로 진 속에 뛰어들었다. 먼지가 하늘을 덮고 갑옷 버리는 소리가 몇십 리 밖까지 들렸다.'), X('siyuanLX', '둥근 진이 찌그러졌습니다. 이제 귀퉁이가 생겼군요.')],
  ],
});

// 917년 2월. 북쪽 기슭에 남은 성
export const liyang = fight('하나 남은 성', 'houliang', `
  .............
  ..f.......f..
  .............
  .............
  .............
  ..cccc.cccc..
  ..c.......c..
  ..c.......c..
  ..c.......c..
  ddddddddddddd
  ddddddddddddd`, {
  me: [['licunxu', 6, 1], ['jianjiLX', 7, 1]],
  foe: [['liuxunLX', 6, 7, 3, 'guard'], ['spear', 6, 5, 0, 'guard'], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 4, 4], ['infantry', 8, 4], ['archer', 4, 6, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 2, 3], ['cavalry', 10, 3], ['infantry', 6, 6]],
  size: [7, 8], spots: [[5, 1], [8, 1], [4, 1], [9, 1], [5, 0], [6, 0], [7, 0]], choose: RIVER,
  name: '양나라', win: { hold: 8 }, theme: 'snow',
  turns: [
    [1, [], T(null, '하북의 고을이 모두 진나라로 들어왔다. 여양 하나만 양나라 땅으로 남았고, 유심이 남은 군사를 모아 그곳을 지켰다.'), X('jianjiLX', '벽이 높습니다. 사다리가 두 칸 모자랍니다.'), G('두 칸은 욕심으로 메우자… 라고 하면 장 감군이 화내겠지.')],
    [3, [come('spear-2', 'spear-3', 'infantry-1', 'infantry-2')], X('liuxunLX', '성은 잃을 만큼 잃었다. 이거 하나는 못 준다.')],
    [6, [come('cavalry-1', 'cavalry-2')], J(null, '성은 떨어지지 않았다. 진왕은 며칠 만에 군대를 거두기로 했다.'), G('뒤쫓아 나오는 자들만 막고 돌아간다. 다친 사람부터 태워라.')],
  ],
});

// 917년 12월. 언 강과 갈대 한 짐
export const yangliu = fight('왕이 진 갈대 한 짐', 'houliang', `
  .............
  .............
  rrrrrrrrrrrrr
  rrrrrrrrrrrrr
  .............
  .............
  .............
  ..cccc.cccc..
  ..c.......c..
  ..c.......c..
  ..ccccccccc..`, {
  me: [['licunxu', 6, 1], ['jianjiLX', 5, 1]],
  foe: [['anyanzhiLX', 6, 9, 2, 'guard'], ['spear', 6, 7, 0, 'guard'], ['infantry', 3, 5], ['infantry', 9, 5], ['spear', 5, 5], ['spear', 7, 5], ['archer', 4, 8, 0, 'hold'], ['archer', 8, 8, 0, 'hold'], ['archer', 6, 6], ['cavalry', 1, 5], ['cavalry', 11, 5], ['infantry', 6, 8]],
  size: [7, 8], spots: [[4, 1], [7, 1], [8, 1], [3, 1], [5, 0], [6, 0], [7, 0]], choose: RIVER,
  name: '양나라', win: 'anyanzhiLX', theme: 'snow',
  turns: [
    [1, [], J(null, '황하가 얼었다. 진왕은 군대를 이끌고 얼음을 밟아 건넜다. 강가에 늘어선 목책을 차례로 무너뜨리고 양류의 성을 쳤다.'), X('jianjiLX', '한삼이 재 보니 얼음이 네 뼘이랍니다. 수레는 안 되고 사람은 됩니다.'), G('그럼 나도 걸어서 가겠다.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-2', 'spear-3')], J(null, '기병이 성을 돌며 활을 쏘는 동안 보병은 도끼로 나무 울타리를 찍고 갈대를 져다가 해자를 메웠다.'), J('licunxu', '갈대를 이리 다오. 나도 한 짐 지겠다.')],
    [6, [weaken(0.85, 'anyanzhiLX', 'spear-1'), startle('houliang')], J(null, '왕이 갈대를 지고 나아가자 온 군대가 북을 치며 성벽에 올랐다.'), X('anyanzhiLX', '갈대 진 자를 쏘지 마라, 창 든 자를… 뭐? 갈대 진 자가 누구라고?')],
  ],
});

// 918년 6월. 무릎까지 찬 황하
export const midriver = fight('갑옷을 걷고 건너는 강', 'houliang', `
  .............
  .............
  ..f.......f..
  rrrrrrrrrrrrr
  rrrrrrrrrrrrr
  rrrrrrrrrrrrr
  rrrrrrrrrrrrr
  .............
  .............
  ..ff.....ff..
  .............`, {
  me: [['licunxu', 6, 1], ['cunshenLX', 7, 1]],
  foe: [['xieyanzhangLX', 6, 8, 3, 'guard'], ['spear', 4, 7], ['spear', 6, 7], ['spear', 8, 7], ['infantry', 3, 7], ['infantry', 9, 7], ['archer', 5, 8, 0, 'hold'], ['archer', 7, 8, 0, 'hold'], ['archer', 2, 8, 0, 'hold'], ['cavalry', 1, 7], ['cavalry', 11, 7], ['infantry', 6, 5]],
  size: [7, 8], spots: [[5, 1], [8, 1], [4, 1], [9, 1], [5, 0], [6, 0], [7, 0]], choose: RIVER,
  name: '양나라', win: 'xieyanzhangLX',
  turns: [
    [1, [], J(null, '사언장이 황하의 둑을 터뜨려 몇 리를 물바다로 만들었다. 진왕은 몸소 앞장서 군사들과 물을 걸어 건넜다.'), X('cunshenLX', '그제는 창이 잠겼는데 오늘은 무릎까지입니다. 물이 마음을 바꾸기 전에 가시지요.'), G('창을 가로로 들어라. 갑옷은 걷고, 줄은 풀지 마라!')],
    [3, [come('infantry-3', 'spear-1', 'spear-3')], J(null, '양나라 군대가 물가에서 막자 진나라 군대가 조금 밀렸다. 북이 다시 울리고 나아가자 이번에는 양나라 쪽이 물러났다.'), X('xieyanzhangLX', '강가를 내주지 마라! 발이 젖은 쪽이 먼저 지친다!')],
    [6, [weaken(0.84, 'xieyanzhangLX', 'spear-2')], J(null, '강 한가운데에서 맞붙은 싸움이었다. 강물이 붉어졌고 사언장은 겨우 몸을 빼냈다.'), X('cunshenLX', '대왕, 물살보다 앞서가지 마십시오. 물은 넘어져도 다시 흐르지만 사람은 아닙니다.')],
  ],
});

// 918년 가을. 마가도의 둑
export const dikeRing = fight('둑 너머에 있던 사람들', 'houliang', `
  .............
  .............
  .............
  ..f.......f..
  .............
  .............
  mmmmm..mmmmmm
  .............
  .............
  ..f.......f..
  .............`, {
  me: [['licunxu', 6, 4], ['xingqinLX', 5, 4]],
  foe: [['xieyanzhangLX', 6, 1, 3, 'guard'], ['cavalry', 3, 2], ['cavalry', 9, 2], ['cavalry', 2, 5], ['cavalry', 10, 5], ['infantry', 5, 7], ['infantry', 7, 7], ['spear', 6, 8], ['archer', 4, 1], ['archer', 8, 1], ['spear', 5, 8]],
  size: [5, 6], spots: [[7, 4], [5, 5], [6, 5], [7, 5], [6, 3]], choose: SCOUT.replace('xingqinLX', 'luqiLX').replace('shijiantangLX', 'congkeLX'),
  name: '양나라', win: { reach: [[4, 10], [5, 10], [6, 10], [7, 10], [8, 10]], to: '둑 뒤의 이존심에게' },
  turns: [
    [1, [], J(null, '진왕은 몇백 기로 적의 보루를 스치며 싸움을 걸곤 했다. 사언장이 정예 오천을 둑 아래에 숨겼다. 왕이 십여 기와 둑에 오르자 숨어 있던 군사가 겹겹이 에워쌌다.'), X('xingqinLX', '이 장면, 전에도 본 것 같지 않으십니까.'), G('그때는 갈대였다. 이번엔 둑이지. 배운 게 있군, 저쪽도.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], J(null, '뒤따르던 기병이 밖에서 치고 왕은 안에서 말을 뛰게 하며 싸웠다.'), X('xieyanzhangLX', '말만 봐도 안다. 저건 왕이 타는 말이다. 말을 노려라!')],
    [6, [weaken(0.84, 'infantry-1', 'infantry-2', 'spear-1', 'spear-2')], J(null, '이존심의 군대가 이르러서야 양나라 군대가 물러났다.'), X('xingqinLX', '남쪽에서 노총관의 깃발이 옵니다. 화가 많이 난 깃발입니다.')],
  ],
});

// 918년 12월. 호류피의 흙산
export const huliu = fight('산을 얻는 쪽', 'houliang', `
  ..............
  ..f........f..
  ..............
  .....ffff.....
  ....ffffff....
  ....ffffff....
  .....ffff.....
  ..............
  ..............
  ..f........f..
  ..............
  ..............`, {
  me: [['licunxu', 6, 10], ['jianjiLX', 7, 10]],
  foe: [['wangyanzhangLX', 7, 4, 3], ['heguiLX', 7, 1, 3, 'guard'], ['spear', 5, 6], ['spear', 8, 6], ['infantry', 6, 5], ['infantry', 7, 5], ['infantry', 4, 7], ['archer', 6, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['cavalry', 2, 5], ['cavalry', 11, 5], ['cavalry', 5, 1], ['spear', 7, 2, 0, 'guard']],
  size: [8, 9], spots: [[5, 10], [8, 10], [4, 10], [9, 10], [5, 11], [6, 11], [7, 11], [8, 11]], choose: HILL,
  name: '양나라', win: 'wangyanzhangLX heguiLX',
  turns: [
    [1, [], J(null, '아침 싸움에서 짐수레가 놀라 달아나며 진나라의 줄이 무너졌다. 주덕위가 서쪽에서 죽었다. 비탈 가운데의 흙산은 양나라 군대가 먼저 차지했다.'), J('licunxu', '오늘은 산을 얻는 쪽이 이긴다. 나와 너희가 저마다 말을 몰아 빼앗자!'), X('jianjiLX', '…다들 서쪽만 보고 있습니다. 산을 보게 해 주십시오.')],
    [4, [come('spear-1', 'spear-2', 'infantry-3', 'cavalry-1', 'cavalry-2')], J(null, '왕이 먼저 산에 오르고 은창군이 뒤따랐다. 양나라 군대는 산에서 내려가 서쪽에 다시 줄을 세웠다.'), X('wangyanzhangLX', '산은 줘도 된다. 나를 넘어가는 건 안 된다.')],
    [7, [weaken(0.84, 'heguiLX', 'wangyanzhangLX'), startle('houliang')], J(null, '날이 저물자 돌아가자는 말이 나왔다. 염보와 이건급은 지금 쳐야 한다고 했다. 두 고을 수령이 일꾼 만 명에게 땔나무를 끌게 해 먼지를 일으켰다.'), J('jianjiLX', '대왕은 산에 올라 보고만 계십시오. 신이 적을 깨뜨리는 걸 보여 드리겠습니다!')],
  ],
});

// 918년 12월 갑자일. 복양 공격과 함락은 『자치통감』 권270에 있다. 성문의 형태와 수비대는 각색.
export const puyang = fight('강을 건넌 장수', 'houliang', `
  ..ccccccccc..
  ..c.......c..
  ..c.......c..
  ..c.......c..
  ..ccc...ccc..
  .............
  .ff.......ff.
  ..ff.....ff..
  .............
  f...........f
  .............
  .............`, {
  me: [['licunxu', 6, 10]],
  foe: [['infantry', 5, 4, 1, 'guard'], ['infantry', 7, 4, 1, 'guard'], ['infantry', 6, 2, 2, 'guard', '복양의 수비대장'], ['spear', 6, 5], ['spear', 4, 6], ['spear', 8, 6], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['archer', 6, 7], ['cavalry', 1, 5], ['cavalry', 11, 5]],
  size: [7, 8], spots: [[5, 10], [7, 10], [4, 10], [8, 10], [5, 11], [7, 11], [6, 11]], choose: HILL,
  name: '양나라', win: { reach: [[5, 2], [6, 2], [7, 2]], to: '복양성 안 큰길' },
  turns: [
    [1, [], T(null, '호류피에서 싸운 이튿날, 진왕이 복양으로 진격했다. 전날 양나라 기병을 거느린 왕언장이 서쪽으로 내달아 들어간 곳이다.'), X('licunxu', '성을 먼저 잡아야 흩어진 군사들이 우리 깃발을 찾아올 거야. 저 큰길에 내 깃발을 세우겠다.')],
    [3, [come('cavalry-1', 'cavalry-2')], X(null, '성 양쪽 숲에서 말발굽 소리가 났다. 이쪽에서도 저쪽에서도 병사들이 제 편을 찾느라 목청을 돋웠다.'), X('licunxu', '대답은 북으로 해라. 우리가 그 소리를 놓치면 안 된다.')],
    [5, [weaken(0.9, 'infantry-1', 'infantry-2', 'infantry-3')], X(null, '성 안에서 울리던 북이 한 장단씩 늦어진다. 수비대가 자꾸만 뒤를 돌아본다.'), X('licunxu', '어제 흙산에 오른 사람도, 짐수레를 지킨 사람도 들을 수 있게. 한 번 더!')],
  ],
});

// 919년 4월. 덕승의 황하. 쇠가죽을 두른 배의 성
export const desheng = fight('배로 쌓은 성벽', 'houliang', `
  ..............
  ..............
  ..............
  dddBddddddBddd
  dddBddddddBddd
  dddBddddddBddd
  dddBddddddBddd
  ..............
  .ccccccccccc..
  .c.........c..
  .c.........c..
  .ccccccccccc..`, {
  me: [['licunxu', 7, 1], ['jianjiLX', 3, 2]],
  foe: [['raftLX', 3, 5, 2, 'guard'], ['heguiLX', 7, 7, 3, 'guard'], ['infantry', 3, 4, 0, 'guard'], ['infantry', 10, 5, 0, 'guard'], ['spear', 10, 4, 0, 'guard'], ['spear', 5, 7], ['spear', 9, 7], ['archer', 4, 7, 0, 'hold'], ['archer', 11, 7, 0, 'hold'], ['cavalry', 1, 7], ['infantry', 12, 7]],
  size: [7, 8], spots: [[4, 2], [10, 2], [9, 2], [11, 2], [5, 1], [9, 1], [10, 1]], choose: BOATS,
  name: '양나라', names: { infantry: '몽충의 도끼병', spear: '양나라 창병' }, win: 'raftLX heguiLX',
  turns: [
    [1, [], T(null, '하괴가 대나무 밧줄로 몽충 열여 척을 이어 강을 막았다. 배마다 쇠가죽을 씌우고 성벽처럼 담을 둘렀다. 건너편 남쪽 성에서는 화살과 돌이 떨어져 갔다.'), J(null, '왕은 배를 깨뜨릴 사람에게 큰 상을 걸었다. 불을 뿜는다는 사람, 무기를 막는 주문을 안다는 사람이 왔지만 모두 소용없었다.'), J('jianjiLX', '신이 목숨을 바쳐 보겠습니다.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-2', 'spear-1')], T(null, '이건급은 결사대 삼백 명을 뽑아 도끼를 들려 배에 태웠다. 날아드는 화살 속에서 몽충 사이로 들어가 대나무 밧줄을 끊었다.'), X('jianjiLX', '팽팽한 줄부터 찍어라! 사람 말고 줄이다!')],
    [5, [weaken(0.84, 'raftLX', 'heguiLX'), startle('houliang')], T(null, '강 위쪽에서는 나무 항아리에 장작과 기름을 담아 불을 붙여 띄웠다. 연기를 타고 큰 배가 북을 치며 내려왔다.'), X('raftLX', '밧줄을 놓지 마라! 놓으면 우리가 떠내려간다!')],
  ],
});

// 919년 12월. 반장의 군량 길. 진나라가 크게 진 날
export const panzhang = fight('들판의 세 사람', 'houliang', `
  .............
  ..f.......f..
  .............
  .............
  ....f...f....
  .............
  .............
  .............
  ..f.......f..
  .............
  .............`, {
  me: [['licunxu', 6, 6], ['xingqinLX', 1, 9]],
  foe: [['pikemanLX', 6, 3, 2, 'guard'], ['cavalry', 4, 5], ['cavalry', 8, 5], ['cavalry', 9, 7], ['cavalry', 4, 8], ['spear', 6, 4], ['spear', 7, 8], ['infantry', 8, 3], ['infantry', 4, 3], ['archer', 10, 5], ['archer', 3, 2]],
  size: [5, 6], spots: [[5, 6], [7, 6], [6, 7], [0, 9], [1, 10]], choose: SCOUT.replace('xingqinLX', 'luqiLX').replace('shijiantangLX', 'congkeLX').replace('jianjiLX', 'smithLX'),
  name: '양나라', win: { reach: [[0, 10], [1, 10], [2, 10], [3, 10], [4, 10]], to: '서쪽 강가의 우리 편 길' },
  turns: [
    [1, [], T(null, '양나라가 반장에 쌓은 군량을 노리고 진왕이 기병을 이끌었다. 짐을 빼앗아 돌아가는 길에 숨어 있던 양나라 군대가 나왔고 진나라 군대가 크게 졌다. 왕은 몇 기만 데리고 달아났다.'), X('pikemanLX', '저 깃발이다! 긴 창으로 둘러라. 가까이 가지 말고 찔러라!'), G('짐은 버려라! 소도 버려라! 노래책은… 그것도 버려라!')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1')], V('원행흠전')(null, '들판에서 양나라 기병 수백이 창을 모아 왕을 찔렀다. 원행흠이 멀리서 왕의 깃발을 알아보고 혼자 말을 달려 왔다.'), X('xingqinLX', '깃발을 내리지 마십시오! 그걸 보고 왔습니다!')],
    [5, [weaken(0.84, 'pikemanLX', 'cavalry-3', 'cavalry-4', 'spear-2')], V('원행흠전')(null, '그는 칼로 창 두 자루를 끊고 한 사람을 베었다. 그제야 창의 고리가 풀렸다.'), X('xingqinLX', '창 둘을 잘랐으니 틈이 둘입니다. 먼저 가십시오.')],
  ],
});

// 919년 12월. 황하 남쪽에서 왕찬과
export const henan = fight('작은 배 한 척', 'houliang', `
  ddddddddddddd
  ddddddddddddd
  ....n...n....
  .............
  .............
  .............
  ..ff.....ff..
  .............
  .............
  .............
  .............`, {
  me: [['licunxu', 6, 9], ['siyuanLX', 5, 9]],
  foe: [['wangzanLX', 6, 3, 3, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 4, 5], ['infantry', 8, 5], ['infantry', 6, 6], ['archer', 5, 4, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['cavalry', 2, 5], ['cavalry', 10, 5], ['cavalry', 11, 4], ['spear', 6, 4, 0, 'guard']],
  size: [7, 8], spots: [[4, 9], [7, 9], [8, 9], [3, 9], [5, 10], [6, 10], [7, 10]], choose: NORTH,
  name: '양나라', win: 'wangzanLX', theme: 'snow',
  turns: [
    [1, [], T(null, '무술일에 진왕이 다시 왕찬과 황하 남쪽에서 맞붙었다. 처음에는 양나라가 이겼다. 상당에서 하루 만에 진양까지 달려왔던 석군립이 사로잡혔다.'), X('siyuanLX', '석군립이 저쪽에 있습니다.'), G('안다. 그러니 저쪽 줄을 하나도 온전히 두지 않겠다.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'cavalry-1', 'cavalry-2')], X('wangzanLX', '앞줄은 이겼다. 욕심내지 마라, 배에서 멀어지지 마라!')],
    [5, [startle('houliang'), weaken(0.85, 'wangzanLX')], J(null, '철기가 줄 한가운데를 치고 여러 군대가 이어 나아갔다. 양나라 군대는 물로 뛰어들었고, 왕찬은 작은 배를 타고 북쪽 성으로 건너갔다.'), X('wangzanLX', '배가 이것뿐이냐? …이것뿐이면 됐다, 저어라!')],
  ],
});
