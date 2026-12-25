import { G, H, J, KAIFENG, RIVER, S, X, by, come, fight, startle, weaken } from './kit.js';

// 1129년 정월. 개봉의 남훈문 밖에 오십만이라고 떠드는 무리가 몰려왔다. 악비의 군사는 팔백이었다.
export const nanxunGate = fight('남훈문의 팔백 명', 'bandit', `
  cc...........f
  cc............
  cc............
  cc.....f......
  ..............
  ..............
  cc.....f......
  cc............
  cc............
  cc...........f`, {
  us: '개봉유수의 군대', name: '왕선의 무리',
  me: [['yuefei', 3, 4]],
  foe: [['wangshan', 12, 5, 4, 'hold'], ['zhangyong', 11, 3, 3, 'hold'], ['infantry', 7, 4], ['infantry', 7, 5], ['infantry', 8, 2], ['infantry', 8, 7], ['spear', 9, 4], ['spear', 9, 5], ['archer', 11, 6, 0, 'hold'], ['cavalry', 12, 8, 0, 'hold']],
  size: [6, 7], spots: [[3, 5], [2, 4], [2, 5], [3, 3], [3, 6], [3, 2]], choose: KAIFENG,
  win: 'wangshan', bonus: 10,
  turns: [
    [1, [], S(null, '왕선과 조성, 공언주의 무리 오십만이 남훈문에 닥쳤다. 악비의 군사는 겨우 팔백이라 모두 두려워했다.'), G('적은 많지만 줄이 엉망이다. 내가 너희를 위해 깨뜨려 보이겠다!')],
    [4, [come('cavalry-1', 'archer-1')], S(null, '왼쪽에는 활을 끼고 오른손으로 창을 휘두르며 그 진을 가로질러 들이치자, 무리가 어지러워졌다.')],
    [6, [startle('bandit'), weaken(0.87, 'wangshan', 'zhangyong')], X('zhangyong', '저건 탕음 사람 악비다. 고향 사람하고 싸우자니 창이 무겁구나.')],
  ],
});

// 1129년 2월 21일. 왕선이 진주를 에워싸자 청하에서 그 장수들을 잡았다.
export const qingheSupply = fight('청하의 소와 나귀', 'bandit', `
  f...rr.....ff
  ....rr......f
  ....rr.......
  .............
  .............
  .............
  ....rr.......
  ....rr......f
  f...rr.....ff`, {
  us: '개봉유수의 군대', name: '왕선의 무리',
  me: [['yuefei', 2, 4], ['yueheng', 2, 6]],
  foe: [['sunsheng', 10, 3, 3], ['sunqing', 10, 5, 3], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 8, 4], ['cavalry', 9, 1], ['cavalry', 9, 7], ['archer', 11, 4, 0, 'hold'], ['infantry', 11, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 4], [1, 5], [1, 3]], choose: KAIFENG,
  win: 'sunsheng sunqing',
  turns: [
    [1, [], H(null, '악비는 먼저 악형에게 날랜 기병을 주어 노략질하는 길을 끊고, 양식을 나르는 군사와 소, 나귀를 빼앗았다.'), by('yueheng')('저들은 며칠째 배불리 먹지 못했습니다. 앞의 두 장수만 잡으면 끝납니다.')],
    [4, [come('archer-1', 'infantry-3'), weaken(0.86, 'sunsheng')], X('sunsheng', '소를 돌려 달라! 저것을 잃으면 왕선이 나를 살려 두지 않는다!')],
    [6, [startle('bandit'), weaken(0.86, 'sunqing')], S(null, '청하에서 싸워 그 장수 손승과 손청을 사로잡았다.')],
  ],
});

// 건강으로 물러나는 길. 철로보에서 다시 장용을 만났다.
export const tieluStep = fight('철로보의 고향 사람', 'bandit', `
  fff....mm...ff
  ff.....mm....f
  f............f
  ..............
  .......f......
  .......f......
  ..............
  f............f
  ff.....mm....f
  fff....mm...ff`, {
  us: '개봉유수의 군대', name: '장용의 무리',
  me: [['yuefei', 2, 4]],
  foe: [['zhangyong', 11, 4, 5, 'hold'], ['yizhangqing', 10, 6, 4], ['cavalry', 8, 3], ['cavalry', 8, 6], ['infantry', 9, 4], ['infantry', 9, 5], ['spear', 10, 3], ['archer', 12, 3, 0, 'hold'], ['archer', 12, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 5], [1, 4], [1, 5], [2, 3], [2, 6], [1, 3]], choose: KAIFENG,
  win: 'zhangyong',
  turns: [
    [1, [], S(null, '두충이 개봉을 버리자 악비도 함께 물러났다. 철로보에 이르러 장용을 만나 싸웠다.'), G('등 뒤의 땅은 한 자도 버릴 곳이 없는데, 앞에는 도적이 길을 막는구나. 빨리 뚫고 지나간다.')],
    [3, [], X('yizhangqing', '남편이 고향 사람이라고 봐주자는데, 나는 상주 사람이 아니거든!')],
    [6, [startle('bandit'), weaken(0.86, 'zhangyong', 'yizhangqing')], X('zhangyong', '남훈문에서도 그러더니! 됐다, 오늘도 내가 졌다. 길을 열어라.')],
  ],
});

// 1129년 11월. 금군이 마가도에서 장강을 건넜다. 왕섭이 먼저 달아나 모두 무너지고 악비만 남았다.
export const majiaFerry = fight('마가도의 저녁', 'jin', `
  .......rrrrrrr
  ........rrrrrr
  .........rrrrr
  ..........rrrr
  ..............
  ..............
  ..........rrrr
  .........rrrrr
  ........rrrrrr
  .......rrrrrrr`, {
  us: '건강의 송군',
  me: [['yuefei', 3, 5], ['chencui', 6, 4]],
  foe: [['majiaVanguard', 12, 5, 4], ['infantry', 9, 4], ['infantry', 9, 5], ['spear', 10, 4], ['spear', 10, 5], ['cavalry', 11, 4], ['cavalry', 11, 5], ['archer', 8, 2], ['archer', 8, 7], ['horsearcher', 13, 4], ['cavalry', 13, 5]],
  size: [6, 8], spots: [[4, 4], [4, 6], [5, 5], [3, 4], [3, 6], [5, 3]], choose: KAIFENG,
  win: { hold: 7 },
  turns: [
    [1, [], S(null, '금군이 마침내 마가도에서 강을 건넜다. 두충은 문을 닫고 나오지 않다가 그제야 악비 등을 보냈다.'), by('chencui')('강가에서 막아야 한다. 저들이 발을 붙이면 건강은 끝이다!')],
    [3, [come('horsearcher-1', 'cavalry-3')], S(null, '왕섭이 먼저 달아나자 여러 장수가 모두 무너지고, 악비 홀로 힘써 싸웠다.')],
    [5, [], X('yuefei', '해가 질 때까지만 버틴다. 흩어지는 사람들이 산으로 들어갈 시간을 벌어 주자.')],
    [7, [weaken(0.92, 'majiaVanguard')], H(null, '날이 저물도록 뒤를 받칠 군대는 오지 않았고 짐은 모두 잃었다. 온 부대가 종산에서 밤을 지냈다.')],
  ],
});

// 1129년 12월. 광덕에서 여섯 번 싸워 모두 이기고, 끌려온 군사를 돌려보내 밤에 진영을 태우게 했다.
export const guangdeSix = fight('광덕의 여섯 번 싸움', 'jin', `
  mmff......ffmm
  mf..........fm
  m......f.....m
  ..............
  ....f.........
  ....f.........
  ..............
  m......f.....m
  mf..........fm
  mmff......ffmm`, {
  theme: 'night',
  me: [['yuefei', 2, 4]],
  foe: [['wangquanJin', 11, 5, 5, 'hold'], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 8, 4], ['spear', 8, 5], ['cavalry', 10, 2], ['cavalry', 10, 7], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['infantry', 12, 4, 0, 'hold']],
  size: [6, 8], spots: [[2, 5], [1, 4], [1, 5], [2, 3], [2, 6], [3, 3], [3, 6]], choose: RIVER,
  win: 'wangquanJin',
  turns: [
    [1, [], S(null, '올출이 항주로 달려가자, 악비는 광덕까지 따라가며 쳐서 여섯 번 싸워 여섯 번 이겼다.'), G('붙잡은 군사 가운데 우리 고을 사람들은 풀어 보냈다. 오늘 밤 저들의 진영에서 불이 오를 것이다.')],
    [3, [startle('jin')], S(null, '돌아간 군사들이 밤에 진영을 치고 불을 놓았다. 악비가 그 어지러운 틈을 타 들이쳤다.')],
    [6, [come('infantry-3'), weaken(0.86, 'wangquanJin')], S(null, '금이 억지로 끌고 온 군사들이 서로 말했다. “이것이 악 할아버지의 군대다.” 그러고는 다투어 와서 항복했다.')],
  ],
});

// 1130년 4월 25일. 건강으로 돌아가는 길의 청수정.
export const qingshuiPavilion = fight('청수정 십오 리', 'jin', `
  ffm......rr..f
  ff.......rr...
  f........rr...
  .........rr...
  ..............
  ..............
  .........rr...
  f........rr...
  ff.......rr...
  ffm......rr..f`, {
  me: [['yuefei', 2, 5]],
  foe: [['qingshuiCommander', 12, 5, 5, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 8, 3], ['infantry', 8, 6], ['cavalry', 10, 4], ['cavalry', 10, 5], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 6, 0, 'guard'], ['horsearcher', 12, 7, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [1, 4], [1, 5], [2, 3], [2, 6], [3, 3], [3, 6]], choose: RIVER,
  win: 'qingshuiCommander', bonus: 10,
  turns: [
    [1, [], S(null, '금이 다시 상주를 치자 악비는 네 번 싸워 모두 이기고, 진강 동쪽까지 뒤를 밟아 또 이겼다.'), G('이제 건강이 눈앞이다. 정자 앞의 다리목을 먼저 차지하는 쪽이 이긴다.')],
    [4, [come('horsearcher-1')], X('qingshuiCommander', '강을 건널 배가 아직 오지 않았다. 여기서 밀리면 갈 곳이 없다!')],
    [6, [startle('jin'), weaken(0.87, 'qingshuiCommander')], S(null, '청수정에서 크게 이기니 쓰러진 적이 십오 리에 이어졌다.')],
  ],
});

// 1130년 5월. 우두산에 숨어, 검은 옷의 백 명을 적진에 섞어 넣었다.
export const niutouNight = fight('우두산의 검은 옷', 'jin', `
  mmmm..mm..ffmm
  mmm........fmm
  mm..........mm
  m....m.......m
  .....m........
  ..............
  m....m.......m
  mm..........mm
  mmm........fmm
  mmmm..mm..ffmm`, {
  theme: 'night',
  me: [['yuefei', 2, 5]],
  foe: [['niutouCommander', 12, 4, 5, 'hold'], ['infantry', 8, 4, 0, 'guard'], ['infantry', 8, 6, 0, 'guard'], ['spear', 9, 3], ['spear', 9, 6], ['cavalry', 11, 2], ['cavalry', 11, 7], ['archer', 10, 4, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['infantry', 12, 6, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [1, 4], [1, 5], [2, 3], [2, 6], [3, 4], [3, 5]], choose: RIVER,
  win: 'niutouCommander',
  turns: [
    [1, [], S(null, '올출이 건강으로 가자, 악비는 우두산에 군사를 숨기고 기다렸다.'), G('검은 옷을 입은 백 명이 저 진영에 섞여 들었다. 저희끼리 치고받기 시작하면 내려간다.')],
    [3, [startle('jin')], S(null, '밤에 검은 옷을 입은 백 사람이 금의 진영에 섞여 어지럽히니, 금군이 놀라 서로 쳤다.')],
    [6, [come('infantry-3', 'archer-1', 'archer-2'), weaken(0.87, 'niutouCommander')], H(null, '적이 순라꾼을 늘리자, 악비는 다시 입에 나무를 문 군사를 숨겨 그 순라꾼을 모두 잡았다.')],
  ],
});

// 1130년 5월. 기병 삼백과 보병 이천으로 신성에서 올출을 깨뜨리고 건강을 되찾았다.
export const jiankangReturn = fight('건강을 되찾다', 'jin', `
  rrrr.....ccccc
  rrr......c...c
  rr.......c...c
  rr.......c...c
  r.............
  r.............
  rr.......c...c
  rr.......c...c
  rrr......c...c
  rrrr.....ccccc`, {
  me: [['yuefei', 12, 5]],
  foe: [['wuzhu', 2, 4, 6, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 6, 3], ['infantry', 6, 6], ['cavalry', 5, 2], ['cavalry', 5, 7], ['archer', 4, 4, 0, 'guard'], ['archer', 4, 5, 0, 'guard'], ['horsearcher', 3, 6, 0, 'hold'], ['cavalry', 3, 3, 0, 'hold']],
  size: [7, 8], spots: [[12, 4], [11, 4], [11, 5], [12, 3], [12, 6], [11, 3], [11, 6]], choose: RIVER,
  win: 'wuzhu',
  turns: [
    [1, [], S(null, '올출이 용만에 머무르자, 악비는 기병 삼백과 보병 이천을 이끌고 신성으로 달려가 크게 깨뜨렸다.'), G('저들은 성안의 금은과 비단을 배에 싣느라 바쁘다. 짐을 든 손으로는 창을 쥐지 못한다. 강까지 밀어붙여라!')],
    [4, [come('cavalry-3', 'horsearcher-1')], X('wuzhu', '한세충이 물길을 막더니, 이번에는 뭍이냐? 저 젊은 장수의 이름이 무엇이냐!')],
    [7, [startle('jin'), weaken(0.87, 'wuzhu')], S(null, '올출은 회수 서쪽으로 달아났고, 마침내 건강을 되찾았다.'), J(null, '종필은 강녕을 떠나 장강을 건너 북쪽으로 돌아가려고 했다.')],
  ],
});

// 1130년 6월. 함께 싸우던 척방이 도적이 되었다. 고령에서 직접 천 명을 데리고 싸웠다.
export const qifangArrow = fight('안장에 박힌 화살', 'bandit', `
  mmff.....ffmmm
  mf.........fmm
  f......r.....m
  .......r......
  ..............
  .......r......
  f......r.....m
  mf.........fmm
  mmff.....ffmmm`, {
  name: '척방의 무리',
  me: [['yuefei', 2, 4]],
  foe: [['qifang', 11, 4, 6, 'hold'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 8, 3], ['infantry', 8, 5], ['spear', 9, 4], ['cavalry', 10, 2, 0, 'guard'], ['cavalry', 10, 6, 0, 'guard'], ['archer', 12, 3, 0, 'hold'], ['infantry', 12, 5, 0, 'hold']],
  size: [6, 8], spots: [[2, 3], [2, 5], [1, 4], [1, 3], [1, 5], [3, 3], [3, 5]], choose: RIVER,
  win: 'qifang', bonus: 10,
  turns: [
    [1, [], H(null, '척방은 관군을 속여 죽이고 다리를 끊어 스스로를 지켰다. 척방이 쏜 쇠뇌 화살이 악비의 안장에 꽂혔다.'), G('이 화살은 화살통에 넣어 둔다. 언젠가 네 손으로 꺾게 해 주마!')],
    [4, [come('archer-3', 'infantry-3')], X('qifang', '악비! 두충도 항복한 마당에 누구를 위해 이러느냐?')],
    [7, [startle('bandit'), weaken(0.86, 'qifang')], S(null, '수십 번을 맞붙어 모두 이겼다. 마침 장준의 군대가 이르자 척방이 그제야 항복했다.')],
  ],
});

// 1130년 9월. 외로운 초주를 구하러 승주까지 갔다.
export const chengzhouThree = fight('승주의 세 번 싸움', 'jin', `
  rr....ff....rr
  r............r
  .....r........
  .....r........
  ..............
  ..............
  ........r.....
  ........r.....
  r............r
  rr....ff....rr`, {
  me: [['yuefei', 2, 5]],
  foe: [['gaoTaibao', 11, 4, 5, 'hold'], ['spear', 8, 4], ['spear', 8, 5], ['infantry', 7, 2], ['infantry', 7, 7], ['cavalry', 10, 3], ['cavalry', 10, 6], ['horsearcher', 12, 3, 0, 'hold'], ['horsearcher', 12, 6, 0, 'hold'], ['archer', 9, 4], ['archer', 9, 5]],
  size: [6, 8], spots: [[2, 4], [1, 4], [1, 5], [2, 3], [2, 6], [3, 4], [3, 5]], choose: RIVER,
  win: 'gaoTaibao',
  turns: [
    [1, [], S(null, '금군이 초주를 급히 쳤다. 장준이 가기를 싫어하여 악비를 보냈고, 유광세 등은 감히 나아가지 못했다.'), G('초주의 불빛이 아직 보인다. 여기를 뚫으면 닿을 수 있다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('gaoTaibao', '뒤따르는 군대도 없는 외톨이다. 에워싸라!')],
    [7, [startle('jin'), weaken(0.86, 'gaoTaibao')], S(null, '승주에서 세 번 싸워 세 번 이기고 고태보를 죽였다. 그러나 군사가 외롭고 힘이 모자라, 초주는 끝내 떨어졌다.')],
  ],
});

// 1130년 11월. 태주를 지킬 수 없어 백성을 모래섬으로 건네고 뒤를 지켰다.
export const nanbaRearguard = fight('모래섬으로 건너는 사람들', 'jin', `
  rrr......f...f
  rr............
  rr....r.......
  r.....r.......
  ..............
  ..............
  r.....r.......
  rr....r.......
  rr............
  rrr......f...f`, {
  me: [['yuefei', 4, 5]],
  foe: [['nanbaCommander', 12, 5, 5], ['cavalry', 9, 4], ['cavalry', 9, 5], ['cavalry', 10, 2], ['cavalry', 10, 7], ['infantry', 10, 4], ['infantry', 10, 5], ['spear', 11, 3], ['spear', 11, 6], ['archer', 12, 4], ['horsearcher', 13, 3], ['horsearcher', 13, 6]],
  size: [6, 8], spots: [[4, 4], [5, 4], [5, 5], [3, 4], [3, 5], [4, 3], [4, 6]], choose: RIVER,
  win: { hold: 8 },
  turns: [
    [1, [], S(null, '지킬 만하면 지키고, 아니면 모래섬에서 백성을 보호하라는 명이 내렸다. 악비는 태주에 기댈 험한 곳이 없다고 보고 시허로 물러났다.'), G('배가 모자라 여러 번 오가야 한다. 마지막 배가 떠날 때까지 이 둑을 내주지 마라.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], X('nanbaCommander', '고기잡이배로 도망치는 백성이다. 강가로 몰아넣어라!')],
    [5, [weaken(0.9, 'nanbaCommander')], S(null, '남패교에서 싸워 금군을 크게 깨뜨렸다.')],
    [7, [], S(null, '백성을 모래섬 위로 건네고, 악비가 날랜 기병 이백으로 뒤를 지키니 금군이 감히 다가오지 못했다.')],
  ],
});
