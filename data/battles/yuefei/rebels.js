import { G, GAN, H, HUNT, LAKE, LING, S, T, X, by, come, fight, sail, startle, weaken } from './kit.js';

// 1131년 3월. 생미도 상류의 여울로 가장 먼저 건너 마진의 옆구리를 쳤다.
export const shengmiFord = fight('생미도의 여울', 'bandit', `
  ff...rr......f
  f....rr.......
  .....rr....cc.
  .....rr....cc.
  ..............
  ..............
  .....rr....cc.
  .....rr....cc.
  f....rr.......
  ff...rr......f`, {
  name: '이성의 무리',
  me: [['yuefei', 3, 4]],
  foe: [['majin', 11, 5, 5, 'hold'], ['majinVanguard', 8, 4, 3], ['infantry', 8, 3], ['infantry', 8, 6], ['spear', 9, 5], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['cavalry', 10, 8, 0, 'hold'], ['cavalry', 10, 1, 0, 'hold']],
  size: [6, 8], spots: [[3, 5], [2, 4], [2, 5], [2, 3], [2, 6], [3, 3], [3, 6]], choose: HUNT,
  win: 'majin', bonus: 10,
  turns: [
    [1, [], S(null, '마진이 홍주의 서산에 진영을 이었다. 악비가 말했다. “도적은 욕심이 많아 뒤를 걱정하지 않습니다. 상류의 생미도로 돌아가면 반드시 깨집니다.”'), G('내가 앞장선다. 갑옷이 무거워도 물이 얕은 데는 내가 안다.')],
    [3, [weaken(0.86, 'majinVanguard')], H(null, '악비가 무거운 갑옷을 입고 맨 먼저 말을 달려 건너니, 보던 사람들이 모두 놀라 귀신 같다고 했다.')],
    [6, [startle('bandit'), come('cavalry-1', 'cavalry-2'), weaken(0.87, 'majin')], X('majin', '강을 건널 배가 하나도 없는데, 저자들은 어디서 솟았느냐!')],
  ],
});

// 균주 성 동쪽. 붉은 비단에 ‘악’ 자를 수놓은 깃발을 든 이백 기로 꾀어냈다.
export const yunzhouBanner = fight('붉은 비단의 악 자', 'bandit', `
  cc.....f.....f
  cc............
  cc............
  cc....f.......
  ..............
  ..............
  cc....f.......
  cc............
  cc............
  cc.....f.....f`, {
  name: '이성의 무리',
  me: [['yuefei', 12, 5]],
  foe: [['majin', 2, 4, 5, 'hold'], ['infantry', 6, 2], ['infantry', 6, 4], ['infantry', 6, 5], ['infantry', 6, 7], ['spear', 5, 3], ['spear', 5, 6], ['archer', 4, 4, 0, 'guard'], ['archer', 4, 5, 0, 'guard'], ['cavalry', 3, 2, 0, 'hold'], ['cavalry', 3, 7, 0, 'hold']],
  size: [6, 8], spots: [[12, 4], [11, 4], [11, 5], [12, 3], [12, 6], [13, 4], [13, 5]], choose: HUNT,
  win: 'majin',
  turns: [
    [1, [], S(null, '도적이 성을 나와 십오 리에 걸쳐 진을 벌였다. 악비는 붉은 비단에 ‘악’ 자를 새긴 깃발을 세우고 이백 기만 데리고 나아갔다.'), G('나머지는 풀숲에 엎드려 있다. 적어 보여야 쫓아온다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('majin', '깃발만 크고 사람은 한 줌이구나. 덮쳐라!')],
    [6, [startle('bandit'), weaken(0.86, 'majin')], S(null, '숨은 군사가 일어나자 도적이 무너졌다. “도적을 따르지 않을 사람은 앉아라. 죽이지 않겠다.” 앉아서 항복한 사람이 팔만이 넘었다.')],
  ],
});

// 밤에 입에 나무를 물고 주가산으로 가서, 남창으로 달아나는 마진을 기다렸다.
export const zhujiaNight = fight('주가산의 숲', 'bandit', `
  ffff......ffff
  fff........fff
  ff....m.....ff
  f.....m......f
  ..............
  ..............
  f.....m......f
  ff....m.....ff
  fff........fff
  ffff......ffff`, {
  theme: 'night', name: '이성의 무리',
  me: [['yuefei', 2, 5]],
  foe: [['zhaowan', 11, 4, 5], ['spear', 9, 4], ['spear', 9, 5], ['infantry', 8, 2], ['infantry', 8, 7], ['cavalry', 11, 6], ['cavalry', 12, 3], ['archer', 12, 5, 0, 'hold'], ['infantry', 12, 7, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [1, 4], [1, 5], [2, 2], [2, 7], [3, 3], [3, 6]], choose: HUNT,
  win: 'zhaowan', bonus: 9,
  turns: [
    [1, [], H(null, '밤에 군사들의 입에 나무를 물리고 주가산에 이르러, 우거진 숲에 깃발을 눕혀 놓고 기다렸다.'), G('북이 한 번 울릴 때까지 숨소리도 내지 마라.')],
    [3, [startle('bandit')], H(null, '마진의 무리가 이르자 숨은 군사가 북소리 한 번에 숲에서 쏟아져 나왔다.')],
    [6, [come('archer-1', 'infantry-3'), weaken(0.86, 'zhaowan')], S(null, '그 장수 조만을 베었다. 마진은 열 몇 기만 데리고 달아났다.')],
  ],
});

// 이성이 직접 십만을 이끌고 왔다. 누자장에서 크게 깨뜨렸다.
export const louziField = fight('누자장의 이성', 'bandit', `
  ff....rr.....f
  f.....rr......
  ......rr......
  ..............
  .......f......
  .......f......
  ..............
  ......rr......
  f.....rr......
  ff....rr.....f`, {
  name: '이성의 무리',
  me: [['yuefei', 2, 5]],
  foe: [['licheng', 12, 5, 6, 'hold'], ['majin', 9, 4, 4], ['spear', 8, 3], ['spear', 8, 6], ['infantry', 9, 2], ['infantry', 9, 7], ['cavalry', 11, 3], ['cavalry', 11, 6], ['archer', 11, 4, 0, 'guard'], ['archer', 11, 5, 0, 'guard'], ['horsearcher', 13, 4, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [1, 4], [1, 5], [2, 3], [2, 6], [3, 3], [3, 6]], choose: HUNT,
  win: 'licheng majin',
  turns: [
    [1, [], S(null, '이성은 마진이 졌다는 말을 듣고 직접 군사 십여만을 이끌고 왔다. 악비는 누자장에서 그를 만났다.'), G('이성은 두 손에 칼을 하나씩 쓰는 용장이다. 그러나 앞장선 마진이 무너지면 손이 하나뿐인 셈이지.')],
    [4, [come('horsearcher-1')], X('licheng', '강남이 이렇게 넓은데 어째서 가는 곳마다 저 ‘악’ 자란 말이냐!')],
    [7, [startle('bandit'), weaken(0.86, 'licheng', 'majin')], S(null, '이성의 군대를 크게 깨뜨리고 마진을 쫓아가 베었다. 이성은 기주로 달아나 제나라에 항복했다.')],
  ],
});

// 1132년 윤4월 5일. 붙잡은 첩자에게 거짓말을 들려 보내고, 날이 새기 전에 태평장을 쳤다.
export const taipingDawn = fight('풀려난 첩자', 'bandit', `
  mmm...f....mmm
  mm..........mm
  m......cc....m
  .......cc.....
  ..............
  ..............
  .......cc.....
  m......cc....m
  mm..........mm
  mmm...f....mmm`, {
  theme: 'night', name: '조성의 무리',
  me: [['yuefei', 2, 4]],
  foe: [['taipingKeeper', 11, 5, 5, 'hold'], ['infantry', 8, 3, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['spear', 9, 4], ['spear', 9, 5], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['cavalry', 11, 2, 0, 'hold'], ['cavalry', 11, 7, 0, 'hold']],
  size: [6, 8], spots: [[2, 5], [1, 4], [1, 5], [2, 3], [2, 6], [3, 3], [3, 6]], choose: LING,
  win: 'taipingKeeper', bonus: 9,
  turns: [
    [1, [], S(null, '악비는 첩자 앞에서 “양식이 떨어졌으니 다릉으로 돌아가자”고 말하고, 아차 하는 얼굴로 들어가며 몰래 놓아주게 했다.'), G('조성은 지금쯤 내일 우리를 쫓을 꿈을 꾸고 있다. 오늘 밤에 우리가 먼저 간다.')],
    [3, [startle('bandit')], S(null, '군사를 배불리 먹여 몰래 요령을 넘으니, 날이 새기 전에 벌써 태평장에 이르러 그 진영을 깨뜨렸다.')],
    [6, [come('cavalry-1', 'cavalry-2'), weaken(0.87, 'taipingKeeper')], X('taipingKeeper', '돌아갔다고 하지 않았느냐! 그 첩자 놈은 어디 있느냐!')],
  ],
});

// 북장령과 상오관. 진을 치지도 않고 북을 울려 두 고개를 빼앗았다. 막야관에서 맞선 양재흥과 한순부도 이 싸움에 함께 넣었다.
export const beizangPass = fight('북장령의 두 고개', 'bandit', `
  mmmm.f..f.mmmm
  mmm........mmm
  mmm..m..m..mmm
  mm...m..m...mm
  ..............
  ..............
  mm...m..m...mm
  mmm..m..m..mmm
  mmm........mmm
  mmmm.f..f.mmmm`, {
  name: '조성의 무리',
  me: [['yuefei', 1, 5], ['zhangxian', 2, 4]],
  foe: [['wangyuanCao', 12, 4, 5, 'hold'], ['yangzaixing', 9, 5, 5], ['hanshunfu', 10, 4, 3], ['spear', 7, 4], ['spear', 7, 5], ['archer', 8, 1, 0, 'guard'], ['archer', 8, 8, 0, 'guard'], ['infantry', 10, 2], ['infantry', 10, 7], ['infantry', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[1, 4], [2, 5], [0, 4], [0, 5], [3, 4], [3, 5]], choose: LING,
  win: 'wangyuanCao',
  turns: [
    [1, [], S(null, '조성은 북장령과 상오관을 차지하고 장수를 보내 맞섰다. 악비는 진을 벌이지도 않고 북을 울렸다.'), by('zhangxian')('저 창 든 젊은 장수가 예사롭지 않습니다. 할 수 있으면 산 채로 잡겠습니다.')],
    [3, [weaken(0.85, 'hanshunfu')], T('양재흥')(null, '막야관에서 한순부가 갑옷을 벗고 술을 마시는 틈에 관군이 들이쳤다. 양재흥이 무리를 이끌고 맞서 싸워, 그 싸움에서 악비의 아우 악번이 죽었다.')],
    [6, [startle('bandit'), weaken(0.86, 'wangyuanCao', 'yangzaixing')], S(null, '군사들이 다투어 떨쳐 일어나 두 고개를 빼앗아 차지했다.')],
  ],
});

// 1132년 윤4월 15일. 봉두령. 팔천 명이 북 한 번에 고개를 올랐다.
export const pengtouRidge = fight('봉두령의 북소리', 'bandit', `
  mmmff....mmmmm
  mm........mmmm
  m....m......mm
  .....m...m...m
  .........m....
  ..............
  .....m...m....
  m....m......mm
  mm........mmmm
  mmmff....mmmmm`, {
  name: '조성의 무리',
  me: [['yuefei', 1, 5]],
  foe: [['caocheng', 12, 5, 6, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 7, 2], ['infantry', 7, 7], ['infantry', 9, 5], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['cavalry', 11, 4, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'], ['spear', 11, 5, 0, 'hold']],
  size: [7, 8], spots: [[1, 4], [2, 4], [2, 5], [0, 4], [0, 5], [2, 6], [3, 3]], choose: LING,
  win: 'caocheng',
  turns: [
    [1, [], S(null, '조성은 십여만 무리로 봉두령을 지켰다. 악비의 부대는 겨우 팔천이었다.'), G('십만이라도 이 좁은 고갯길에는 한 번에 열 명밖에 서지 못한다. 북이 울리면 한숨에 올라간다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('caocheng', '‘악가군’이 온다는 말만 듣고도 길을 비켜 주었는데, 여기까지 따라오느냐!')],
    [7, [startle('bandit'), weaken(0.86, 'caocheng')], S(null, '북 한 번에 고개를 올라 그 무리를 깨뜨리니, 조성은 연주로 달아났다.')],
  ],
});

// 1133년 4월. 우도에서 말 위의 팽우를 사로잡았다.
export const yuduRider = fight('우도의 팽우', 'bandit', `
  mm..f....f..mm
  m............m
  ....rr........
  ....rr........
  ..............
  ........rr....
  ........rr....
  ..............
  m............m
  mm..f....f..mm`, {
  name: '고석동의 무리',
  me: [['yuefei', 2, 5]],
  foe: [['pengyou', 10, 4, 6], ['cavalry', 9, 3], ['cavalry', 9, 7], ['infantry', 8, 4], ['infantry', 8, 7], ['spear', 10, 2], ['spear', 11, 7], ['archer', 12, 3, 0, 'hold'], ['archer', 12, 6, 0, 'hold'], ['infantry', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [1, 4], [1, 5], [2, 6], [1, 3], [1, 6], [3, 7]], choose: GAN,
  win: 'pengyou', bonus: 9,
  turns: [
    [1, [], H(null, '항복하라는 말에 도적이 대답했다. “악 장군에게 전하라. 질지언정 항복하지 않는다. 헛소리로 나를 겁주지 마라.”'), G('저 앞에서 말을 달리며 뽐내는 자가 팽우다. 자랑이 끝나기 전에 끝내 주자.')],
    [4, [come('archer-1', 'archer-2', 'infantry-3')], X('pengyou', '악 장군이 천하제일이라더니, 어디 얼굴이나 보자!')],
    [6, [startle('bandit'), weaken(0.85, 'pengyou')], S(null, '팽우가 말을 달려 부딪쳐 오자, 악비가 군사를 움직여 말 위에서 그대로 사로잡았다.')],
  ],
});

// 고석동. 물이 두르고 길이 하나뿐인 높은 산을 새벽에 삼백 명이 뛰어올랐다.
export const gushiCliff = fight('길이 하나뿐인 고석동', 'bandit', `
  rrrrr.mmmmmm..
  rr....mm..mmm.
  r.....m....mm.
  r.....m..c..m.
  .........c....
  .........c....
  r.....m..c..m.
  r.....m....mm.
  rr....mm..mmm.
  rrrrr.mmmmmm..`, {
  name: '고석동의 무리',
  me: [['yuefei', 2, 5]],
  foe: [['lidongtian', 11, 4, 6, 'hold'], ['gushiChief', 10, 6, 4, 'hold'], ['infantry', 7, 4], ['infantry', 7, 5], ['spear', 8, 4], ['spear', 8, 5], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 10, 3, 0, 'hold'], ['spear', 12, 5, 0, 'hold']],
  size: [7, 8], spots: [[2, 4], [1, 4], [1, 5], [3, 4], [3, 5], [2, 3], [2, 6]], choose: GAN,
  win: 'lidongtian gushiChief',
  turns: [
    [1, [], S(null, '고석동은 높고 험한 데다 물이 두르고, 오를 길은 하나뿐이었다. 악비는 산 아래에 기병을 벌여 세우고 활을 당긴 채 기다리게 했다.'), G('새벽에 죽기를 각오한 삼백이 먼저 오른다. 산이 흔들리면 저들은 제 발로 내려온다.')],
    [4, [startle('bandit')], S(null, '날이 밝자 죽음을 무릅쓴 군사가 산으로 달려 오르니, 도적이 어지러워져 산을 버리고 내려왔다.')],
    [6, [come('infantry-3', 'spear-3'), weaken(0.86, 'lidongtian', 'gushiChief')], S(null, '기병이 에워싸자 도적이 살려 달라고 외쳤다. 악비는 죽이지 말라고 명하고 항복을 받았다.')],
  ],
});

// 1135년 6월. 항복한 양흠을 짐짓 꾸짖어 돌려보내고, 그날 밤 그 진영을 덮쳤다.
export const lakeNight = sail('다시 돌려보낸 양흠', 'dongting', `
  ffsssssssssssf
  fsssssssssssss
  ssssssssssssss
  sssssfssssssss
  ssssssssssssss
  ssssssssssssss
  sssssfssssssss
  ssssssssssssss
  fsssssssssssss
  ffsssssssssssf`, {
  theme: 'night', name: '양요군', names: { nuseon: '수레배', kwaeseon: '나룻배' },
  me: [['yuefei', 1, 5], ['yangqin', 2, 4]],
  foe: [['quancong', 11, 4, 5, 'hold'], ['liushen', 11, 6, 4, 'hold'], ['nuseon', 8, 3], ['nuseon', 8, 6], ['kwaeseon', 7, 4], ['kwaeseon', 7, 5], ['kwaeseon', 9, 2], ['nuseon', 10, 5, 0, 'hold'], ['kwaeseon', 12, 7, 0, 'hold']],
  size: [6, 8], spots: [[1, 4], [2, 5], [1, 3], [1, 6], [2, 3], [2, 6]], choose: LAKE,
  win: 'quancong liushen', bonus: 10,
  turns: [
    [1, [], S(null, '양흠이 여러 장수를 달래어 함께 항복해 왔다. 악비는 짐짓 꾸짖었다. “도적이 다 항복하지 않았는데 무엇 하러 왔느냐?” 매를 치고 다시 호수로 들여보냈다.'), by('yangqin')('매는 가짜였지만 소문은 진짜로 퍼졌습니다. 저쪽은 오늘 밤 마음을 놓고 있을 겁니다.')],
    [4, [startle('dongting')], S(null, '그날 밤 그 진영을 덮쳐 무리 수만의 항복을 받았다.')],
    [6, [come('nuseon-3', 'kwaeseon-4'), weaken(0.86, 'quancong', 'liushen')], X('quancong', '양흠, 네가 우리를 팔았구나!')],
  ],
});

// 풀과 썩은 나무로 바퀴를 막고, 뗏목으로 항구를 막아 양요의 수레배를 잡았다.
export const wheelShips = sail('바퀴가 멈춘 배', 'dongting', `
  fffssssssssfff
  ffssssssssssff
  fssssssssssssf
  ssssssfsssssss
  ssssssssssssss
  ssssssssssssss
  ssssssfsssssss
  fssssssssssssf
  ffssssssssssff
  fffssssssssfff`, {
  name: '양요군', names: { nuseon: '수레배', kwaeseon: '나룻배' },
  me: [['yuefei', 1, 5], ['niugao', 2, 5]],
  foe: [['yangyao', 12, 4, 7, 'hold'], ['zhongyi', 12, 6, 4, 'hold'], ['nuseon', 8, 3], ['nuseon', 8, 4], ['nuseon', 8, 5], ['nuseon', 8, 6], ['kwaeseon', 7, 2], ['kwaeseon', 7, 7], ['nuseon', 11, 3, 0, 'hold'], ['nuseon', 11, 7, 0, 'hold'], ['kwaeseon', 13, 5, 0, 'hold']],
  size: [7, 8], spots: [[1, 4], [2, 4], [1, 3], [1, 6], [2, 3], [2, 6], [0, 5]], choose: LAKE,
  win: 'yangyao',
  turns: [
    [1, [], S(null, '양요의 배는 바퀴로 물을 차서 나는 듯이 갔고, 옆에 단 방망이에 부딪히면 관군의 배가 그대로 부서졌다.'), by('niugao')('군산의 나무로 큰 뗏목을 엮어 물길마다 막았습니다. 상류에서는 썩은 나무와 풀이 떠내려옵니다.')],
    [3, [weaken(0.84, 'nuseon-1', 'nuseon-2', 'nuseon-3', 'nuseon-4')], S(null, '욕 잘하는 군사를 얕은 물에 보내 욕을 퍼붓게 했다. 도적이 성을 내어 쫓아오자 풀과 나무가 바퀴에 엉겨 배가 멈추었다.')],
    [6, [come('nuseon-5', 'nuseon-6', 'kwaeseon-3')], X('yangyao', '날아서나 온다면 모를까, 내 물 위에서 나를 어쩌겠다고!')],
    [8, [startle('dongting'), weaken(0.86, 'yangyao')], S(null, '관군은 뗏목에 타고 소가죽으로 화살을 막으며, 큰 나무로 배를 들이받아 모두 부수었다. 양요가 물에 뛰어들자 우고가 잡아 베었다.')],
  ],
});
