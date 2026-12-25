import { C, CHOCIM, G, K, KING, T, V, X, come, fight, startle, weaken } from './kit.js';

// 1673~1676년. 눈보라 친 호침의 새벽에서 주라브노의 흙벽까지

// 1673년 11월 11일. 증조부의 원수를 갚은 성마르틴 축일
export const chocim = fight('호침의 새벽', 'osman', `
  ccc....r.rrrr
  c.c....r.rrrr
  .cc......rrrr
  .............
  .f..f...f.rrr
  .........rrrr
  .ccc.cc.ccc.r
  .............
  .............
  .f....f....f.
  .............`, {
  me: [['sobieski', 6, 9], ['jablonSO', 4, 9], ['katskiSO', 8, 9]],
  foe: [['husseinSO', 5, 3, 5], ['musket', 2, 6, 0, 'guard'], ['musket', 5, 6, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['musket', 7, 5], ['cavalry', 3, 5], ['cavalry', 8, 5], ['cavalry', 6, 4], ['infantry', 4, 7], ['infantry', 7, 7], ['cannon', 3, 6, 0, 'hold'], ['cannon', 8, 6, 0, 'hold']],
  size: [7, 9], spots: [[3, 9], [5, 9], [7, 9], [9, 9], [4, 10], [5, 10], [6, 10], [7, 10]], choose: CHOCIM,
  theme: 'snow', win: 'husseinSO',
  turns: [
    [1, [], K(null, '1673년 11월 11일, 호침. 비와 눈이 섞여 내린 긴 밤이 끝났다. 담 위의 깃발은 그대로인데 사람이 줄어 있었다.'), K('sobieski', '터키 사람들은 우리보다 추위를 못 견디오. 지금이 칠 때요. 십오 분 안에 넘지 못하면 내 목을 베시오.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], K(null, '소비에스키는 말에서 내려 칼을 빼 들고 용기병 앞에서 도랑으로 걸어갔다. 장교들이 달려와 붙들었다.'), X('jablonSO', '대원수님, 담은 저희가 넘겠습니다. 대원수님은 허리가… 아니, 할 일이 많으시잖습니까!')],
    [5, [weaken(0.84, 'husseinSO', 'musket-1', 'musket-2', 'musket-3'), startle('osman')], K(null, '눈 깜짝할 사이에 폴란드의 깃발들이 담 위에 섰다. 병사들은 흙담을 허물어 말이 지나갈 길을 냈고, 야브워노프스키의 후사르가 그리로 쏟아져 들어갔다.')],
  ],
});

// 같은 날. 보스니아 기병의 마지막 돌격
export const chocimBridge = fight('호침의 다리', 'osman', `
  rrrrrr.rrrrrrr
  rrrrrr.rrrrrrr
  rrrrr..rrrrrrr
  mm...........m
  m...f...f....m
  ..............
  ..cc......cc..
  ..............
  ....f....f....
  ..............
  .ccc.cc.cc.cc.`, {
  me: [['sobieski', 7, 8], ['radziwSO', 3, 5]],
  foe: [['sulejmanSO', 9, 4, 5], ['husseinSO', 6, 2, 3], ['cavalry', 8, 5], ['cavalry', 10, 5], ['cavalry', 11, 7], ['cavalry', 5, 6], ['cavalry', 12, 4], ['musket', 6, 4], ['musket', 8, 3], ['infantry', 7, 3], ['infantry', 5, 4]],
  size: [6, 8], spots: [[5, 8], [6, 8], [8, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: CHOCIM,
  theme: 'snow', win: 'sulejmanSO', names: { cavalry: '보스니아 기병' },
  turns: [
    [1, [], K(null, '담이 무너지자 사람들이 벌써 축하 인사를 했다. 그러나 보스니아의 술레이만 파샤가 기병 수천을 모아 소비에스키가 선 곳으로 달려왔다.'), G('축하는 나중에 받겠소! 손님이 아직 안 가셨소!')],
    [3, [come('sulejmanSO', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-5')], K(null, '적은 권총이 닿을 거리의 절반까지 왔다. 후사르 네 깃발이 사이로 뛰어들었다.'), X('radziwSO', '다리 쪽은 제가 맡겠습니다! 처남, 거기서 죽으면 제 아내한테 뭐라고 합니까!')],
    [6, [weaken(0.82, 'sulejmanSO', 'husseinSO'), startle('osman')], K(null, '사람과 말이 다리로 몰렸고 다리가 끊어졌다. 드니스테르강이 수천 명을 삼켰다. 후세인 파샤는 겨우 카미에니에츠로 달아났다.')],
  ],
});

// 1674년 11월. 왕으로 뽑히고 관도 쓰지 않은 채
export const bar = fight('바르의 성벽', 'osman', `
  rrrrrrrrrrr..
  rr.ccccc.rr..
  rr.c...c.rr..
  rr.cc.cc.rr..
  rrr.c.c.rrr..
  rrrrr.rrrrr..
  ............f
  .f..f...f....
  .............
  ....f...f....
  .............`, {
  me: [['sobieski', 6, 8], ['katskiSO', 4, 8]],
  foe: [['barSO', 5, 2, 5], ['adilSO', 11, 5, 4], ['horsearcher', 11, 3], ['horsearcher', 12, 5], ['horsearcher', 11, 7], ['cavalry', 10, 6], ['musket', 4, 3, 0, 'guard'], ['musket', 6, 3, 0, 'guard'], ['infantry', 5, 4, 0, 'guard'], ['cannon', 4, 2, 0, 'hold']],
  size: [6, 8], spots: [[3, 8], [5, 8], [7, 8], [8, 8], [4, 10], [5, 9], [6, 9], [7, 9]], choose: KING,
  win: 'barSO',
  turns: [
    [1, [], V(null, '1674년 가을, 새 왕 얀 3세는 대관식을 미루고 우크라이나로 달려갔다. 사람들은 그를 회오리바람이라 불렀다. 야브워노프스키가 카미에니에츠를 에워싼 사이 왕은 바르를 공격했다.'), G('왕관은 크라쿠프에서 기다려 준다. 성은 안 기다려 준다.')],
    [3, [come('adilSO', 'horsearcher-1', 'horsearcher-2', 'horsearcher-3', 'cavalry-1')], V(null, '아딜 기레이의 타타르가 성을 구하러 왔다. 왕은 먼저 돌아서서 그들을 흩어 버렸다.')],
    [6, [weaken(0.84, 'barSO', 'infantry-1'), startle('osman')], V(null, '호침의 승리로부터 꼭 한 해, 왕은 용기병의 맨 앞에서 바르의 성벽을 넘었다. 모힐루프와 브라츠와프, 열 곳이 넘는 마을이 뒤따라 문을 열었다.'), X('katskiSO', '폐하, 왕이 되셔도 담 넘는 버릇은 그대로십니다!')],
  ],
});

// 1675년 8월 24일. 한여름의 눈과 언덕에 꽂은 창
export const leopol = fight('르부프, 한여름의 눈', 'krym', `
  ..f.......f..
  .............
  rr...f..f..rr
  rrr.......rrr
  .............
  .f....f....f.
  .............
  f...........f
  mm.f.....f.mm
  mmm.......mmm
  mm..ccccc..mm`, {
  me: [['sobieski', 6, 8]],
  foe: [['nuradynSO', 6, 1, 5], ['horsearcher', 4, 3], ['horsearcher', 8, 3], ['horsearcher', 5, 4], ['horsearcher', 9, 4], ['horsearcher', 3, 4], ['cavalry', 7, 3], ['cavalry', 6, 4], ['cavalry', 10, 1], ['cavalry', 2, 1]],
  size: [6, 8], spots: [[4, 8], [5, 8], [7, 8], [8, 8], [4, 9], [5, 9], [6, 9], [7, 9]], choose: KING,
  theme: 'snow', win: 'nuradynSO',
  turns: [
    [1, [], C(null, '1675년 8월 24일, 르부프. 한여름인데 눈이 내리고 우박이 쏟아졌다. 왕은 후사르의 창을 언덕 꼭대기에 줄지어 꽂게 했다. 아래에서 보면 그 뒤에 큰 군대가 있는 것 같았다.'), G('창은 밥을 안 먹는다. 제일 싼 병사다. 많이 꽂아라!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'horsearcher-3', 'cavalry-1', 'cavalry-2')], C(null, '용기병들이 덤불 사이로 조금씩 내려가 바로 앞에서 총을 쏘았다. 자리를 피하시라는 말에 왕은 대답했다.'), C('sobieski', '내가 그 말을 들으면, 그대들이 나를 업신여길 것이오.')],
    [6, [weaken(0.82, 'nuradynSO'), startle('krym')], C(null, '타타르는 깊은 늪으로 쫓겨 갔다. 누라딘은 왕을 붙잡아 대재상에게 바치겠다고 큰소리쳤지만, 스스로 겨우 붙잡히지 않고 돌아갔다.')],
  ],
});

// 1675년 10월. 단검 두 자루의 성을 구하다
export const trembowla = fight('트렘보블라를 구하다', 'osman', `
  mm.ccc.mm....
  m..c.c..m..f.
  mm.c.c.mm....
  mmm...mm..f..
  rrrr.rrrrr.rr
  rrrrr.rrrr.rr
  .............
  .f..f...f..f.
  .............
  ...f......f..
  .............`, {
  me: [['sobieski', 6, 9], ['jablonSO', 8, 9]],
  foe: [['shishmanSO', 9, 2, 5], ['musket', 5, 6], ['musket', 10, 6], ['musket', 7, 6], ['cavalry', 3, 6], ['cavalry', 11, 7], ['cavalry', 9, 7], ['infantry', 6, 7], ['cannon', 10, 3, 0, 'hold'], ['cannon', 11, 2, 0, 'hold'], ['horsearcher', 12, 6]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [9, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: KING,
  win: 'shishmanSO',
  turns: [
    [1, [], C(null, '1675년 10월, 네 번의 공격을 견딘 트렘보블라에 왕의 신호 대포가 울렸다. 오스만 사령관은 왕이 몸소 왔다는 말을 믿지 않다가, 붙잡은 전령의 편지를 보고서야 포위를 풀었다.'), G('강을 건너는 중이군. 반은 저쪽, 반은 이쪽. 제일 싸우기 싫은 때일 거다. 가자!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'infantry-1')], C('sobieski', '내가 먼저 하는 것만 그대들에게 시키겠소. 따라오시오!')],
    [6, [weaken(0.82, 'shishmanSO'), startle('osman')], C(null, '오스만군은 카미에니에츠의 대포 밑으로 물러났다. 여름 내내 빼앗은 성들의 수비대도 성을 버리고 뒤따라갔다.')],
  ],
});

// 1676년 9월 29일. 셰이탄의 군대가 둘러싸다
export const zurawno = fight('주라브노의 흙벽', 'osman', `
  ..f.........f..
  ...............
  .f...f...f...f.
  ...............
  rrr.rrr.rrr.rrr
  ...............
  .cc.ccc.ccc.cc.
  f.............f
  ff...ccc.....ff
  ...............
  rrrrrrrrrrrrrrr`, {
  me: [['sobieski', 7, 7], ['katskiSO', 6, 7]],
  foe: [['szejtanSO', 7, 1, 5], ['selimSO', 11, 1, 4], ['musket', 5, 3], ['musket', 7, 3], ['musket', 9, 3], ['cavalry', 3, 3], ['cavalry', 11, 3], ['horsearcher', 12, 2], ['horsearcher', 2, 2], ['infantry', 6, 2], ['cannon', 4, 1, 0, 'hold'], ['cannon', 9, 1, 0, 'hold']],
  size: [7, 9], spots: [[3, 7], [4, 7], [5, 7], [8, 7], [9, 7], [10, 7], [11, 7], [7, 9]], choose: KING,
  win: { hold: 7 },
  turns: [
    [1, [], C(null, '1676년 9월, 이브라힘 파샤와 타타르 칸이 주라브노를 활처럼 둘러쌌다. 이브라힘의 별명은 셰이탄, 곧 악마였다. 왕의 군대는 앞에 시비차 개울을, 뒤에 드니스테르강을 두고 흙벽을 쌓았다.'), G('악마라고? 만나 본 사람 말로는 코가 하나고 귀가 둘이라더라. 삽부터 들어라.')],
    [3, [come('musket-1', 'musket-2', 'cavalry-1', 'cavalry-2')], C(null, '9월 29일, 예니체리가 개울을 건너 오른쪽 보루로 달려들었다.'), C('sobieski', '포드하이체에서는 더 적은 군대로도 빠져나왔소. 머리에 관을 썼다고 내가 약해졌겠소?')],
    [5, [come('szejtanSO', 'selimSO', 'musket-3', 'infantry-1'), weaken(0.9, 'szejtanSO')], X('katskiSO', '폐하, 대포알이 얼마 안 남았습니다. 저쪽에서 날아온 걸 주워 쏘고 있습니다. 구멍이 맞는 게 신기하군요!')],
  ],
});

// 1676년 10월 8일. 왕이 예니체리 사이에 갇히다
export const zurawnoRiver = fight('시비차 개울의 하루', 'osman', `
  .f...........f.
  ..ccc.....ccc..
  ..c..f...f..c..
  ...............
  .f...........f.
  rrr..rrr..rrrrr
  rrrr..rrr..rrrr
  ...............
  .ccc.ccc.ccc...
  f.............f
  rrrrrrrrrrrrrrr`, {
  me: [['sobieski', 6, 7], ['sieniawSO', 9, 7]],
  foe: [['szejtanSO', 7, 1, 5], ['selimSO', 12, 3, 4], ['musket', 4, 3], ['musket', 6, 4], ['musket', 9, 4], ['musket', 8, 3], ['cavalry', 10, 3], ['cavalry', 3, 4], ['horsearcher', 12, 4], ['cannon', 4, 2, 0, 'hold'], ['cannon', 10, 2, 0, 'hold']],
  size: [7, 9], spots: [[3, 7], [4, 7], [5, 7], [7, 7], [8, 7], [10, 7], [5, 9], [7, 9]], choose: KING,
  win: 'szejtanSO',
  turns: [
    [1, [], T(null, '1676년 10월 8일. 땅 밑에서는 적의 굴과 왕의 굴이 마주 다가가고, 말들은 나뭇잎을 먹었다. 왕은 담 밖으로 나가 싸우기로 했다.'), G('가만히 있으면 땅 밑으로 온다. 두더지하고 싸우느니 햇볕을 쬐며 싸우자!')],
    [3, [come('musket-1', 'musket-2', 'cavalry-1', 'cavalry-2')], T(null, '왕이 예니체리에게 둘러싸여 군대와 끊어질 뻔했다.'), X('sieniawSO', '폐하께서 저 안에 계신다! 후사르, 저 하얀 모자들 사이에 길을 내라!')],
    [6, [weaken(0.82, 'szejtanSO', 'selimSO'), startle('osman')], T(null, '오스만군 이천 명이 쓰러졌지만 둘러싼 줄은 끊어지지 않았다. 빵은 나흘 치가 남았다.')],
  ],
});
