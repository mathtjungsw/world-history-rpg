import { F, G, HILL, P, SNOW, X, come, fight, startle, weaken } from './kit.js';
// 1809~1814년. 캉그라의 바위 성과 카슈미르로 가는 눈길
export const kangra = fight('두 사람에게 약속한 성', 'gorkha', `
  mmm..c...c..mmm
  mm...c...c...mm
  .....cc.cc.....
  ...............
  m.............m
  ..f.........f..
  ...............
  m.............m
  ...............
  mf...........fm
  mm...........mm`, {
  region: 'highland',
  me: [['ranjit', 7, 8], ['sadaRS', 5, 8]],
  foe: [['amarRS', 7, 2, 3, 'guard'], ['gurkhaRS', 6, 3, 2], ['infantry', 4, 3], ['infantry', 10, 3], ['infantry', 8, 4], ['musket', 3, 3], ['musket', 11, 3], ['spear', 6, 4], ['archer', 7, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [9, 9], [5, 9]], choose: HILL,
  names: { infantry: '쿠크리 부대' },
  win: 'gurkhaRS amarRS',
  turns: [
    [1, [], P(null, '1809년 여름, 구르카의 장군 아마르 싱 타파가 캉그라의 바위 성을 에워쌌다. 성주 산사르 찬드는 란지트에게 성을 줄 테니 도와 달라고 했다. 그러면서 구르카에게도 같은 약속을 했다.'), X('sadaRS', '저 라자는 집 한 채를 두 사람한테 팔았다.'), G('나도 두 사람한테 똑같이 대답했어요. 산다고.')],
    [4, [come('infantry-1', 'infantry-2', 'gurkhaRS')], X('gurkhaRS', '총은 멀리 있는 사람하고 하는 말이다! 우리는 가까이에서 말한다!')],
    [6, [startle('gorkha'), weaken(0.84, 'amarRS', 'gurkhaRS')], F(null, '구르카 군사들은 칼을 들고 맞붙어 용감하게 싸웠고, 시크 쪽도 많이 잃었다. 먹을 것이 떨어진 아마르 싱은 짐을 가져가는 조건으로 수틀레지강 너머로 물러갔다.')],
  ],
});
export const rajauri = fight('눈 오기 전의 고개', 'pahari', `
  mmm...mmm...mmm
  mm...........mm
  m.....f.f.....m
  ...............
  ....mm...mm....
  ...............
  ...............
  m..f.......f..m
  ...............
  ...............
  mm...........mm`, {
  name: '빔바르·라자우리', region: 'highland',
  me: [['ranjit', 7, 8]],
  foe: [['agarRS', 7, 1, 3, 'guard'], ['bhimRS', 7, 3, 2], ['musket', 4, 3], ['musket', 10, 3], ['archer', 5, 2], ['archer', 9, 2], ['infantry', 6, 3], ['infantry', 8, 3], ['spear', 7, 5]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9], [9, 9]], choose: HILL,
  names: { musket: '고갯길 총병' },
  win: 'bhimRS agarRS',
  turns: [
    [1, [], P(null, '1812년, 장마가 끝나자 란지트가 온 군대를 이끌고 몸소 산으로 갔다. 빔바르의 술탄 칸과 라자우리의 아가르 칸이 이웃 우두머리들과 손을 잡았다. 카슈미르의 총독도 군사를 보냈다.'), X('bhimRS', '봄에 왔던 자네 아들은 벌써 돌아갔나? 짐을 두고 갔던데!'), G('봄에 온 건 아들이고, 가을에 온 건 나야. 짐은 내가 가져갈게.')],
    [4, [come('bhimRS', 'infantry-1', 'infantry-2')], X('agarRS', '이 고개는 겨울이 오면 닫힌다! 겨울이 올 때까지만 버텨라!')],
    [6, [startle('pahari'), weaken(0.84, 'agarRS', 'bhimRS')], P(null, '산의 우두머리들은 크게 지고 11월 13일에 항복했다. 나머지는 카슈미르로 달아났다. 카슈미르로 가는 길목이 열렸다.')],
  ],
});
export const tosha = fight('말리던 사람의 말', 'barakzai', `
  m....f...f....m
  ...............
  ....mm...mm....
  m.............m
  ...............
  mmmmmmmm....mmm
  m.............m
  ...............
  mmm....mmmmmmmm
  mm...........mm
  mmmmmm...mmmmmm`, {
  name: '카슈미르·푼치', region: 'highland',
  me: [['ranjit', 7, 3], ['mithRS', 6, 3]],
  foe: [['azimRS', 7, 0, 3], ['ruhRS', 7, 9, 2], ['cavalry', 4, 1], ['cavalry', 10, 1], ['musket', 6, 1], ['musket', 8, 1], ['infantry', 9, 7], ['infantry', 5, 7], ['archer', 8, 9]],
  size: [5, 7], spots: [[5, 4], [8, 3], [9, 3], [6, 4], [7, 4], [8, 4], [9, 4], [5, 3]], choose: SNOW,
  names: { infantry: '푼치 산사람', archer: '푼치 궁병' },
  win: { reach: [[6, 10], [7, 10], [8, 10]], to: '만디로 내려가는 길' },
  turns: [
    [1, [], P(null, '1814년 7월, 카슈미르로 가는 고개 토샤마이단. 장마를 조심하고 곡식을 먼저 쌓으라던 모흐캄 찬드의 말대로 되었다. 비와 추위에 병이 돌고 먹을 것이 떨어졌다. 앞에는 총독 아짐 칸이 있었다.'), X('mithRS', '전하, 마을마다 사람도 없고 곡식도 없습니다. 푼치의 라자가 모두 숨기라고 했답니다.'), G('…모흐캄이 뭐라고 했더라. 아니, 말하지 마. 다 기억나.')],
    [3, [come('ruhRS', 'infantry-1', 'infantry-2')], P(null, '29일, 푼치의 루훌라 칸이 다가와 총을 쏘기 시작했다.'), X('ruhRS', '올라오는 길은 비워 두었지! 내려가는 길은 안 비웠네!')],
    [5, [come('azimRS', 'cavalry-1', 'cavalry-2')], P(null, '이튿날 공격이 더 거세졌다. 란지트는 만디로 물러나 마을에 불을 지르고, 훈련받은 부대에게 뒤를 막게 했다.'), X('mithRS', '먼저 내려가십시오. 저는 여기서 조금만 더 있다 가겠습니다.')],
  ],
});
