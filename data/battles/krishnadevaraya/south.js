import { G, R, X, YOUNG, come, fight, startle, weaken } from './kit.js';
import { commentary } from '../../stories/lines.js';

// 1510년 무렵. 카베리강의 섬 요새 시바나사무드람. 『라야바차카무』는 하루 싸움에 떨어졌다고 한다. 우마투르의 강가 라자를 눌렀다는 것은 시와 비문에도 나온다.
export const riverIsland = fight('카베리강의 섬', 'ummattur', `
  rrrrrrrrrrrrr
  rr..f...f..rr
  rr.ccc.ccc.rr
  rr.c.....c.rr
  rr.ccc.ccc.rr
  rr.........rr
  rrrr.rrr.rrrr
  rrrr.rrr.rrrr
  .............
  .f.........f.
  .............`, {
  me: [['krishnadevaraya', 6, 9], ['kamaVj', 5, 9]],
  foe: [['gangaVj', 6, 3, 2, 'hold'], ['gateUmVj', 6, 4, 1], ['spear', 4, 5], ['spear', 8, 5], ['archer', 3, 4, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['infantry', 5, 3], ['infantry', 7, 3], ['cavalry', 3, 5]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 9], [5, 8], [6, 8], [7, 8]], choose: YOUNG,
  win: 'gangaVj',
  turns: [
    [1, [], commentary('사료 속편 3권 113항',null,'강가 라자는 두 물줄기가 감싼 시바나사무드람을 지켰다. 왕은 언덕에 진을 치고 강길부터 막았다.'), X('gangaVj', '강이 두 팔로 안아 주는 성이다. 왕이 셋 바뀌는 동안 아무도 젖지 않고 건너온 사람이 없다!'), G('그러면 젖으면 되겠군. 여울이 둘이다. 카마, 신발을 벗어라. 나도 벗었다.')],
    [4, [come('spear-1', 'spear-2', 'cavalry-1')], X('kamaVj', '폐하, 경비대장은 폐하 앞에 서는 사람입니다. 자꾸 제 앞으로 가시면 제가 뒤 대장이 됩니다!')],
    [7, [weaken(0.86, 'gangaVj', 'gateUmVj')], X('gangaVj','병사들을 강 쪽으로 돌려라! 안개 사이로 그림자가 움직인다!')],
  ],
});

// 세 술탄의 군대가 크리슈나강 남쪽에 진을 쳤다는 이야기. 페마사니 라말링가가 천막 줄을 끊어 신호를 보냈다. 뒷날의 책에만 있어 전승으로 적었다.
export const tentRopes = fight('천막 줄을 끊어라', 'bijapur', `
  rrrrrrrrrrrrr
  .............
  ...f.....f...
  .............
  ....f...f....
  .............
  .............
  ..f.......f..
  .............
  .............
  .............`, {
  name: '세 술탄군',
  me: [['krishnadevaraya', 6, 9], ['ramalingaVj', 6, 7]],
  foe: [['tentKhanVj', 6, 2, 2], ['venkojiVj', 6, 1, 1], ['elephant', 4, 2], ['elephant', 8, 2], ['cavalry', 3, 3], ['cavalry', 9, 3], ['infantry', 5, 3], ['infantry', 7, 3], ['archer', 5, 1], ['archer', 7, 1]],
  size: [5, 7], spots: [[5, 8], [7, 8], [5, 9], [7, 9], [4, 9], [8, 9]], choose: YOUNG,
  win: 'tentKhanVj venkojiVj',
  turns: [
    [1, [], R('ramalingaVj', '걱정할 일이 아닙니다. 제게 맡기시면 저들의 진영으로 가서 천막 줄을 끊겠습니다. 그것을 신호로 치십시오. 서늘한 땅에서 온 군사들은 이 더위에 오래 싸우지 못합니다.'), X('tentKhanVj', '덥다… 아직 아침인데 솥뚜껑이 손을 문다. 물은 누가 다 마셨느냐?'), G('라말링가의 말이 맞다. 해는 우리 편이다. 줄이 끊어지면 북을 쳐라.')],
    [4, [come('elephant-1', 'elephant-2', 'cavalry-1')], X('venkojiVj', '천막이 무너진다! 누가 줄을 밟았어! …밟은 게 아니라 벴다고?')],
    [7, [startle('bijapur'), weaken(0.84, 'tentKhanVj', 'venkojiVj')], R(null, '강물이 넘치고 있었다. 더위에 지친 코끼리들이 물에서 불어오는 시원한 바람에 이끌려 강으로 달려가 들어가서는 나오려 하지 않았다.')],
  ],
});
