import { G, K, X, come, fight, startle, weaken } from './kit.js';

// 동쪽의 두 원정. 연대기를 보면 빌치 사람들은 오래 버티지 못하고 항복했고, 아바르의 수비대는 방벽을 버리고 달아났다. 싸움의 모습은 각색이다.

// 789년. 엘베강에 다리 둘을 놓고 건너가 드라고비트의 도시로 갔다.
export const elbeBridges = fight('엘베강의 두 다리', 'wilzi', `
  f..rr....f..mf
  ...rr.......ff
  ...........ccc
  ...rr..f...c.c
  ...rr......c.c
  ...rr..f...ccc
  ...rr.......c.
  ..............
  f..rr....f..rr
  ff.rr...f.rrrr`, {
  build: 'timber',
  me: [['charlemagne', 1, 4], ['witzan', 1, 6]],
  foe: [['dragowit', 12, 4, 5, 'hold'], ['cavalry', 7, 2], ['cavalry', 7, 7], ['infantry', 6, 3, 0, 'guard'], ['infantry', 6, 6, 0, 'guard'], ['spear', 11, 2, 0, 'hold'], ['spear', 11, 5, 1, 'hold'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['horsearcher', 8, 4]],
  size: [6, 8], spots: [[2, 2], [2, 7], [2, 3], [2, 5], [1, 2], [1, 7], [2, 4]], choose: 'geroldB isembard hildebold wallClimber hessi charlesYounger kingHunter angilbert audulf theodericK',
  win: 'dragowit',
  turns: [
    [1, [], K(null, '왕은 엘베강에 다리 두 개를 놓았다. 그 가운데 하나는 양쪽 끝에 성채를 쌓고 수비대를 두었다.'), X('witzan', '빌치는 해마다 우리 마을을 태웁니다. 저 다리가 우리에게는 문이나 다름없습니다.'), G('다리 두 개로 나누어 건너면 적도 나뉜다. 건넌 뒤에는 흩어지지 마라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('dragowit', '강물 위에 길을 놓았다고? 늙어서 별것을 다 보는구나.')],
    [6, [startle('wilzi')], K(null, '이 사람들은 싸움을 좋아하고 수가 많은 것을 믿었지만, 프랑크 군대의 기세를 오래 견디지 못했다.')],
    [9, [weaken(0.86, 'dragowit', 'spear-2')], X('dragowit', '젊은 왕들은 더 싸우자고 한다. 그런데 나는 손주가 많아.')],
  ],
});

// 791년. 다뉴브강을 따라 내려간 아바르 원정. 캄프강 가와 쿠메오베르크의 방벽.
export const avarWall = fight('캄프강의 방벽', 'avar', `
  ff...m..c...f.
  f.......c.....
  ....f...c.....
  .......cc..f..
  ....f...c.....
  ........c.....
  f....f..c....f
  ........c.....
  ..............
  rrrrrrrrrrrrrr
  ...rrrrrrrr...`, {
  build: 'timber',
  me: [['charlemagne', 1, 4], ['geroldB', 1, 5]],
  foe: [['kagan', 12, 4, 5, 'hold'], ['kampWarden', 7, 3, 3, 'hold'], ['horsearcher', 6, 1], ['horsearcher', 6, 7], ['cavalry', 10, 2], ['cavalry', 10, 6], ['spear', 8, 4, 0, 'hold'], ['spear', 8, 2, 0, 'hold'], ['archer', 9, 3, 0, 'guard'], ['horsearcher', 11, 5]],
  size: [6, 8], spots: [[2, 3], [2, 5], [3, 4], [1, 3], [2, 6], [1, 6], [2, 2]], choose: 'isembard hildebold wallClimber hessi charlesYounger witzan kingHunter angilbert audulf',
  win: 'kagan kampWarden',
  turns: [
    [1, [], K(null, '군대는 엔스강 가에 진을 치고 사흘 동안 기도한 뒤, 다뉴브강 양쪽 기슭을 따라 내려갔다. 식량은 배에 실어 강으로 날랐다.'), X('kampWarden', '우리는 이백 년 동안 너희 왕들에게서 금을 받았다. 이번에는 직접 가져왔느냐?'), G('방벽 앞의 궁기병은 기병으로 잡아라. 방벽을 넘으면 카간의 기병이 달려온다.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('geroldB', '여동생이 살아 있었다면 매부를 말리라고 했을 겁니다. 말이 벌써 비틀거립니다.')],
    [6, [come('cavalry-1', 'cavalry-2', 'horsearcher-3')], X('charlemagne', '말이 병들었으면 걸어서라도 간다. 라프강까지만 가 보자.')],
    [8, [startle('avar')], K(null, '훈의 수비대는 쫓겨났고, 캄프강과 코마게네 가까이의 두 요새는 무너졌다.')],
    [11, [weaken(0.85, 'kagan')], X('kagan', '고리 안으로 돌아가라! 아홉 겹을 다 넘은 사람은 아직 없었다!')],
  ],
});
