import { G, NORTH, P, X, come, fight, startle, weaken } from './kit.js';
// 1253~1261년. 젊은 오타카르와의 싸움, 그리고 다시 비딘
export const olmutz = fight('추수할 사람이 없는 들', 'premysl', `
  c...c.....c...c
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  ff...........ff
  ...............
  .d...........d.
  ...............
  ...............
  f.............f`, {
  name: '모라비아',
  me: [['bela', 7, 8], ['istvanBE', 5, 7]],
  foe: [['moravBE', 10, 4, 2], ['olmBE', 7, 1, 1, 'guard'], ['cavalry', 4, 4], ['cavalry', 12, 5], ['infantry', 6, 3], ['spear', 8, 3], ['archer', 3, 1], ['archer', 11, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [9, 7], [6, 9], [7, 9], [8, 9]], choose: NORTH,
  win: 'moravBE olmBE',
  turns: [
    [1, [], P(null, '1253년 6월, 벨러는 열네 살 아들 이슈트반과 함께 모라비아로 들어가 올로모우츠를 에워쌌다. 오스트리아를 차지한 젊은 오타카르와의 싸움이었다. 앞서 들어간 쿠만 기병이 마을을 불태웠다.'), X('istvanBE', '아버지, 저도 칼이 있습니다!'), G('그래. 오늘은 칼집에 있는 칼로 하자.')],
    [3, [come('moravBE', 'cavalry-1', 'cavalry-2')], X('moravBE', '밀이 다 익었는데 너희가 밟고 있잖아! 내년에 뭘 먹으라고!')],
    [5, [startle('premysl'), weaken(0.84, 'moravBE', 'olmBE')], P(null, '도시는 떨어지지 않았다. 많은 교회가 털리고 사람들이 끌려갔다. 교황의 사절 벨라스코가 와서 싸움을 말렸고, 8월 초에 군대가 돌아섰다.'), G('…밀밭을 본다. 어디서 많이 본 들판이군. 우리 집이 이랬지.')],
  ],
});
export const morva = fight('강 건너에서 본 것', 'premysl', `
  f.............f
  ...............
  ...............
  ...............
  wwww.wwwww.wwww
  wwww.wwwww.wwww
  ...............
  ...............
  .f...........f.
  ..c.........c..
  f.............f`, {
  me: [['bela', 7, 9], ['istvanBE', 6, 6]],
  foe: [['ottoBE', 7, 0, 3], ['ironBE', 5, 2, 3], ['cavalry', 4, 3], ['cavalry', 10, 3], ['cavalry', 9, 1], ['cavalry', 3, 1], ['spear', 6, 2], ['infantry', 8, 2], ['archer', 11, 2]],
  size: [6, 8], spots: [[4, 6], [5, 6], [8, 6], [9, 6], [10, 6], [5, 7], [7, 7], [9, 7], [6, 8]], choose: NORTH,
  names: { cavalry: '쇠옷 입은 기병' },
  win: { hold: 7 },
  turns: [
    [1, [], P(null, '1260년 7월 12일, 모라바강. 두 군대는 강을 사이에 두고 오래 마주 섰다. 오타카르가 물러나 자리를 내주자, 이슈트반이 쿠만 기병과 함께 먼저 강을 건넜다. 늙은 왕은 동쪽 둑에 남았다.'), X('istvanBE', '아버지, 저쪽이 물러납니다! 건너겠습니다!'), G('…달아나면서 뒤를 보고 있지 않더냐? 이슈트반! 이슈트반!')],
    [3, [come('cavalry-1', 'cavalry-2', 'ironBE')], P(null, '온몸에 쇠를 두른 체코 기병이 성가를 부르며 밀고 나왔다.'), X('ironBE', '노래를 끝까지 부르고 친다! 1절만 하고 치지 마라!')],
    [5, [come('ottoBE', 'cavalry-3', 'cavalry-4')], P(null, '헝가리군이 무너져 강으로 밀려났다. 만 사천 명이 빠져 죽었다는 말은 부풀린 것이다. 아들의 소식은 한동안 끊겼고, 왕은 포조니로 달아났다.'), G('천막은 버려라. 짐도 버려라. 건너오는 사람부터 잡아 줘라. 한 명이라도 더!')],
  ],
});
export const vidin = fight('서른세 해 만의 성', 'asenid', `
  d....c...c....d
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  f.............f
  ...............
  ...............
  .f...........f.
  ...............
  ...............`, {
  build: 'classic',
  me: [['bela', 7, 9], ['istvanBE', 7, 7], ['bendeBE', 5, 7]],
  foe: [['vidbgBE', 7, 4, 2], ['vidgBE', 7, 1, 1, 'guard'], ['cavalry', 3, 4], ['cavalry', 11, 4], ['horsearcher', 12, 6], ['spear', 6, 3], ['infantry', 8, 3], ['archer', 9, 1]],
  size: [5, 7], spots: [[6, 7], [8, 7], [9, 7], [5, 8], [6, 8], [8, 8], [9, 8], [7, 8]], choose: 'mersBE rolandBE ernyeBE rastislavBE lorincBE kumanBE balazsBE martonBE agnesBE simonBE boatBE',
  win: 'vidbgBE vidgBE',
  turns: [
    [1, [], P(null, '1261년, 왕은 아들과 함께 다시 비딘 아래에 섰다. 새 황제 콘스탄틴의 군대가 기다리고 있었다. 젊은 날 끝내 열지 못한 그 성이었다.'), X('istvanBE', '아버지, 여기 와 보신 적 있습니까?'), G('네 나이쯤에. 그때 저 문은 지금보다 컸는데.')],
    [3, [come('cavalry-1', 'cavalry-2', 'vidbgBE')], P(null, '벤데덱과 미클로시, 메르셰의 형제가 불가리아 군대를 무찌르는 데 앞장섰다.'), X('bendeBE', '형제가 많으면 좋습니다! 하나가 못 본 화살을 다른 하나가 봅니다!')],
    [5, [startle('asenid'), weaken(0.84, 'vidbgBE', 'vidgBE')], P(null, '불가리아군이 물러났다. 이슈트반은 더 멀리 이스크르강까지 나아갔고, 왕은 뒤에 남아 걱정했다. 아들이 무사하다는 소식을 들고 온 사람에게 땅을 내렸다.'), G('멀리 가도 좋다. 소식만 자주 보내라.')],
  ],
});
