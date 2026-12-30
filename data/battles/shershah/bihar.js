import { A, BIHAR, G, P, PASS, ROHTAS, VILLAGE, X, come, fight, startle, weaken } from './kit.js';

// 1511~1538년. 숲 마을의 흙벽에서 로타스의 산문까지

// 1510년대. 반나절 싸우고 반나절 나무를 베던 포위
export const groveVillage = fight('도끼로 여는 길', 'tribe', `
  ffffffffffffff
  fff.cc..cc.fff
  ff..c....c..ff
  ff..........ff
  ff..cc..cc..ff
  fff........fff
  ffff.ffff.ffff
  ..ff......ff..
  ......ff......
  ..............
  ..............`, {
  me: [['shershah', 6, 9], ['diggerSS', 7, 9]],
  foe: [['headmanSS', 6, 2, 1, 'guard'], ['infantry', 5, 3], ['infantry', 8, 3], ['spear', 4, 6], ['spear', 9, 6], ['archer', 3, 5, 0, 'hold'], ['archer', 10, 5, 0, 'hold'], ['infantry', 7, 5]],
  size: [4, 6], spots: [[5, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: VILLAGE,
  name: '숲 마을', win: 'headmanSS',
  turns: [
    [1, [], A(null, '세금을 내지 않고 이웃을 털던 마을들은 숲 깊은 곳에 있었다. 말이 없던 파리드는 농부들에게 안장 없는 말까지 빌려 왔다. 말 탄 사람은 마을을 살피고, 걷는 사람은 도끼를 들었다.'), X('diggerSS', '도련님, 한나절은 나무를 베고 한나절은 흙을 쌓으랍니까? 싸움은 언제 합니까?'), G('흙벽이 마을 코앞까지 가면, 그때는 짧게 끝난다.')],
    [3, [come('spear-1', 'spear-2', 'infantry-3')], X('headmanSS', '숲이 우리 담이다. 저 어린 나리가 나무를 다 벨 때까지 기다려 주자!')],
    [5, [weaken(0.86, 'headmanSS', 'infantry-1')], A(null, '나무가 넘어간 자리에 새 흙벽이 섰다. 마을 사람들은 이제 숲이 아니라 하늘을 등지고 있었다.')],
  ],
});

// 1533년 무렵. 양쪽에 큰 군대를 둔 작은 군대
export const kutbBengal = fight('등 뒤에도 적이 있다', 'india', `
  ..f.......f..
  .............
  .....f.......
  ..........f..
  .f...........
  .............
  .......f.....
  .............
  f..........f.
  .............
  .............`, {
  me: [['shershah', 6, 8], ['shujaatSS', 7, 8]],
  foe: [['kutbBSS', 6, 1, 2], ['cavalry', 4, 2], ['cavalry', 8, 2], ['infantry', 5, 3], ['infantry', 7, 3], ['spear', 3, 3], ['spear', 9, 3], ['archer', 4, 1], ['elephant', 6, 2]],
  size: [5, 7], spots: [[5, 8], [8, 8], [5, 9], [6, 9], [7, 9]], choose: BIHAR,
  name: '벵골', win: 'kutbBSS',
  turns: [
    [1, [], A(null, '벵골 왕은 비하르를 얻으려고 쿠트브 칸을 보냈다. 셰르 칸은 거듭 말렸지만 상대는 듣지 않았다. 셰르 칸이 부하들에게 말했다. “한쪽에는 무굴, 한쪽에는 벵골이다. 우리의 용기 말고는 기댈 데가 없다.”'), X('shujaatSS', '물러설 데가 없으니 오히려 편합니다. 뒤를 안 봐도 되니까요.'), G('코끼리는 비켜 가고 깃발 아래의 사람을 노려라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'elephant-1')], X('kutbBSS', '몇 되지도 않는 군대로 길을 막겠다고? 밟고 지나가라!')],
    [6, [weaken(0.85, 'kutbBSS', 'elephant-1')], X('shujaatSS', '하비브가 활을 들고 뛰어갔습니다! 저 녀석, 화살이 몇 대 안 남았을 텐데요!')],
  ],
});

// 1534년. 언덕 뒤에 숨긴 군대
export const surajgarh = fight('언덕 뒤의 사람들', 'india', `
  ddddddddddddd
  .............
  ...f.....f...
  .............
  .............
  mm.........mm
  mmm.......mmm
  .mm..mmm..mm.
  .....mmm.....
  .............
  .............`, {
  me: [['shershah', 6, 9], ['shujaatSS', 6, 6]],
  foe: [['ibrahimBSS', 6, 2, 2], ['cavalry', 5, 3], ['cavalry', 7, 3], ['cavalry', 4, 2], ['infantry', 3, 1], ['infantry', 9, 1], ['cannon', 5, 1, 0, 'hold'], ['cannon', 7, 1, 0, 'hold'], ['elephant', 8, 2], ['archer', 10, 2]],
  size: [6, 8], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 10], [7, 10]], choose: BIHAR,
  name: '벵골', win: 'ibrahimBSS',
  turns: [
    [1, [], A(null, '셰르 칸은 흙벽 안에서 한 달 가까이 버텼다. 그러다 먼저 전했다. “내일 아침, 들판에서 만납시다.” 동트기 전에 군대 대부분을 언덕 뒤에 숨기고, 노련한 기병 조금만 앞에 세웠다.'), X('shujaatSS', '화살 한 번 쏘고 뒤돌아 달리라… 달리는 건 자신 있는데, 우는 척도 할까요?'), G('울 것까지는 없다. 대포가 못 따라올 만큼만 데려와.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'elephant-1')], X('ibrahimBSS', '아버지를 죽인 자들이 달아난다! 대포는 두고 따라와라!')],
    [5, [weaken(0.84, 'ibrahimBSS', 'cavalry-1', 'cavalry-2'), startle('india')], A(null, '벵골 기병은 대포와 보병을 뒤에 남긴 채 언덕을 돌았다. 그 뒤에 셰르 칸이 서 있었다. 달아나던 기병도 말머리를 돌려 등자를 나란히 했다.')],
    [7, [], A('ibrahimBSS', '왕께 무슨 얼굴을 보이겠느냐? 이기거나, 죽거나다!')],
  ],
});

// 1536년. 산과 강이 맞닿은 벵골의 문
export const garhiPass = fight('벵골의 문', 'india', `
  sssssssssssssss
  sssssssssssssss
  ....c.....c....
  ....c.....c....
  .............f.
  ....c.....c.f..
  mmm.cmmmmmc.fff
  mmmfffmmmmffff.
  mfffffffmfffff.
  ..fff.fffff.ff.
  ...f...ff......`, {
  me: [['shershah', 1, 9], ['shujaatSS', 1, 4]],
  foe: [['vilhalobosSS', 4, 4, 2, 'guard'], ['correaSS', 10, 4, 1, 'guard'], ['musket', 5, 2, 0, 'hold'], ['musket', 5, 5, 0, 'hold'], ['cannon', 6, 4, 0, 'hold'], ['spear', 7, 3], ['infantry', 8, 5], ['archer', 9, 9], ['infantry', 12, 8], ['spear', 12, 9], ['elephant', 12, 4]],
  size: [6, 8], spots: [[0, 9], [0, 10], [1, 10], [2, 10], [0, 4], [1, 3]], choose: PASS,
  name: '벵골', names: { musket: '포르투갈 총병', cannon: '배에서 내린 대포', infantry: '숲길의 보병', spear: '숲길의 창병', archer: '숲길의 활잡이' },
  win: { reach: [[13, 10], [14, 10], [14, 9], [14, 8]], to: '벵골로 나가는 숲길 끝' },
  turns: [
    [1, [], P(null, '산이 갠지스강에 닿은 텔리아가르히에 벵골로 들어가는 좁은 길이 있었다. 벵골 왕은 붙잡아 두었던 포르투갈 사람들까지 두 척의 배에 태워 그곳을 지키게 했다.'), X('shujaatSS', '저 관문에 군대를 다 넣어도 앞줄 열 명만 싸웁니다. 나머지는 구경하고요.'), G('그럼 앞에서는 크게 떠들어라. 나는 산 뒤의 길을 찾겠다.')],
    [3, [], P(null, '포르투갈 사람들은 완강하게 버텼다. 셰르 칸은 이 문을 열지 못했다.'), X('vilhalobosSS', '쏘고, 닦고, 넣고, 또 쏴라! 여기는 문이 좁아서 고맙군!')],
    [5, [come('infantry-2', 'spear-2')], X('shujaatSS', '저쪽 총이 이쪽만 봅니다! 북을 더 쳐라, 우리가 만 명인 것처럼!')],
    [8, [weaken(0.86, 'archer-1', 'infantry-2', 'spear-2')], X('correaSS', '잠깐… 저 북소리, 사람은 어디 있지?')],
  ],
});

// 1538년 봄. 빌리러 왔다가 가진 산성
export const rohtasGate = fight('빌린 성', 'rajput', `
  mmmcccccccmmm
  mmc.......cmm
  mmc.......cmm
  mmc.......cmm
  mmcccc.ccccmm
  mmm.......mmm
  mmmm.....mmmm
  mmmmm...mmmmm
  mmmm.....mmmm
  mmm.......mmm
  mm.........mm`, {
  me: [['shershah', 6, 9], ['adilSS', 5, 9]],
  foe: [['rohtasSS', 6, 2, 2, 'guard'], ['spear', 6, 4, 0, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 5, 2], ['infantry', 7, 2], ['infantry', 6, 6]],
  size: [5, 7], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: ROHTAS,
  name: '로타스', names: { infantry: '산성의 보병', spear: '산문의 창병', archer: '산성의 활잡이' }, win: 'rohtasSS',
  turns: [
    [1, [], A(null, '왕은 셰르 칸의 가족을 들이겠다고 허락했다. 셰르 칸은 제 사람들을 먼저 올려 보내고 뒤따라 들어왔다. 그러고는 수비병에게 말했다. “아프간 사람들과 한곳에 있을 수 없을 테니, 나가라.”'), X('rohtasSS', '손님이 주인더러 나가라 하시오? 이 성은 빌려준 것이오!'), G('…안다. 그래도 오늘 밤 내 식구들은 이 담 안에서 자야 한다.')],
    [3, [come('spear-2', 'spear-3', 'infantry-3')], X('adilSS', '나리, 전에 아우님 식구를 이 성에 들여보낸 수비병들입니다. 저들을 정말 내쫓으시렵니까?')],
    [5, [weaken(0.86, 'rohtasSS', 'spear-1')], X('rohtasSS', '문을 열어 준 것은 우리 쪽이다. 문을 잠글 줄 몰랐던 게 아니야!')],
  ],
});
