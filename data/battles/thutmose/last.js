import { A, G, H, M, X, come, fight, startle, weaken } from './kit.js';

// 재위 38년부터 42년까지. 마지막 원정들

// 38년, 열세 번째 원정. 열다섯 해 만에 다시 찾은 누게스
export const nuges = fight('다시 찾은 누게스', 'canaan', `
  mm.f.....mm.mm
  m........f..mm
  ...f..cccc....
  ......c..c..f.
  .........c....
  f.....c..c....
  ......cccc...m
  .f..........mm
  ....f...f..mmm
  mm........mmmm`, {
  theme: undefined,
  me: [['thutmose', 1, 4], ['minmoseB', 2, 5]],
  foe: [['nugesChief', 8, 4, 6, 'guard'], ['yenoamChief', 10, 7, 4, 'advance'], ['spear', 5, 4, 0, 'advance'], ['infantry', 5, 2, 0, 'advance'], ['infantry', 5, 6, 0, 'advance'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['chariot', 11, 4], ['spear', 7, 4], ['archer', 9, 2, 0, 'guard']],
  name: '누게스',
  size: [5, 7], spots: [[1, 3], [1, 5], [2, 4], [2, 3], [3, 4], [3, 6]], choose: 'pekhsukher sennefer nehiK amenemheb thutyG yamunedjeh nebamunD montuiywy dediM intefH',
  win: 'nugesChief yenoamChief', bonus: 13,
  turns: [
    [1, [], A(null, '재위 38년, 열세 번째 원정. 왕은 누게스 땅의 도시들을 쳤다. 산 사람 쉰 명과 말, 전차 세 대를 얻었다.'), G('minmoseB')('첫 원정에서 얻은 그 도시입니다. 젊은 우두머리들은 아비들이 울타리 안에서 굶던 일을 잊은 모양입니다.')],
    [4, [come('spear-2', 'chariot-1')], X('nugesChief', '해마다 말과 구리를 실어 보냈다. 이제 보낼 것은 화살뿐이다!')],
    [7, [weaken(0.86, 'nugesChief', 'yenoamChief')], X(null, '산골짜기에서 내려오기로 한 원군은 이집트의 요새 앞에서 길이 막혔다.')],
    [9, [startle('canaan')], A(null, '누게스 땅의 사람들이 항복해 왔다. 항구마다 빵과 기름, 향과 포도주가 해마다처럼 쌓였다.')],
  ],
});

// 39년, 열네 번째 원정의 길목. 사막의 유목민
export const negeb = fight('네게브의 샤수', 'shasu', `
  mm....m....mmm
  m......f....mm
  ..f..........m
  .......mm.....
  ....f..mm..f..
  ..............
  .m.......f....
  mm...m.......m
  mmm..mm..f..mm
  mmmm......mmmm`, {
  me: [['thutmose', 2, 5], ['amenemheb', 3, 4]],
  foe: [['shasuChief', 11, 5, 6, 'guard'], ['shasuScout', 7, 1, 4, 'advance'], ['archer', 5, 2, 0, 'advance'], ['archer', 6, 7, 0, 'advance'], ['infantry', 6, 5, 0, 'advance'], ['infantry', 9, 2], ['spear', 9, 5], ['spear', 10, 4], ['infantry', 8, 8], ['archer', 10, 6]],
  size: [5, 7], spots: [[2, 4], [1, 5], [2, 6], [3, 5], [1, 4], [3, 6]], choose: 'intefH dediM nehiK pekhsukher montuiywy yamunedjeh minmoseB nebamunD thutyG tjaneni',
  win: 'shasuChief shasuScout', bonus: 12,
  turns: [
    [1, [], A(null, '재위 39년. 왕은 레테누로 가는 길에 먼저 샤수의 무리를 쳤다. 국경의 북동쪽을 자주 넘보던 사막의 유목민이다.'), G('amenemheb')('저들은 성이 없습니다. 바위 뒤에서 쏘고 달아납니다. 길잡이부터 잡아야 우두머리의 자리가 드러납니다.')],
    [3, [come('infantry-2', 'infantry-3')], X('shasuScout', '물이 어디 있는지 아는 것은 우리뿐이다. 더 따라오면 목이 마를 텐데.')],
    [6, [weaken(0.86, 'shasuChief', 'spear-1', 'spear-2')], M('amenemheb', '네게브의 땅에서 아시아인 셋을 산 채로 붙잡아 왔습니다.')],
    [9, [startle('shasu')], X('shasuChief', '사막은 비석을 기억하지 않는다. 우리는 봄에 다시 올 것이다.')],
  ],
});

// 42년, 열일곱 번째이자 마지막 원정. 바닷길의 에르카투
export const erkatu = fight('바닷길의 에르카투', 'canaan', `
  ssss...f......
  sssss.....f...
  ssss..........
  sss....cccc...
  ssss...c..c.f.
  sss.......c...
  ssss...c..c...
  sssss..cccc...
  ssss........f.
  sss..f........`, {
  theme: undefined,
  me: [['thutmose', 4, 2], ['nebamunC', 3, 5]],
  foe: [['erkatuChief', 9, 5, 6, 'guard'], ['fenkhuChief', 11, 2, 4, 'advance'], ['infantry', 6, 5, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['spear', 6, 2, 0, 'advance'], ['spear', 6, 8, 0, 'advance'], ['infantry', 8, 5], ['chariot', 12, 5], ['archer', 9, 3, 0, 'guard']],
  name: '에르카투',
  size: [5, 7], spots: [[4, 4], [4, 5], [4, 6], [5, 2], [5, 5], [4, 8]], choose: 'amenemheb pekhsukher sennefer minmoseB nehiK yamunedjeh thutyG amenmoseC nebamunD montuiywy',
  win: 'erkatuChief fenkhuChief', bonus: 13,
  turns: [
    [1, [], A(null, '재위 42년. 왕은 바닷가 길 위에 있었다. 에르카투의 도시와 그 둘레의 도시들을 치기 위해서였다.'), G('nebamunC')('이 뱃길을 몇 번이나 왔는지 저도 세다 말았습니다. 폐하, 이번에도 바다는 잔잔합니다.')],
    [4, [come('infantry-2', 'chariot-1')], X('erkatuChief', '늙은 왕이 직접 왔다고? 카데시의 말로는 이제 침상에서 일어나지 못한다더니.')],
    [7, [weaken(0.86, 'erkatuChief', 'fenkhuChief')], H(null, '왕은 이번에는 남쪽에서 다가가지 않았다. 북쪽의 도시들을 먼저 떼어 내어 카데시를 홀로 남기려 했다.')],
    [9, [startle('canaan')], A(null, '이 도시는 그 둘레의 땅과 함께 무너졌다.')],
  ],
});

// 42년. 추수철까지 이어진 싸움
export const tunip = fight('튜니프의 왕', 'canaan', `
  ...f......f...
  ......cccccc..
  .f....c....c..
  ......c.cc.c..
  ........c..c.f
  ...........c..
  ......c.cc.c..
  .f....c....c..
  ......cccccc..
  ...f.......f..`, {
  me: [['thutmose', 1, 5], ['pekhsukher', 2, 4]],
  foe: [['tunipKing', 10, 5, 6, 'guard'], ['tunipPrince', 7, 5, 5, 'guard'], ['chariot', 5, 3, 0, 'advance'], ['chariot', 5, 7, 0, 'advance'], ['infantry', 6, 4, 0, 'guard'], ['infantry', 6, 6], ['spear', 8, 4], ['spear', 8, 6], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['infantry', 9, 4]],
  name: '튜니프',
  size: [5, 7], spots: [[2, 5], [2, 6], [1, 4], [1, 6], [3, 4], [3, 6]], choose: 'amenemheb nehiK thutyG minmoseB yamunedjeh sennefer nebamunD intefH dediM amenmoseC',
  win: 'tunipKing tunipPrince', bonus: 14,
  turns: [
    [1, [], A(null, '왕은 튜니프에 이르러 그 도시를 치고, 곡식을 거두고, 숲을 베었다.'), G('pekhsukher')('성벽이 두 겹입니다. 안쪽 뜰에 왕자의 전차가 있습니다. 문에서 끌어내어 하나씩 치시지요.')],
    [4, [come('infantry-2', 'spear-1')], X('tunipPrince', '열한 해 전 테베로 끌려가 글을 배웠소. 당신들의 글로 당신들의 패배를 적어 주겠소.')],
    [7, [weaken(0.86, 'tunipPrince', 'infantry-1', 'infantry-2')], X('tunipKing', '너는 돌아왔구나, 아들아. 그것이면 나는 되었다.')],
    [10, [startle('canaan'), weaken(0.84, 'tunipKing')], H(null, '여러 세대 뒤 튜니프 사람들은 이집트에 편지를 보냈다. “예전에 누가 멘케페르레에게 빼앗기지 않고 튜니프를 빼앗을 수 있었습니까?”')],
  ],
});

// 42년. 전차 앞에 풀어놓은 암말
export const mareOfKadesh = fight('암말 한 마리', 'kadesh', `
  ..f........rr.
  .........f..rr
  f.............
  ....f.....cccc
  ..........c...
  ..........c...
  ..............
  ..........c...
  ...f......cccc
  .........f....
  .f.......rr...`, {
  theme: undefined,
  me: [['thutmose', 1, 5], ['amenemheb', 2, 6]],
  foe: [['kadeshKing', 9, 6, 6, 'guard'], ['naharinChief', 8, 2, 4, 'advance'], ['chariot', 7, 5, 0, 'advance'], ['chariot', 7, 7, 0, 'advance'], ['chariot', 8, 4], ['spear', 7, 3, 0, 'advance'], ['spear', 7, 6], ['infantry', 8, 8], ['archer', 10, 5, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['infantry', 9, 3]],
  size: [6, 8], spots: [[1, 4], [2, 5], [1, 6], [2, 7], [1, 7], [2, 4], [3, 5]], choose: 'pekhsukher nehiK thutyG yamunedjeh minmoseB sennefer intefH nebamunD amenmoseC dediM',
  win: 'kadeshKing', bonus: 13,
  turns: [
    [1, [], M(null, '카데시의 왕이 암말 한 마리를 군대 앞에 풀어놓았다. 이집트 전차의 수말들이 고삐를 물고 날뛰기 시작했다.'), G('amenemheb')('말들이 저것을 따라가면 줄이 끊깁니다. 제가 내려서 뒤쫓겠습니다. 자리를 지켜 주십시오!')],
    [3, [come('spear-2', 'chariot-3', 'infantry-2')], M('amenemheb', '나는 칼을 들고 전차에서 뛰어내려 발로 뒤쫓았습니다. 그 배를 가르고, 꼬리를 잘라 왕 앞에 놓았습니다.'), X('thutmose', '스무 해 싸움에 별것을 다 받는구나. 잘했다. 줄을 바로 세워라!')],
    [6, [weaken(0.86, 'naharinChief', 'chariot-1', 'chariot-2')], X('kadeshKing', '메기도에서 여기까지 스무 해다. 너도 나도 많이 늙었구나.')],
    [9, [startle('kadesh'), weaken(0.84, 'kadeshKing')], H(null, '꾀가 어그러지자 카데시의 군사는 성벽 안으로 물러났다. 포위의 줄이 천천히 조여들었다.')],
  ],
});

// 42년. 새로 쌓은 성벽의 첫 구멍
export const wallOfKadesh = fight('카데시가 새로 쌓은 벽', 'kadesh', `
  rr....f.....rr
  .rrr......rrr.
  ...ccccccccc..
  ...c...c...c..
  .......c...c..
  ...c.......c..
  ...c...c...c..
  ...ccccccccc..
  .............f
  f....f........
  ..............`, {
  theme: undefined,
  me: [['thutmose', 1, 9], ['amenemheb', 2, 8]],
  foe: [['kadeshKing', 10, 4, 7, 'guard'], ['kadeshGate', 3, 4, 5, 'guard'], ['naharinChief', 7, 5, 4, 'guard'], ['spear', 4, 4], ['infantry', 4, 6], ['infantry', 6, 4], ['archer', 4, 7, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['spear', 8, 4, 0, 'guard'], ['chariot', 12, 9, 0, 'advance'], ['infantry', 8, 9, 0, 'advance']],
  size: [6, 8], spots: [[1, 5], [1, 7], [2, 9], [3, 9], [1, 8], [2, 6], [4, 9]], choose: 'pekhsukher nehiK thutyG yamunedjeh minmoseB sennefer nebamunD nebamunC amenmoseC dediM montuiywy',
  win: 'kadeshKing',
  turns: [
    [1, [], M(null, '왕은 군대의 모든 용감한 자를 뽑아, 카데시가 새로 쌓은 벽을 처음으로 뚫게 하였다.'), G('amenemheb')('제가 맨 앞에 서겠습니다. 문을 연 다음에 들어오십시오. 이 벽 뒤에 스무 해가 있습니다.')],
    [4, [come('infantry-2', 'spear-1')], X('kadeshGate', '막아라! 이 문이 열리면 북쪽 땅에 남는 문이 없다!')],
    [7, [weaken(0.86, 'kadeshGate', 'naharinChief')], M('amenemheb', '벽을 뚫은 것은 나였습니다. 모든 용감한 자 가운데 첫 번째였고, 나보다 앞선 사람은 없었습니다.')],
    [10, [startle('kadesh'), weaken(0.82, 'kadeshKing')], A(null, '카데시 안에는 나하린에서 온 원군과 그 말들이 있었다. 그들도 모두 붙잡혔다.')],
  ],
});
