import { G, J, K, KIN, L, W, X, YOUNG, come, fight, startle, weaken } from './kit.js';

// 1090년 무렵, 와모한의 성. 스물셋의 아골타가 투구도 쓰지 않고 성을 돌았다.
export const womuhanWall = fight('투구 없는 스물셋', 'jurchen', `
  mm..cccc..mm
  m...c..c...m
  ....c..c....
  ....cc.c....
  ............
  .f........f.
  ............
  .....f......
  ............
  mm........mm`, {
  name: '와모한군', build: 'stockade', me: [['aguda', 5, 7], ['huolahu', 7, 7]],
  foe: [['womuhan', 5, 1, 1, 'guard'], ['taiyu', 6, 4, 1], ['cavalry', 4, 4], ['cavalry', 8, 4], ['spear', 6, 3], ['infantry', 5, 5], ['archer', 6, 1, 0, 'hold'], ['archer', 5, 2, 0, 'hold']],
  size: [4, 5], spots: [[4, 8], [6, 8], [5, 8], [7, 8]], choose: YOUNG,
  win: 'womuhan taiyu',
  turns: [
    [1, [], J(null, '와모한이 화해를 청해 놓고 다시 쳐들어오므로 그 성을 에워쌌다. 태조는 스물세 살이었다. 짧은 갑옷만 입고 투구도 쓰지 않고, 말에도 갑옷을 입히지 않은 채 성을 돌며 군사들에게 명을 전했다.'), G('성안에서 나를 보고 있다. 잘 보라지. 투구를 쓰면 얼굴이 안 보이니까.')],
    [3, [come('cavalry-1', 'cavalry-2')], J(null, '성안의 장사 태욕이 날랜 말을 타고 창을 들고 달려 나와 태조를 찔렀다. 태조가 미처 대비하지 못했는데, 외삼촌 활랍호가 사이로 달려들어 태욕을 쳤다. 창이 부러졌다.'), X('huolahu', '조카님, 투구를 쓰십시오! 제 누이에게 뭐라고 말하란 말입니까!')],
    [7, [weaken(0.86, 'womuhan')], K('오춘')(null, '와모한은 당해 낼 수 없음을 알고 달아났다. 마침내 그 성을 빼앗고, 얻은 것을 공에 따라 나누어 주었다.')],
  ],
});

// 같은 무렵. 아버지 몰래 나갔다가 길을 잃고, 사람 키만 한 언덕을 말로 뛰어넘었다.
export const cliffLeap = fight('아버지께는 비밀로', 'jurchen', `
  mmm...mmmmmm
  mmm...mmm.mm
  mm..f..m...m
  mm.........m
  m..mm..mm..m
  m..mm..mm...
  ......f.....
  ..f.........
  ...........f
  mm........mm`, {
  name: '뒤쫓는 부족', theme: 'night', me: [['aguda', 6, 7], ['shahudai', 4, 7]],
  foe: [['pursuerChief', 10, 8, 1], ['cavalry', 9, 6], ['cavalry', 11, 7], ['horsearcher', 11, 6], ['cavalry', 2, 5, 0, 'guard'], ['spear', 5, 4, 0, 'guard'], ['spear', 6, 4, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['infantry', 3, 2, 0, 'guard']],
  size: [4, 5], spots: [[5, 7], [5, 8], [4, 8], [6, 8]], choose: YOUNG,
  win: { reach: [[3, 0], [4, 0], [5, 0]], to: '높은 언덕 너머' }, bonus: 12,
  turns: [
    [1, [], J(null, '태조는 일찍이 사홀대와 함께 진영을 나가 적을 치고 물건을 빼앗으면서, 세조에게는 알리지 않았다.'), X('shahudai', '돌아가면 형님이 먼저 말씀드리십시오. 저는 잠결에 끌려 나왔다고 하겠습니다.')],
    [3, [come('cavalry-3', 'infantry-1')], J(null, '돌아오려는데 적이 많은 군사로 뒤쫓았다. 좁은 골목으로 홀로 가다가 길을 잃었고, 쫓는 자들은 더욱 급해졌다.')],
    [6, [come('spear-1', 'spear-2', 'archer-1')], J(null, '사람 키와 같은 높은 언덕이 앞을 막았는데, 말이 한 번에 뛰어넘었다. 쫓던 자들이 그제야 돌아갔다.'), G('막힌 길이 아니다. 아직 아무도 뛰지 않은 길이다. 모두 내 뒤를 보고 달려라!')],
  ],
});

// 1093년 무렵, 직옥개수의 늪. 형의 군대와 함께 마산을 뒤쫓았다.
export const reedMarsh = fight('갈대밭의 마산', 'jurchen', `
  ..f.....rrrr
  .......rrrff
  ......rrffff
  ..f....rfff.
  .......rr...
  ........r...
  f...........
  ......f.....
  ............
  ..f......f..`, {
  name: '마산의 무리', me: [['aguda', 4, 7], ['huandu', 6, 8]],
  foe: [['machan', 9, 2, 2, 'guard'], ['horsearcher', 6, 3], ['horsearcher', 5, 2], ['cavalry', 7, 5], ['cavalry', 4, 3], ['spear', 6, 1], ['archer', 9, 4], ['archer', 10, 3], ['infantry', 10, 2, 0, 'guard']],
  size: [4, 6], spots: [[3, 7], [5, 8], [4, 8], [5, 7], [3, 8]], choose: YOUNG,
  win: 'machan',
  turns: [
    [1, [], J(null, '세조가 납배를 사로잡은 뒤에도 그 아우 마산은 직옥개수에 버티고 있었다. 숙종이 태조에게 먼저 마산의 식구들을 잡게 하고, 형 오아속은 직옥개수를 에워쌌다.'), W(null, '솥과 냄비까지 남김없이 얻었다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], K('마산')(null, '마산은 갑옷을 길에 버리고 달아났다. 큰 늪에 이르자 진창이라 말을 버리고 갈대밭으로 들어갔다. 태조도 말을 버리고 뒤쫓았다.'), X('machan', '형님도 늪에 빠지고 나도 늪에 빠졌구나. 그래도 활은 젖지 않았다!')],
    [7, [weaken(0.84, 'machan')], K('마산')(null, '환도가 활로 마산의 머리를 맞혔다. 알아보는 이가 없었는데, 이가 빠진 것을 보고서야 “참말 마산이다.” 했다. 마산이 눈을 부릅떴다. “너희 일은 이제 다 되었구나.”')],
  ],
});

// 1093년, 솔수의 물가를 따라 밤에 나아갔다.
export const shuaiRiver = fight('솔수의 밤길', 'jurchen', `
  mm.f....f.mm
  m..ffffff..m
  ...f....f...
  ...f....f...
  ...ff..ff...
  ............
  rrrrr..rrrrr
  ............
  ..f......f..
  mm........mm`, {
  name: '니방고부', build: 'stockade', theme: 'night', me: [['aguda', 5, 8], ['shahudai', 7, 8]],
  foe: [['bahei', 5, 2, 1, 'guard'], ['bolikai', 7, 3, 1, 'guard'], ['infantry', 5, 5], ['spear', 6, 5], ['cavalry', 2, 4], ['cavalry', 9, 4], ['archer', 4, 7, -1], ['horsearcher', 9, 7, -1], ['archer', 5, 3, 0, 'hold']],
  size: [4, 6], spots: [[4, 8], [6, 8], [5, 9], [6, 9], [7, 9]], choose: YOUNG,
  win: 'bahei bolikai', bonus: 12,
  turns: [
    [1, [startle('jurchen')], J(null, '작은 군대로 니방고부의 발흑과 파립개를 쳤다. 달도아를 길잡이로 삼아 솔수를 따라 밤에 나아가 덮쳤다.'), G('물소리를 따라가라. 물은 밤에도 길을 안다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('bahei', '개도 짖지 않았는데! 저 아이가 물 위를 걸어왔느냐?')],
    [7, [weaken(0.86, 'bahei', 'bolikai')], W(null, '이때부터 도적들이 모두 잠잠해졌다.')],
  ],
});

// 1096년 겨울, 큰 눈. 당괄부의 발갈을 죽인 발특을 뒤쫓았다.
export const redOmen = fight('붉은 기운과 큰 눈', 'jurchen', `
  mmmm..fmmmmm
  mm......mmmm
  m..f......mm
  ...........m
  .....rr.....
  ....rrrr..f.
  .....rr.....
  .f..........
  ............
  mm...f....mm`, {
  name: '온도부', theme: 'snow', me: [['aguda', 5, 8], ['huandu', 7, 8]],
  foe: [['bate', 8, 2, 2], ['cavalry', 6, 2], ['cavalry', 9, 3], ['cavalry', 3, 3], ['horsearcher', 5, 1], ['horsearcher', 10, 4], ['spear', 7, 3], ['infantry', 4, 3], ['archer', 7, 1]],
  size: [5, 6], spots: [[4, 8], [6, 8], [5, 9], [6, 9], [3, 8]], choose: YOUNG,
  win: 'bate',
  turns: [
    [1, [], J(null, '온도부의 발특이 당괄부의 발갈을 죽였다. 목종이 태조에게 치게 하니 태조가 들어가 말했다. “어젯밤 붉은 기운을 보았으니 이번에 반드시 이길 것입니다.” 이해에 큰 눈이 와서 몹시 추웠다.'), G('눈이 깊으면 발자국도 깊다. 저자는 제 길을 우리에게 그려 주고 있다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'archer-1')], X('bate', '이 눈 속을 여기까지 따라왔단 말이냐! 말도 얼어 죽을 추위에!')],
    [7, [weaken(0.86, 'bate')], J(null, '오고론부의 군사와 함께 토온수를 따라가 아사온산 북쪽에서 따라잡아 죽였다. 군대가 돌아오니 목종이 몸소 마중을 나왔다.')],
  ],
});

// 1096년, 류가의 성. 갑옷 입은 군사 일흔 가운데 마흔을 남에게 나누어 주고 왔다.
export const liukeNight = fight('갑사 서른 명', 'jurchen', `
  mm.cccccc.mm
  m..c....c..m
  ...c....c...
  ...ccc.cc...
  ............
  ..f.....f...
  ............
  .f........f.
  ............
  mm........mm`, {
  name: '류가군', build: 'stockade', theme: 'night', me: [['aguda', 6, 8], ['sagai', 5, 8]],
  foe: [['liukeCaptain', 5, 1, 1, 'guard'], ['zhadu', 7, 2, 1, 'hold'], ['infantry', 6, 3], ['spear', 6, 4], ['spear', 4, 4], ['cavalry', 9, 3], ['cavalry', 2, 3], ['infantry', 7, 5], ['archer', 4, 1, 0, 'hold'], ['archer', 6, 2, 0, 'hold']],
  size: [5, 6], spots: [[4, 8], [7, 8], [5, 9], [6, 9], [7, 9]], choose: YOUNG,
  win: 'liukeCaptain zhadu',
  turns: [
    [1, [], J(null, '살개가 류가를 치는데 뜻이 갈려 정하지 못하고 태조가 오기를 바랐다. 목종은 남은 갑옷 군사 일흔을 모두 주었다. 가는 길에 만도하가 위급하다는 말을 듣고 마흔을 나누어 주고, 서른을 데리고 살개에게 갔다.'), X('sagai', '일흔이 온다더니 서른이로구나. …자네가 왔으니 됐네. 어디부터 칠까?')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-2')], G('이미 여기까지 왔습니다. 의논은 낮에 하는 것이고, 밤에는 성을 넘는 겁니다.')],
    [7, [weaken(0.86, 'liukeCaptain')], J(null, '밤에 급히 쳐서 날이 샐 무렵 깨뜨렸다.'), K('류가')(null, '성안의 우두머리들은 모두 죽였다. 요나라에 가 있던 류가는 잡지 못했다.')],
  ],
});

// 1102년 겨울, 혼동강. 요나라 군사 수천이 이기지 못한 소해리를 천 명으로 쳤다.
export const xiaohailiFall = fight('요나라는 물러나시오', 'khitan', `
  mmm......mmm
  mm...f....mm
  m..........m
  ............
  ....f...f...
  ............
  ............
  ..f......f..
  ............
  mm........mm`, {
  name: '소해리의 무리', theme: 'snow', me: [['aguda', 5, 8], ['wuyashu', 7, 8]],
  foe: [['xiaohaili', 6, 1, 2], ['odala', 4, 2, 1], ['cavalry', 5, 3], ['cavalry', 7, 3], ['cavalry', 9, 3], ['horsearcher', 3, 3], ['horsearcher', 8, 2], ['spear', 6, 4], ['infantry', 5, 5], ['infantry', 7, 5]],
  size: [5, 7], spots: [[4, 8], [6, 8], [8, 8], [5, 9], [6, 9], [7, 9]], choose: KIN,
  win: 'xiaohaili',
  turns: [
    [1, [], W(null, '요나라의 소해리가 배반하자 요나라 군사 수천이 쳤으나 이기지 못했다. 목종이 요나라 장수에게 말했다. “그대 군사를 물리시오. 내가 홀로 소해리를 잡겠소.”'), X('wuyashu', '아우야, 저 요나라 장수들 좀 봐라. 물러나라니까 저렇게 좋아한다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], W('xiaohaili', '내 사신들은 어디 있느냐?'), G('뒷사람들과 함께 온다!')],
    [6, [weaken(0.84, 'xiaohaili')], W(null, '태조가 말을 채찍질하여 뛰어들어 싸웠다. 화살이 소해리의 머리에 맞아 말에서 떨어지니 잡아 죽이고 그 군대를 크게 깨뜨렸다. 이로부터 요나라가 만만함을 알게 되었다.')],
  ],
});

// 1112년 가을. 두어연에서 돌아온 뒤 이웃 부족을 아울렀다.
export const zhaosanRefusal = fight('따르지 않은 두 사람', 'jurchen', `
  mm..f...f.mm
  m..ff...ff.m
  ...f.....f..
  ...ff.fff...
  ............
  ..f....f....
  ............
  .....f......
  ............
  mm........mm`, {
  name: '이웃 부족', build: 'stockade', me: [['aguda', 5, 8], ['zonghan', 7, 8]],
  foe: [['zhaosan', 5, 2, 2, 'guard'], ['ahuchan', 8, 2, 2, 'guard'], ['cavalry', 5, 4], ['cavalry', 9, 4], ['cavalry', 3, 5], ['horsearcher', 7, 4], ['spear', 6, 5], ['infantry', 5, 3], ['archer', 6, 1, 0, 'hold'], ['archer', 7, 2, 0, 'hold']],
  size: [5, 7], spots: [[4, 8], [6, 8], [8, 8], [5, 9], [6, 9], [7, 9]], choose: KIN,
  win: 'zhaosan ahuchan',
  turns: [
    [1, [], L(null, '아골타는 혼동강의 잔치에서 돌아와 임금이 자기 뜻을 알아챘으리라 여겼다. 마침내 군사를 일으켜 먼저 가까운 부족들을 아울렀다. 조삼과 아골산이 맞섰다.'), X('zhaosan', '요나라 잔치에서 춤 한 번 안 추었다고 우리까지 네 장단에 맞춰야 하느냐!')],
    [4, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], G('장단이 아니다. 북이다. 곧 저쪽에서 먼저 울릴 테니 한데 서 있자는 것이다.')],
    [7, [weaken(0.86, 'zhaosan', 'ahuchan')], L(null, '아골타가 그 식구들을 사로잡았다. 두 사람은 함주로 달아나 하소연했다. 추밀사 소봉선은 흔한 일로 여겨 넘겼다.')],
  ],
});
