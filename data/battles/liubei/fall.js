import { G, J, N, S, X, come, fight, sail, startle, weaken } from './kit.js';

// 219년부터 223년까지. 번성과 맥성, 이릉과 백제성.
// 『삼국지』 관우전·선주전·유봉전·조운전·양희전·양홍전과 우금전·서황전·여몽전·육손전·오주전을 따르고, 주창에는 『삼국지연의』를 더했다.
const GUAN = 'guanping zhoucang liaohua zhaolei xiahoulan';

// 청니와 심구. 양양을 두고 악진, 문빙과 다투었다. 때는 관우가 형주를 지키던 여러 해 동안이다.
export const qingni = sail('심구의 뱃길', 'wei', `
  mmmssssss.ff
  mmsssssss..f
  msssssssss..
  sssssssssss.
  sssssssssss.
  sssssssssss.
  sssssssssss.
  msssssssss..
  mmsssssss..f
  mmmssssss.ff`, {
  me: [['guanyu', 1, 4]],
  foe: [['wenpin', 8, 4, 3], ['yuejin', 9, 5, 3, 'hold'], ['nuseon', 6, 3], ['nuseon', 6, 6], ['kwaeseon', 5, 2], ['kwaeseon', 5, 7], ['nuseon', 8, 6]],
  size: [4, 5], spots: [[1, 5], [2, 4], [2, 5], [1, 3]], choose: GUAN,
  win: { hold: 8 },
  turns: [
    [1, [], S('문빙전')(null, '문빙은 악진과 함께 심구에서 관우를 쳐 공을 세웠다. 또 한진에서 관우의 짐을 치고 형성에서 그 배를 불태웠다.'), S('선주전')(null, '유비는 유장에게 보낸 편지에 “악진이 청니에서 관우와 맞서고 있다”고 적었다.')],
    [5, [], X('guanyu', '배는 잃어도 다시 만들면 된다. 강릉으로 가는 물길만은 내주지 마라.')],
  ],
});

// 번성 북쪽. 가을 장마에 일곱 군이 물에 잠겼다.
export const sevenArmies = sail('물에 잠긴 일곱 군', 'wei', `
  ssssssssssmm
  ssssssssssm.
  ssssssssss..
  ssssmssssss.
  sssssssmsss.
  sssssssssss.
  ssssmssssss.
  ssssssssss..
  ssssssssssm.
  ssssssssssmm`, {
  me: [['guanyu', 1, 4]],
  foe: [['yujin', 9, 4, 4, 'hold'], ['pangde', 7, 5, 5], ['kwaeseon', 5, 2], ['kwaeseon', 5, 7], ['kwaeseon', 6, 5], ['kwaeseon', 8, 3], ['kwaeseon', 8, 6]],
  names: { kwaeseon: '뗏목에 오른 병사' },
  size: [4, 5], spots: [[1, 5], [2, 4], [2, 5], [1, 3], [2, 3]], choose: GUAN,
  win: 'pangde yujin',
  turns: [
    [1, [], S('관우전')(null, '가을에 큰비가 내려 한수가 넘쳤다. 우금이 거느린 일곱 군이 모두 물에 잠겼다.'), S('우금전')(null, '평지의 물이 몇 길이나 되었다. 우금은 높은 곳에 올라 물을 바라보며 피할 데가 없었고, 관우가 큰 배를 타고 와서 쳤다.')],
    [3, [startle('wei')], S('방덕전')('pangde', '좋은 장수는 죽음을 겁내 구차히 살지 않고, 열사는 절개를 꺾어 목숨을 구하지 않는다. 오늘이 내가 죽을 날이다.')],
    [6, [come('yujin')], S('관우전')(null, '우금은 관우에게 항복하고, 관우는 또 장군 방덕을 베었다. 관우의 위세가 중원을 흔들었다.')],
  ],
});

// 번성. 물 위로 몇 판만 남은 성벽
export const fancheng = fight('몇 판만 남은 번성', 'wei', `
  rrrrrrrrrrrr.
  rrr......rr..
  rr..cccccc...
  r...c....c...
  ....c....c...
  .........c...
  .........c...
  ....c....c...
  r...c....c...
  rr..cccccc...
  rrr......rr..
  rrrrrrrrrrrr.`, {
  me: [['guanyu', 1, 5]],
  foe: [['caoren', 7, 5, 6, 'hold'], ['manchong', 7, 6, 4, 'hold'], ['spear', 4, 5, 0, 'guard'], ['spear', 4, 6, 0, 'guard'], ['infantry', 5, 5], ['archer', 5, 4, 0, 'hold'], ['archer', 5, 7, 0, 'hold'], ['cavalry', 11, 4], ['cavalry', 11, 7]],
  size: [4, 5], spots: [[2, 5], [2, 6], [1, 6], [1, 4], [1, 7]], choose: GUAN,
  win: { hold: 9 },
  turns: [
    [1, [], S('조인전')(null, '성은 물에 잠기지 않은 곳이 몇 판뿐이었다. 관우가 배를 타고 성에 다가가 여러 겹으로 에워쌌다.'), S('만총전')('manchong', '산골 물은 빠르니 오래가지 않을 것입니다. 지금 달아나면 황하 남쪽은 다시 나라의 것이 아닙니다.')],
    [5, [], S('조인전')('caoren', '성이 무너지지 않는 한 나는 여기서 나가지 않는다!')],
    [9, [], S('관우전')(null, '양과 겹, 육혼의 무리가 멀리서 관우의 인장을 받아 그 편이 되었다. 조조는 허도를 옮겨 그 날카로움을 피할 것까지 의논했다.')],
  ],
});

// 사총. 서황이 열 겹 녹각을 뚫고 들어왔다.
export const sizhong = fight('네 무덤의 서황', 'wei', `
  ff.....f....ff
  f..m......m..f
  ......c.......
  ......c.......
  ..............
  ..............
  ......c.......
  ......c.......
  f..m......m..f
  ff.....f....ff`, {
  me: [['guanyu', 3, 4]],
  foe: [['xuhuang', 10, 4, 6], ['yinshu', 11, 5, 3], ['zhugai', 11, 3, 3], ['spear', 8, 3], ['spear', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 7], ['infantry', 9, 5], ['archer', 11, 6]],
  size: [4, 5], spots: [[3, 5], [4, 4], [4, 5], [2, 4], [2, 5]], choose: GUAN,
  win: { hold: 9 },
  turns: [
    [1, [], S('서황전')(null, '적의 영채가 위두에 있고 따로 사총에 있었다. 서황은 위두를 친다고 소리치고 몰래 사총을 쳤다. 사총이 무너지려 하자 관우가 몸소 보병과 기병 5천을 이끌고 나왔다.')],
    [4, [], S('관우전 주 촉기')(null, '관우와 서황은 예부터 아끼는 사이였다. 멀리서 안부만 나누다가, 서황이 말에서 내려 영을 내렸다.'), S('관우전 주 촉기')('xuhuang', '관운장의 머리를 얻는 자에게 금 천 근을 준다.'), S('관우전 주 촉기')('guanyu', '큰형, 이게 무슨 말이오!'), S('관우전 주 촉기')('xuhuang', '이것은 나라의 일이오.')],
    [9, [], J(null, '손권이 관우의 뒤를 쳐서 강릉을 차지했다.')],
  ],
});

// 맥성. 돌아갈 곳을 잃었다.
export const maicheng = fight('맥성에서 나가는 길', 'wu', `
  mmmmf.....fmm
  mmmf.......fm
  mmf...ccc...f
  mf....c.c....
  f.....c.c....
  .............
  .............
  f...........f
  mf...f.....fm
  mmmf.....fmmm
  mmmmf...fmmmm`, {
  theme: 'night', me: [['guanyu', 7, 4], ['guanping', 7, 3]],
  foe: [['panzhang', 3, 6, 5], ['zhuran', 10, 6, 5], ['lvmeng', 11, 4, 5, 'hold'], ['mazhongWu', 5, 8, 3], ['spear', 3, 4], ['cavalry', 9, 7], ['infantry', 5, 6], ['infantry', 9, 5], ['archer', 7, 8]],
  size: [3, 4], spots: [[7, 5], [6, 5]], choose: 'zhaolei liaohua zhoucang',
  win: { hold: 7 },
  turns: [
    [1, [], S('오주전')(null, '관우는 당양으로 돌아와 서쪽 맥성을 지켰다. 손권이 항복을 권하자 거짓으로 항복하는 척, 성 위에 깃발과 허수아비를 세우고 달아났다. 군사가 흩어져 남은 것은 열 남짓한 기병뿐이었다.')],
    [4, [], X('guanping', '아버님, 북쪽 길에도 횃불이 보입니다.'), X('guanyu', '그러면 서쪽으로 가자. 형님은 서쪽에 계시다.')],
    [7, [], S('오주전')(null, '손권이 먼저 주연과 반장을 보내 그 길을 끊었다. 12월, 반장의 사마 마충이 장향에서 관우와 아들 관평, 도독 조루를 사로잡았다. 형주가 손권의 것이 되었다.')],
  ],
});

// 상용. 맹달이 위나라 군사와 함께 왔다.
export const shangyongLost = fight('버림받은 상용', 'wei', `
  mmmmf...fmmmm
  mmmf.....fmmm
  mmf.......fmm
  mf..ccc....fm
  f...c.c.....f
  .............
  ....c.c......
  f...ccc.....f
  mf.........fm
  mmmf.....fmmm`, {
  name: '위', me: [['liufeng', 5, 5]],
  foe: [['mengda', 10, 4, 5], ['xiahoushang', 11, 5, 4, 'hold'], ['xuhuang', 9, 6, 4], ['spear', 8, 3], ['spear', 8, 7], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 11, 3], ['infantry', 0, 5, 0, 'hold']],
  size: [3, 4], spots: [[5, 4], [5, 6], [4, 5], [3, 5]], choose: 'zhangzhu xiahoulan lifu chendao',
  win: { hold: 8 },
  turns: [
    [1, [], S('유봉전')(null, '유봉과 사이가 나빠지고 죄를 겁낸 맹달이 위나라에 항복했다. 위는 하후상과 서황을 맹달과 함께 보내 유봉을 쳤다.'), S('유봉전')('mengda', '옛말에 성긴 사람은 가까운 사이를 갈라놓지 못한다 했소. 그대는 한중왕에게 길 가는 사람일 뿐이오.')],
    [5, [], X('liufeng', '나는 구씨의 아들로 났으나 유씨의 아들로 살았다. 답장은 없다.')],
    [8, [], S('유봉전')(null, '신의가 배반하여 유봉은 깨져 성도로 돌아왔다. 유비는 맹달을 핍박하고 관우를 돕지 않은 것을 꾸짖었다. 제갈량의 권고로 죽음을 내리니, 유비가 그를 위해 눈물을 흘렸다.')],
  ],
});

// 무현과 자귀. 동쪽으로 나선 첫 싸움
export const wuzigui = fight('무협을 나서다', 'wu', `
  mmmmmmmmmmmmm
  mmmff..mmffmm
  mmf......ffmm
  mf........fmm
  ............m
  .............
  .............
  rrrrr........
  rrrrrrrrr....
  rrrrrrrrrrrrr`, {
  ours: '한', me: [['wuban', 1, 4], ['fengxi', 1, 5]],
  foe: [['liyi', 10, 4, 5], ['liue', 11, 5, 5, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['archer', 9, 3], ['archer', 10, 6]],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 6], [1, 6], [2, 3]], choose: 'zhangnan furong chenshi shamoke xiangchong zhaorong',
  win: 'liyi liue', bonus: 10,
  turns: [
    [1, [], J(null, '장무 원년 7월, 황제가 된 유비가 장수들을 이끌고 오를 쳤다. 손권이 화친을 청했으나 크게 노하여 받아들이지 않았다.')],
    [4, [come('liue')], J(null, '장군 오반과 풍습이 무현에서 이이와 유아를 쳐 깨뜨리고 자귀에 머물렀다. 무릉 오계의 사람들이 사신을 보내 군사를 청했다.')],
  ],
});

// 이도. 손환을 에워쌌다.
export const yidao = fight('이도에 갇힌 손환', 'wu', `
  mmf.....fffmm
  mf.........fm
  f....ccccc..f
  .....c...c...
  .....c...c...
  .............
  .....c...c...
  .....c...c...
  f....ccccc..f
  rrrr......rrr
  rrrrrrrrrrrrr`, {
  ours: '한', me: [['zhangnan', 1, 5]],
  foe: [['sunhuan', 7, 5, 6, 'hold'], ['spear', 5, 5, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['infantry', 6, 4], ['infantry', 6, 6], ['archer', 6, 3, 0, 'hold'], ['archer', 6, 7, 0, 'hold'], ['cavalry', 11, 3], ['cavalry', 11, 7]],
  size: [5, 6], spots: [[2, 5], [2, 4], [2, 6], [1, 4], [1, 6]], choose: 'shamoke wuban zhaorong chenshi xiangchong furong',
  win: { hold: 9 },
  turns: [
    [1, [], S('육손전')(null, '손환이 따로 이도에서 유비의 앞선 군사를 치다 에워싸였다. 육손에게 구원을 청했으나 육손은 아직 안 된다고 했다.')],
    [5, [], S('육손전')(null, '육손이 말했다. “안동은 군사의 마음을 얻었고 성은 굳고 양식도 넉넉하니 걱정할 것 없다. 내 계책이 펼쳐지면 구하지 않아도 절로 풀린다.”'), X('sunhuan', '문을 더 굳게 닫아라. 도독은 반드시 온다.')],
  ],
});

// 효정. 오반이 평지에서 싸움을 걸고 골짜기에 8천을 숨겼다.
export const xiaoting = fight('효정의 여섯 달', 'wu', `
  mmmmff....fff
  mmmf.......ff
  mmf....f....f
  mf...........
  f......cc....
  ........c....
  ........c....
  f......cc....
  mf...........
  mmf....f....f
  mmmf.......ff
  rrrrrrrrrrrrr`, {
  ours: '한', me: [['liubei', 1, 5], ['wuban', 4, 5]],
  foe: [['luxun', 11, 5, 5, 'hold'], ['handang', 9, 4, 4], ['xusheng', 9, 7, 4], ['spear', 7, 3], ['spear', 7, 8], ['infantry', 8, 5, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['archer', 10, 5, 0, 'hold'], ['archer', 10, 6, 0, 'hold']],
  size: [7, 8], spots: [[3, 4], [3, 6], [3, 5], [4, 4], [4, 6], [2, 6]], choose: 'fengxi zhangnan shamoke furong chenshi xiangchong zhaorong maliang',
  win: 'handang xusheng',
  turns: [
    [1, [], S('육손전')(null, '유비는 무협에서 이릉 어귀까지 수십 영채를 이었다. 먼저 오반에게 수천 명으로 평지에 영채를 세워 싸움을 걸게 했다.'), S('황권전')(null, '황권이 자신을 앞세우고 뒤에 머무르라 했으나, 유비는 따르지 않고 황권에게 강 북쪽을 맡겼다.')],
    [4, [], S('육손전')('luxun', '이것은 반드시 속임수가 있다. 두고 보자.')],
    [7, [], S('육손전')(null, '꾀가 통하지 않은 것을 안 유비는 골짜기에 숨긴 군사 8천을 끌어냈다. 정월부터 6월까지 싸움은 끝나지 않았다.')],
  ],
});

// 이릉. 띠풀 한 묶음씩에 붙은 불
export const yiling = fight('마흔 영채의 불', 'wu', `
  mmmmmf.....fff
  mmmmf...c...ff
  mmmf..c...c..f
  mmf...........
  ....c...c...c.
  ..............
  ..............
  ....c...c...c.
  mmf...........
  mmmf..c...c..f
  mmmmf...c...ff
  rrrrrrrrrrrrrr`, {
  ours: '한', theme: 'night', me: [['liubei', 9, 5]],
  foe: [['luxun', 13, 5, 6], ['handang', 11, 2, 4], ['xusheng', 11, 9, 4], ['panzhang', 11, 6, 4], ['spear', 6, 3], ['spear', 6, 8], ['cavalry', 8, 2], ['cavalry', 8, 9], ['archer', 12, 4], ['infantry', 2, 5, 0, 'guard'], ['infantry', 2, 6, 0, 'guard']],
  size: [6, 7], spots: [[8, 5], [9, 6], [8, 6], [7, 5], [7, 6], [9, 7]], choose: 'fengxi zhangnan shamoke furong chenshi maliang xiangchong zhaorong wuban',
  win: { reach: [[0, 4], [0, 5], [0, 6], [0, 7]], to: '마안산으로 가는 길' },
  turns: [
    [1, [startle('shu')], S('육손전')(null, '육손이 군사마다 띠풀 한 묶음을 들게 하여 불로 공격했다. 한꺼번에 불길이 오르자 모든 군사를 이끌고 함께 쳤다.')],
    [3, [weaken(0.92, 'liubei')], S('육손전')(null, '장남과 풍습, 오랑캐 왕 사마가 들을 베고 마흔이 넘는 영채를 깨뜨렸다.')],
    [6, [], X('liubei', '7백 리에 세운 영채가 하룻밤에…….')],
  ],
});

// 마안산. 산 위에 둥글게 진을 쳤다.
export const maanshan = fight('마안산의 하룻밤', 'wu', `
  ff..........ff
  f....ffff....f
  ....ffmmff....
  ...ff....ff...
  ...f......f...
  ...f......f...
  ...ff....ff...
  ....ffmmff....
  f....ffff....f
  ff..........ff`, {
  ours: '한', theme: 'night', me: [['liubei', 6, 4]],
  foe: [['luxun', 13, 4, 6], ['zhuran', 0, 5, 5], ['panzhang', 6, 9, 4], ['handang', 7, 0, 4], ['spear', 11, 3], ['spear', 11, 6], ['infantry', 2, 3], ['infantry', 2, 6], ['archer', 12, 5], ['archer', 1, 4]],
  size: [5, 6], spots: [[7, 4], [6, 5], [7, 5], [5, 4], [8, 5]], choose: 'furong zhaorong xiangchong chenshi maliang wuban',
  win: { hold: 7 },
  turns: [
    [1, [], S('육손전')(null, '유비는 마안산에 올라 군사를 둘러 세웠다. 육손이 여러 군사를 재촉해 사방에서 조이니 흙이 무너지고 기와가 깨지듯 하여 죽은 이가 만으로 헤아렸다.')],
    [7, [], S('육손전')(null, '유비는 밤을 타 달아났다. 역참 사람들이 징과 갑옷을 져다 길목에서 불태워 뒤를 끊어, 겨우 백제성에 들어갔다.'), S('육손전')('liubei', '내가 육손에게 꺾이다니, 어찌 하늘의 뜻이 아니겠는가!')],
  ],
});

// 물러나는 길. 부융이 뒤를 끊고, 정기는 강에서 싸웠다.
export const rearguard = fight('한나라 장군이 항복하겠느냐', 'wu', `
  mmmmf....fmmm
  mmmf......fmm
  mmf........fm
  mf..........f
  .............
  .............
  .............
  rrrrrr...rrrr
  rrrrrrrrrrrrr`, {
  ours: '한', me: [['furong', 5, 4]],
  foe: [['panzhang', 10, 4, 5], ['dingfeng', 11, 5, 4], ['spear', 8, 3], ['spear', 8, 6], ['infantry', 9, 4], ['infantry', 9, 5], ['cavalry', 10, 2], ['cavalry', 10, 6], ['archer', 11, 3]],
  size: [3, 4], spots: [[5, 5], [5, 3], [4, 4], [4, 5]], choose: 'chengji zhaorong xiangchong chenshi',
  win: { hold: 7 },
  turns: [
    [1, [], S('양희전')(null, '유비가 물러나자 부융이 뒤를 끊고 막아 싸웠다. 군사가 모두 죽자 오나라 장수가 항복하라고 했다.')],
    [3, [], S('양희전')(null, '정기는 강을 거슬러 돌아갔다. 누군가 배를 풀어 가볍게 가라 하니 답했다. “나는 군중에서 적을 보고 달아난 적이 없다. 하물며 천자를 따르는 길이겠느냐.”')],
    [5, [], S('양희전')('furong', '오나라 개들아! 어찌 한나라 장군이 항복하겠느냐!')],
  ],
});

// 영안. 조운이 강주에서 달려왔다.
export const yongan = fight('영안에 온 조운', 'wu', `
  mmmmmf...fmmm
  mmmf......fmm
  mf..ccc....fm
  f...c.c.....f
  ....c.c......
  .............
  .............
  f...........f
  rrrrr.....rrr
  rrrrrrrrrrrrr`, {
  ours: '한', me: [['zhaoyun', 1, 5]],
  foe: [['xusheng', 9, 5, 5], ['panzhang', 10, 4, 5], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 8, 3], ['infantry', 8, 7], ['cavalry', 9, 2], ['archer', 11, 5], ['archer', 11, 3]],
  size: [6, 7], spots: [[2, 5], [2, 6], [1, 6], [1, 4], [3, 5], [1, 3]], choose: 'mazhong xiangchong wuban zhaorong chenshi zhangyiBogong liyan',
  win: 'xusheng panzhang',
  turns: [
    [1, [], S('조운별전')(null, '유비가 자귀에서 지자 조운이 군사를 이끌고 영안까지 나아갔다. 오나라 군사는 이미 물러나 있었다.'), S('육손전')(null, '서성, 반장, 송겸 들은 다투어 글을 올려, 유비를 반드시 잡을 수 있으니 다시 치자고 청했다.')],
    [5, [weaken(0.9, 'xusheng', 'panzhang')], X('zhaoyun', '그때 말린 말이 옳았다고 하지 마시오. 지금은 폐하를 모시는 일만 있소.')],
  ],
});

// 임공과 남안. 황원의 반란
export const huangyuanRevolt = fight('남안협의 황원', 'bandit', `
  mmmmf..rrr.fm
  mmmf...rrr..f
  mmf...rrr....
  mf....rrr....
  f............
  .............
  mf....rrr....
  mmf...rrr....
  mmmf...rrr..f
  mmmmf..rrr.fm`, {
  ours: '한', name: '황원', me: [['chenhu', 1, 4], ['zhengchuo', 1, 5], ['yanghong', 2, 4]],
  foe: [['huangyuan', 10, 4, 7], ['spear', 6, 4], ['spear', 6, 5], ['infantry', 8, 4], ['infantry', 8, 5], ['cavalry', 9, 2], ['cavalry', 9, 7], ['archer', 11, 5], ['archer', 11, 3]],
  size: [5, 6], spots: [[2, 5], [2, 3], [2, 6]], choose: 'zhangyiBogong feiguan zhangyi mazhong',
  win: 'huangyuan',
  turns: [
    [1, [], S('양홍전')(null, '한가태수 황원은 유비가 앓는다는 말을 듣고 뒷일을 겁내 군을 들어 배반하고 임공성을 불태웠다. 제갈량이 영안에 문병하러 가서 성도는 비어 있었다.'), S('양홍전')('yanghong', '황원은 본디 사납고 은혜와 믿음이 없으니 멀리 가지 못합니다. 물을 타고 동쪽으로 내려갈 테니 남안의 골짜기 어귀에서 막으면 잡힙니다.')],
    [6, [weaken(0.86, 'huangyuan')], S('양홍전')(null, '진홀과 정작이 그 말대로 하여 과연 황원을 사로잡았다.')],
  ],
});
