import { B, G, LATE, N, NORTH, O, T, X, come, fight, startle, weaken } from './kit.js';

// 758년 7월, 황하 가. 안수충을 사로잡았다.
export const riverbankCaptive = fight('황하 가의 안수충', 'dayan', `
  ...f......f.
  ............
  ............
  ..f....f....
  ............
  ...........f
  ............
  .....f......
  ............
  rrrrrrrrrrrr`, {
  me: [['guoziyi', 5, 8], ['puguhuaien', 7, 7]],
  foe: [['anshouzhong', 6, 1, 1], ['cavalry', 4, 2], ['cavalry', 8, 2], ['cavalry', 2, 4], ['cavalry', 10, 3], ['spear', 6, 3], ['horsearcher', 5, 0], ['infantry', 5, 4], ['infantry', 8, 4], ['horsearcher', 9, 1]],
  size: [6, 8], spots: [[4, 8], [6, 8], [5, 7], [8, 8], [4, 7], [6, 7]], choose: NORTH,
  win: 'anshouzhong',
  turns: [
    [1, [], O(null, '건원 원년 7월, 곽자의가 황하 가에서 적을 깨뜨리고 안수충을 사로잡아 바쳤다.'), G('청거에서 나를 이긴 사람이다. 죽이지 말고 데려와라. 얼굴을 보고 싶다.')],
    [4, [come('cavalry-3', 'cavalry-4')], X('anshouzhong', '구천으로 십만을 잡은 진이다! 가운데를 쳐 보아라, 어서!')],
    [7, [startle('dayan'), weaken(0.86, 'anshouzhong')], X('puguhuaien', '두 번은 안 속는다. 머리와 꼬리부터 쳤지. 자, 뱀 양반, 말에서 내리시오.')],
  ],
});

// 10월, 행원에서 황하를 건너 획가의 안태청을 깨뜨렸다.
export const huojiaCrossing = fight('행원 나루 건너', 'dayan', `
  .ccccc....f.
  .c...c......
  .c.c.c......
  .cc.cc...f..
  ............
  ..f.........
  ......f.....
  ............
  .........f..
  rrrrrrrrrrrr`, {
  me: [['guoziyi', 7, 8], ['puguhuaien', 6, 7]],
  foe: [['antaiqing', 3, 1, 1, 'guard'], ['spear', 3, 3, 0, 'guard'], ['spear', 4, 4], ['infantry', 5, 5], ['infantry', 2, 4], ['archer', 2, 3, 0, 'hold'], ['archer', 5, 2, 0, 'hold'], ['cavalry', 8, 4], ['cavalry', 9, 2], ['cavalry', 7, 3]],
  size: [6, 8], spots: [[5, 8], [8, 8], [6, 8], [7, 7], [8, 7], [5, 7]], choose: NORTH,
  win: 'antaiqing', bonus: 12,
  turns: [
    [1, [], T(null, '곽자의가 행원에서 황하를 건너 동쪽으로 획가에 이르러 안태청을 깨뜨리니 사천을 베고 오백을 사로잡았다. 안태청은 위주로 달아났다.'), G('아홉 군대 가운데 우리가 맨 먼저 건넜다. 뒤에 오는 이들이 발 디딜 곳을 만들어 두자.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('antaiqing', '강을 등지고 싸우겠다고? 좋다, 물맛을 보여 주마!')],
    [8, [startle('dayan')], X('antaiqing', '위주로 간다! 거기는 성이 높다. 성이 높으면… 좀 낫겠지!')],
  ],
});

// 위주. 활 잘 쏘는 삼천 명을 담 안쪽에 숨겼다.
export const wallArchers = fight('담 안쪽의 삼천 명', 'dayan', `
  ....f......f..
  ..............
  ..............
  .f.....f......
  ..............
  ..............
  ...cccccccc...
  ...c......c...
  ...c......c...
  ..............`, {
  build: 'stockade', me: [['guoziyi', 7, 5], ['puguhuaien', 5, 5]],
  foe: [['anqingxu', 7, 0, 1, 'guard'], ['cuiqianyou', 4, 1, 1], ['tianchengsi', 10, 1, 1], ['anqinghe', 7, 2, 1], ['cavalry', 5, 3], ['cavalry', 9, 3], ['spear', 6, 2], ['spear', 8, 2], ['infantry', 3, 2], ['infantry', 11, 2], ['cavalry', 2, 1], ['cavalry', 12, 1]],
  size: [7, 8], spots: [[4, 6], [6, 6], [8, 6], [9, 6], [6, 7], [8, 7]], choose: 'wallShooter ' + NORTH,
  win: 'anqingxu anqinghe',
  turns: [
    [1, [], T(null, '안경서가 업성의 칠만을 모두 일으켜 위주를 구하러 왔다. 위는 최건우, 아래는 전승사, 가운데는 안경서가 맡았다.'), T('guoziyi', '내가 물러나면 적이 반드시 쫓아올 것이다. 너희는 그때 담에 올라 북을 치고 외치며 쏘아라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], X('anqingxu', '달아난다! 늙은이가 달아난다! 쫓아라!')],
    [5, [startle('dayan'), weaken(0.82, 'cavalry-1', 'cavalry-2', 'spear-1', 'spear-2', 'anqinghe')], T(null, '적이 담 아래에 이르자 숨은 군사가 일어나 쏘니 화살이 비 오듯 했다. 적이 돌아서 달아나자 곽자의가 다시 쫓아 크게 깨뜨리고, 안경서의 아우 안경화를 사로잡았다. 드디어 위주를 빼앗았다.')],
  ],
});

// 업성 앞의 수사강. 안경서가 남은 무리를 거두어 다시 막았다.
export const sorrowRidge = fight('수사강의 두 번째 진', 'dayan', `
  mm..cccccc.m
  m...c....c..
  ....cc.ccc..
  ............
  ..mm....mm..
  .mmm....mmm.
  ..mm.f..mm..
  ............
  ............
  .f........f.`, {
  me: [['guoziyi', 6, 8], ['puguhuaien', 5, 7]],
  foe: [['xuesong', 6, 3, 1], ['tianchengsi', 9, 3, 1], ['cuiqianyou', 3, 3, 1], ['spear', 5, 4], ['spear', 6, 4], ['infantry', 4, 4], ['infantry', 7, 4], ['archer', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold'], ['cavalry', 1, 4], ['cavalry', 11, 4], ['cavalry', 6, 1]],
  size: [7, 8], spots: [[4, 8], [7, 8], [6, 7], [7, 7], [4, 7], [8, 8]], choose: NORTH,
  win: 'xuesong tianchengsi cuiqianyou',
  turns: [
    [1, [], T(null, '안경서가 달아나자 곽자의 등이 업성까지 쫓았다. 허숙기와 동진, 왕사례와 설겸훈이 군사를 이끌고 뒤이어 왔다. 안경서는 남은 무리를 거두어 수사강에서 막다가 또 졌다.'), X('tianchengsi', '내 무릎은 아무에게나 굽히지 않는다. 곽자의라는 이름만은 외워 두마.')],
    [5, [weaken(0.88, 'spear-1', 'spear-2')], X('xuesong', '사사명에게 사람을 보내야 하오. 도와주면 황제 자리를 준다고 하시오. 다른 줄 것이 없지 않소!')],
    [8, [startle('dayan')], T(null, '앞뒤로 삼만을 베고 천 명을 사로잡았다. 안경서는 성에 들어가 굳게 지키고, 설숭을 보내 사사명에게 구원을 청했다.')],
  ],
});

// 759년 3월 6일, 업성 북쪽의 안양하. 큰바람이 두 군대를 함께 흩었다.
export const anyangWind = fight('안양하의 큰바람', 'dayan', `
  ..f........f..
  ..............
  .....f........
  ..............
  .........f....
  ..............
  .f............
  ..............
  rrrrr..rrr..rr
  rrrrr..rrr..rr`, {
  theme: 'sand', me: [['guoziyi', 7, 7], ['puguhuaien', 5, 6]],
  foe: [['shisiming', 7, 0, 1], ['zhouzhi', 4, 1, 1], ['cavalry', 5, 2], ['cavalry', 9, 2], ['cavalry', 3, 2], ['cavalry', 11, 2], ['spear', 7, 2], ['horsearcher', 2, 1], ['horsearcher', 12, 1], ['infantry', 6, 1], ['infantry', 8, 1], ['cavalry', 7, 3]],
  size: [6, 8], spots: [[6, 7], [8, 7], [5, 7], [6, 6], [8, 6], [9, 7]], choose: 'liguangbi ' + NORTH,
  win: { hold: 8 },
  turns: [
    [1, [], T(null, '관군 육십만이 안양하 북쪽에 진을 쳤다. 사사명이 날랜 군사 오만으로 오니, 떠도는 군사쯤으로 여겨 마음에 두지 않았다. 사사명이 곧장 나아와 힘껏 쳤다.'), G('총대장이 없으니 누가 먼저 나갈지도 정해지지 않았다. 우리는 앞이 뚫릴 때를 막는다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-5')], T(null, '이광필과 왕사례, 허숙기, 노경이 먼저 싸워 죽고 다친 이가 서로 반이었다. 노경은 화살에 맞았다. 곽자의가 그 뒤를 이었으나 미처 진을 치지 못했다.')],
    [7, [startle('dayan'), weaken(0.8, 'shisiming', 'zhouzhi')], T(null, '큰바람이 갑자기 일어 모래가 날리고 나무가 뽑히며 낮이 밤처럼 어두워져 코앞을 알아볼 수 없었다. 두 군대가 크게 놀라 관군은 남쪽으로, 적은 북쪽으로 무너졌다.')],
  ],
});

// 765년 10월, 경양. 만여 명이 겹겹이 에워싸였다. 곽자의는 철기 이천으로 안팎을 드나들었다.
export const jingyangRing = fight('경양의 기병 이천', 'huihe', `
  ...f.......f..
  ..............
  .f............
  ....cccccc....
  ....c....c....
  ....c....c....
  ....ccc.cc....
  ............f.
  ..f...........
  ......f.......`, {
  me: [['guoziyi', 7, 5], ['hunzhen', 6, 5], ['baiyuanguang', 7, 4]],
  foe: [['yaogeluo', 7, 9, 1, 'guard'], ['mazhongying', 7, 0, 1, 'guard'], ['cavalry', 2, 4, 0, undefined, '토번 기병'], ['cavalry', 11, 4], ['horsearcher', 3, 7], ['horsearcher', 10, 8], ['cavalry', 5, 1, 0, undefined, '토번 기병'], ['spear', 9, 1, 0, undefined, '토번 창병'], ['cavalry', 1, 6], ['cavalry', 12, 6], ['horsearcher', 8, 8], ['archer', 3, 1, 0, undefined, '토번 궁병']],
  size: [7, 8], spots: [[5, 4], [8, 4], [5, 5], [8, 5], [6, 4], [7, 6]], choose: 'guoxi liguochen weichuyu gaoshengTang zhuyuancong lihuaiguang zhaofu shuofangHealer',
  win: { hold: 8 },
  turns: [
    [1, [], O(null, '복고회은이 회흘과 토번, 당항을 꾀어 삼십여만으로 내려왔다. 곽자의가 하중에서 불려 와 경양에 이르렀을 때 적의 기병이 이미 에워쌌다. 곽자의의 군대는 만여 명이었다.'), O(null, '이국신과 고승이 동쪽, 위초옥이 남쪽, 진회광이 서쪽, 주원종이 북쪽을 막고, 곽자의가 갑옷 입은 기병 이천으로 앞뒤 좌우를 드나들었다.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-2')], O('yaogeluo', '저 사람은 누구냐?'), O(null, '“곽 영공이시다.” 하자 회흘 사람들이 놀라 말했다. “영공이 살아 계시느냐? 복고회은은 천자도 영공도 세상을 떠났다고 했다.”')],
    [6, [weaken(0.86, 'cavalry-2', 'horsearcher-1', 'horsearcher-2', 'horsearcher-3')], G('…살아 있다는 것을 저들이 알았다. 그것만으로도 오늘 나온 값은 했다. 문을 지켜라, 해가 진다.')],
  ],
});

// 며칠 뒤, 영대현 서쪽의 들판. 회흘과 함께 토번을 쫓았다.
export const lingtaiPlain = fight('영대의 서쪽 벌판', 'tubo', `
  mmm.......mmmm
  mm..........mm
  ......f.......
  ..............
  ..f........f..
  ..............
  .......f......
  ..............
  .f..........f.
  ..............`, {
  theme: 'snow', me: [['guoziyi', 7, 9], ['baiyuanguang', 5, 8], ['yaogeluo', 9, 8]],
  foe: [['shangjiexizan', 7, 1, 1, 'guard'], ['mazhongying', 5, 1, 1, 'guard'], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 5, 3], ['infantry', 9, 3], ['archer', 6, 2], ['archer', 8, 2], ['cavalry', 3, 2], ['cavalry', 11, 2], ['cavalry', 4, 4], ['cavalry', 10, 4], ['infantry', 7, 4]],
  size: [7, 9], spots: [[6, 9], [8, 9], [6, 8], [8, 8], [4, 8], [10, 8]], choose: LATE.replace('baiyuanguang ', ''),
  win: 'shangjiexizan mazhongying',
  turns: [
    [1, [], T(null, '토번은 이 말을 듣고 밤에 군사를 이끌고 달아났다. 약갈라가 무리를 거느려 쫓고, 곽자의는 백원광에게 날랜 기병으로 함께하게 하고 대군으로 그 뒤를 이었다.'), B('회흘')(null, '달이 밝아 적이 알아챌까 걱정하니 회흘이 무당을 시켜 바람과 눈을 불렀다.')],
    [4, [weaken(0.84, 'archer-1', 'archer-2', 'infantry-1', 'infantry-2')], B('회흘')(null, '날이 밝아 싸우니 토번 군사가 모두 얼어 활을 쓰지 못하고, 모포를 두른 채 천천히 나아왔다.'), X('yaogeluo', '우리 무당이 말했소. 큰사람 하나를 보고 돌아가게 될 거라고. 눈은 덤이오!')],
    [8, [startle('tubo'), weaken(0.86, 'shangjiexizan', 'mazhongying')], O(null, '토번 십여만을 크게 깨뜨려 오만을 베고 만 명을 사로잡았다. 끌려가던 남녀 사천 명을 되찾고, 얻은 소와 양과 말이 삼백 리에 끊이지 않았다.')],
  ],
});

// 767년 10월, 영주. 물러가는 토번을 길목에서 쳤다. 두 당서의 곽자의전과 통감의 현장 지휘관 기록이 갈린다.
export const lingzhouRoad = fight('영주로 가는 길목', 'tubo', `
  ..cccc......mm
  ..c..c.......m
  ..cc.c....f...
  ..............
  rrrrrrr.rrrr..
  rrrrrrr..rrr..
  .......f......
  ..............
  ...f.......f..
  mm..........mm`, {
  me: [['guoziyi', 7, 8], ['hunzhen', 5, 7]],
  foe: [['tuboCommander', 8, 3, 1], ['tuboRearguard', 5, 3, 1], ['spear', 7, 4], ['spear', 8, 5], ['infantry', 6, 3], ['infantry', 9, 3], ['archer', 7, 2], ['archer', 10, 3], ['cavalry', 4, 6], ['cavalry', 10, 6], ['cavalry', 12, 4], ['cavalry', 7, 6], ['horsearcher', 6, 2]],
  size: [7, 9], spots: [[6, 8], [8, 8], [4, 8], [6, 7], [8, 7], [9, 8], [9, 7]], choose: LATE.replace('hunzhen ', ''),
  win: 'tuboCommander tuboRearguard',
  turns: [
    [1, [], T(null, '토번 수만이 영주를 에워싸고 떠도는 기병이 반원과 의록까지 왔다. 곽자의가 하중에서 갑옷 입은 군사 삼만을 이끌고 경양에 머무르니 서울이 문을 닫아걸었다.'), G('세는나이로 일흔하나일세. 말에 오를 때는 부축을 받지만, 내릴 때는 아직 혼자 내리네.')],
    [5, [come('cavalry-3', 'cavalry-4')], X('hunzhen', '영공, 저기 피리 소리가 들립니다. 저들은 돌아가려 합니다. 물이 앞에 있으니 지금입니다!')],
    [9, [startle('tubo'), weaken(0.86, 'tuboCommander', 'tuboRearguard')], O(null, '토번이 영주로 물러가자 길목에서 쳐서 이만을 베었다.')],
  ],
});
