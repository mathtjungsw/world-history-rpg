import { G, T, X, Y, come, fight, startle, weaken } from './kit.js';

// 918년부터 925년까지. 고려를 세운 뒤 조물군에서 견훤과 화친하기까지. 『고려사』 태조세가와 열전을 따른다.

const NEW = 'hongyu baehyeongyeong yugeumpil baksulhui';

// 환선길의 난. 50여 명이 병기를 들고 안뜰로 뛰어들었다.
export const hwanseongilRevolt = fight('환선길의 난', 'bandit', `
  cccccc.cccccc
  c...........c
  c...........c
  c..cc...cc..c
  c...........c
  c............
  c............
  c...........c
  cccccc.cccccc
  .............
  f...........f`, {
  name: '환선길의 무리',
  me: [['wanggeon', 6, 1], ['bokjigyeom', 6, 3]],
  foe: [['hwanseongil', 9, 5, 3], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 10, 4], ['spear', 10, 6], ['archer', 11, 5], ['hwanhyangsik', 6, 9, 2], ['infantry', 5, 9], ['infantry', 7, 9], ['archer', 6, 10]],
  size: [4, 5], spots: [[5, 3], [7, 3], [5, 1]], choose: 'sinsunggyeom baehyeongyeong hongyu ieom taepyeong wangsingnyeom baksulhui geomsik yeomsang',
  win: 'hwanseongil',
  turns: [
    [1, [], Y(null, '왕위에 오른 지 나흘째. 임금이 학사 몇 사람과 나랏일을 의논하는데, 환선길이 무리 50여 명과 함께 병기를 들고 동쪽 곁채에서 안뜰로 뛰어들었다.'), Y('wanggeon', '내가 비록 너희 힘으로 이 자리에 왔으나, 어찌 하늘의 뜻이 아니겠느냐. 천명이 이미 정해졌는데 네가 감히 이럴 수 있느냐!')],
    [3, [startle('bandit')], Y(null, '임금은 지팡이를 짚고 서서 말씨와 얼굴빛이 조금도 변하지 않았다. 환선길은 숨겨 둔 군사가 있는가 의심하여 주춤했다.'), G('bokjigyeom')('제가 일찍이 몰래 아뢴 것이 이 일입니다. 저들이 머뭇거리는 지금이 때입니다!')],
    [6, [come('hwanhyangsik')], Y(null, '아우 향식이 뒤늦게 왔다. 호위 군사가 구정까지 쫓아가 모두 사로잡았다.')],
  ],
});

// 921년 2월. 달고 사람 171명이 신라를 치러 등주를 지났다.
export const dalgo = fight('등주를 지난 달고', 'jurchen', `
  mmm....f...mmm
  mm..........mm
  mf...f......fm
  m............m
  ......mm......
  .f....mm....f.
  ..............
  m....f...f...m
  mf..........fm
  mmm...f....mmm`, {
  name: '달고', bonus: 10,
  me: [['gyeongwon', 2, 6]],
  foe: [['dalgoChief', 11, 4, 3, 'guard'], ['horsearcher', 7, 6], ['horsearcher', 8, 3], ['cavalry', 7, 1], ['cavalry', 7, 8], ['horsearcher', 10, 6], ['horsearcher', 11, 6, 0, 'guard'], ['cavalry', 12, 4, 0, 'guard']],
  size: [4, 5], spots: [[2, 5], [1, 6], [2, 7], [1, 5]], choose: 'baksugyeong baehyeongyeong ieom geomsik hongyu yeomsang neungdal yugeumpil baksulhui yunseon',
  win: 'dalgoChief',
  turns: [
    [1, [], T(null, '즉위 4년 2월. 달고 사람 백일흔한 명이 신라를 치러 가는 길에 등주를 지났다. 장군 견권이 길을 막았다.'), G('gyeongwon')('말 달리며 활 쏘는 자들이라 쫓으면 달아나고 멈추면 쏩니다. 고개 좁은 곳에 창을 세우고 기병으로 옆을 치십시오.')],
    [4, [come('horsearcher-3')], X('dalgoChief', '남쪽으로 갈 뿐이다. 길을 비켜라!')],
    [7, [come('dalgoChief')], T(null, '크게 깨뜨려 말 한 마리도 돌아가지 못했다. 신라왕이 듣고 기뻐하며 사신을 보내 고마움을 전했다.')],
  ],
});

// 924년 7월. 조물군 1차. 애선이 전사하고, 고을 사람들이 굳게 지켰다.
export const jomul1 = fight('조물군을 지킨 사람들', 'hubaekje', `
  f......f......
  ....ccccccc...
  ....c.....c...
  ....c.....c...
  ..............
  ....c.....c...
  ....c.....c...
  ....ccc.ccc...
  ..............
  .f....f.....f.
  f.....rrrr....`, {
  me: [['wangchung', 7, 4], ['aeseon', 7, 6]],
  foe: [['sumigang', 12, 4, 3, 'hold'], ['yanggeom', 7, 9, 2, 'guard'], ['cavalry', 1, 4], ['infantry', 2, 5], ['infantry', 11, 4], ['spear', 11, 5], ['cavalry', 6, 9], ['infantry', 8, 9], ['archer', 12, 3], ['archer', 9, 9], ['infantry', 12, 5, 0, 'hold'], ['archer', 13, 4, 0, 'hold']],
  size: [5, 6], spots: [[6, 4], [8, 4], [6, 5], [8, 5]], choose: 'baksugyeong ieom baksumun geomsik wonbong neungdal gonghwon yeomsang gyeongwon yunseon',
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '즉위 7년 7월. 견훤이 아들 수미강과 양검 들을 보내 조물군을 쳤다. 임금은 장군 애선과 왕충에게 구하게 했다.'), G('wangchung')('문은 동쪽과 서쪽, 남쪽 세 곳입니다. 고을 사람들과 함께 아홉 턴을 버티면 저들이 먼저 지칩니다.')],
    [4, [come('yanggeom')], X('sumigang', '작은 고을 하나를 두고 며칠을 보낼 셈이냐. 한꺼번에 들이쳐라!')],
    [6, [weaken(0.75, 'aeseon'), come('infantry-4')], T(null, '애선은 이 싸움에서 전사했다.'), X('aeseon', '문은 내가 막겠소. 왕 장군은 고을 사람들을 부탁하오.')],
    [8, [come('sumigang')], T(null, '고을 사람들이 굳게 지키니 수미강 들은 얻은 것 없이 돌아갔다.')],
  ],
});

// 925년 10월. 정서대장군 유금필이 연산진을 쳐서 길환을 베었다.
export const yeonsanjin = fight('연산진', 'hubaekje', `
  mm...f....mmm
  m......cccccm
  ...f...c...cm
  .......c...c.
  ...........c.
  .f.....c...c.
  .......c...cm
  ....f..cccccm
  m..........mm
  mmf...f...mmm`, {
  bonus: 9,
  me: [['yugeumpil', 1, 4]],
  foe: [['gilhwan', 10, 4, 4, 'guard'], ['spear', 6, 4], ['cavalry', 6, 2], ['cavalry', 6, 6], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['infantry', 8, 4], ['infantry', 9, 3, 0, 'hold'], ['spear', 9, 5, 0, 'hold']],
  size: [4, 5], spots: [[1, 3], [1, 5], [2, 4], [0, 4]], choose: 'baksulhui heowol hongyu yunseon neungdal baehyeongyeong geomsik gyeongwon yeomsang wangsunsik',
  win: 'gilhwan',
  turns: [
    [1, [], Y(null, '즉위 8년. 유금필을 정서대장군으로 삼아 백제의 연산진을 치게 했다.'), G('yugeumpil')('나는 명을 받으면 집에서 자지 않고 떠나오. 저들이 우리가 온 것을 알기 전에 문을 넘읍시다.')],
    [4, [come('infantry-2')], X('gilhwan', '북쪽 오랑캐를 술 한 잔으로 눌렀다는 유금필인가. 여기서는 창으로 답해라!')],
    [6, [come('gilhwan')], Y(null, '유금필이 연산진을 치고 장군 길환을 베었다.')],
  ],
});

// 925년. 임존군. 3천여 명을 베거나 사로잡았다.
export const imjon = fight('임존군', 'hubaekje', `
  mmmf......f..m
  mmccccc.....mm
  mmc...c....f..
  mmc...c.......
  m.....c..f....
  mmc...........
  mmc...c.......
  mmc...c....f..
  mmccccc.......
  mmmf....f....m`, {
  me: [['yugeumpil', 12, 5]],
  foe: [['hyeongjeok', 3, 5, 4, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['cavalry', 9, 2], ['cavalry', 9, 8], ['spear', 7, 5], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['spear', 5, 5, 0, 'hold'], ['infantry', 4, 4, 0, 'hold'], ['infantry', 4, 6, 0, 'hold']],
  size: [5, 6], spots: [[12, 4], [12, 6], [13, 5], [11, 5], [13, 4]], choose: 'baksulhui heowol hongyu yunseon neungdal baehyeongyeong geomsik gyeongwon yeomsang wangsunsik',
  win: 'hyeongjeok',
  turns: [
    [1, [], Y(null, '유금필은 쉬지 않고 다시 임존군을 쳤다. 옛날 백제가 무너진 뒤에도 끝까지 버티던 산성이 있는 곳이다.'), G('yugeumpil')('산 위의 성이라 문이 동쪽 하나뿐이오. 밖에 나온 적을 다 치운 다음에 올라갑시다.')],
    [4, [come('spear-1')], X('hyeongjeok', '이 성은 당나라 군사도 쉽게 넘지 못했다. 돌을 아끼지 마라!')],
    [7, [come('infantry-3', 'infantry-4')], T(null, '뒷날 임금이 견훤에게 답한 글에 이 싸움이 나온다. 임존성을 빼앗던 날 형적 들 수백 명이 몸을 버렸다고 했다.')],
    [9, [], X('yugeumpil', '조물군에서 급한 소식이 왔소. 임금께서 견훤과 맞서고 계시오. 갑옷을 벗지 말고 그대로 갑시다!')],
  ],
});

// 925년 10월. 조물군 2차. 상군과 중군이 밀리고 박수경의 하군만 이겼다. 유금필이 오자 견훤이 화친을 청했다.
export const jomul2 = fight('조물군, 두 임금이 맞서다', 'hubaekje', `
  f....f....f...f
  ...........f...
  ..f............
  .......m.......
  ......mm....f..
  ...............
  ......mm.......
  .......m....f..
  ..f............
  ...........f...
  f....f....f...f`, {
  me: [['wanggeon', 1, 5], ['baksugyeong', 3, 8], ['wangchung', 3, 5]],
  foe: [['gyeonhwon', 12, 5, 4, 'hold'], ['cavalry', 8, 2], ['cavalry', 9, 2], ['cavalry', 8, 5], ['infantry', 9, 5], ['spear', 9, 8], ['infantry', 8, 8], ['archer', 10, 4], ['archer', 10, 6], ['cavalry', 11, 3, 0, 'hold'], ['cavalry', 11, 7, 0, 'hold'], ['spear', 11, 5, 0, 'hold']],
  size: [7, 8], spots: [[3, 2], [2, 2], [2, 5], [2, 8], [1, 3]], choose: `sinsunggyeom ieom ${NEW} choieung baksumun gimnak geomsik bokjigyeom gyeongwon neungdal yeomsang`,
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '즉위 8년 10월. 임금이 몸소 군사를 이끌고 조물군에서 견훤과 싸웠다. 군사를 셋으로 나누어 상군과 중군, 하군을 두었다.'), G('baksugyeong')('견훤의 군사가 몹시 날카롭습니다. 이기려 들기보다 버티면서 시간을 끄시지요. 유 장군이 임존군에서 오고 있습니다.')],
    [4, [weaken(0.9, 'wangchung'), come('cavalry-4')], Y(null, '상군과 중군은 불리했고 박수경의 하군만 이겼다.'), X('wangchung', '중군이 밀린다. 산 사이 길을 막아라!')],
    [7, [come('cavalry-5', 'spear-2')], X('gyeonhwon', '송악 사람이 제법 버티는구나. 해가 지기 전에 끝을 보자!')],
    [9, [startle('hubaekje')], Y(null, '유금필이 군사를 이끌고 와서 모이자 군세가 크게 떨쳤다. 견훤이 두려워하며 화친을 청했다.')],
  ],
});
