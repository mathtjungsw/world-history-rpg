import { G, S, X, Y, Z, come, fight, startle, weaken } from './kit.js';

// 기원전 661년부터 656년까지. 제후들과 함께한 전투. 『좌전』을 따른다.

// 관중의 말로 나선 싸움. 관중이 싸움터에 있었는지는 적혀 있지 않다.
export const xingRescue = fight('형나라를 구하라', 'qiguo chidi', `
  ff....f....fff
  f............f
  ......ccc.....
  ......ccc..f..
  ..f...ccc.....
  ..............
  .........f....
  .f............
  f.....f......f
  ff.........fff`, {
  me: [['guanyiwu', 1, 5], ['qihuangong', 2, 3]],
  foe: [['souman', 10, 4, 3, 'hold'], ['diVan', 7, 6, 2], ['infantry', 6, 3, 1, 'guard'], ['infantry', 9, 5], ['infantry', 9, 7], ['cavalry', 9, 1], ['horsearcher', 11, 6, 0, 'hold'], ['horsearcher', 8, 2, 0, 'guard']],
  names: { infantry: '북적의 용사' },
  size: [5, 7], spots: [[3, 5], [3, 3], [2, 7], [3, 7], [4, 2], [1, 3]], choose: 'baoshuya chengfu binxuwu xipeng wukui gaoxi guoyi songhuan ningqi yonglin',
  win: 'souman diVan',
  turns: [
    [1, [], Z(null, '북적이 형나라를 치자, 관중의 말을 들은 환공이 군사를 보내 형나라를 구했다.'), X('guanyiwu', '성안에서 아직 북소리가 납니다. 늦지 않았습니다.'), G('형나라의 성에 먼저 오르면 싸우기 쉽다. 다만 북적의 용사가 그 앞을 막고 있다.')],
    [3, [come('cavalry-1', 'infantry-2')], Z(null, '두 해 뒤 형나라가 다시 무너지자 제나라와 송나라, 조나라의 군사가 북적을 몰아냈다. 이 전투는 두 번의 싸움을 하나로 묶었다.')],
    [5, [come('souman', 'horsearcher-1')], X('souman', '남쪽 놈들은 이웃집에 불이 나도 구경만 한다더니, 이번에는 다르구나!')],
    [7, [weaken(0.9, 'souman')], Z(null, '군사들은 형나라의 그릇과 살림을 챙겨 옮겨 주었고, 사사로이 가진 것이 없었다.')],
  ],
});

// 기원전 656년 봄. 무너진 채나라
export const caiFall = fight('무너진 채나라', 'qiguo caiguo', `
  f......f...rr.
  ...........rr.
  ......cccc.rr.
  ..f...cccc.rr.
  ......cccc.rr.
  ......cccc....
  ...f.......rr.
  ...........rr.
  f....f.....rr.
  ff.......f.rr.`, {
  me: [['guanyiwu', 1, 4], ['qihuangong', 2, 5]],
  foe: [['caimu', 9, 3, 3, 'hold'], ['caiGeneral', 7, 4, 3, 'guard'], ['chariot', 8, 7], ['chariot', 7, 1], ['spear', 6, 3, 1, 'guard'], ['spear', 6, 5, 1, 'guard'], ['archer', 8, 2, 0, 'hold'], ['archer', 8, 5, 0, 'hold']],
  size: [5, 7], spots: [[2, 2], [3, 3], [3, 5], [2, 7], [1, 6], [4, 1]], choose: 'chengfu baoshuya songhuan binxuwu xipeng weiwen gaoxi guoyi ningqi',
  win: 'caimu',
  turns: [
    [1, [], Z(null, '봄, 환공이 제후들의 군사를 이끌고 채나라로 들어갔다. 노, 송, 진, 위, 정, 허, 조의 임금이 함께 왔다.'), X('caimu', '누이를 돌려보낸 것은 그쪽이다! 다시 시집보낸 것이 무슨 죄냐!'), G('창을 든 군사가 성문을 지킨다. 전차보다 보병을 앞세우고, 책략으로 문을 흔들어라.')],
    [3, [come('chariot-1', 'chariot-2')], X('qihuangong', '배를 흔든 일은 벌써 잊었소. 정말이오.'), X('guanyiwu', '잊으셨다면 다행입니다. 천하에는 포모 때문에 왔다고 이르겠습니다.')],
    [5, [startle('caiguo')], Z(null, '채나라가 무너졌다.')],
    [7, [weaken(0.88, 'caimu')], S(null, '드디어 채나라를 치고, 이어서 초나라로 나아갔다.')],
  ],
});

// 기원전 656년 봄과 여름. 형 땅의 대치. 큰 싸움은 기록에 없다.
export const xingStandoff = fight('형 땅에 멈춘 군대', 'qiguo chuguo', `
  mmf....f...ff.
  mm..........f.
  mf....f.......
  f.........f...
  ....f.........
  ..............
  ....f......f..
  f.......f.....
  mf...........f
  mmf...f....fff`, {
  me: [['guanyiwu', 1, 5], ['qihuangong', 2, 4]],
  foe: [['ziwen', 12, 5, 3, 'hold'], ['douzhang', 10, 4, 3], ['doulian', 10, 6, 2], ['chariot', 9, 3], ['chariot', 9, 7], ['infantry', 9, 5], ['spear', 11, 7], ['archer', 12, 3, 0, 'hold'], ['archer', 12, 7, 0, 'hold']],
  names: { infantry: '신나라의 보병', spear: '식나라의 창병' },
  size: [6, 8], spots: [[3, 5], [3, 3], [3, 7], [2, 6], [2, 3], [4, 5], [3, 4]], choose: 'chengfu baoshuya songhuan binxuwu xipeng zhengwen weiwen gaoxi guoyi',
  win: { hold: 9 },
  turns: [
    [1, [], Z(null, '제후들의 군대는 나아가 형 땅에 머물렀다. 봄이 가고 여름이 오도록 두 나라는 크게 싸우지 않았다.'), X('guanyiwu', '강을 건너지 않습니다. 여기서 버티기만 하면, 저쪽이 먼저 사람을 보낼 것입니다.'), G('이 전투는 게임용 각색이다. 아홉 턴을 버티면 초나라의 사신이 온다.')],
    [3, [come('spear-1')], X('douzhang', '정나라 장수도 내 손에 묶였다. 제나라라고 다르겠느냐?')],
    [5, [come('ziwen', 'archer-1', 'archer-2')], S(null, '초나라 성왕도 군사를 일으켜 맞섰다.'), X('ziwen', '저들은 이기려고 온 것이 아니다. 우리가 고개 숙이는 것을 보러 왔지. 그것이 더 어렵구나.')],
    [8, [startle('chuguo')], Y(null, '초나라 임금은 싸울지 맹세할지를 굴완에게 맡겼다.')],
  ],
});
