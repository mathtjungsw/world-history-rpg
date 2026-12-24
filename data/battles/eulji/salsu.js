import { fight as open, come, startle, weaken } from '../liubei/kit.js';
import { adapted as X, guideBy as G, record } from '../lines.js';

// 612년 여름, 압록수에서 살수까지. 옛 책에는 거짓 항복, 하루에 일곱 번 진 싸움, 태운 목책, 네모난 진을 사방에서 친 일, 살수의 싸움이 차례로 적혀 있다.
// 어느 싸움에 누가 있었는지는 우중문, 우문술, 양의신, 신세웅, 왕인공만 기록이 있고, 고구려 장수는 을지문덕의 이름만 나온다.
// 함께 싸운 고구려 장수, 나머지 수나라 장수의 자리, 맵과 배치, 병력, 턴은 모두 게임용 각색이다. 레벨은 순서표(scenario-eulji.js)에서 정한다.
const EUL = (by, text) => record('삼국사기 을지문덕전', by, text);
const GO = (by, text) => record('삼국사기 고구려본기', by, text);
const SUI = (part) => (by, text) => record(`수서 ${part}`, by, text);
const YU = SUI('우중문전');
const fight = (title, map, data) => open(title, 'sui', map, { mine: 'goguryeo', ...data });

// 적진에서 돌아온 문덕을 우중문의 기병이 쫓아 강을 건넌다.
export const yaluBoat = fight('돌아보지 않은 배', `
  f..rrr...f..m
  ...rrr......m
  ...rr....f...
  ...rr........
  .........f...
  ...rr........
  ...rr....f...
  ...rrr......m
  f..rrr...f..m`, {
  me: [['eulji', 8, 4], ['goseung', 6, 4]],
  foe: [['jingyuanheng', 1, 4, 3], ['cavalry', 2, 3, 0, 'advance'], ['cavalry', 2, 5, 0, 'advance'], ['infantry', 1, 2], ['spear', 1, 6], ['archer', 0, 4]],
  size: [4, 5], spots: [[7, 3], [7, 5], [8, 3]], choose: 'imunjin gangisik gojeongui yeontaejo eulmil',
  win: 'jingyuanheng', bonus: 9,
  turns: [
    [1, [startle('sui')], YU(null, '문덕이 따르지 않고 마침내 강을 건넜다. 중문이 기병을 뽑아 강을 건너 뒤쫓았다.'), G('goseung')('적은 강물에 말이 놀라 한 차례 움직이지 못합니다. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르십시오.'), G('goseung')('대인께서는 책략으로 싸우십니다. 불을 놓거나 적을 어지럽히고, 앞에는 저희를 세우십시오.')],
    [2, [come('jingyuanheng')], X('jingyuanheng', '저 배에 탄 자가 을지문덕이다. 놓치면 우리가 벌을 받는다!')],
    [5, [weaken(0.9, 'jingyuanheng')], X('eulji', '강을 건너느라 말이 젖고 사람은 굶었다. 더 버티지 못한다.')],
  ],
});

// 일곱 번의 첫 싸움. 이기는 것이 아니라 물러나는 것이 목표다.
export const firstRetreat = fight('첫 번째로 지는 싸움', `
  mm....f...f..mm
  m..............
  ....f.....f....
  .......m.......
  ......mm.......
  .......m.......
  ....f.....f....
  m..............
  mm....f...f..mm`, {
  me: [['eulji', 4, 4], ['yeontaejo', 3, 3]],
  foe: [['zhangjin', 1, 5, 3, 'advance'], ['cavalry', 0, 3, 0, 'advance'], ['cavalry', 0, 6, 0, 'advance'], ['infantry', 1, 4, 0, 'advance'], ['infantry', 9, 1, 0, 'advance'], ['horsearcher', 9, 7, 0, 'advance'], ['spear', 11, 4], ['archer', 0, 4]],
  size: [4, 6], spots: [[4, 3], [4, 5], [3, 5], [5, 3], [5, 6]], choose: 'goseung imunjin gangisik gojeongui eulmil',
  win: { reach: [[14, 3], [14, 4], [14, 5]], to: '살수로 가는 길' }, victory: { title: '뜻대로 물러났다', verb: '물러남' },
  turns: [
    [1, [], EUL(null, '문덕은 수나라 군사에게 굶주린 빛이 있는 것을 보고, 지치게 하려고 싸울 때마다 달아났다.'), X('eulji', '오늘은 이기지 마라. 동쪽 길로 물러난다. 다만 진짜로 지지도 마라.')],
    [2, [], X('zhangjin', '고구려 군사가 등을 보인다! 앞지른 기병이 길을 끊어라!')],
    [4, [come('spear-1')], X('yeontaejo', '이기는 싸움보다 지는 싸움이 이렇게 어려울 줄은 몰랐습니다.')],
  ],
});

// 『수서』에만 나오는 목책. 문덕은 이것을 태우고 물러났다. 버틴 뒤에 불을 놓는다.
export const burningCamp = fight('스스로 태운 목책', `
  mm...f....f..m
  m............m
  ....cccccc....
  ....c....c..f.
  .f............
  ..............
  ....c....c..f.
  ....cccccc....
  m............m
  mm...f....f..m`, {
  me: [['eulji', 7, 4], ['gangisik', 5, 5]],
  foe: [['cuihongsheng', 1, 4, 4], ['zhaoxiaocai', 1, 6, 3], ['infantry', 2, 3, 0, 'advance'], ['infantry', 2, 6, 0, 'advance'], ['cavalry', 1, 2, 0, 'advance'], ['cavalry', 1, 8, 0, 'advance'], ['spear', 0, 5], ['archer', 0, 3], ['archer', 0, 7]],
  size: [5, 6], spots: [[5, 4], [6, 4], [6, 5], [7, 5]], choose: 'goseung imunjin yeontaejo gojeongui eulmil',
  win: { hold: 8 },
  turns: [
    [1, [], X('eulji', '양식이 넉넉한 것처럼 밥 짓는 연기를 올려라. 저들이 배가 고파 이 울타리로 달려들 것이다.'), X('gangisik', '목책 안에는 쌀이 한 가마도 없습니다. 마른 풀뿐입니다.')],
    [3, [come('cuihongsheng', 'archer-1')], X('cuihongsheng', '저 안에 군량이 있다! 울타리를 넘는 자가 먼저 먹는다!')],
    [5, [come('zhaoxiaocai', 'spear-1', 'archer-2')], X('zhaoxiaocai', '오늘만 다섯 번째 이겼다. 한 번만 더 밀어라.')],
    [7, [weaken(0.88, 'cuihongsheng', 'zhaoxiaocai')], YU(null, '문덕은 목책을 불태우고 달아났다.')],
  ],
});

// 일곱 번째. 양의신은 매번 앞장서서 하루에 일곱 번 이겼다고 자랑스럽게 적혀 있다.
export const seventhLoss = fight('일곱 번째로 지는 싸움', `
  m...f...rr...f
  ........rr....
  ...f....rr....
  .............f
  ........rr....
  ........rr....
  .............f
  ...f....rr....
  ........rr....
  m...f...rr...f`, {
  me: [['eulji', 4, 4], ['geonmu', 3, 5]],
  foe: [['yangyichen', 0, 4, 5, 'advance'], ['cavalry', 0, 2, 1, 'advance'], ['cavalry', 0, 7, 1, 'advance'], ['horsearcher', 1, 6, 0, 'advance'], ['infantry', 6, 1, 0, 'advance'], ['infantry', 6, 8, 0, 'advance'], ['spear', 10, 2], ['spear', 10, 7], ['archer', 11, 5, 0, 'hold']],
  size: [5, 7], spots: [[4, 3], [4, 5], [5, 3], [5, 5], [3, 3]], choose: 'goseung imunjin yeontaejo gangisik gojeongui eulmil',
  win: { reach: [[13, 4], [13, 5], [12, 4], [12, 5]], to: '살수 건너' }, victory: { title: '먼저 살수를 건넜다', verb: '물러남' },
  turns: [
    [1, [], SUI('양의신전')(null, '압록수에 이르러 을지문덕과 싸웠는데, 매번 앞장서서 하루에 일곱 번 이겼다.'), X('eulji', '강에는 얕은 여울이 둘 있다. 우리는 그 자리를 알고 저들은 모른다. 저들이 잘 보아 두게 하라.')],
    [2, [come('spear-1', 'spear-2')], X('yangyichen', '을지문덕! 하루에 일곱 번을 지고도 부끄럽지 않은가!')],
    [5, [], EUL(null, '갑자기 거듭 이긴 것을 믿고, 또 여럿의 말에 밀려, 마침내 동쪽으로 나아가 살수를 건넜다.')],
  ],
});

// 돌아서는 수나라 군대는 네모난 진을 짜고 움직였다. 이쪽은 사방에서 친다.
export const squareMarch = fight('네모난 진의 네 모서리', `
  mmf....f....fmm
  m.............m
  f.............f
  ...............
  ....f.....f....
  ...............
  ....f.....f....
  ...............
  f.............f
  m.............m
  mmf....f....fmm`, {
  me: [['eulji', 2, 5], ['geonmu', 12, 5], ['goseung', 7, 1]],
  foe: [['zhaoxiaocai', 6, 5, 4, 'hold'], ['cuihongsheng', 8, 5, 4, 'hold'], ['spear', 5, 4], ['spear', 9, 6], ['spear', 5, 6], ['infantry', 7, 3], ['infantry', 7, 7], ['archer', 6, 4, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 9, 4]],
  size: [6, 7], spots: [[2, 4], [12, 6], [7, 9], [3, 5], [6, 9]], choose: 'imunjin yeontaejo gangisik gojeongui eulmil',
  win: 'zhaoxiaocai cuihongsheng', bonus: 10,
  turns: [
    [1, [], EUL(null, '술은 네모난 진을 짜고 물러갔다. 문덕이 군사를 내어 사방에서 들이치니, 술은 싸우면서 걸어갔다.'), X('eulji', '네모는 모서리가 약하다. 동서남북에서 하나씩 떼어 내라.')],
    [3, [come('cavalry-1', 'infantry-1', 'infantry-2')], X('geonmu', '평양에서 나온 군사는 배부르고 잘 잤습니다. 이제 그 차이를 보여 줍시다.')],
    [6, [weaken(0.9, 'zhaoxiaocai', 'cuihongsheng')], X('zhaoxiaocai', '진을 흩뜨리지 마라! 살수만 건너면 산다!')],
  ],
});

// 살수. 절반이 건넜을 때 뒤를 친다.
export const salsu = fight('살수, 절반이 건넜을 때', `
  mm....f.rrr...f
  m.......rrr....
  ....f...rr.....
  ........rr...f.
  ...............
  ........rr.....
  ........rr.....
  ...............
  ....f...rr...f.
  m.......rrr....
  mm....f.rrr...f`, {
  me: [['eulji', 13, 5], ['geonmu', 12, 3], ['gangisik', 12, 7]],
  foe: [['xinshixiong', 9, 5, 5], ['xueshixiong', 7, 7, 4], ['yangyichen', 6, 3, 4], ['spear', 10, 4], ['spear', 10, 6], ['infantry', 9, 3], ['infantry', 9, 7], ['infantry', 8, 5], ['archer', 7, 4], ['archer', 7, 6], ['cavalry', 5, 5]],
  size: [6, 7], spots: [[13, 4], [13, 6], [12, 4], [12, 6], [12, 5]], choose: 'imunjin goseung yeontaejo gojeongui eulmil',
  win: 'xinshixiong', bonus: 9,
  turns: [
    [1, [startle('sui'), ...['xinshixiong', 'xueshixiong', 'spear-1', 'spear-2', 'infantry-1', 'infantry-2', 'infantry-3'].map((unit) => ({ type: 'hurt', unit, rate: 0.12 }))], EUL(null, '가을 7월, 살수에 이르러 군사가 절반쯤 건넜을 때 문덕이 군사를 내보내 그 뒤를 쳤다.'), X('eulji', '지금이다. 앞의 절반은 돌아오지 못하고, 뒤의 절반은 나아가지 못한다!')],
    [3, [come('xueshixiong', 'yangyichen')], X('xinshixiong', '뒤를 막겠다! 너희는 강을 건너라. 돌아보지 마라!')],
    [6, [weaken(0.88, 'xinshixiong', 'xueshixiong', 'yangyichen')], EUL(null, '우둔위장군 신세웅을 죽이니, 여러 군대가 함께 무너져 막을 수가 없었다.')],
  ],
});

// 살수에서 압록수까지. 왕인공이 뒤에 남아 고구려 군사를 막았다.
export const nightChase = fight('하룻낮 하룻밤, 사백오십 리', `
  mmm...f....rrmm
  mm.........rr..
  ...f.......rr..
  .....m.....rr..
  ....mm.........
  ....mm.........
  .....m.....rr..
  ...f.......rr..
  mm.........rr..
  mmm...f....rrmm`, {
  me: [['eulji', 1, 5], ['yeontaejo', 2, 4], ['geonmu', 2, 6]],
  foe: [['wangrengong', 6, 5, 5, 'guard'], ['yuzhongwen', 9, 3, 4, 'hold'], ['yuwenshu', 10, 6, 5, 'hold'], ['jingyuanheng', 8, 7, 3], ['cavalry', 6, 3, 1], ['cavalry', 6, 7, 1], ['spear', 7, 2], ['spear', 7, 8], ['infantry', 8, 4], ['archer', 9, 5], ['horsearcher', 10, 4]],
  size: [6, 7], spots: [[1, 4], [1, 6], [2, 3], [2, 7], [3, 4]], choose: 'goseung imunjin gangisik gojeongui eulmil',
  win: 'yuwenshu yuzhongwen', bonus: 11,
  turns: [
    [1, [], EUL(null, '장수와 군사가 달아나 돌아가는데, 하룻낮 하룻밤에 압록수에 이르렀으니 사백오십 리를 간 것이다.'), GO(null, '장군 천수 사람 왕인공이 맨 뒤를 맡아, 우리 군사를 쳐서 물리쳤다.')],
    [3, [come('jingyuanheng', 'cavalry-1', 'cavalry-2')], X('wangrengong', '여기서 한 걸음 버티면 천 명이 강을 건넌다. 물러서지 마라!')],
    [6, [come('spear-1', 'spear-2', 'infantry-1')], X('yuzhongwen', '글 네 줄에 놀아났다. 그때 놓아주지 말았어야 했다.'), X('yuwenshu', '이제 와서 그 말을 하는가! 강을 건너라!')],
    [9, [weaken(0.88, 'yuwenshu', 'yuzhongwen', 'wangrengong')], EUL(null, '아홉 군대가 처음 요하를 건널 때 삼십만 오천 명이었는데, 요동성으로 돌아온 것은 겨우 이천칠백 명이었다.')],
  ],
});
