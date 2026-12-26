import { A, G, H, M, X, come, fight, startle, weaken } from './kit.js';

// 재위 29년부터 31년까지. 바다로 옮겨 간 원정과 첫 번째 카데시

// 29년, 다섯 번째 원정. 이름의 뒷부분이 깨진 바닷가 도시
export const brokenName = fight('이름이 깨진 도시', 'canaan', `
  sss......f....
  ssss..ccccc...
  sssss.c...c.f.
  ssss..c...c...
  sss.......c...
  ssss..c...c..f
  sssss.c...c...
  ssss..ccccc...
  sss........f..
  ss...f........`, {
  theme: undefined,
  siege: { gate: [6,4], guard: 'infantry-1' },
  aim: '튜니프 수비대장과 바닷가 도시의 우두머리 격파 · 성벽 통행 불가, 서쪽 성문 수비병 격파 시 개방',
  me: [['thutmose', 4, 1], ['nebamunC', 4, 3]],
  foe: [['tunipGarrison', 8, 4, 6, 'guard'], ['portChief', 9, 6, 4, 'guard'], ['infantry', 6, 4, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['spear', 7, 3], ['infantry', 7, 5], ['infantry', 5, 5, 0, 'advance'], ['spear', 11, 1, 0, 'advance'], ['archer', 9, 2, 0, 'guard']],
  names: { infantry: '튜니프 보병', spear: '튜니프 창병' }, name: '바닷가 도시',
  size: [5, 7], spots: [[5, 4], [4, 5], [3, 4], [5, 1], [4, 7], [5, 3]], choose: 'amenmoseC nehiK sennefer yamunedjeh thutyG montuiywy nebamunD dediM tjaneni',
  win: 'tunipGarrison portChief', bonus: 12,
  turns: [
    [1, [], A(null, '재위 29년. 왕은 자히 땅에서 배반한 도시들을 쳤다. 그 도시의 이름은 벽이 깨져 앞 글자만 남았다. 튜니프에서 온 군사 삼백스물아홉 명이 지키고 있었다.'), G('nebamunC')('배에서 곧장 내렸습니다. 문은 바다 쪽 하나뿐입니다. 성벽 위의 활부터 조심하십시오.')],
    [4, [come('spear-1', 'infantry-2')], X('tunipGarrison', '걸어서 온다더니, 바다로 왔다고? 튜니프에 사람을 보내라!')],
    [7, [weaken(0.86, 'tunipGarrison', 'infantry-1', 'infantry-2', 'infantry-3')], A(null, '은 백 데벤, 금 백 데벤, 청금석과 공작석, 구리 그릇이 창고에 가득했다.')],
    [9, [startle('canaan')], A(null, '항구에서는 배 두 척이 구리와 납을 싣고 있었다. 이집트군은 짐과 사람을 실은 채로 배를 빼앗았다. 그 짐에는 남녀 노예도 있었다.')],
  ],
});

// 29년. 과수원과 포도주의 땅
export const arvad = fight('아르바드의 과수원', 'canaan', `
  ssss...f...f..
  sscccc...f....
  sscc.cc.f..f..
  sscc..c....f..
  sscc.....f....
  sscc..c....f..
  sscc.cc.f.....
  sscccc.....f..
  ssss...f......
  sssss.....f...`, {
  theme: undefined,
  me: [['thutmose', 12, 4], ['nebamunC', 11, 6]],
  foe: [['arvadKing', 4, 4, 6, 'guard'], ['portChief', 6, 4, 3, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['infantry', 8, 3, 0, 'advance'], ['infantry', 8, 5, 0, 'advance'], ['spear', 5, 3], ['spear', 5, 5], ['archer', 4, 6, 0, 'guard']],
  name: '아르바드',
  size: [5, 7], spots: [[12, 3], [12, 5], [11, 4], [12, 6], [13, 4], [12, 2]], choose: 'montuiywy nehiK amenmoseC sennefer thutyG dediM yamunedjeh intefH nebamunD tjaneni',
  win: 'arvadKing', bonus: 12,
  turns: [
    [1, [], A(null, '왕은 아르바드를 치고, 그 곡식과 좋은 나무를 모두 베었다. 때는 가을이라 과수원마다 열매가 가득했다.'), G('nebamunC')('성은 바다를 등지고 있습니다. 육지 쪽 문 하나로만 들어갈 수 있으니 정면이 두껍습니다.')],
    [4, [come('spear-2', 'spear-3')], X('arvadKing', '바다는 우리 편이다. 저 큰 나라가 배로 올 줄을 누가 알았겠느냐.')],
    [7, [weaken(0.86, 'arvadKing', 'portChief')], H(null, '이집트군은 메기도에서처럼 도시 둘레의 나무를 베었다. 짧은 포위만으로도 도시는 견디지 못했다.')],
    [9, [startle('canaan'), weaken(0.86, 'arvadKing')], A(null, '포도주는 짜 놓은 채 물처럼 흘렀고, 비탈밭의 곡식은 바닷가의 모래보다 많았다.')],
  ],
});

// 30년, 여섯 번째 원정. 오론테스강과 샛강 사이의 성
export const kadeshFirst = fight('강 사이의 카데시', 'kadesh', `
  ..f...rr......
  ....rrrccccr..
  ..rrr.cccccr..
  ..r...c...cr..
  .......c..c...
  ..r...c...cr..
  ..rrr.cccccr..
  f...rrrccccr..
  ..f...rr...rr.
  .........f....`, {
  theme: undefined,
  me: [['thutmose', 1, 4], ['amenemheb', 2, 4]],
  foe: [['kadeshKing', 8, 4, 6, 'guard'], ['kadeshNobleA', 5, 4, 4, 'guard'], ['kadeshNobleB', 6, 5, 3, 'guard'], ['spear', 4, 3, 0, 'advance'], ['spear', 4, 5, 0, 'advance'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 6, 0, 'guard'], ['infantry', 7, 3], ['infantry', 7, 5], ['archer', 7, 2, 0, 'guard'], ['chariot', 9, 5, 0, 'guard']],
  size: [5, 7], spots: [[1, 3], [1, 5], [0, 4], [0, 3], [0, 5], [1, 2]], choose: 'pekhsukher nehiK thutyG yamunedjeh amenmoseC sennefer nebamunD dediM montuiywy',
  win: 'kadeshKing',
  turns: [
    [1, [], A(null, '재위 30년. 왕은 카데시에 이르러 도시를 치고, 숲을 베고, 곡식을 거두었다. 연대기에 남은 말은 이것뿐이다.'), G('amenemheb')('두 강과 도랑이 성을 둘렀습니다. 마른 길은 서쪽 하나뿐입니다. 제가 먼저 가겠습니다.')],
    [4, [come('infantry-1', 'infantry-2')], X('kadeshKing', '메기도에서는 내가 졌다. 하지만 이 물을 건넌 군대는 아직 없다.')],
    [7, [weaken(0.86, 'kadeshNobleA', 'kadeshNobleB', 'spear-1', 'spear-2')], M('amenemheb', '나는 왕이 계신 곳을 떠나지 않았습니다. 귀족 둘을 산 채로 붙잡아, 두 땅의 주인 앞에 세웠습니다.')],
    [10, [startle('kadesh'), weaken(0.84, 'kadeshKing')], H(null, '봄비가 그칠 때 시작한 포위가 거둘 때까지 이어졌다. 시리아에서 가장 단단하던 성의 벽이 마침내 비었다.')],
  ],
});

// 30년 가을. 다시 돌아선 바닷가
export const simyra = fight('다시 돌아선 시미라', 'canaan', `
  ssssss.....f..
  sssss..ccc....
  ssss..cc.cc...
  ssss..c...c.f.
  sss.......c...
  ssss..c...c...
  rrrr..cc.cc..f
  ..rrr..ccc....
  .f..rr......f.
  ......r..f....`, {
  theme: undefined,
  me: [['thutmose', 12, 4], ['nebamunC', 4, 3]],
  foe: [['simyraChief', 8, 4, 5, 'guard'], ['arvadKing', 5, 4, 5, 'advance'], ['spear', 11, 3, 0, 'advance'], ['infantry', 11, 5, 0, 'advance'], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['infantry', 6, 5], ['spear', 7, 6], ['archer', 8, 1, 0, 'guard'], ['chariot', 11, 8]],
  name: '시미라',
  size: [5, 7], spots: [[13, 3], [13, 4], [13, 5], [4, 2], [5, 2], [12, 2]], choose: 'amenmoseC pekhsukher amenemheb sennefer nehiK thutyG montuiywy yamunedjeh nebamunD intefH',
  win: 'simyraChief arvadKing', bonus: 13,
  turns: [
    [1, [], H(null, '카데시의 포위가 길어지자 바닷가 도시들은 왕이 졌다고 생각했다. 지난해에 바친 것이 아까웠던 아르바드가 먼저 돌아섰다.'), G('nebamunC')('저는 배로 서쪽을 막겠습니다. 폐하께서는 카데시에서 오신 길로 동쪽을 치십시오.')],
    [4, [come('infantry-2', 'spear-2')], X('arvadKing', '카데시에서 못 돌아온다더니, 저 금빛 전차는 무엇이냐!')],
    [7, [weaken(0.84, 'arvadKing', 'simyraChief')], A(null, '왕은 시미라에 이르러 그 도시를 쳤고, 아르바드에 이르러서도 그렇게 하였다.')],
  ],
});

// 31년, 일곱 번째 원정. “짧은 시간에” 얻은 도시
export const ullaza = fight('짧은 시간에, 울라자', 'canaan', `
  ssssss..f.....
  sssss.......f.
  ssss..cccc....
  ssss..c..cc...
  ssss......c...
  sssss.c..cc..f
  ssss..cccc....
  sss.........f.
  sssss..f......
  sssssss.....f.`, {
  theme: undefined,
  me: [['thutmose', 5, 1], ['sennefer', 5, 7]],
  foe: [['tunipPrince', 11, 4, 6, 'guard'], ['ullazaChief', 8, 4, 4, 'guard'], ['infantry', 6, 4, 0, 'guard'], ['archer', 6, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['chariot', 11, 2, 0, 'advance'], ['chariot', 11, 6, 0, 'advance'], ['spear', 8, 1, 0, 'advance'], ['spear', 8, 7, 0, 'advance'], ['infantry', 9, 4]],
  names: { chariot: '튜니프 전차' }, name: '울라자',
  size: [5, 7], spots: [[6, 1], [4, 7], [5, 2], [5, 6], [4, 4], [5, 3]], choose: 'pekhsukher amenemheb nehiK amenmoseC intefH yamunedjeh thutyG montuiywy dediM nebamunD',
  win: 'tunipPrince ullazaChief', bonus: 10,
  turns: [
    [1, [], A(null, '재위 31년 첫여름 달 3일. 울라자의 도시에서 붙잡은 사람은 사백아흔 명. 왕은 이 도시를 “짧은 시간에” 얻었다.'), G('sennefer')('성 안의 우두머리보다 뒤에서 온 튜니프의 왕자가 문제입니다. 전차가 달리기 전에 묶어야 합니다.')],
    [4, [come('infantry-2')], X('tunipPrince', '아버지께서 카데시를 돕지 못한 것을 한탄하셨다. 이번에는 늦지 않는다!')],
    [6, [weaken(0.84, 'tunipPrince'), startle('canaan')], A(null, '튜니프의 적이 낳은 아들이 붙잡혔다. 말 스물여섯 마리와 전차 열세 대도 함께였다.')],
  ],
});
