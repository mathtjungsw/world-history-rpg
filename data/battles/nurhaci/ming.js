import { BANNERS, G, J, L, M, X, by, come, startle, war, weaken } from './kit.js';

// 1618년 4월. 일곱 가지 원한을 하늘에 고하고 푸순을 쳤다.
export const fushun = war('비 갠 밤의 푸순', 'daming', `
  mmm.....ccccc
  mm......c...c
  m...f...c...c
  ........c...c
  .............
  ........c...c
  ....f...c...c
  rrr.....c...c
  rrrrr...ccccc`, {
  me: [['nurhaci', 1, 4]],
  foe: [['liyongfang', 11, 4, 2, 'hold'], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 6, 4], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['archer', 9, 2, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cannon', 10, 4, 0, 'hold'], ['cavalry', 6, 1]],
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [0, 3], [0, 5]], choose: BANNERS,
  win: 'liyongfang', bonus: 10,
  turns: [
    [1, [], J('nurhaci', '싸우면 내 군사가 쏘는 화살에 어찌 눈이 있어 그대를 알아보겠는가. 항복하면 성에 들지 않고 군사와 백성을 온전히 하겠다.'), G('젊을 때 내가 저 성 장터에서 인삼을 팔았다. 골목까지 다 안다. …불은 지르지 마라.')],
    [4, [come('cavalry-1')], J(null, '이영방은 관복을 입고 남문 위에 서서 항복하겠다고 하면서도, 뒤로는 성을 지킬 채비를 시켰다.')],
    [7, [startle('daming'), weaken(0.84, 'liyongfang')], J(null, '사다리를 세우자 눈 깜짝할 사이에 성벽에 올랐다. 이영방은 말을 타고 성을 나와 무릎을 꿇었고, 누르하치는 말 위에서 손을 모아 답했다.')],
  ],
});

// 돌아가는 길, 광녕 총병 장승윤이 만 명으로 쫓아왔다.
export const zhangCamp = war('바람이 돌아서다', 'daming', `
  mmmm....mmmmm
  mm.......cccm
  m........c..c
  ...f.....c..c
  .............
  ............c
  ...f.....c..c
  m........c..c
  mm.......cccm
  mmmm....mmmmm`, {
  me: [['nurhaci', 2, 4], ['fiongdon', 3, 5]],
  foe: [['zhangchengyin', 11, 4, 3, 'hold'], ['spear', 8, 3], ['spear', 8, 6], ['musket', 9, 4], ['musket', 9, 5], ['cannon', 10, 3, 0, 'hold'], ['cannon', 10, 6, 0, 'hold'], ['cavalry', 7, 2], ['cavalry', 7, 7], ['infantry', 8, 4], ['infantry', 8, 5]],
  size: [7, 9], spots: [[2, 3], [3, 4], [2, 5], [1, 3], [1, 5], [1, 4], [2, 6], [1, 6]], choose: BANNERS.replace('fiongdon ', ''),
  win: 'zhangchengyin',
  turns: [
    [1, [], J(null, '명나라 군대는 세 곳으로 나누어 험한 곳에 참호를 파고 화포를 벌여 놓았다. 처음에 바람은 서쪽에서 불었다.'), G('저 장수는 우리를 쫓아냈다고 임금에게 아뢸 셈이었겠지. 그런데 우리가 돌아섰다.')],
    [4, [come('infantry-1', 'infantry-2')], L('피옹돈')(null, '화포 소리에 피옹돈의 말이 놀라 옆으로 달아나자 군사들이 주춤했다. 피옹돈이 말을 돌려 크게 외치며 다시 이끌고 들어갔다.'), J('nurhaci', '참으로 만 사람을 당할 사람이다.')],
    [7, [startle('daming'), weaken(0.84, 'zhangchengyin')], J(null, '가까이 다가설 때 바람이 갑자기 돌아 적진으로 불었다. 세 진영이 모두 깨지고 장승윤이 죽었다.')],
  ],
});

// 1618년 7월. 청하성.
export const qinghe = war('청하성', 'daming', `
  mmmmm...ccccc
  mmm.....c...c
  mm..f...c...c
  m.......c...c
  .............
  m.......c...c
  mm..f...c...c
  mmm.....c...c
  mmmmm...ccccc`, {
  me: [['nurhaci', 1, 4]],
  foe: [['zouchuxian', 11, 4, 3, 'hold'], ['spear', 7, 4], ['infantry', 7, 3], ['infantry', 7, 5], ['cannon', 10, 3, 0, 'hold'], ['cannon', 10, 5, 0, 'hold'], ['musket', 9, 2, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['spear', 9, 4, 0, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard']],
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 3], [3, 5]], choose: BANNERS,
  win: 'zouchuxian',
  turns: [
    [1, [], J(null, '아골관으로 들어가 청하를 에워쌌다. 부장 추저현이 만 명으로 지켰고, 화포를 쏘는 군사만 천 명이 넘었다.'), G('화살과 돌이 비처럼 온다. 판자를 머리에 이고 벽 밑을 파라. 가장 깊은 곳이 가장 안전하다.')],
    [5, [come('infantry-1', 'infantry-2')], M('추저현')(null, '성이 깨지자 추저현은 집안 군사를 이끌고 성 남쪽에서 끝까지 싸우다 죽었다.')],
    [8, [startle('daming'), weaken(0.86, 'zouchuxian')], J(null, '성벽을 허물고 사다리로 올라 칼날을 피하지 않고 뛰어드니 성이 떨어졌다. 추저현과 군사들을 모두 죽였다.')],
  ],
});

// 1619년 3월 1일. 사르후산.
export const sarhu = war('사르후산', 'daming', `
  mmmmmm..mmmmmm
  mmm...ccccc.mm
  mm....c...c..m
  ......c...c...
  ..............
  ......c...c...
  mm....c...c..m
  rr....ccccc..r
  rrrr......rrrr
  rrrrrrrrrrrrrr`, {
  theme: 'night', me: [['nurhaci', 1, 4]],
  foe: [['dusong', 9, 4, 4, 'hold'], ['zhaomenglin', 8, 2, 2, 'guard'], ['spear', 5, 3], ['spear', 5, 5], ['infantry', 6, 4], ['cannon', 7, 3, 0, 'hold'], ['cannon', 7, 5, 0, 'hold'], ['musket', 7, 4, 0, 'guard'], ['musket', 8, 5, 0, 'guard'], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 5, 0, 'hold'], ['infantry', 8, 3, 0, 'guard']],
  size: [8, 10], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 4], [0, 3], [0, 5]], choose: BANNERS,
  win: 'dusong',
  turns: [
    [1, [], J('nurhaci', '날이 저문다. 여섯 깃발로 사르후산의 군사부터 친다. 이쪽이 지면 자이피얀을 치는 군사는 저절로 간이 떨어질 것이다.'), J(null, '명나라의 이만 명은 강 건너 길린 벼랑을 치고 있었고, 나머지는 사르후산에 진을 쳤다.'), G('네 길로 오든 다섯 길로 오든, 나는 한 길로만 간다.')],
    [5, [come('cavalry-1', 'cavalry-2')], J(null, '화포를 쏘며 맞섰으나 후금 군사는 위를 보고 활을 쏘며 뛰어들었다. 곧이어 산 위와 강 건너에서 함께 덮쳤다.')],
    [9, [startle('daming'), weaken(0.84, 'dusong')], J(null, '두송과 조몽린이 모두 죽었다. 무기와 시체가 훈허로 밀려가는 모습이 얼음이 풀려 떠내려가는 것 같았다.')],
  ],
});

// 3월 2일. 와훈오모의 수레 진영. 천 명이 못 되는 군사로 뛰어들었다.
export const wahunCamp = war('와훈오모의 수레 벽', 'daming', `
  fff.....mmmmm
  ff.......mmmm
  f...f..cccc.m
  .......c..c..
  ..........c..
  .......c..c..
  f...f..cccc..
  rrr..........
  rrrrr....ffff`, {
  me: [['nurhaci', 1, 4], ['hongtaiji', 2, 4]],
  foe: [['gongniansui', 9, 4, 4, 'hold'], ['cannon', 8, 3, 0, 'hold'], ['cannon', 8, 5, 0, 'hold'], ['musket', 7, 3, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['infantry', 7, 4, 0, 'guard'], ['cavalry', 6, 1], ['cavalry', 6, 7], ['spear', 6, 4], ['infantry', 11, 4, 0, 'hold']],
  size: [6, 8], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [0, 4], [3, 4]], choose: BANNERS.replace('hongtaiji ', ''),
  win: 'gongniansui', bonus: 11,
  turns: [
    [1, [], J(null, '유격 공념수가 만 명으로 수레를 둘러 진을 치고 참호를 팠다. 누르하치 곁에는 천 명이 되지 않았다. 반은 말에서 내려 걸었다.'), by('hongtaiji')('화포는 한 번 쏘면 숨을 고릅니다. 그 숨 사이로 제가 들어가겠습니다.')],
    [4, [weaken(0.88, 'gongniansui')], J(null, '홍타이지가 기병으로 틈을 뚫자 보병이 따라 들어가 수레를 뒤엎었다.')],
    [7, [startle('daming')], J(null, '누르하치가 싸움터를 바라보고 있을 때 다이샨의 사람이 달려왔다. “적이 이미 샹기얀 벼랑에 있습니다.” 누르하치는 홍타이지를 기다리지 않고 달렸다.')],
  ],
});

// 같은 날 낮. 샹기얀 벼랑의 마림.
export const shanggiyan = war('샹기얀 벼랑', 'daming', `
  mmmm.....mmmmm
  mm....r.r..mmm
  m...r.ccccc.mm
  ....r.c...c..m
  ..............
  ..............
  ....r.c...c..m
  m...r.ccccc.mm
  mm....r.r..mmm
  mmmm.....mmmmm`, {
  me: [['nurhaci', 1, 4], ['daisan', 2, 5]],
  foe: [['malin', 9, 4, 4, 'hold'], ['mayanM', 6, 5, 2, 'guard'], ['cannon', 7, 3, 0, 'hold'], ['cannon', 7, 6, 0, 'hold'], ['musket', 6, 4, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['cavalry', 5, 1], ['cavalry', 5, 8], ['cavalry', 5, 4], ['cavalry', 5, 5], ['spear', 8, 4, 0, 'guard'], ['infantry', 8, 5, 0, 'guard']],
  size: [8, 10], spots: [[1, 3], [2, 3], [2, 4], [1, 5], [1, 6], [2, 6], [0, 4], [0, 5]], choose: BANNERS.replace('daisan ', ''),
  win: 'malin',
  turns: [
    [1, [], J(null, '마림은 진영을 빙 둘러 참호를 세 겹 파고 그 밖에 큰 화포를 벌이고, 다시 그 밖에 기병을 세웠다.'), J('nurhaci', '안의 군사와 밖의 군사가 합치는구나. 나와서 싸우려는 것이다. 산에 오를 것 없다, 말에서 내려 걸어서 싸우자.'), by('daisan')('아버지, 제가 먼저 들어가겠습니다. 말에서 내릴 틈도 없겠습니다!')],
    [5, [weaken(0.86, 'mayanM')], J(null, '여섯 깃발의 군사들은 앞이 뒤를 기다리지 않고 줄도 맞추지 않은 채 큰 진영으로 날듯이 달려들었다.')],
    [9, [startle('daming'), weaken(0.84, 'malin')], J(null, '마암이 죽고 마림은 겨우 몸만 빠져나갔다. 샹기얀 아래의 물이 모두 붉었다.')],
  ],
});

// 이어서 피야푼산의 반종안.
export const fiyafun = war('피야푼산의 문관', 'daming', `
  mmmmmmm..mmmm
  mmm....cccc.m
  mm.....c..c..
  ..........c..
  .............
  ..........c..
  mm.....c..c..
  mmm....cccc.m
  mmmmmmm..mmmm`, {
  me: [['nurhaci', 1, 4]],
  foe: [['panzongyan', 10, 4, 4, 'hold'], ['cannon', 9, 3, 0, 'hold'], ['cannon', 9, 5, 0, 'hold'], ['musket', 7, 3, 0, 'guard'], ['musket', 7, 5, 0, 'guard'], ['musket', 8, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 5], ['cavalry', 11, 2, 0, 'hold']],
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 3], [3, 5]], choose: BANNERS,
  win: 'panzongyan',
  turns: [
    [1, [], J(null, '반종안의 만 명은 수레를 벽으로 삼고 화포를 잇달아 쏘았다. 누르하치는 군사 반을 말에서 내리게 하여 산 위로 치고 올랐다.'), G('저 진은 붓 잡던 사람이 쳤다는데, 칼 잡던 사람들 것보다 단단하구나.')],
    [5, [come('cavalry-1')], X('panzongyan', '마 총병이 달아났다고? …나는 처음부터 그 사람을 믿지 않았다. 심지를 놓지 마라. 우리는 여기 있는다!')],
    [8, [startle('daming'), weaken(0.86, 'panzongyan')], J(null, '수레를 부수고 뛰어들었다. 반종안과 온 군대가 그 자리에서 죽었다. 돕기로 한 예허의 군사는 소식을 듣고 돌아갔다.')],
  ],
});

// 1619년 6월. 카이위안.
export const kaiyuan = war('비를 피해 간 길', 'daming', `
  fff.....ccccc
  ff......c...c
  ....f...c...c
  ........c...c
  .............
  ........c...c
  ....f...c...c
  ff......c...c
  fff.....ccccc`, {
  me: [['nurhaci', 1, 4]],
  foe: [['malin', 11, 4, 3, 'hold'], ['yuhualong', 9, 4, 2, 'guard'], ['spear', 7, 4], ['infantry', 7, 3], ['infantry', 7, 5], ['cavalry', 6, 1], ['cavalry', 6, 7], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['cannon', 10, 2, 0, 'hold'], ['cannon', 10, 6, 0, 'hold']],
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 3], [3, 5]], choose: BANNERS,
  win: 'malin', bonus: 12,
  turns: [
    [1, [], J(null, '큰비로 강이 불어나 이틀을 머물렀다. 소식이 샐까 하여 백 명을 선양 쪽으로 보내 눈을 돌리게 하고, 카이위안의 길을 알아보니 비가 오지 않았다.'), G('하늘이 선양에는 비를 주고 카이위안에는 마른 길을 주었다. 고마운 일이다. 가자.')],
    [4, [come('cavalry-1', 'cavalry-2')], J(null, '동문을 다투는 사이, 다른 군사들은 사다리가 다 서기도 전에 성벽을 넘었다.')],
    [8, [startle('daming'), weaken(0.84, 'malin')], J(null, '마림이 죽었다. 사람과 재물을 거두는 데 사흘이 걸리고도 남았다. 누르하치는 남문 누각에 앉아 있다가 성과 집을 태우고 돌아갔다.')],
  ],
});

// 1619년 7월. 톄링.
export const tieling = war('톄링의 북문', 'daming', `
  ff......ccccc
  f.......c...c
  ....f...c...c
  ........c...c
  .............
  ........c...c
  ....f...c...c
  rr......c...c
  rrrrr...ccccc`, {
  me: [['nurhaci', 1, 4]],
  foe: [['yuchengming', 11, 4, 3, 'hold'], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 7, 4], ['cannon', 10, 3, 0, 'hold'], ['cannon', 10, 5, 0, 'hold'], ['musket', 9, 2, 0, 'guard'], ['musket', 9, 4, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['cavalry', 6, 1], ['archer', 9, 3, 0, 'guard']],
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 3], [3, 5]], choose: BANNERS,
  win: 'yuchengming',
  turns: [
    [1, [], J(null, '바깥 보루의 군사들은 성으로 뛰어들다 반이 길이 막혀 흩어졌다. 후금 군사는 방패 수레와 사다리를 벌여 성 북쪽을 쳤다.'), G('이 성은 이성량의 고향이다. …내 할아버지와 아버지의 일을 나는 하루도 잊은 적이 없다.')],
    [5, [come('cavalry-1')], X('yuchengming', '포를 쏘아라! 저 수레 뒤가 비어 있을 리 없다. 쏘고, 재고, 또 쏘아라!')],
    [8, [startle('daming'), weaken(0.86, 'yuchengming')], J(null, '성가퀴를 허물고 뛰어드니 사방이 무너졌다. 유성명과 두 유격, 군사들이 모두 죽었다.')],
  ],
});

// 그날 밤 곡식밭에 숨은 할하의 자이사이.
export const jaisaiField = war('곡식밭의 만 명', 'mongol', `
  ff.f......ff.
  f.f.f....f.f.
  ........f.ff.
  .cc........rr
  .c.........rr
  .cc.......rr.
  ........f.rr.
  f.f.f....frr.
  ff.f.....rrff`, {
  name: '할하', me: [['nurhaci', 2, 4]],
  foe: [['jaisai', 8, 4, 3], ['horsearcher', 7, 2], ['horsearcher', 7, 6], ['horsearcher', 8, 3], ['horsearcher', 8, 5], ['cavalry', 6, 4], ['cavalry', 6, 2], ['cavalry', 6, 6], ['cavalry', 9, 3], ['cavalry', 9, 4], ['horsearcher', 9, 1, 0, 'hold']],
  size: [7, 9], spots: [[3, 3], [3, 4], [3, 5], [2, 3], [2, 5], [4, 4], [1, 3], [1, 5]], choose: BANNERS,
  win: 'jaisai', bonus: 10,
  turns: [
    [1, [], J(null, '자이사이 등 스무 명이 만여 군사로 밤을 새워 달려와 밭에 숨었다가, 새벽에 말을 먹이러 나온 사람들을 쏘았다.'), J('nurhaci', '저것은 자이사이의 군사다. 나는 그에게 다섯 가지 원한이 있는데 이제 또 내 사람을 먼저 죽였다. 무엇을 뉘우치겠느냐!')],
    [4, [come('horsearcher-5')], X('jaisai', '성을 하나 빼앗고 곯아떨어진 줄 알았더니… 저 늙은이는 잠도 없느냐!')],
    [7, [startle('mongol'), weaken(0.84, 'jaisai')], J(null, '랴오허까지 쫓으니 물에 빠져 죽은 사람이 많았다. 자이사이와 두 아들을 사로잡아 종루에 가두었다. 여러 장수가 말했다. “한의 꿈이 맞았습니다.”')],
  ],
});
