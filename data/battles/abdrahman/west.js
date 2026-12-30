import { D, EARLY, G, LANDING, LATER, MIDDLE, Q, X, come, fight, startle, weaken } from './kit.js';

// 756~774년 무렵. 코르도바 앞 강가에서 벰베사르강까지

// 756년 5월 14일. 코르도바 앞의 알마사라(무사라)
export const musara = fight('희생제의 아침', 'fihr', `
  .f.........ccc
  ..........cc..
  ...f......c...
  ..............
  .....f....cc..
  ...........ccc
  ..f...........
  .........f....
  ..............
  ...f..........
  ..............
  rrrr..rr..rrrr`, {
  region: 'mediterranean',
  me: [['abdrahman', 6, 10], ['ubaydDK', 5, 10], ['sabbahDK', 7, 10]],
  foe: [['yusufFihrDK', 6, 1, 0, 'hold'], ['jawshanDK', 7, 4], ['ubaydQaysDK', 2, 4], ['cavalry', 1, 5], ['cavalry', 3, 5], ['infantry', 6, 4], ['spear', 5, 3, 0, 'guard'], ['spear', 7, 2, 0, 'guard'], ['archer', 5, 1, 0, 'guard']],
  size: [5, 6], spots: [[4, 10], [8, 10], [5, 11], [8, 11], [9, 10]], choose: LANDING,
  win: 'jawshanDK ubaydQaysDK yusufFihrDK',
  turns: [
    [1, [], Q(null, '금요일이자 희생제의 날이었다. 새벽에 유수프가 본 것은 화해하러 온 손님이 아니라 줄을 맞춘 군대였다.'), X('sabbahDK', '우리 젊은 주인이 좋은 말을 타셨군. 여차하면 저 말로 혼자 달아나지 않겠소?'), Q('abdrahman', '이 말은 날뛰어서 활을 겨눌 수가 없네. 자네 노새를 주게. 우리 편이 등을 돌리더라도 모두가 알아볼 짐승을 타고 싶네.')],
    [3, [come('cavalry-1', 'cavalry-2')], Q(null, '그 노새는 본디 잿빛이었는데 늙어서 하얗게 되어 있었다. 아부 사바흐는 부끄러워했고, 예멘 사람들의 걱정은 사라졌다.'), G('이 녀석은 달아나라고 빌어도 안 달아나겠군. 자, 가자.')],
    [6, [weaken(0.84, 'yusufFihrDK', 'jawshanDK')], Q(null, '하비브의 기병이 오른쪽 날개와 가운데를 밀어냈다. 왼쪽의 우바이드만이 카이스 사람들과 함께 해가 높이 뜰 때까지 버텼다.')],
  ],
});

// 761년 무렵. 히샴 이븐 우르와의 톨레도
export const toledo = fight('강이 감싼 톨레도', 'fihr', `
  sssssssssssss
  ss.ccccccc.ss
  s..c.....c..s
  s..c.....c..s
  s..c.....c..s
  s..ccc.ccc..s
  ss.........ss
  .............
  ..f.......f..
  .............
  ....f...f....
  .............`, {
  region: 'mediterranean',
  name: '톨레도',
  me: [['abdrahman', 6, 10], ['ubaydDK', 5, 10]],
  foe: [['ibnUrwaDK', 6, 2, 2, 'hold'], ['haywaDK', 6, 6, 1], ['spear', 6, 5, 0, 'guard'], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 5, 3], ['infantry', 7, 3], ['cavalry', 2, 7], ['cavalry', 10, 7], ['infantry', 8, 7]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: EARLY,
  win: 'haywaDK ibnUrwaDK',
  turns: [
    [1, [], Q(null, '유수프의 친척 히샴 이븐 우르와가 톨레도에서 일어났다. 하이와와 알우마리가 함께했다. 아미르가 직접 가서 도시를 에워쌌다.'), X('ubaydDK', '강이 세 쪽을 막아 줍니다. 저쪽한테 말입니다. 우리한테는 한 쪽만 남겨 줬고요.'), G('그럼 찾느라 헤맬 일은 없겠군. 문이 하나니까.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('haywaDK', '유수프 어른을 죽인 자가 이제 그 고향 문까지 두드리느냐!')],
    [7, [weaken(0.84, 'ibnUrwaDK', 'haywaDK')], X('ibnUrwaDK', '빵 가게 앞에 줄이 어디까지라고? …세지 마라. 세면 다들 알게 된다.')],
  ],
});

// 762년 무렵. 이듬해에 다시 간 톨레도
export const toledo2 = fight('다시 닫힌 문', 'fihr', `
  ssss.....ssss
  ss.ccccccc.ss
  s..c.....c..s
  s..c.....c..s
  s..cc.cccc..s
  s...........s
  ss.........ss
  ....f...f....
  .............
  ..f.......f..
  .............
  .............`, {
  region: 'mediterranean',
  name: '톨레도',
  me: [['abdrahman', 6, 10], ['badrDK', 5, 10]],
  foe: [['ibnUrwaDK', 6, 2, 2, 'hold'], ['umariDK', 5, 5, 1], ['spear', 5, 4, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['infantry', 6, 3], ['infantry', 7, 5], ['cavalry', 1, 5], ['cavalry', 11, 5], ['spear', 6, 5]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: EARLY.replace('badrDK', 'ubaydDK'),
  win: 'umariDK ibnUrwaDK',
  turns: [
    [1, [], Q(null, '이듬해 아미르가 다시 톨레도를 에워쌌다. 도시를 치면서 히샴에게 약속대로 따르라고 했으나 히샴은 듣지 않았다.'), X('badrDK', '작년에 판 도랑이 그대로 있습니다. 올챙이까지 삽니다.'), G('그 아이는 어디 있나. …뒤에 두게. 성벽이 안 보이는 데에.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-2')], X('umariDK', '우리 집안도 둘째 칼리프의 피를 이었다. 네 할아버지가 칼리프였던 건 나도 안다. 그게 어쨌단 말이냐!')],
    [7, [weaken(0.84, 'ibnUrwaDK', 'umariDK')], X('ibnUrwaDK', '아들이 저 밖에 있다. 그걸 모르고 문을 닫은 줄 아느냐.')],
  ],
});

// 763년. 카르모나에서 문을 열고 나간 싸움
export const carmona = fight('칼집을 태운 불', 'abbasid', `
  .f.........f..
  ..............
  ....f....f....
  ..............
  ..............
  .f..........f.
  ..............
  ...ccc..ccc...
  ...c......c...
  ...c......c...
  ...c......c...
  ...cccccccc...`, {
  region: 'mediterranean',
  name: '아바스 편',
  me: [['abdrahman', 6, 8], ['badrDK', 7, 8]],
  foe: [['alaDK', 6, 1, 2, 'hold'], ['wasitDK', 4, 3, 1], ['cavalry', 1, 4], ['cavalry', 12, 4], ['infantry', 5, 4], ['infantry', 8, 4], ['spear', 6, 3, 0, 'guard'], ['spear', 8, 2, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 9, 3], ['infantry', 10, 5]],
  size: [4, 6], spots: [[5, 8], [8, 8], [6, 9], [7, 9], [5, 9]], choose: MIDDLE,
  win: 'wasitDK alaDK',
  turns: [
    [1, [], D(null, '『아흐바르』는 아미르가 카르모나로 먼저 가서 새벽에 기병으로 쳤다고 했다. 옮긴이가 함께 실은 이븐 이다리는 성에 갇혔던 아미르가 칠백 명과 칼집을 태우고 나왔다고 적었다. 이 전투는 이븐 이다리의 말을 따랐다.'), X('badrDK', '칼집이 없으니 허리가 허전합니다. 돌아와서 앉을 때 조심하셔야겠습니다.'), G('앉을 일부터 만들고 걱정하세. 문을 열게.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('wasitDK', '칠백 명이다! 겨우 칠백 명이야! 왜 물러나는 거냐!')],
    [7, [startle('abbasid'), weaken(0.84, 'alaDK', 'wasitDK')], X('alaDK', '칼리프께서 상자에 봉해 주신 깃발이다. 접지 마라. 접는 법은 배운 적이 없다.')],
  ],
});

// 766년 무렵. 칼라아트 라우와크, 오늘날의 알칼라 데 과다이라로 짐작하는 성
export const raqwaq = fight('깨어 보니 깃발', 'yaman', `
  m...f....f..m
  m.cccccccc..m
  ..c......c...
  ..c......c...
  ..ccc.cccc...
  .............
  .m.........m.
  .............
  rrr..rrr..rrr
  .............
  ..f.......f..
  .............`, {
  region: 'mediterranean',
  name: '니에블라',
  me: [['abdrahman', 6, 10], ['marwaniDK', 5, 10]],
  foe: [['matariDK', 6, 5, 2], ['salimDK', 5, 3, 1, 'hold'], ['spear', 5, 4, 0, 'guard'], ['archer', 3, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['infantry', 4, 5], ['infantry', 8, 5], ['cavalry', 1, 5], ['cavalry', 11, 5], ['spear', 6, 2]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [7, 11]], choose: MIDDLE.replace('marwaniDK', 'badrDK'),
  win: 'matariDK salimDK',
  turns: [
    [1, [], Q(null, '알마타리가 칼라아트 라우와크에 들어앉았다. 소식을 들은 아미르가 곧바로 길을 잡아 그를 에워쌌다.'), X('marwaniDK', '술김에 깃발을 달았답니다. 아침에 떼려다가 말았고요.'), G('아침에 안 뗀 것이 문제지. 술은 죄가 없네.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('matariDK', '한 번 마음먹은 일에서 물러날 사람이 아니다! …마음은 밤에 먹었지만!')],
    [6, [weaken(0.84, 'matariDK', 'salimDK')], X('salimDK', '대장이 나갔다. 말리지 못했어. 자네들은 말려 봤나?')],
  ],
});

// 774년 무렵. 코르도바 서쪽의 벰베사르강
export const bembezar = fight('벰베사르강의 말', 'yaman', `
  ..f......f....
  ..............
  .cc.cc..cc.cc.
  ..............
  ....f.....f...
  ..............
  rrr..rrr..rrrr
  rrr..rrr..rrrr
  ..............
  .f..........f.
  ..............
  ..............`, {
  region: 'mediterranean',
  name: '세비야',
  me: [['abdrahman', 6, 10], ['marwaniDK', 5, 10], ['shajraDK', 7, 10]],
  foe: [['hayatDK', 6, 0, 2, 'hold'], ['ghafirDK', 7, 3, 1], ['spear', 3, 3, 0, 'guard'], ['spear', 10, 3, 0, 'guard'], ['archer', 5, 1, 0, 'guard'], ['archer', 8, 1, 0, 'guard'], ['infantry', 4, 5], ['infantry', 9, 5], ['cavalry', 1, 5, 0, undefined, '서쪽의 베르베르 기병'], ['cavalry', 12, 5, 0, undefined, '서쪽의 베르베르 기병'], ['horsearcher', 11, 4, 0, undefined, '서쪽의 베르베르 기병']],
  size: [5, 6], spots: [[4, 10], [8, 10], [5, 11], [7, 11], [9, 10]], choose: LATER,
  win: 'ghafirDK hayatDK',
  turns: [
    [1, [], Q(null, '하야트 이븐 물라미스와 압둘 가피르가 세비야 사람들을 이끌고 이 강가에 울타리를 쳤다. 아미르는 여러 날 그들과 싸웠다.'), X('shajraDK', '저쪽 울타리에서 온 사람이 살려만 주시면 자리를 비우겠다고 합니다. 제가 어떤 말을 돌려보낼까요?'), G('창을 거두면 길이 열린다고 전해라. 우리 기병부터 저쪽에서 보이는 곳으로 빼고.')],
    [4, [weaken(0.72, 'cavalry-1', 'cavalry-2', 'horsearcher-1')], X(null, '한창 싸우는 중에 서쪽의 베르베르 사람들이 약속대로 말머리를 돌렸다. 빌려 준 말도 함께 갔다.'), X('ghafirDK', '저놈들이 내 말을! 내 말을 타고 가지 않느냐!')],
    [7, [weaken(0.84, 'hayatDK', 'ghafirDK')], X('hayatDK', '아부 사바흐의 피값을 받으러 왔다. 받기 전에는 이 강을 안 떠난다.')],
  ],
});
