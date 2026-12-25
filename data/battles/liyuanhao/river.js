import { C, G, H, LATE, RIVER, S, WAR, X, come, fight, startle, weaken } from './kit.js';

// 1041년 2월, 호수천. 길가의 은칠한 상자에서 비둘기 백여 마리가 날아올랐다.
export const haoshuiDoves = fight('호수천의 비둘기', 'dasong', `
  mmmm...f..mmmm
  mmm........mmm
  mm..f.......mm
  ..............
  ........f.....
  ..............
  .f............
  mm........f.mm
  mmm........mmm
  mmmmm..f.mmmmm`, {
  me: [['liyuanhao', 7, 0], ['yeliyuqi', 5, 1]],
  foe: [['renfu', 6, 7, 1], ['sangyi', 6, 4, 1], ['liusuSong', 8, 5, 1], ['renhuailiang', 5, 7, 1], ['cavalry', 5, 4], ['cavalry', 7, 4], ['cavalry', 9, 5], ['spear', 6, 5], ['spear', 7, 6], ['infantry', 5, 6], ['infantry', 8, 7], ['archer', 7, 8], ['archer', 5, 8]],
  size: [7, 9], spots: [[8, 1], [7, 1], [4, 2], [9, 2], [0, 3], [13, 3], [0, 5], [13, 5], [6, 1]], choose: WAR,
  win: 'renfu sangyi',
  turns: [
    [1, [], S(null, '이튿날 아침 임복과 상역이 호수천을 따라 서쪽으로 갔다. 길가에 은칠을 한 진흙 상자 몇 개가 단단히 봉해져 있고 안에서 푸드덕거리는 소리가 났다. 상역은 의심하여 열지 못했다. 임복이 와서 열게 하니 호루라기를 단 집비둘기 백여 마리가 날아올라 군대 위를 맴돌았다.'), G('올랐다. 저 새들이 도는 곳이 임복의 머리 위다. 모두 나가라!')],
    [3, [weaken(0.88, 'cavalry-1', 'cavalry-2')], S(null, '상역이 먼저 덤벼들고 가운데 군대가 뒤를 이어 아침부터 한낮까지 거세게 싸웠다.')],
    [5, [startle('dasong')], S(null, '진 가운데 갑자기 두 길이 넘는 큰 깃발이 섰다. 깃발이 오른쪽을 가리키면 오른쪽 복병이 나오고, 왼쪽을 가리키면 왼쪽 복병이 나와 양쪽에서 덮쳤다.')],
    [8, [weaken(0.82, 'renfu', 'sangyi', 'liusuSong', 'renhuailiang')], C('임복')(null, '임복은 화살을 열 군데 넘게 맞았다. 낮은 군관 유진이 혼자라도 빠져나가라고 권했다.'), C('임복')('renfu', '나는 대장이다. 군대가 졌으니 죽음으로 나라에 갚을 뿐이다.')],
  ],
});

// 같은 날, 산 너머 다섯 리의 농락천. 서로의 싸움을 끝내 알지 못했다.
export const longluoWall = fight('농락천의 흙담', 'dasong', `
  mmmm......mmmm
  mm..........mm
  m.....f......m
  ..............
  ..f........f..
  ..............
  .....cccc.....
  .....c..c.....
  m....c..c....m
  mmm........mmm`, {
  me: [['liyuanhao', 6, 0], ['yeliyuqi', 1, 3]],
  foe: [['wuyingSong', 6, 4, 1], ['wangguiSong', 3, 5, 2], ['zhaojin', 10, 5, 1], ['zhuguan', 6, 7, 1, 'hold'], ['gengfu', 7, 5], ['cavalry', 5, 4], ['cavalry', 11, 6], ['cavalry', 10, 7], ['spear', 7, 4], ['spear', 4, 5], ['infantry', 5, 5], ['archer', 7, 7, 0, 'hold'], ['archer', 8, 6, 0, 'hold']],
  size: [7, 9], spots: [[5, 0], [7, 0], [6, 1], [8, 1], [12, 2], [0, 3], [1, 2], [13, 3], [4, 1]], choose: WAR,
  win: 'wuyingSong wangguiSong zhaojin',
  turns: [
    [1, [], C('임복')(null, '이에 군사를 합쳐 주관과 무영을 쳤다. 싸움이 붙자 왕규가 사천을 이끌고 와서 서쪽에 진을 치고, 조진이 와정의 기병 이천을 이끌고 뒤이어 왔다.'), C('무영')(null, '무영은 앞에 반드시 복병이 있을 것이라 했으나 여러 장수가 듣지 않았다.')],
    [4, [come('cavalry-2', 'cavalry-3', 'zhaojin')], C('경부')('wuyingSong', '나는 마땅히 죽어야 하오. 그러나 그대는 글 읽는 관리라 싸움의 책임이 없는데, 어찌 나와 함께 죽으려 하오?'), C('경부')(null, '경부는 대답하지 않고 더욱 앞으로 나아가 태연히 지휘했다.')],
    [7, [weaken(0.82, 'wuyingSong', 'zhaojin')], C('왕규')('wangguiSong', '신이 나라를 저버린 것이 아니라 힘이 미치지 못한 것입니다. 오직 죽음으로 갚을 뿐입니다.')],
    [10, [weaken(0.82, 'wangguiSong')], C('임복')(null, '주관만이 군사 천여 명으로 백성의 집 담을 지키며 사방으로 활을 쏘았다. 마침 날이 저물어 적이 물러났다. 임복이 싸운 곳과 다섯 리 떨어졌으나 서로 진 것을 듣지 못했다.')],
  ],
});

// 1041년 7월, 인주. 삼십일 일 동안 에워쌌으나 떨어지지 않았다.
export const linzhouSiege = fight('인주의 마른 우물', 'dasong', `
  mm..ccccc..mm
  m...c...c...m
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  ....f...f....
  rr.........rr
  rrr.......rrr`, {
  me: [['liyuanhao', 6, 8], ['mieluo', 5, 8]],
  foe: [['wangkai', 6, 2, 2], ['wangjiSong', 5, 2, 1], ['spear', 6, 3], ['spear', 7, 2], ['infantry', 6, 1], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['cavalry', 1, 2], ['cavalry', 11, 2], ['horsearcher', 0, 3], ['horsearcher', 12, 3], ['infantry', 7, 1]],
  size: [6, 8], spots: [[7, 8], [4, 8], [6, 7], [5, 7], [7, 7], [8, 8], [6, 9]], choose: RIVER,
  win: { hold: 10 },
  turns: [
    [1, [], S(null, '가을에 이원호가 하동으로 돌아서서 인주와 부주를 쳤다.'), H(null, '먀라는 비단옷과 역의 말먹이를 청했다가 거절당하고, 서하와 통한다는 헐뜯음까지 들었다. 스스로 밝힐 길이 없자 이원호에게 가서 길잡이가 되었다.')],
    [4, [come('infantry-1', 'infantry-2')], C('왕개')(null, '왕개가 성에 올라 밤낮으로 막아 싸웠다.'), G('우물이 말랐다고 들었다. 서두르지 마라. 목마른 쪽이 먼저 나온다.')],
    [7, [come('horsearcher-1', 'horsearcher-2')], X('mieluo', '…저 성벽 위에 아는 얼굴이 많습니다. 제게 술을 나눠 주던 이도 있습니다.')],
    [10, [], C('왕개')(null, '에워싼 지 서른하루 만에 풀고 떠났다.')],
  ],
});

// 1041년 8월, 영원채. 인주와 부주 사이의 채가 무너졌다.
export const ningyuanFort = fight('영원채의 창고', 'dasong', `
  mmm..ccc.mmm
  mm..cc.c..mm
  m...c..c...m
  ....c.cc....
  ............
  .f........f.
  ............
  .....f......
  ............
  mm........mm`, {
  build: 'stockade', me: [['liyuanhao', 6, 8], ['yeliyuqi', 4, 8]],
  foe: [['wangshidan', 6, 1, 1, 'guard'], ['spear', 5, 3, 0, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 6, 4], ['infantry', 3, 3], ['infantry', 6, 2, 0, 'guard'], ['archer', 4, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['cavalry', 9, 3], ['cavalry', 2, 3]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 9], [6, 9], [7, 9], [8, 8], [3, 8]], choose: RIVER,
  win: 'wangshidan', bonus: 12,
  turns: [
    [1, [], H(null, '이원호는 죽고 다친 군사가 삼만이 넘고 짐을 수천이나 잃었다고 거짓말을 퍼뜨려 중국의 관리들을 방심하게 했다. 그러고는 굴야하 서쪽 산에 올랐다.'), G('우리가 졌다고 저들이 잔치를 벌였다더냐? 그 술이 깨기 전에 채 하나를 뽑는다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('wangshidan', '봉화가 오르지 않는다고? 그럼 북을 쳐라. 북도 없으면 솥이라도 쳐라!')],
    [7, [weaken(0.84, 'wangshidan')], H(null, '채주 왕세단과 감압 왕현을 죽이고 창고와 망루를 모두 불태웠다.')],
  ],
});

// 같은 달, 부주. 우물 없는 산성의 사람들이 밤마다 황하로 내려갔다.
export const fuzhouCliff = fight('부주의 물문', 'dasong', `
  mmm.cccccc.rr
  mm..c....c.rr
  m...c....c.rr
  ....cc.ccc.rr
  ............r
  ..f.......f.r
  ............r
  .....f.....rr
  ..........rrr
  mm.......rrrr`, {
  me: [['liyuanhao', 5, 8], ['yeliyuqi', 3, 8]],
  foe: [['zhejimin', 6, 1, 1], ['zhangjie', 10, 2, 2], ['zhangzhi', 7, 1, 0, 'guard'], ['spear', 6, 3], ['spear', 6, 2], ['spear', 10, 4], ['infantry', 10, 3], ['infantry', 7, 2], ['archer', 4, 2, 0, 'hold'], ['archer', 9, 2, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['cavalry', 10, 1]],
  size: [6, 8], spots: [[4, 8], [6, 8], [7, 8], [5, 9], [6, 9], [4, 9], [8, 8]], choose: RIVER,
  win: { hold: 9 },
  turns: [
    [1, [], H(null, '부주성은 산을 등져 험하고 단단했다. 동남쪽의 물문은 벼랑이 깎은 듯하고 아래로 큰 강이 흘렀다. 군사들이 벼랑의 좁은 길로 물고기처럼 줄지어 나아가니 성 위에서 화살과 돌이 쏟아졌다.')],
    [4, [come('zhangjie', 'cavalry-1')], C('장절')(null, '성의 서남쪽 모퉁이가 낮아 적이 오르려 하자 사람들이 “성이 무너졌다!” 하고 떠들었다. 장절이 담에 올라 크게 외치며 싸웠다. 화살이 오른쪽 눈에 맞고 세 군데를 다쳤으나 밤낮으로 지켰다.')],
    [7, [], C('장지')(null, '창고에 물들인 비단이 수천 단 있었다. 장지가 황제의 명이라 하고 지키는 군사들에게 나누어 주니, 모두 동쪽을 보고 절하며 만세를 불렀다. 적은 구원군이 온 줄 의심했다.'), G('만세라고? …우물도 없는 성에서 무엇이 저리 기쁘단 말이냐.')],
    [9, [], C('장지')(null, '도랑의 진흙을 마른풀 더미에 바르니, 적이 바라보고 물이 남는다고 여겼다. 죽고 다친 이가 많아 마침내 풀고 떠났다.')],
  ],
});

// 같은 달, 풍주. 구원 없는 외로운 성이 무너졌다.
export const fengzhouFall = fight('풍주의 외로운 성', 'dasong', `
  mm.ccccc..mm
  m..c...c...m
  ...c...c....
  ...cc.cc....
  ............
  .f.......f..
  ............
  ....f.......
  ............
  m..........m`, {
  me: [['liyuanhao', 6, 8], ['yeliyuqi', 4, 8]],
  foe: [['wangyuqing', 5, 1, 1, 'guard'], ['sunjiSong', 4, 1, 1, 'guard'], ['spear', 5, 3, 0, 'guard'], ['spear', 4, 4], ['spear', 6, 4], ['infantry', 5, 4], ['infantry', 8, 3], ['infantry', 5, 2, 0, 'guard'], ['archer', 3, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['cavalry', 9, 3], ['cavalry', 1, 3]],
  size: [6, 8], spots: [[5, 8], [7, 8], [5, 9], [6, 9], [7, 9], [8, 8], [3, 8]], choose: RIVER,
  win: 'wangyuqing sunjiSong',
  turns: [
    [1, [], S(null, '떨어뜨리지 못하자 군사를 이끌고 풍주를 쳤다. 성은 외롭고 구원이 없었다.'), X('wangyuqing', '인주도 부주도 버텼다. 우리만 못 버틸 까닭이 어디 있는가. …적어도 그 까닭을 내가 먼저 말하지는 않겠다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-2')], H(null, '이원호는 벼를 모조리 베고 땅에 묻은 곡식을 다 파냈다.')],
    [8, [weaken(0.84, 'wangyuqing', 'sunjiSong')], H(null, '지주 왕여경과 감압 손길, 지사 후수와 엄훈이 모두 죽었다. 마침내 그 성을 차지했다.')],
  ],
});

// 1042년 윤9월, 조복보. 울타리를 뽑고 변방의 도랑을 넘었다.
export const zhaofuFort = fight('조복보의 울타리', 'dasong', `
  mm..........mm
  m....f....f..m
  ..............
  ..ccc.........
  ..c.c....f....
  ..c...........
  ..............
  ......f.......
  .............m
  mmm........mmm`, {
  build: 'stockade', me: [['liyuanhao', 7, 1], ['yeliyuqi', 10, 2]],
  foe: [['liuzhanSong', 5, 6, 1], ['xiangjin', 4, 5, 1, 'guard'], ['caoying', 12, 7, 2], ['cavalry', 6, 5], ['cavalry', 7, 6], ['spear', 5, 5], ['spear', 4, 7], ['infantry', 6, 7], ['infantry', 11, 8], ['cavalry', 11, 6], ['archer', 3, 4, 0, 'hold'], ['archer', 5, 8]],
  size: [7, 8], spots: [[6, 1], [8, 1], [7, 0], [8, 2], [6, 0], [9, 1], [5, 2], [11, 3]], choose: WAR,
  win: 'liuzhanSong xiangjin',
  turns: [
    [1, [], S(null, '2년에 다시 크게 들어왔다.'), C('갈회민')(null, '유담과 향진이 조복보로 가다가 적을 만났다. 싸워 이기지 못하고 향가협으로 물러나 지켰다.'), G('갈회민은 장수를 넷으로 나누어 보냈다. 넷이면 네 번 이기면 된다.')],
    [4, [come('caoying', 'cavalry-3', 'infantry-2')], X('caoying', '유담이 벌써 무너졌다고? 길을 바꾸지 마라. 연기가 오르는 쪽으로 간다!')],
    [7, [weaken(0.86, 'liuzhanSong', 'xiangjin')], C('갈회민')(null, '적이 이미 울타리를 뽑고 변방의 도랑을 넘었다는 소식이 왔다. 갈회민은 정천채로 들어가 지켰다.')],
  ],
});

// 이튿날, 정천채. 다리를 끊고 샘의 위쪽을 막았다.
export const dingchuanDitch = fight('정천채의 끊긴 물', 'dasong', `
  mmm.......mmmm
  mm..........mm
  m....cccc....m
  .....c..c.....
  .....c..c.....
  .....cc.c.....
  ..............
  rrrrrr.rrrrrrr
  ..............
  mm..........mm`, {
  build: 'stockade', me: [['liyuanhao', 7, 9], ['yeliyuqi', 1, 3]],
  foe: [['caoying', 9, 4, 1], ['liuheSong', 4, 6, 1], ['gehuaimin', 6, 4, 1, 'hold'], ['zhaoxunSong', 7, 3, 1, 'hold'], ['spear', 10, 5], ['spear', 9, 3], ['infantry', 10, 3], ['cavalry', 3, 5], ['cavalry', 4, 4], ['cavalry', 9, 6], ['archer', 5, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['infantry', 7, 6]],
  size: [7, 9], spots: [[6, 9], [8, 9], [6, 8], [7, 8], [2, 2], [1, 5], [12, 3], [12, 5], [2, 4]], choose: WAR,
  win: 'caoying liuheSong',
  turns: [
    [1, [], C('갈회민')(null, '적이 널다리를 헐어 돌아갈 길을 끊고, 따로 스물네 길을 내어 군사를 보내 빙 둘러쌌다. 또 정천의 샘 위쪽을 끊어 무리를 주리고 목마르게 했다.'), C('갈회민')(null, '유하가 부족 군사를 이끌고 물 서쪽에서 싸웠으나 이기지 못하고 흩어졌다.')],
    [4, [come('liuheSong', 'cavalry-1', 'cavalry-2')], C('갈회민')(null, '먼저 날랜 군사로 가운데를 쳤으나 움직이지 않자, 돌아서서 조영의 군대를 쳤다.')],
    [7, [startle('dasong'), weaken(0.84, 'caoying', 'liuheSong')], C('갈회민')(null, '때마침 검은 바람이 동북쪽에서 일어 대오가 서로를 잃었다. 군사들이 다투어 성벽을 기어올랐다. 조영은 얼굴에 화살을 맞고 도랑에 떨어졌다.')],
    [10, [], C('갈회민')(null, '이날 밤 적이 불을 모아 성의 네 모퉁이를 에워싸고 외쳤다. “너는 총관청에서 진을 그리던 자가 아니냐? 군대를 잘 안다면서 내 포위 속에 들어왔으니, 이제 어디로 가려느냐!”')],
  ],
});

// 날이 밝자 갈회민이 달렸다. 장성의 도랑 앞에서 길이 끊겨 있었다.
export const changchengTrench = fight('장성의 도랑', 'dasong', `
  mmmm........mm
  mm...........m
  ....f......f..
  ..............
  .......f......
  ..............
  ..f...........
  ..............
  rrrrrrrrr.rrrr
  mm..........mm`, {
  me: [['liyuanhao', 9, 7], ['yeliyuqi', 11, 5]],
  foe: [['gehuaimin', 5, 4, 1], ['zhaoxunSong', 4, 3, 1], ['caoying', 6, 4, 1], ['cavalry', 6, 5], ['cavalry', 5, 5], ['cavalry', 7, 3], ['cavalry', 6, 3], ['spear', 4, 4], ['spear', 3, 4], ['infantry', 3, 3], ['infantry', 5, 2], ['horsearcher', 5, 3], ['archer', 3, 2]],
  size: [7, 9], spots: [[8, 7], [10, 7], [9, 6], [10, 6], [12, 4], [8, 6], [11, 6], [7, 7], [12, 6]], choose: WAR,
  win: 'gehuaimin', bonus: 13,
  turns: [
    [1, [], C('갈회민')(null, '새벽, 갈회민이 북소리를 기다리지 않고 말에 올랐다. 고삐를 잡고 말리는 이가 있자 칼을 뽑아 치려 했다. 군사들이 마침내 흩어졌다. 동남쪽으로 달려 장성의 도랑에 이르니 길은 이미 끊겨 있었다.'), G('도랑의 깊이는 예닐곱 길이다. 사람도 말도 날지 못한다. 천천히 조여라.')],
    [4, [weaken(0.88, 'caoying')], X('zhaoxunSong', '울타리를 치고 하루만 버티자 했습니다! …아닙니다. 이제 와서 할 말이 아니지요. 제가 앞에 서겠습니다.')],
    [8, [startle('dasong'), weaken(0.84, 'gehuaimin')], C('갈회민')(null, '적이 둘러싸니 마침내 여러 장수와 함께 모두 죽었다. 군사 구천사백여 명과 말 육백여 마리가 적에게 끊겼다.')],
    [11, [], S(null, '곧바로 위주에 이르러 크게 불태우고 빼앗아 돌아갔다.')],
  ],
});

// 1042년 10월, 팽양성 서쪽. 군사 오천의 경태가 산을 등지고 기다렸다.
export const pengyangHill = fight('팽양성 서쪽의 깃발', 'dasong', `
  mmm.......mmmm
  mm.........mmm
  m....f......mm
  ..............
  .........f....
  ..............
  ..f...........
  ...........f..
  mm...........m
  mmmm.......mmm`, {
  me: [['liyuanhao', 10, 6], ['nuoyishangdu', 11, 5]],
  foe: [['jingtai', 6, 2, 2], ['archer', 4, 1], ['archer', 8, 1], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 6, 3], ['cavalry', 3, 3], ['cavalry', 9, 2], ['horsearcher', 2, 4], ['horsearcher', 10, 2], ['infantry', 4, 5], ['spear', 3, 6]],
  size: [7, 8], spots: [[9, 6], [11, 6], [10, 7], [9, 7], [12, 6], [12, 5], [10, 5], [9, 5]], choose: LATE,
  win: { reach: [[0, 5], [0, 6], [0, 7]], to: '서쪽 골짜기' }, bonus: 14,
  turns: [
    [1, [], C('경태')(null, '적의 기병이 평량을 지나 반원에 이르렀다. 경태가 군사 오천을 이끌고 샛길로 달려가 팽양 서쪽에서 적을 만났다. 부하 장수가 물러나 성을 지키려 하자 경태가 허락하지 않고 산을 등지고 진을 쳤다.'), G('짐이 너무 많다. 소와 비단과 솥을 이고 싸우는 군대가 어디 있느냐? …있구나. 내 군대로구나.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], C('경태')(null, '경태는 몰래 기병 삼백을 좌우로 나누어 깃발을 벌여 세워 많은 군사처럼 보였다.')],
    [8, [], C('경태')(null, '적이 거짓으로 달아나자 장수들이 쫓자고 했다. 경태가 멈추고 군사를 보내 산을 뒤지게 하니 과연 복병이 있었다. 맞서 싸워 천여 명을 베었다.'), X('nuoyishangdu', '호수천의 수가 통하지 않습니다. 저 선비는 산부터 뒤졌습니다!')],
  ],
});
