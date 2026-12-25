import { G, LATE, T, V, X, come, fight, startle, weaken } from './kit.js';

// 1684~1691년. 늙어 가는 왕의 마지막 싸움들

// 1684년 8월. 드니스테르로 가는 길
export const jazlowiec = fight('야즈워비에츠의 성', 'osman', `
  mm.cccc..mm
  m..c..c...m
  mm.cc.c..mm
  mmm..f..mmm
  rrr.rrr.rrr
  rrr.rrr.rrr
  ...........
  .f..f...f..
  ...........
  ...........
  ..f.....f..`, {
  me: [['sobieski', 5, 8], ['katskiSO', 4, 8]],
  foe: [['jazSO', 5, 1, 5], ['musket', 4, 2, 0, 'guard'], ['musket', 5, 2, 0, 'guard'], ['musket', 3, 3], ['infantry', 7, 3], ['infantry', 5, 6], ['horsearcher', 8, 6], ['horsearcher', 2, 6], ['cannon', 4, 1, 0, 'hold'], ['cavalry', 9, 6]],
  size: [6, 8], spots: [[3, 8], [6, 8], [7, 8], [3, 9], [4, 9], [5, 9], [6, 9], [7, 9]], choose: LATE,
  win: 'jazSO',
  turns: [
    [1, [], T(null, '1684년 8월, 왕은 카미에니에츠로 가는 길목의 야즈워비에츠를 에워쌌다. 열두 해 전 부차치의 화약으로 빼앗긴 성이었다.'), G('무릎이 비 오는 것을 먼저 안다. 비 오기 전에 저 지붕 밑으로 들어가자.')],
    [3, [come('infantry-1', 'infantry-2', 'horsearcher-1', 'horsearcher-2')], X('katskiSO', '포드하이체 때는 대포알 하나에 이름을 붙였지요. 오늘은 세다가 잊어버렸습니다. 좋은 시절입니다, 폐하!')],
    [6, [weaken(0.84, 'jazSO'), startle('osman')], T(null, '야즈워비에츠는 며칠 만에 문을 열었다. 왕은 카미에니에츠가 마주 보이는 강가에 보루를 쌓았다. 그 성만은 끝내 되찾지 못했다.')],
  ],
});

// 1686년 9월. 불타는 풀밭을 지나 돌아오다
export const steppe = fight('불타는 풀밭', 'krym', `
  .....ccc.....
  .............
  rrr.rrrr.rrrr
  .............
  .f...f....f..
  .............
  ...f......f..
  .............
  .f....f......
  .............
  ....f....f...`, {
  me: [['sobieski', 6, 9], ['jablonSO', 4, 9]],
  foe: [['selimSO', 6, 4, 5], ['bujukSO', 9, 6, 3], ['cantemirSO', 3, 3, 3], ['horsearcher', 4, 5], ['horsearcher', 8, 4], ['horsearcher', 10, 5], ['horsearcher', 2, 6], ['horsearcher', 11, 7], ['cavalry', 7, 6], ['cavalry', 5, 7], ['cavalry', 8, 3]],
  size: [6, 8], spots: [[3, 9], [5, 9], [7, 9], [8, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: LATE,
  win: { reach: [[5, 1], [6, 1], [7, 1]], to: '야시로 돌아가는 길' }, names: { cavalry: '시파히' },
  turns: [
    [1, [], V(null, '1686년 9월, 왕은 몰다비아의 끝까지 갔다가 돌아서야 했다. 오기로 한 동맹군은 아무도 오지 않았고, 타타르는 마른 풀밭에 불을 놓았다.'), G('물통을 앞에 두고 다친 사람을 가운데 둬라. 나는 맨 뒤에서 가겠다. 불이 등을 밀어 주니 편하구나.')],
    [3, [come('selimSO', 'horsearcher-1', 'horsearcher-2', 'cavalry-1')], V(null, '병사들은 창에 갑옷을 묶어 불붙은 풀을 눌러 끄며 말을 몰았다. 모래를 파서 물을 찾았다.'), X('jablonSO', '폐하, 창이 이렇게 쓰이는 것은 처음 봅니다. 불이 후사르한테 졌습니다!')],
    [6, [weaken(0.86, 'selimSO', 'bujukSO', 'cantemirSO'), startle('krym')], V(null, '마흔 날의 행군 끝에 군대는 국경으로 돌아왔다. 땅은 얻지 못했지만, 그사이 동맹군은 부다를 되찾았다.')],
  ],
});

// 1691년 8월 6일. 왕의 마지막 전투
export const pererita = fight('페레리타, 마지막 창', 'krym', `
  ..f.......f..
  .............
  rrrr..rrr.rrr
  rrrrr..rr..rr
  .............
  .f...f...f...
  .............
  ...f.......f.
  .............
  .............
  f....f....f..`, {
  me: [['sobieski', 6, 9], ['jakubSO', 5, 9]],
  foe: [['pererSO', 6, 4, 5], ['bujukSO', 9, 1, 3], ['horsearcher', 4, 5], ['horsearcher', 8, 5], ['horsearcher', 10, 4], ['horsearcher', 2, 6], ['cavalry', 7, 6], ['cavalry', 3, 4], ['cavalry', 11, 5], ['musket', 5, 1], ['musket', 7, 1]],
  size: [6, 8], spots: [[3, 9], [4, 9], [7, 9], [8, 9], [4, 8], [5, 8], [6, 8], [7, 8]], choose: LATE,
  win: 'pererSO bujukSO', names: { musket: '예니체리' },
  turns: [
    [1, [], V(null, '1691년 8월 6일, 프루트강 가의 페레리타. 예순두 살의 왕은 말에 오르는 것도 힘들었다. 머리의 옛 상처가 다시 벌어져 있었다.'), X('jakubSO', '아버지, 오늘은 뒤에 계십시오. 제가 앞에 서겠습니다. …이번에는 화내지 않고 하는 말입니다.'), G('네가 앞에 서라. 나는 네 옆에 서겠다. 그게 뒤는 아니니까.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], X('pererSO', '저 흰 수염이 그 레히스탄의 사자냐! 할아버지한테 들었다! 아직도 살아 있다니!')],
    [6, [weaken(0.82, 'pererSO', 'bujukSO'), startle('krym')], V(null, '왕은 이기고 몰다비아의 성 몇 곳을 얻었다. 그리고 폴란드로 돌아와 다시는 싸움터에 나가지 않았다.')],
  ],
});
