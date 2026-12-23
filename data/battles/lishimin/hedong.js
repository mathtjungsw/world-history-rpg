import { J, T, X, come, fight, startle } from './kit.js';

// 619년 겨울부터 620년 봄. 하동을 되찾는 싸움. 적장 위지경덕은 이 끝에 이세민의 사람이 된다.

// 백벽의 정찰. 언덕에서 잠들었다가 뱀이 쥐를 쫓는 바람에 깨어났다.
export const snakeRat = fight('뱀과 쥐', 'dingyang', `
  mff......ffmm
  ff.........fm
  f....f......f
  ..f......f...
  .......f.....
  .............
  .......f.....
  ..f......f...
  f....f......f
  ff.........fm
  mff......ffmm`, {
  me: [['lishimin', 11, 5], ['zhangsunwuji', 10, 5]],
  foe: [['cavalry', 7, 5, 1, 'guard'], ['cavalry', 6, 3], ['cavalry', 6, 7], ['horsearcher', 8, 2], ['horsearcher', 8, 8], ['cavalry', 3, 4, 1, 'guard'], ['cavalry', 3, 6, 1, 'guard'], ['cavalry', 12, 3], ['cavalry', 12, 7], ['spear', 2, 5, 1, 'guard']],
  size: [4, 5], spots: [[10, 4], [10, 6], [11, 4]], choose: 'qinshubao yinkaishan duanzhixuan zhaizhangsun fangxuanling chengzhijie',
  win: { reach: [[0, 4], [0, 5], [0, 6], [0, 3], [0, 7], [1, 5], [1, 4], [1, 6]], to: '백벽의 진영' },
  turns: [
    [1, [], T(null, '세민이 가벼운 기병을 데리고 적을 살피러 갔다. 기병은 사방으로 흩어지고, 세민은 갑사 한 사람과 언덕에 올라 잠이 들었다.'), T(null, '적병이 사방에서 에워쌌지만 알지 못했다. 마침 뱀이 쥐를 쫓다가 갑사의 얼굴을 건드려, 놀라 깨어 세민에게 알렸다.')],
    [2, [], T(null, '백 걸음쯤 달렸을 때 적이 따라붙었다. 세민이 큰 화살로 날랜 장수를 쏘아 죽이자 적의 기병이 물러났다.'), X('lishimin', '뱀에게도 쥐에게도 갚을 길이 없구나. 달려라!')],
    [5, [come('cavalry-4', 'cavalry-5')], X('zhangsunwuji', '앞길에도 있습니다. 한쪽으로 몰아 뚫으십시오!')],
  ],
});

// 안읍의 밤길. 샛길로 내달려 위지경덕을 기다렸다.
export const anyi = fight('안읍의 밤길', 'dingyang', `
  mmmff.....ffmmm
  mff..........fm
  f....ff......ff
  .....f.........
  .........f.....
  ...............
  .........f.....
  .....f.........
  f....ff......ff
  mff..........fm
  mmmff.....ffmmm`, {
  bonus: 11,
  me: [['lishimin', 2, 5], ['yinkaishan', 3, 3], ['qinshubao', 3, 7]],
  foe: [['yuchijingde', 12, 5, 4, 'hold'], ['xunxiang', 12, 7, 3, 'hold'], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 8, 5], ['horsearcher', 9, 3], ['horsearcher', 9, 7], ['cavalry', 10, 5], ['spear', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold'], ['cavalry', 13, 4, 0, 'hold'], ['horsearcher', 13, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 6], [3, 4], [3, 6]], choose: 'zhaizhangsun duanzhixuan chengzhijie fangxuanling qututong zhangsunwuji houjunji qinwutong',
  win: 'yuchijingde xunxiang',
  turns: [
    [1, [], T(null, '위지경덕과 심상이 날랜 기병을 이끌고 몰래 포판을 도우러 갔다. 세민은 보병과 기병 삼천을 거느리고 샛길로 밤새 안읍에 달려가 길을 막았다.'), X('qinshubao', '미량천에서 놓친 그 검은 얼굴입니다. 오늘은 제 창이 먼저 닿을 것입니다.')],
    [4, [come('yuchijingde', 'spear-1', 'spear-2')], X('yuchijingde', '비켜라! 내 창 앞을 막고 산 사람이 없다!')],
    [6, [come('xunxiang', 'cavalry-5', 'horsearcher-3')], T(null, '위지경덕과 심상은 몸만 빠져나갔고 그 무리는 모두 사로잡혔다. 세민은 다시 백벽으로 돌아갔다.')],
  ],
});

// 여주. 굶주려 물러나는 적의 꼬리를 잡았다.
export const lvzhou = fight('여주의 심상', 'dingyang', `
  fff.......mmmm
  ff.........mmm
  f......f....mm
  ............fm
  ....f.........
  ..............
  .......f......
  ............ff
  f...f......fmm
  ff........fmmm
  fff......fmmmm`, {
  bonus: 9,
  me: [['lishimin', 1, 5], ['liuhongji', 2, 4]],
  foe: [['xunxiang', 12, 5, 4, 'hold'], ['cavalry', 7, 4], ['cavalry', 8, 7], ['spear', 7, 5], ['horsearcher', 9, 3], ['horsearcher', 9, 6], ['spear', 10, 4, 0, 'hold'], ['spear', 10, 6, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold'], ['horsearcher', 12, 4, 0, 'hold'], ['cavalry', 13, 5, 0, 'hold']],
  size: [6, 7], spots: [[2, 6], [2, 5], [1, 4], [1, 6], [2, 3]], choose: 'qinshubao zhaizhangsun duanzhixuan fangxuanling chengzhijie yinkaishan qututong qinwutong',
  win: 'xunxiang',
  turns: [
    [1, [], J('lishimin', '송금강은 천 리를 홀로 들어왔다. 군사는 많아도 안이 비었으니 빨리 싸우려 든다. 우리가 굳게 지키면 양식이 떨어져 스스로 달아날 것이다.'), J(null, '이듬해 이월, 송금강이 끝내 군사가 굶주려 달아났다.')],
    [4, [come('xunxiang', 'spear-2', 'spear-3', 'cavalry-3')], X('xunxiang', '벌써 따라왔다고? 저놈들은 밥도 안 먹느냐!')],
    [6, [], T(null, '이긴 기세로 쫓아 하루 밤낮에 이백 리 넘게 달리고 수십 번 싸웠다.')],
  ],
});

// 작서곡. 하루에 여덟 번 싸워 여덟 번 이겼다.
export const queshu = fight('작서곡의 여덟 싸움', 'dingyang', `
  mmmmmmmmmmmmmmm
  mmmff.....ffmmm
  mff....f.....fm
  .......f......f
  ...f......f....
  ..........f....
  ...f...........
  .......f......f
  mff....f.....fm
  mmmff.....ffmmm
  mmmmmmmmmmmmmmm`, {
  bonus: 12,
  me: [['lishimin', 1, 5], ['liuhongji', 1, 4], ['yinkaishan', 1, 6]],
  foe: [['songjingang', 13, 5, 4, 'hold'], ['spear', 6, 4], ['spear', 6, 6], ['cavalry', 6, 5], ['horsearcher', 8, 4], ['horsearcher', 8, 6], ['spear', 9, 5, 0, 'hold'], ['cavalry', 10, 3, 0, 'hold'], ['cavalry', 10, 7, 0, 'hold'], ['spear', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold'], ['horsearcher', 12, 5, 0, 'hold'], ['cavalry', 13, 3, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [2, 4], [2, 6], [2, 3]], choose: 'qinshubao zhaizhangsun duanzhixuan fangxuanling chengzhijie qututong qinwutong duruhui',
  win: 'songjingang',
  turns: [
    [1, [], T('liuhongji', '대왕께서 적을 깨뜨리고 여기까지 쫓았으니 공은 넉넉합니다. 끝없이 깊이 들어가시니 몸을 아끼지 않으십니까! 군사도 굶고 지쳤습니다.'), T('lishimin', '공은 이루기 어렵고 무너지기 쉽다. 기회는 얻기 어렵고 잃기 쉽다. 나라에 충성을 다하는데 어찌 몸을 돌보겠는가!')],
    [4, [come('cavalry-2', 'cavalry-3', 'spear-3')], T(null, '작서곡에서 따라잡아 하루에 여덟 번 싸워 모두 깨뜨렸다. 게임은 그 가운데 한 번이다.')],
    [7, [come('songjingang', 'spear-4', 'spear-5')], X('songjingang', '이틀을 굶은 놈들이 어디서 힘이 나느냐!')],
  ],
});

// 개휴. 남북 칠 리로 늘어선 마지막 진
export const jiexiu = fight('개휴의 칠 리 진', 'dingyang', `
  ff.........cccc
  f..........c..c
  ...f....f..c..c
  ...........cc.c
  ......f........
  ...............
  ......f........
  ...........cc.c
  ...f....f..c..c
  f..........c..c
  ff.........cccc`, {
  bonus: 13,
  me: [['lishimin', 1, 5], ['lishiji', 3, 3], ['qinwutong', 3, 7]],
  foe: [['songjingang', 13, 5, 4, 'hold'], ['yuchijingde', 10, 5, 4, 'hold'], ['spear', 6, 3], ['spear', 6, 5], ['spear', 6, 7], ['cavalry', 7, 1], ['cavalry', 7, 9], ['horsearcher', 8, 4], ['horsearcher', 8, 6], ['cavalry', 9, 3, 0, 'hold'], ['cavalry', 9, 7, 0, 'hold'], ['horsearcher', 11, 4, 0, 'hold'], ['spear', 12, 5, 0, 'hold'], ['horsearcher', 11, 7, 0, 'guard']],
  size: [7, 8], spots: [[2, 4], [2, 6], [2, 5], [3, 5], [1, 4]], choose: 'qinshubao chengzhijie zhaizhangsun fangxuanling liuhongji yinkaishan qututong duanzhixuan duruhui',
  win: 'songjingang yuchijingde',
  turns: [
    [1, [], T(null, '송금강에게는 아직 이만이 있었다. 서문으로 나와 성을 등지고 남북 칠 리로 진을 쳤다.'), J(null, '이세적, 정지절, 진숙보가 북쪽을, 적장손과 진무통이 남쪽을 맡았다. 여러 군대가 싸우다 조금 밀리자 적이 달려들었다.')],
    [4, [come('yuchijingde', 'cavalry-3', 'cavalry-4')], X('yuchijingde', '물러서지 마라! 저 앞에 선 자가 진왕이다. 그자만 넘으면 된다!')],
    [7, [come('songjingang', 'spear-4', 'horsearcher-3')], J(null, '태종이 날랜 기병을 이끌고 적진의 뒤를 찔렀다. 적이 크게 져서 수십 리를 쫓겼다.')],
    [10, [startle('dingyang')], X('songjingang', '진양으로 가자. 아니, 진양도 끝났다. 북쪽이다!')],
  ],
});
