import { G, T, X, Y, come, fight, sail, weaken } from './kit.js';

// 927년부터 929년까지. 화친이 깨지고 공산에서 크게 진 뒤 의성부를 잃기까지. 『고려사』 태조세가와 열전을 따른다.
// 용주와 근품성, 웅주, 삼년산성을 지키던 사람의 이름은 전하지 않아 직책으로 적었다.

const KING = 'sinsunggyeom ieom baksugyeong gimnak hongyu baehyeongyeong choieung baksulhui yugeumpil bokjigyeom baksumun gyeongwon neungdal geomsik gonghwon';
const AFTER = 'yugeumpil ieom baksugyeong hongyu baehyeongyeong choijimong choieung baksulhui bokjigyeom baksumun gyeongwon neungdal geomsik gonghwon gimcheol';

// 927년 1월. 신라도 군사를 내어 도왔다.
export const yongju = fight('용주', 'hubaekje', `
  mm...f.....rr.
  m........f.rr.
  ...ccccc...rr.
  .f.c...c...r..
  ...c...c......
  ...c..........
  .f.c...c...r..
  ...ccccc...rr.
  m......f...rr.
  mm..f......rr.`, {
  bonus: 10,
  me: [['wanggeon', 13, 4]],
  foe: [['yongjuChief', 4, 4, 4, 'hold'], ['spear', 10, 5], ['spear', 10, 4], ['infantry', 8, 3], ['cavalry', 8, 7], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 6, 5, 0, 'hold'], ['spear', 5, 4, 0, 'hold'], ['archer', 4, 5, 0, 'hold']],
  size: [5, 6], spots: [[12, 4], [12, 5], [13, 5], [13, 3], [12, 3]], choose: KING,
  win: 'yongjuChief',
  turns: [
    [1, [], T(null, '즉위 10년 정월. 견훤이 맹세를 어기고 자꾸 변경을 침범했다. 오래 참던 임금이 몸소 용주를 쳤고, 신라왕도 군사를 내어 도왔다.'), G('wanggeon')('여울 앞에 창이 서 있소. 먼저 건너는 사람이 가장 많이 맞을 테니 튼튼한 장수를 앞세웁시다.')],
    [4, [come('infantry-1')], X('yongjuChief', '질자가 죽었다고 맹세가 깨졌는데, 이제 와서 누구 탓을 하느냐!')],
    [7, [come('infantry-2')], T(null, '용주가 항복했다. 그달에 견훤이 왕신의 주검을 보내왔고, 임금은 왕신의 아우 육을 보내 맞게 했다.')],
  ],
});

// 927년 3월. 운주 성주 긍준을 성 아래에서 이겼다.
export const unju927 = fight('운주 성 아래', 'warlord', `
  f......f......
  ..f......ccccc
  .........c...c
  ....f....c...c
  .............c
  .............c
  ....f....c...c
  .........c...c
  ..f......ccccc
  f......f......`, {
  name: '운주', bonus: 10,
  me: [['wanggeon', 1, 4]],
  foe: [['geungjun', 8, 5, 4, 'guard'], ['infantry', 6, 4], ['infantry', 6, 6], ['cavalry', 7, 2], ['cavalry', 7, 8], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['spear', 9, 4, 0, 'hold'], ['spear', 9, 5, 0, 'hold'], ['infantry', 10, 5, 0, 'hold']],
  size: [5, 6], spots: [[1, 5], [2, 4], [2, 5], [1, 3], [1, 6]], choose: KING,
  win: 'geungjun',
  turns: [
    [1, [], T(null, '3월. 임금이 운주에 들어가 성주 긍준을 성 아래에서 깨뜨렸다.'), G('wanggeon')('성주가 성 밖까지 나와 있소. 문 안으로 물러나기 전에 붙잡읍시다.')],
    [4, [come('geungjun')], X('geungjun', '홍주 바닥에서 나를 두고 싸울 사람은 없다. 어디 와 보시오, 송악의 임금!')],
    [7, [], X('wanggeon', '죽이기 아까운 사람이다. 저이가 언젠가 우리 곁에 서면 얼마나 든든하겠소.'), T(null, '아홉 해 뒤 일리천의 싸움에서 긍준은 고려의 대상으로 중군에 섰다.')],
  ],
});

// 927년 3월 신유일에 운주를 이긴 뒤 사흘 만이다.
export const geunpum = fight('근품성', 'hubaekje', `
  mmmmf....mmmm
  mmmcccccccmmm
  mm.c.....c.mm
  mf.c.....c.fm
  m..cc...cc..m
  m...c...c...m
  ....cc.cc....
  ..f.......f..
  .............
  f...f...f...f
  ....rrrrr....`, {
  bonus: 9,
  me: [['wanggeon', 6, 9]],
  foe: [['geunpumChief', 6, 2, 4, 'hold'], ['spear', 6, 6], ['infantry', 6, 5], ['infantry', 3, 7], ['infantry', 9, 7], ['archer', 5, 6, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['spear', 6, 4, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold']],
  size: [5, 6], spots: [[5, 9], [7, 9], [6, 8], [5, 8], [7, 8]], choose: KING,
  win: 'geunpumChief',
  turns: [
    [1, [], T(null, '운주에서 이긴 지 사흘 만에 근품성을 쳐서 떨어뜨렸다.'), G('wanggeon')('골짜기 끝의 성이라 길이 좁소. 앞사람이 다치면 뒷사람과 바꾸면서 밀고 올라갑시다.')],
    [4, [come('infantry-1')], X('geunpumChief', '사흘 만에 여기까지 왔단 말이냐. 문을 닫아라!')],
    [6, [come('spear-2')], X('wanggeon', '이 성은 신라로 가는 길목이다. 빼앗는 것보다 지키는 것이 더 어려울 것이다.')],
  ],
});

// 927년 4월. 영창과 능식의 수군이 강주를 치고 전이산, 노포, 평서산, 돌산을 떨어뜨렸다.
// 윤빈은 왕건의 답서에 나온다. "윤빈을 해안에서 쫓으니 갑옷이 산처럼 쌓였다." 이 싸움과 같은 때라는 것은 각색이다.
export const gangjuSea = sail('강주 바다의 네 고을', 'hubaekje', `
  ssssmmssssfmms
  sssmffmsssmfms
  ssssmmssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssmmsssssmmss
  ssmffmsssmffms
  sssmmsssssmmss`, {
  bonus: 10,
  me: [['yeongchang', 1, 4], ['neungsik', 1, 5]],
  foe: [['yunbin', 12, 4, 4, 'guard'], ['kwaeseon', 7, 3], ['kwaeseon', 7, 6], ['nuseon', 8, 4], ['nuseon', 8, 5], ['kwaeseon', 7, 1], ['kwaeseon', 6, 8], ['nuseon', 12, 3, 0, 'guard'], ['nuseon', 12, 5, 0, 'guard'], ['kwaeseon', 13, 4, 0, 'guard']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: 'gimeon ieom jonghui manse choieung gangseonhil gimjaewon heuksang gonghwon',
  win: 'yunbin',
  turns: [
    [1, [], T(null, '4월. 해군장군 영창과 능식 들이 수군을 이끌고 강주를 쳤다.'), G('neungsik')('섬 사이로 물길이 갈립니다. 가운데로 모여 가면서 옆에서 튀어나오는 쾌선을 먼저 치시지요.')],
    [4, [come('nuseon-3')], X('yunbin', '북쪽 수군이 남해 끝까지 왔다고? 섬 뒤로 돌아가 허리를 끊어라!')],
    [7, [come('yunbin')], T(null, '전이산과 노포, 평서산, 돌산의 네 고을을 떨어뜨리고 돌아왔다.')],
  ],
});

// 927년 4월. 웅주를 쳤으나 이기지 못했다. 안전하게 물러나는 전투로 각색했다.
export const ungju = fight('이기지 못한 웅주', 'hubaekje', `
  ..f....rrcccccc
  .......rrc....c
  ...f...rrc....c
  .......rrc....c
  ..............c
  ..............c
  .......rrc....c
  ...f...rrc....c
  .......rrcccccc
  f......rr....f.
  ...f...rr......`, {
  me: [['wanggeon', 5, 4]],
  foe: [['ungjuChief', 11, 4, 4, 'hold'], ['spear', 9, 4], ['spear', 9, 5], ['infantry', 7, 4], ['infantry', 7, 5], ['cavalry', 6, 9], ['cavalry', 5, 9], ['cavalry', 6, 1], ['archer', 9, 3], ['archer', 9, 6], ['cavalry', 5, 0], ['infantry', 10, 4]],
  size: [5, 6], spots: [[5, 5], [4, 4], [4, 5], [5, 3], [5, 6]], choose: KING,
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '서쪽 길' },
  turns: [
    [1, [], T(null, '을축일에 웅주를 쳤으나 이기지 못했다.'), G('wanggeon')('성벽이 높고 뒤에서 기병까지 돌아 나왔소. 오늘은 물러날 때요. 나를 서쪽 길까지 보내 주시오. 뒤를 막는 사람도 너무 오래 버티지 마시오.')],
    [4, [], X('ungjuChief', '제 발로 온 임금이다. 그냥 보내지 마라!')],
    [6, [], X('wanggeon', '물러날 때 줄이 무너지지 않으면 진 것이 아니다.')],
  ],
});

// 927년 7월. 원보 재충과 김락이 대량성을 치고 추허조 들 30여 명을 사로잡았다.
export const daeryang = fight('대량성', 'hubaekje', `
  mmm...f...mmmm
  mm........cccc
  m..f......c..c
  ........c....c
  ....f...c....c
  .............c
  ........c....c
  ...f....c....c
  m.........cccc
  mm..f....f..mm`, {
  bonus: 10,
  me: [['gimnak', 1, 5], ['jaechung', 1, 4]],
  foe: [['chuheojo', 11, 5, 4, 'guard'], ['infantry', 6, 5], ['spear', 7, 3], ['spear', 7, 7], ['cavalry', 7, 1], ['cavalry', 7, 8], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 9, 5], ['infantry', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[1, 6], [2, 5], [2, 4], [0, 5]], choose: 'sinsunggyeom heowol gimcheol baksugyeong baksumun hongyu neungdal gonghwon yeomsang gyeongwon',
  win: 'chuheojo',
  turns: [
    [1, [], T(null, '7월. 원보 재충과 김락 들을 보내 대량성을 쳤다. 견훤이 몇 번이나 치고서야 빼앗은 서쪽의 큰 성이다.'), G('gimnak')('여기를 얻으면 신라로 가는 길이 트입니다. 문 앞의 군사부터 끌어내지요.')],
    [4, [come('infantry-2')], X('chuheojo', '대야성은 한 번 들어오면 나가지 못하는 성이다!')],
    [7, [come('chuheojo')], T(null, '성을 깨뜨리고 장군 추허조 들 서른 남짓을 사로잡았다.')],
  ],
});

// 마리성. 왕건의 답서에 "마리성 가에서 수오를 깃발 아래 죽였다"고만 나온다. 때를 알 수 없어 927년 8월 강주를 돌던 길에 둔 것은 각색이다.
export const mariseong = fight('마리성의 수오', 'hubaekje', `
  mm..f.....mmmm
  m........fmmmm
  ..f...cccccmmm
  ......c...c.mm
  ..........c..m
  ......c...c..m
  ..f...cccccf.m
  .............m
  m...rr...f..mm
  mm.rrrr....mmm`, {
  bonus: 9,
  me: [['wanggeon', 1, 5]],
  foe: [['suo', 9, 4, 4, 'guard'], ['spear', 6, 4], ['infantry', 5, 2], ['infantry', 5, 6], ['cavalry', 4, 1], ['cavalry', 7, 7], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['spear', 8, 4, 0, 'hold'], ['infantry', 9, 3, 0, 'hold'], ['infantry', 9, 5, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [2, 5], [2, 4], [1, 6], [0, 5]], choose: KING,
  win: 'suo',
  turns: [
    [1, [], T(null, '8월. 임금이 강주를 돌아보러 가던 길에 고사갈이성의 흥달이 귀순하자, 백제의 성주들이 잇달아 항복했다.'), G('wanggeon')('문을 열지 않은 성이 하나 남았소. 길을 비켜 주지 않으니 치고 지나갑시다.')],
    [4, [come('spear-2')], X('suo', '이웃 성이 다 항복했다고? 그러면 여기가 끝까지 남은 성이 되겠구나.')],
    [6, [come('infantry-3', 'infantry-4')], T(null, '뒷날 견훤에게 보낸 글에 임금은 이렇게 적었다. "마리성 가에서는 수오를 큰 깃발 아래에서 베었소."')],
  ],
});

// 927년. 공산 동수. 신숭겸과 김락이 힘껏 싸우다 전사하고 왕건만 겨우 빠져나왔다.
// 신숭겸이 왕건의 옷을 바꿔 입었다는 이야기는 『고려사』에 없는 후대의 전승이라 전투에는 넣지 않았다.
export const gongsan = fight('공산 동수', 'hubaekje', `
  mmmmff...ffmmmm
  mmmf.......fmmm
  mmf..f...f..fmm
  mf...........fm
  m....f...f....m
  ...............
  m.............m
  mf...f...f...fm
  mmf.........fmm
  mmmf...f...fmmm
  mmmmf.....fmmmm
  mmmmm.....mmmmm`, {
  me: [['wanggeon', 7, 4], ['sinsunggyeom', 6, 5], ['gimnak', 8, 5]],
  foe: [['gyeonhwon', 7, 0, 5, 'guard'], ['baekjeVanguard', 7, 2, 3], ['cavalry', 1, 5], ['cavalry', 13, 5], ['infantry', 5, 1], ['infantry', 9, 1], ['cavalry', 3, 3], ['cavalry', 11, 3], ['spear', 6, 9], ['spear', 8, 9], ['archer', 5, 3], ['archer', 9, 3], ['infantry', 7, 9]],
  size: [6, 7], spots: [[7, 5], [6, 4], [8, 4], [7, 6]], choose: 'baksugyeong ieom hongyu baksulhui yugeumpil baehyeongyeong choieung bokjigyeom gyeongwon neungdal',
  win: { reach: [[5, 11], [6, 11], [7, 11], [8, 11], [9, 11]], to: '남쪽 골짜기' },
  turns: [
    [1, [], T(null, '9월. 신라 도성이 짓밟혔다는 소식에 임금이 크게 노했다. 정예 기병 5천을 이끌고 공산 동수에서 견훤을 맞았으나 크게 불리했다.'), T(null, '견훤의 군사가 임금을 에워싸 몹시 급했다.'), G('sinsunggyeom')('남쪽 골짜기로 나가십시오. 길을 막은 군사만 치우고 뒤는 돌아보지 마십시오. 저와 김락이 막겠습니다.')],
    [3, [weaken(0.85, 'sinsunggyeom', 'gimnak')], X('gyeonhwon', '저기 왕건이 있다. 다른 자는 두고 저 사람만 잡아라!'), X('gimnak', '대량성에서 이긴 것이 겨우 두 달 전인데, 싸움이란 알 수 없는 것이오. 어서 가십시오, 전하!')],
    [5, [come('gyeonhwon')], X('sinsunggyeom', '기장 네 사람이 밤에 찾아뵈었던 일을 기억하십니까. 그날 고른 임금이 옳았습니다. 가십시오!')],
    [7, [weaken(0.8, 'sinsunggyeom', 'gimnak')], T(null, '대장 신숭겸과 김락이 힘껏 싸우다 전사했다. 모든 군사가 무너지고 임금은 겨우 몸만 빠져나왔다.')],
  ],
});

// 927년 10~11월. 벽진군. 색상이 전사했고, 성주 이총언의 아들 이영이 고려를 따랐다.
export const byeokjin = fight('벽진군의 외로운 성', 'hubaekje', `
  f.....f......f
  ...cccccccc...
  ...c......c...
  ...c......c...
  ..............
  ..............
  ...c......c...
  ...ccc..ccc...
  ..............
  .f..........f.
  ....f....f....`, {
  me: [['iyeong', 6, 4], ['saeksang', 7, 5]],
  foe: [['baekjeVanguard', 6, 9, 4, 'guard'], ['spear', 6, 8], ['infantry', 7, 9], ['cavalry', 1, 4], ['cavalry', 1, 5], ['cavalry', 12, 4], ['infantry', 12, 5], ['archer', 5, 9], ['archer', 8, 9], ['infantry', 1, 8], ['infantry', 12, 8], ['spear', 7, 10, 0, 'guard']],
  size: [5, 6], spots: [[6, 5], [7, 4], [5, 4], [8, 4]], choose: 'heowol wonbong neungdal gimcheol gonghwon baksumun geomsik jaechung yunseon yeomsang',
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '공산에서 이긴 견훤은 대목군을 빼앗고 들에 쌓인 곡식을 모두 태웠다. 10월에는 장수를 보내 벽진군을 치고 대목과 소목 두 고을의 벼를 베었다.'), G('iyeong')('아버지는 도적이 들끓던 때부터 이 성을 지키셨습니다. 연세가 일흔이신데 아직도 성벽에 오르십니다. 열 턴만 함께 버텨 주십시오.')],
    [4, [come('spear-2')], X('saeksang', '저놈들이 볏가리에 불을 놓는다. 겨울을 어찌 나라고!')],
    [6, [weaken(0.8, 'saeksang')], T(null, '11월. 벽진군의 곡식을 불태웠다. 정조 색상이 싸우다 전사했다.')],
    [8, [come('baekjeVanguard')], Y(null, '이총언은 신라와 백제가 다투는 곳에 외로운 성으로 서서 우뚝하게 동남쪽의 버팀목이 되었다.')],
  ],
});

// 928년 7월. 삼년산성을 몸소 쳤으나 이기지 못하고 청주로 갔다.
export const samnyeon = fight('넘지 못한 삼년산성', 'hubaekje', `
  mmmmmmmmmmmmmm
  mmcccccccccmmm
  mmc.......cmmm
  mmc.......cfmm
  mmc.........fm
  mmc.......c..m
  mmccccccccc..m
  mmmf...f......
  mmf......f....
  mf..f.........
  f.......f.....`, {
  me: [['wanggeon', 12, 9]],
  foe: [['samnyeonChief', 4, 4, 5, 'hold'], ['spear', 11, 6], ['spear', 10, 4], ['infantry', 11, 4], ['infantry', 8, 8], ['cavalry', 6, 8], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 8, 4, 0, 'hold'], ['spear', 6, 4, 0, 'hold']],
  size: [5, 6], spots: [[12, 8], [13, 9], [11, 9], [13, 8], [12, 10]], choose: AFTER,
  win: { hold: 12 },
  turns: [
    [1, [], T(null, '즉위 11년 7월. 임금이 몸소 삼년산성을 쳤으나 이기지 못하고 청주로 갔다.'), G('wanggeon')('신라가 세 해 동안 쌓아서 삼년산성이라 하오. 깨뜨리지 못하더라도 열두 턴 동안 군사를 잃지 않고 버티면 돌아갈 수 있소. 안에 든 군사를 다 물리칠 수 있다면 그것도 좋소.')],
    [4, [come('spear-2')], X('samnyeonChief', '돌벽 높이가 사람 열 길이다. 실컷 두드려 보아라!')],
    [7, [come('infantry-3')], X('wanggeon', '공산에서 잃은 사람이 많다. 여기서 또 잃을 수는 없다.')],
    [10, [come('spear-3')], T(null, '임금은 군사를 거두어 청주로 향했다. 그 길에서 유금필의 소식이 기다리고 있었다.')],
  ],
});
