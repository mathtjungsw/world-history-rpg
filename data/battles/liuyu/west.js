import { G, NORTH, S, T, WEST, X, B, come, fight, startle, weaken } from './kit.js';

// 415년 3월, 강릉의 강진. 물가가 몇 길의 벼랑이었다.
export const jiangjinCliff = fight('강진의 벼랑', 'huanchu', `
  ..f.....f...
  ............
  .....f......
  ............
  mmm.mmm.mmmm
  mmm.mmm.mmmm
  rrrrrrrrrrrr
  rrrrrrrrrrrr
  ............
  .f........f.`, {
  name: '형주군', me: [['liuyu', 5, 8], ['hufan', 6, 8]],
  foe: [['simaxiuzhi', 6, 1, 1, 'guard'], ['lugui', 4, 2, 1], ['simawensi', 9, 2, 1], ['spear', 3, 3, 0, 'guard'], ['spear', 7, 3, 0, 'guard'], ['archer', 2, 3, 0, 'hold'], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['cavalry', 5, 1], ['infantry', 7, 1], ['cavalry', 10, 1]],
  size: [7, 8], spots: [[4, 8], [7, 8], [3, 8], [8, 8], [5, 9], [6, 9], [4, 9], [7, 9]], choose: WEST,
  win: 'simaxiuzhi',
  turns: [
    [1, [], B('호번')(null, '서규지가 져서 죽자 유유는 매우 노해 그날로 마두에서 강을 건넜다. 그러나 강진의 언덕은 몇 길이나 깎아지르고, 사마휴지가 그 위에 진을 쳐 오를 길이 없었다.'), B('호번')('hufan', '저는 차라리 앞에서 죽겠습니다!')],
    [4, [weaken(0.88, 'spear-1', 'spear-2', 'archer-2')], B('호번')(null, '칼끝으로 언덕에 구멍을 파니 겨우 발가락이 들어갔다. 그렇게 곧바로 올라가자 따르는 이가 차츰 많아졌다.')],
    [7, [startle('huanchu'), weaken(0.86, 'simaxiuzhi')], X('simaxiuzhi', '사위를 잃고 저렇게 노한 사람을 막을 수 있겠느냐. 북쪽으로 가자. 다만 백성들은 건드리지 마라.')],
  ],
});

// 4월, 양양까지 쫓았다.
export const xiangyangChase = fight('양양까지 쫓아서', 'huanchu', `
  mmmm.cccc.mm
  mmm..c..c..m
  mm...c..c...
  .....cc.c...
  ............
  rrrr..rrrr..
  rrrrr.rrrr..
  ....f.......
  ..f......f..
  mm........mm`, {
  name: '형주군', me: [['liuyu', 6, 9]],
  foe: [['luzongzhi', 7, 1, 1, 'guard'], ['lugui', 6, 4, 1], ['hanyanzhi', 6, 1, 1, 'hold'], ['cavalry', 4, 4], ['cavalry', 10, 4], ['spear', 7, 3, 0, 'guard'], ['archer', 5, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 10, 5], ['cavalry', 3, 3], ['infantry', 5, 5]],
  size: [7, 8], spots: [[5, 9], [7, 9], [5, 8], [6, 8], [7, 8], [4, 9], [8, 9], [4, 8]], choose: `hufan zhuchaoshi tandaoji ${WEST}`,
  win: 'luzongzhi lugui', bonus: 12,
  turns: [
    [1, [], S(null, '4월, 유유가 다시 군사를 거느리고 양양으로 나아가니, 사마휴지와 노종지 등은 북쪽의 강족 나라로 달아났다.'), S('hanyanzhi', '저는 거칠고 못났으나 군자에게 도리를 들었습니다. 차라리 장홍과 땅속에서 놀겠습니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('lugui', '아버지, 먼저 가십시오. 저 사람 사위의 피가 아직 제 창에 있습니다. 제가 뒤를 막지요.')],
    [8, [startle('huanchu'), weaken(0.86, 'luzongzhi', 'lugui')], S(null, '앞서 유유는 한연지의 답장을 읽고 한숨을 쉬며 부하들에게 보였다. “사람을 섬기려면 이렇게 해야 한다.”')],
  ],
});

// 417년 4월, 황하의 북쪽 언덕. 수레 백 대로 초승달 모양의 진을 쳤다.
export const crescentMoon = fight('각월진', 'tuoba', `
  .f........f..
  .............
  .....f.......
  .............
  .............
  .............
  ...c.....c...
  ....c...c....
  .....ccc.....
  sssssssssssss`, {
  build: 'stockade', me: [['liuyu', 6, 8], ['dingwu', 6, 7], ['zhuchaoshi', 5, 7]],
  foe: [['abogan', 6, 2, 1], ['changsunsong', 8, 1, 1, 'guard'], ['eqing', 3, 1, 1], ['cavalry', 5, 3], ['cavalry', 7, 3], ['cavalry', 2, 4], ['cavalry', 10, 4], ['horsearcher', 4, 2], ['horsearcher', 9, 2], ['cavalry', 1, 5], ['cavalry', 11, 5], ['horsearcher', 6, 1]],
  size: [7, 9], spots: [[7, 7], [4, 6], [8, 6], [5, 6], [7, 6], [6, 6], [5, 8], [7, 8]], choose: NORTH,
  win: 'abogan',
  turns: [
    [1, [], B('주초석')(null, '정오가 칠백 명과 수레 백 대를 거느리고 강 북쪽에 올라 물에서 백여 걸음 떨어진 곳에 초승달 모양의 진을 쳤다. 두 끝이 강을 안았고, 흰 깃털 장대 하나를 세웠다.'), T(null, '위나라 군사는 무슨 뜻인지 몰라 움직이지 않았다. 흰 깃털이 오르자 주초석이 이천 명으로 달려가 큰 쇠뇌 백 장을 수레에 올렸다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], T(null, '장손숭이 기병 삼만으로 도와 사방에서 맨몸으로 덮치니 쇠뇌로는 막을 수 없었다. 주초석은 큰 망치와 창 천여 자루를 가져왔다. 창을 서너 자로 잘라 망치로 치니 한 자루가 서너 사람을 꿰뚫었다.')],
    [8, [startle('tuoba'), weaken(0.84, 'abogan')], T(null, '위나라 군사는 당하지 못하고 한꺼번에 무너져 주검이 쌓였다. 아박간을 베었다. 위나라 임금은 최호의 말을 듣지 않은 것을 뉘우쳤다.')],
  ],
});
