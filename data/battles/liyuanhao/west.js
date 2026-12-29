import { C, G, H, S, WEST, X, YOUNG, come, fight, startle, weaken } from './kit.js';

// 1028년 5월, 감주. 스물여섯의 이원호가 홀로 군대를 이끌고 회흘의 도성을 덮쳤다.
export const ganzhouRaid = fight('감주의 습격', 'huihe', `
  mm.cccccc.mm
  m..c....c..m
  ...c....c...
  ...cc..cc...
  ............
  ..f......f..
  ............
  rrr......rrr
  rrrr....rrrr
  ............`, {
  name: '감주 회흘', me: [['liyuanhao', 5, 8], ['yeliyuqi', 7, 8]],
  foe: [['yeluoge', 6, 1, 1, 'guard'], ['ganzhouMinister', 5, 1, 0, 'guard'], ['horsearcher', 3, 5], ['horsearcher', 8, 5], ['cavalry', 5, 4], ['spear', 6, 4], ['archer', 4, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold']],
  size: [4, 5], spots: [[4, 8], [6, 8], [5, 9], [6, 9]], choose: YOUNG,
  win: 'yeluoge',
  turns: [
    [1, [], S(null, '스물 남짓한 나이에 홀로 군대를 이끌고 회흘의 야락격 카간을 습격하여 깨뜨리고 감주를 빼앗으니, 마침내 태자로 세워졌다.'), G('아버지께서 여러 해 두드리신 문이다. 두드리지 않고 들어간다. 말에게 재갈을 물려라.')],
    [4, [come('cavalry-1', 'spear-1')], X('yeluoge', '하주의 군대라고? 어제도 사신이 웃으며 다녀갔는데!')],
    [7, [weaken(0.86, 'yeluoge')], H(null, '야락격이 갑작스러워 성을 나와 달아났다. 이원호는 군사를 두어 그 땅을 지키게 하고 돌아왔다.')],
  ],
});

// 1032년 9월, 서량부(양주). 할아버지 이계천이 화살을 맞은 성이었다.
export const liangzhouGate = fight('양주로 가는 문', 'huihe', `
  mmm.cccc.mmm
  mm..c..c..mm
  m...c..c...m
  ....cc.c....
  ............
  .f..f....f..
  ............
  ......f.....
  ............
  .f........f.`, {
  name: '양주 회흘', me: [['liyuanhao', 5, 8], ['yeliyuqi', 7, 8]],
  foe: [['liangzhouChief', 5, 1, 1, 'guard'], ['cavalry', 3, 4], ['cavalry', 8, 4], ['horsearcher', 2, 3], ['horsearcher', 9, 3], ['spear', 6, 4], ['infantry', 6, 5], ['archer', 4, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold']],
  size: [4, 6], spots: [[4, 8], [6, 8], [5, 9], [6, 9], [7, 9]], choose: YOUNG,
  win: 'liangzhouChief',
  turns: [
    [1, [], H(null, '이덕명은 늘 양주를 되찾으려 했다. 송나라가 눈치챌까 하여 먼저 부족들에게 환경로를 치는 척하게 하고, 이원호에게 군사를 이끌고 양주를 치게 했다.'), G('할아버지께서 이 성을 얻고 화살에 돌아가셨다. 오늘은 성만 얻고 사람은 돌아간다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('liangzhouChief', '감주도 숙주도 돕지 않는구나. 우리끼리라도 물길을 지켜라!')],
    [7, [weaken(0.86, 'liangzhouChief')], H(null, '회흘은 형세가 외로워 막지 못하고 마침내 그 성을 빼앗겼다. 양주의 가축은 천하에 으뜸이라 했다.')],
  ],
});

// 1034년 7월, 경주 북쪽의 용마령. 후교보를 깨뜨린 데 대한 앙갚음이었다.
export const longmaRidge = fight('용마령의 기병 칠백', 'dasong', `
  mmmm....mmmm
  mmm......mmm
  mm...f....mm
  m..........m
  ......f.....
  ..f.........
  ............
  m....f.....m
  mm........mm
  mmm......mmm`, {
  me: [['liyuanhao', 6, 8], ['eyuXia', 4, 8]],
  foe: [['yangzunSong', 5, 1, 1], ['luxunSong', 7, 1, 1], ['cavalry', 4, 3], ['cavalry', 8, 3], ['cavalry', 6, 2], ['spear', 5, 4], ['archer', 7, 3], ['horsearcher', 9, 4]],
  size: [4, 6], spots: [[5, 8], [7, 8], [5, 9], [6, 9], [3, 8]], choose: YOUNG,
  win: 'yangzunSong luxunSong',
  turns: [
    [1, [], S(null, '유원채의 순검이 후교의 여러 보루를 깨뜨렸다. 이에 이원호가 원수를 갚는다며 군사를 일으켰다. 양준과 노훈이 군사 칠백으로 용마령에서 싸웠다.'), G('저들은 칠백이다. 그러나 봉화를 보고 올 자들은 칠백이 아니다. 서둘러라.')],
    [4, [come('horsearcher-1', 'archer-1')], X('yangzunSong', '삼십 년 만의 싸움이다. 물러서면 다음 삼십 년도 없다!')],
    [7, [weaken(0.86, 'yangzunSong', 'luxunSong')], S(null, '송나라 군대가 졌다. 환경로의 도감 제종구가 구원하러 나섰다.')],
  ],
});

// 같은 달, 절의봉. 도랑을 건너온 제종구를 사로잡았다.
export const jieyiPeak = fight('절의봉의 복병', 'dasong', `
  mmmmm..mmmmm
  mmm......mmm
  mf........fm
  ..f......f..
  ............
  rrrr..rrrrrr
  ............
  ..f......f..
  ............
  mm........mm`, {
  me: [['liyuanhao', 5, 1], ['eyuXia', 8, 1]],
  foe: [['qizongju', 5, 7, 1], ['wangwenSong', 6, 8, 1], ['cavalry', 4, 6], ['cavalry', 7, 6], ['spear', 5, 6], ['spear', 6, 6], ['infantry', 3, 7], ['archer', 8, 7], ['archer', 4, 8]],
  size: [5, 6], spots: [[6, 1], [2, 3], [9, 3], [1, 2], [10, 2], [4, 1]], choose: YOUNG,
  win: 'qizongju', bonus: 10,
  turns: [
    [1, [], S(null, '제종구와 조덕선, 왕문이 도우러 갔다. 절의봉에 이르렀을 때였다.'), H(null, '이원호가 군사를 숨기고 기다렸다. 통역하는 번관이 살펴보고 알렸으나 제종구는 듣지 않고 도랑을 건너왔다.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1', 'cavalry-2')], X('qizongju', '숨은 군사라고? 번관의 말을 다 믿으면 한 걸음도 못 간다. 건너라!')],
    [6, [startle('dasong'), weaken(0.84, 'qizongju')], G('다 건넜다. 이제 저 도랑은 우리 편이다. 북을 쳐라!')],
    [9, [], S(null, '복병이 일어나 제종구를 붙잡았다. 오래 지나서야 놓아 돌려보냈다.')],
  ],
});

// 1035년, 청당의 묘우성. 거짓 화의로 성문을 열게 하고 들어가 사람들을 죽였다.
export const maoniuCity = fight('묘우성의 열린 문', 'tubo', `
  mmmm.cccc.mm
  mmm..c..c..m
  mm...c..c..m
  m....cc.c...
  ............
  ..f......f..
  ............
  rrrrr..rrrrr
  ............
  ..f......f..`, {
  me: [['liyuanhao', 6, 8], ['yeliyuqi', 4, 8]],
  foe: [['maoniuLord', 6, 1, 1, 'guard'], ['spear', 7, 3, 0, 'guard'], ['spear', 7, 4], ['infantry', 5, 4], ['infantry', 9, 4], ['archer', 5, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['cavalry', 3, 5], ['cavalry', 10, 5], ['infantry', 6, 5]],
  size: [5, 7], spots: [[5, 8], [7, 8], [5, 9], [6, 9], [7, 9], [3, 8]], choose: WEST,
  win: 'maoniuLord',
  turns: [
    [1, [], S(null, '소노아에게 군사 이만 오천으로 곡시라를 치게 했으나 거의 다 죽고 소노아는 사로잡혔다. 이원호가 스스로 무리를 이끌고 묘우성을 쳤지만 한 달이 되도록 떨어뜨리지 못했다.'), X('maoniuLord', '소노아는 우리 움에 있다. 너도 자리를 비워 두었다!')],
    [4, [come('cavalry-1', 'cavalry-2')], G('한 달이다. 저 벽은 칼로 열리지 않는다. …말로 열겠다.')],
    [7, [startle('tubo'), weaken(0.84, 'maoniuLord')], S(null, '거짓으로 화의를 맺자고 하여 성문이 열리자, 마구 사람을 죽였다.')],
    [10, [], X('yeliyuqi', '…성안이 조용합니다. 항복할 사람도 남지 않았습니다. 다음 성은 결코 문을 열지 않을 겁니다.')],
  ],
});

// 1035년 11월, 청당에서 종가성으로. 안자라가 돌아갈 길을 끊었다.
export const twoHundredDays = fight('이백 일의 싸움', 'tubo', `
  mmmmm...mmmmm
  mmm.......mmm
  mm..f...f..mm
  m...........m
  ......f......
  ..f.......f..
  .............
  m....f..f...m
  mm.........mm
  mmmm.....mmmm`, {
  me: [['liyuanhao', 6, 8], ['yeliyuqi', 4, 7]],
  foe: [['anziluo', 6, 0, 1], ['zonggeLord', 7, 1, 1], ['cavalry', 4, 3], ['cavalry', 8, 3], ['cavalry', 3, 1], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 6, 2], ['archer', 5, 1], ['archer', 8, 1], ['horsearcher', 9, 3]],
  size: [5, 7], spots: [[5, 8], [7, 8], [5, 9], [6, 9], [7, 9], [8, 8]], choose: WEST,
  win: 'anziluo',
  turns: [
    [1, [], S(null, '청당과 안이, 종가, 대성령의 여러 성을 치던 때였다. 곡시라의 장수 안자라가 군사로 돌아갈 길을 끊으니, 이원호는 이백 일 넘게 밤낮으로 싸웠다.'), G('앞에는 청당, 뒤에는 안자라다. 뒤부터 친다. 집으로 가는 길이 그쪽이다.')],
    [4, [come('cavalry-3', 'horsearcher-1')], X('anziluo', '이백 일이 짧거든 삼백 일을 채워 주마! 산은 우리 것이고 눈도 우리 것이다!')],
    [8, [weaken(0.84, 'anziluo', 'zonggeLord')], S(null, '안자라가 졌다.'), H(null, '그러나 그때 이원호의 군량이 다해 굶어 죽은 군사가 많았다.')],
  ],
});

// 같은 겨울, 종가하. 강을 반쯤 건넜을 때 안자라가 물을 터뜨렸다.
export const zonggeFlood = fight('종가하의 물', 'tubo', `
  ..f.....mmmmm
  .........mmmm
  ..........mmm
  rrrr...rrrrrr
  rrrrr..rrrrrr
  rrrr..rrrrrrr
  ..........f..
  ...f.........
  .............
  mm.......mmmm`, {
  me: [['liyuanhao', 8, 7], ['yeliyuqi', 9, 6]],
  foe: [['anziluo', 11, 7, 1], ['cavalry', 12, 6], ['cavalry', 11, 8], ['horsearcher', 12, 8], ['spear', 5, 4, 0, 'guard'], ['spear', 5, 5, 0, 'guard'], ['infantry', 6, 3], ['archer', 7, 2], ['archer', 3, 2], ['cavalry', 4, 7], ['infantry', 4, 2]],
  size: [5, 7], spots: [[7, 7], [7, 6], [8, 8], [7, 8], [6, 7], [8, 6]], choose: WEST,
  win: { reach: [[0, 0], [0, 1], [1, 0], [1, 1]], to: '북쪽 언덕' }, bonus: 13,
  turns: [
    [1, [], H(null, '종가하에 이르러 반쯤 건넜을 때, 안자라가 몰래 사람을 시켜 물을 터뜨려 덮쳤다. 군대가 크게 무너졌다.'), G('물소리가 다르다. …활을 버리고 뛰어라! 북쪽 언덕까지 간다!')],
    [4, [come('spear-1', 'spear-2')], X('anziluo', '굶은 군대는 물에도 진다! 한 놈도 저 언덕에 올리지 마라!')],
    [7, [], X('yeliyuqi', '말 꼬리를 잡으십시오! 하나를 놓치면 뒤의 셋이 떠내려갑니다!')],
  ],
});

// 1035년 12월, 황수. 물이 얕은 곳에 꽂아 둔 깃발을 곡시라가 깊은 곳으로 옮겼다.
export const movedFlags = fight('옮겨진 깃발', 'tubo', `
  mm...cccc..mm
  m....c..c...m
  .....cc.c....
  .............
  ...f.....f...
  .............
  rrrrrrrrr..rr
  rrrrrrrr..rrr
  rrrrrrrrr..rr
  .............
  ..f......f...`, {
  theme: 'snow', me: [['liyuanhao', 5, 5], ['yeliyuqi', 7, 5]],
  foe: [['gusiluo', 6, 1, 1, 'guard'], ['anziluo', 7, 3, 1], ['cavalry', 3, 3], ['cavalry', 10, 3], ['cavalry', 9, 5], ['spear', 6, 3], ['infantry', 5, 3], ['horsearcher', 11, 4], ['archer', 5, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['spear', 9, 7, 0, 'guard']],
  size: [5, 7], spots: [[4, 5], [6, 5], [8, 5], [5, 4], [6, 4], [7, 4]], choose: WEST,
  win: { reach: [[0, 9], [0, 10], [1, 9]], to: '황수 건너편' }, bonus: 13,
  turns: [
    [1, [], C('곡시라')(null, '이원호가 쳐들어와 황수에 이르렀다. 곡시라는 적은 수로 맞설 수 없음을 알고 선주성에 틀어박혀 나오지 않으며, 몰래 이원호를 엿보아 그 속사정을 꽤 알아냈다.'), C('곡시라')(null, '이원호가 강을 건너며 깃발을 꽂아 얕은 곳을 표시했다. 곡시라는 몰래 사람을 보내 깊은 곳으로 옮겨 꽂았다.')],
    [3, [], G('성은 닫혔고 산은 얼었다. 물러난다. 깃발을 보고 건너라. 깃발이 있는 곳이 얕은…')],
    [5, [come('spear-2', 'anziluo')], X('gusiluo', '깃발은 거짓말을 하지 않네. 다만 누가 꽂았는지는 말해 주지 않지.')],
    [8, [], C('곡시라')(null, '크게 싸우다 이원호가 무너져 돌아갔다. 군사들이 깃발을 보고 건너다가 열에 여덟아홉이 빠져 죽었다. 이 뒤로 이원호는 감히 그 땅을 엿보지 못했다.')],
  ],
});

// 1036년 7월, 과주와 사주, 숙주. 하서의 끝까지 차지했다.
export const westernGates = fight('하서의 끝', 'huihe', `
  mm....cccc..
  m.....c..c..
  ......c..c..
  ......cc.c..
  ..f.........
  .........f..
  cc.cc.......
  c...c....f..
  c...c.......
  ccccc....f..`, {
  name: '하서의 도시들', theme: 'sand', me: [['liyuanhao', 10, 8], ['yeliyuqi', 11, 6]],
  foe: [['shazhouGeneral', 7, 1, 1, 'guard'], ['suzhouChief', 2, 7, 1, 'guard'], ['spear', 8, 4], ['spear', 2, 5], ['cavalry', 4, 5], ['cavalry', 6, 5], ['horsearcher', 3, 3], ['horsearcher', 6, 7], ['archer', 6, 3, 0, 'hold'], ['archer', 4, 6, 0, 'hold'], ['infantry', 5, 6]],
  size: [5, 7], spots: [[9, 8], [10, 7], [11, 8], [10, 9], [11, 7], [8, 8]], choose: WEST,
  win: 'shazhouGeneral suzhouChief',
  turns: [
    [1, [], H(null, '과주와 사주, 숙주는 본디 당나라의 귀의군이었다. 조씨가 자손 대대로 그 군대를 맡고 있었다. 이원호가 군사를 이끌고 치자 회흘에 구원을 청했으나 오지 않았다.'), G('여기서부터는 풀보다 모래가 많다. 그러나 비단을 실은 낙타는 모두 이 모래를 지난다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('shazhouGeneral', '이 땅의 굴에는 부처님이 천 분이나 계신다. 칼을 든 채 들어오지는 못한다!')],
    [7, [weaken(0.86, 'shazhouGeneral', 'suzhouChief')], H(null, '세 고을이 차례로 무너지니, 이원호가 하서의 땅을 모두 차지했다.')],
  ],
});

// 1036년 10월, 난주의 여러 부족을 치고 마함산까지 내려가 성을 쌓았다.
export const maxianMountain = fight('마함산까지', 'tubo', `
  mmmmm...mmmm
  mmm.......mm
  mm...f....mm
  m..........m
  ...f....f...
  ............
  rrrr..rrrrrr
  ............
  ..f......f..
  ............`, {
  name: '난주의 여러 부족', me: [['liyuanhao', 5, 8], ['yeliyuqi', 7, 8]],
  foe: [['maxianChief', 6, 0, 1, 'guard'], ['lanzhouChief', 5, 3, 1], ['infantry', 4, 4], ['infantry', 7, 4], ['spear', 5, 5], ['spear', 6, 5], ['archer', 3, 2], ['archer', 8, 2], ['cavalry', 9, 4], ['cavalry', 2, 4], ['horsearcher', 7, 1]],
  size: [5, 7], spots: [[4, 8], [6, 8], [5, 9], [6, 9], [4, 9], [8, 8]], choose: WEST,
  win: 'maxianChief lanzhouChief',
  turns: [
    [1, [], S(null, '이원호는 남쪽을 치고 싶었으나 곡시라가 뒤를 칠까 두려워했다. 그래서 다시 군사를 일으켜 난주의 여러 부족을 쳤다.'), G('곡시라와 송나라가 손을 잡으려면 이 골짜기를 지나야 한다. 여기에 성을 하나 놓으면 두 손이 떨어진다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('lanzhouChief', '우리는 청당의 백성도 하주의 백성도 아니다. 이 골짜기의 사람이다!')],
    [8, [weaken(0.86, 'maxianChief')], S(null, '마함산까지 쳐들어가 범천에 성을 쌓았다.'), H(null, '이로써 토번과 중국이 오가는 길이 끊겼다.')],
  ],
});
