import { G, T, X, Y, come, fight, startle, weaken } from './kit.js';

// 928년부터 930년까지. 청주를 지키고, 의성부를 잃고, 고창에서 크게 이기기까지. 『고려사』 태조세가와 열전을 따른다.

const KING = 'yugeumpil ieom baksugyeong hongyu baehyeongyeong choijimong choieung baksulhui bokjigyeom baksumun gyeongwon neungdal gonghwon gimcheol geomsik';

// 928년. 유금필이 꿈을 꾸고 청주로 달려가 독기진까지 쫓았다. 직심은 왕건의 답서에 이때 죽은 사람으로 나온다.
export const cheongju928 = fight('남산의 꿈과 청주', 'hubaekje', `
  f....f....f...
  ..............
  ...ccccc......
  ...c...c...f..
  ...c..........
  ..............
  ...c...c...f..
  ...ccccc......
  ..............
  f....f.....rrr
  .......rrrrr..`, {
  bonus: 11,
  me: [['yugeumpil', 1, 5]],
  foe: [['gimhwon', 11, 5, 4, 'guard'], ['aesik', 9, 3, 2], ['hanjang', 9, 7, 2], ['infantry', 8, 4], ['infantry', 8, 6], ['cavalry', 9, 1], ['cavalry', 9, 8], ['spear', 8, 5], ['archer', 10, 4], ['archer', 10, 6], ['infantry', 12, 5, 0, 'guard', '직심의 부대']],
  size: [6, 7], spots: [[2, 5], [1, 4], [1, 6], [2, 4], [2, 6], [0, 5]], choose: 'baksulhui heowol neungdal hongyu gyeongwon baehyeongyeong baksumun gonghwon yunseon geomsik yeomsang',
  win: 'gimhwon',
  turns: [
    [1, [], Y(null, '유금필이 탕정군에 성을 쌓던 때, 백제 장수 김훤과 애식, 한장이 3천여 명으로 청주를 쳤다. 유금필은 고을 남산에 올라 앉은 채 졸다가 꿈을 꾸었다. 큰 사람이 말했다. "내일 서원에 반드시 변이 있으니 빨리 가라."'), G('yugeumpil')('놀라 깨어 곧장 달려왔소. 꿈이 맞았구려. 성에 먼저 들어가 벽을 등지고 싸웁시다.')],
    [4, [come('infantry-1', 'infantry-2')], X('gimhwon', '유금필은 탕정에서 성을 쌓고 있다 하지 않았느냐!')],
    [7, [startle('hubaekje'), come('gimhwon', 'infantry-3')], Y(null, '싸워 이기고 독기진까지 쫓아가 3백여 명을 베거나 사로잡았다.'), Y(null, '임금이 말했다. "동수의 싸움에서 신숭겸과 김락 두 명장이 죽어 나라를 위해 깊이 근심했는데, 이제 경의 말을 들으니 내 마음이 조금 놓이오."')],
  ],
});

// 928년 8월. 관흔이 양산에 성을 쌓자 명지성 원보 왕충을 보내 물리쳤다.
export const yangsan = fight('양산에 쌓는 성', 'hubaekje', `
  mmm....f...mmm
  mm.........cmm
  mf...f...c.cfm
  .........c....
  .........c.c..
  ...........c..
  .f...f...ccc..
  m............m
  mm...f....f.mm
  mmm.......mmmm`, {
  bonus: 9,
  me: [['wangchung', 1, 4]],
  foe: [['gwanheun', 10, 3, 4, 'guard'], ['infantry', 7, 4], ['infantry', 7, 3], ['spear', 8, 5], ['cavalry', 6, 1], ['cavalry', 7, 7], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['spear', 10, 4, 0, 'hold'], ['infantry', 11, 4, 0, 'hold']],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [2, 5], [2, 3]], choose: 'baksugyeong heowol baksumun wonbong gimcheol gonghwon neungdal hongyu gyeongwon iyeong yeomsang geomsik',
  win: 'gwanheun',
  turns: [
    [1, [], T(null, '8월. 견훤이 장군 관흔을 보내 양산에 성을 쌓게 했다. 임금은 명지성의 원보 왕충을 보내 치게 했다.'), G('wangchung')('아직 벽이 다 올라가지 않았습니다. 군데군데 빈 곳으로 들어가면 됩니다.')],
    [4, [come('spear-1')], X('gwanheun', '돌을 나르던 자들도 창을 들어라!')],
    [6, [come('spear-2')], T(null, '관흔은 물러나 대량성을 지키며, 군사를 풀어 대목군의 벼를 베고 오어곡에 군사를 나누어 두었다. 죽령 길이 막혔다.')],
  ],
});

// 929년 7월. 견훤이 갑옷 입은 군사 5천으로 의성부를 쳤고, 성주 홍술이 전사했다.
export const uiseong = fight('의성부의 홍술', 'hubaekje', `
  mm...f...f..mm
  m............m
  ...cccc.ccc...
  ...c......c...
  ...c......c...
  .f..........f.
  ...c......c...
  ...ccc..ccc...
  ..............
  m...f....f...m
  mm..........mm`, {
  me: [['hongsul', 6, 5]],
  foe: [['gyeonhwon', 6, 10, 4, 'hold'], ['spear', 6, 9], ['infantry', 7, 9], ['cavalry', 1, 4], ['cavalry', 12, 4], ['infantry', 7, 0], ['spear', 6, 0], ['archer', 5, 10], ['archer', 8, 10], ['infantry', 1, 6], ['infantry', 12, 6], ['spear', 7, 10, 0, 'hold'], ['cavalry', 8, 0]],
  size: [5, 6], spots: [[7, 5], [6, 6], [7, 3], [4, 5], [9, 5]], choose: 'seonpil heowol wonbong iyeong baksumun gimcheol gonghwon jaechung geomsik yeomsang neungdal',
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '즉위 12년 7월. 견훤이 갑옷 입은 군사 5천으로 의성부를 쳤다. 성주 홍술은 진보성을 들어 고려에 온 뒤로 갑옷 서른 벌을 바쳤던 사람이다.'), G('hongsul')('성문이 넷이오. 한 사람이 한 문씩 맡읍시다. 고려 임금이 기주까지 와 계시니 소식이 닿을 때까지만 버팁시다.')],
    [4, [come('spear-3')], X('gyeonhwon', '이 고을만 넘으면 신라와 송악 사이가 끊긴다.')],
    [7, [come('gyeonhwon')], X('hongsul', '제 뜻으로 임금을 골랐으니 끝까지 이 문에 서겠소.')],
    [9, [weaken(0.8, 'hongsul')], T(null, '성주 장군 홍술이 싸우다 죽었다. 임금은 통곡하며 말했다. "나는 두 손을 잃었다."')],
  ],
});

// 929년 10월. 가은현은 견훤이 태어난 고을이다. 에워쌌으나 이기지 못했다. 지킨 사람의 이름은 전하지 않는다.
export const gaeun = fight('견훤의 고향, 가은', 'hubaekje', `
  mmmmmm...mmmmm
  mmmcccccccmmmm
  mm.c.....c..mm
  mf.c........fm
  m..c..........
  ...c.....c....
  ...ccc.ccc....
  ..............
  .f..........f.
  mm...f...f..mm
  mmm.......mmmm`, {
  me: [['gonghwon', 6, 4]],
  foe: [['gyeonhwon', 6, 10, 4, 'hold'], ['spear', 6, 8], ['infantry', 5, 8], ['infantry', 7, 8], ['cavalry', 12, 4], ['cavalry', 13, 5], ['archer', 5, 9, 0], ['archer', 9, 9, 0], ['infantry', 11, 7], ['cavalry', 2, 7], ['spear', 7, 10, 0, 'hold'], ['infantry', 8, 1, 0, 'hold', '성벽을 넘은 군사']],
  size: [5, 6], spots: [[6, 5], [8, 4], [8, 3], [5, 4], [7, 3]], choose: 'yeomsang heowol gimcheol wonbong iyeong baksumun neungdal geomsik jaechung baksulhui',
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '10월. 견훤이 가은현을 에워쌌다. 견훤은 이 고을 농부 아자개의 아들로 태어났다.'), G('gonghwon')('견훤에게는 어릴 때 밭 갈던 땅이오. 길을 훤히 알 테니 성벽 뒤쪽까지 살핍시다.')],
    [4, [come('infantry-4')], X('gyeonhwon', '저 개울에서 헤엄치고 저 산에서 나무를 했다. 내 고향이 왜 나를 막느냐!')],
    [7, [come('gyeonhwon')], X('gonghwon', '고향 사람들이 문을 열지 않는 까닭을 저 사람만 모르는구려.')],
    [9, [], T(null, '견훤은 이기지 못하고 물러났다.')],
  ],
});

// 저수봉. 유금필이 여기서 떨쳐 쳐서 고창의 포위를 풀었다.
export const jeosubong = fight('저수봉을 넘어', 'hubaekje', `
  mmmmm.....mmmm
  mmmm..f.f..mmm
  mmm.........mm
  mm..f.....f..m
  mm...........m
  m....mm.mm...m
  m...mmm.mmm..m
  ....mm...mm...
  ..f.........f.
  ..............
  f...f....f...f`, {
  bonus: 10,
  me: [['wanggeon', 7, 10], ['yugeumpil', 7, 9]],
  foe: [['sangdal', 7, 1, 4, 'guard'], ['spear', 7, 6], ['infantry', 7, 4], ['infantry', 2, 7], ['infantry', 12, 7], ['archer', 6, 4], ['archer', 8, 4], ['cavalry', 4, 4], ['cavalry', 10, 4], ['spear', 6, 2, 0, 'hold'], ['spear', 8, 2, 0, 'hold'], ['archer', 7, 0, 0, 'hold']],
  size: [6, 7], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 10]], choose: KING.replace('yugeumpil ', ''),
  win: 'sangdal',
  turns: [
    [1, [], Y(null, '견훤이 고창군을 에워싸자 임금이 구하러 갔다. 예안진에 이르러 장수들과 의논했다. 공훤과 홍유는 불리하면 죽령으로 돌아갈 수 없으니 샛길을 미리 닦자고 했다.'), Y('yugeumpil', '싸우기도 전에 질 것부터 걱정하다니 어찌 된 일입니까! 구하지 않으면 고창의 3천여 명을 그냥 적에게 주는 것이니 원통하지 않습니까. 나아가 급히 치겠습니다.')],
    [3, [], X('wanggeon', '경의 말이 옳소. 돌아갈 길은 닦지 않겠소.')],
    [5, [come('spear-2')], X('sangdal', '고개를 넘은 자가 유금필이다! 뒤쪽 군사까지 불러라!')],
    [7, [come('sangdal')], Y(null, '유금필이 저수봉에서 떨쳐 쳐 크게 깨뜨렸다. 임금이 고창군에 들어가 말했다. "오늘의 승리는 경의 힘이오."')],
  ],
});

// 930년 정월. 병산에 진을 친 왕건과 석산의 견훤이 5백 보를 두고 맞섰다. 저녁에 견훤이 져서 달아났다.
export const byeongsan = fight('고창 병산', 'hubaekje', `
  mmm...f...fmmmm
  mm..........mmm
  mf...f..f....mm
  ..............m
  ...............
  ...f.......f...
  ...............
  ..............m
  mf...f..f....mm
  mm..........mmm
  mmm...f...fmmmm`, {
  me: [['wanggeon', 1, 5], ['gimseonpyeong', 3, 3], ['gwonhaeng', 2, 4], ['janggil', 3, 7]],
  foe: [['gyeonhwon', 13, 5, 5, 'guard'], ['gimak', 12, 6, 3, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 8, 5], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 9, 4], ['archer', 9, 6], ['cavalry', 11, 1], ['cavalry', 11, 9], ['spear', 12, 5, 0, 'guard'], ['infantry', 12, 4, 0, 'guard']],
  size: [7, 8], spots: [[2, 5], [2, 6], [1, 4], [3, 5]], choose: KING,
  win: 'gyeonhwon gimak',
  turns: [
    [1, [], T(null, '즉위 13년 정월 병술일. 임금은 고창군 병산에, 견훤은 석산에 진을 쳤다. 서로 5백 걸음쯤 떨어져 있었다.'), G('gimseonpyeong')('이 고을은 저희가 낱낱이 압니다. 신라의 임금을 그리 만든 사람을 그냥 보낼 수는 없습니다.')],
    [4, [come('cavalry-3', 'cavalry-4')], X('gyeonhwon', '공산에서 놓친 것을 오늘 잡겠다!'), X('wanggeon', '공산에서 잃은 사람들이 오늘 우리와 함께 있다. 나아가라!')],
    [7, [come('spear-2', 'gimak')], X('gwonhaeng', '남쪽 물가로 돌아가면 저들의 뒤가 보입니다.')],
    [10, [startle('hubaekje'), come('gyeonhwon')], T(null, '저물녘까지 싸워 견훤이 져서 달아났다. 시랑 김악을 잡았고 죽은 군사가 8천여 명이었다. 둘레의 서른 남짓 고을이 차례로 항복했다.')],
  ],
});
