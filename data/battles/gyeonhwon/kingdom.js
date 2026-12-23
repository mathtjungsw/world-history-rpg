import { imjon as imjonMap, jomul1 as jomul1Map, jomul2 as jomul2Map, yeonsanjin as yeonsanMap } from '../wanggeon/founding.js';
import { daeryang as daeryangMap, gangjuSea as gangjuMap, geunpum as geunpumMap, mariseong as mariMap, ungju as ungjuMap, yongju as yongjuMap } from '../wanggeon/war.js';
import { FORT, G, KING, S, SEA, T, X, Y, come, fight, mirror, sail, same, startle, weaken } from './kit.js';

// 924년부터 927년 8월까지. 조물성에서 두 임금이 맞서고, 화친이 깨지고, 성들을 잃기까지. 『고려사』와 『삼국사기』를 따른다.
// 성을 지키던 사람의 이름이 전하지 않으면 직책으로 적었다. 왕건 편에서 만난 싸움은 같은 맵에서 반대편에 선다.

// 924년 7월. 아들 수미강이 대야성과 문소성의 군사로 조물성을 쳤다. 양검이 함께 갔다는 것은 『고려사』의 기록이다.
export const jomul924 = fight('아들들의 조물성', 'goryeo', same(jomul1Map), {
  bonus: 11,
  me: [['sumigang', 12, 4], ['yanggeom', 12, 5]],
  foe: [['aeseon', 9, 4, 4, 'guard'], ['wangchung', 5, 4, 4, 'hold'], ['spear', 10, 4, 0, 'hold'], ['infantry', 9, 5], ['infantry', 11, 1], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 8, 8], ['spear', 7, 6, 0, 'hold']],
  size: [5, 6], spots: [[12, 3], [12, 6], [13, 4], [13, 5]], choose: 'singeom hungyeom chuheojo choipil sangdal jonghun gimhwon gwanheun gongdal minhap',
  win: 'aeseon',
  turns: [
    [1, [], S(null, '동광 2년 7월. 견훤이 아들 수미강을 보내 대야성과 문소성의 군사로 조물성을 치게 했다.'),
      G('yanggeom')('동쪽 문이 제일 가깝소, 형님. 문을 막아선 애선부터 넘어뜨립시다.')],
    [4, [come('infantry-1', 'infantry-2')], X('sumigang', '아버지가 보고 계시다고 생각해라. 여기서 물러서면 얼굴을 들 수 없다.')],
    [7, [come('aeseon')], T(null, '애선은 이 싸움에서 전사했다.')],
    [9, [], S(null, '그러나 성 사람들이 태조를 위해 굳게 지키며 싸우니, 수미강은 얻은 것 없이 돌아왔다.')],
  ],
});

// 때가 전하지 않는다. 박수경이 신라에 가서 지킬 때 견훤이 두 번 왔고, 그때마다 기이한 꾀로 이겼다고 한다.
export const oddTrick = fight('박수경의 기이한 꾀', 'goryeo', `
  mmmf......fmmm
  mm..........mm
  m...f....f...m
  ......mm......
  .....mmmm.....
  ......mm......
  m............m
  mm...f...f..mm
  mmm........mmm
  mmmmf....fmmmm`, {
  me: [['gyeonhwon', 9, 6], ['sangdal', 10, 5]],
  foe: [['baksugyeong', 13, 4, 5, 'guard'], ['cavalry', 11, 2], ['cavalry', 10, 8], ['infantry', 7, 6], ['infantry', 7, 2], ['spear', 3, 4], ['spear', 3, 5], ['archer', 2, 3, 0, 'guard'], ['archer', 2, 6, 0, 'guard'], ['spear', 13, 5, 0, 'guard']],
  size: [5, 6], spots: [[9, 5], [10, 6], [9, 7], [11, 6]], choose: KING,
  win: { reach: [[0, 3], [0, 4], [0, 5]], to: '서쪽 길' },
  turns: [
    [1, [startle('hubaekje')], Y(null, '백제가 자주 신라를 침범하자 태조가 박수경을 보내 지키게 했다. 견훤이 두 번 왔으나 박수경이 그때마다 기이한 꾀로 이겼다.'),
      G('sangdal')('함정입니다! 앞이 비어 있던 까닭이 이것이었군요. 서쪽으로 나가야 합니다.')],
    [4, [come('archer-1', 'archer-2')], X('baksugyeong', '두 번째도 같은 길로 오시다니요. 제가 다 부끄럽습니다.')],
    [6, [], X('gyeonhwon', '웃지 마라. 세 번째는 네가 놀랄 차례다.')],
  ],
});

// 925년 10월. 유금필이 연산진을 치고 길환을 베었다. 맵은 왕건 편과 같다.
export const yeonsanHold = fight('연산진의 길환', 'goryeo', same(yeonsanMap), {
  me: [['gilhwan', 9, 4]],
  foe: [['yugeumpil', 1, 4, 5, 'guard'], ['hongyu', 3, 3, 3], ['spear', 4, 4], ['infantry', 4, 5], ['infantry', 2, 6], ['cavalry', 3, 7], ['cavalry', 3, 1], ['archer', 2, 3, 0, 'guard'], ['archer', 2, 5, 0, 'guard']],
  size: [4, 5], spots: [[8, 4], [8, 5], [9, 5], [9, 3]], choose: FORT,
  win: { hold: 8 },
  turns: [
    [1, [], Y(null, '태조 8년. 정서대장군이 된 유금필이 백제의 연산진을 쳤다.'),
      G('gilhwan')('문은 서쪽에 하나요. 유금필은 명을 받으면 집에서 자지도 않고 온다더니, 정말 밥도 안 먹고 왔나 보오.')],
    [4, [come('yugeumpil')], X('yugeumpil', '문을 넘어라. 오늘 밤은 저 안에서 잔다!')],
    [6, [weaken(0.85, 'gilhwan')], X('gilhwan', '완산에 알려라. 저 사람을 막으려면 성이 아니라 사람이 있어야 한다고.')],
    [7, [], Y(null, '유금필이 연산진을 깨뜨리고 장군 길환을 죽였다.')],
  ],
});

// 925년. 임존군. 맵은 왕건 편과 같다.
export const imjonHold = fight('임존성의 형적', 'goryeo', same(imjonMap), {
  me: [['hyeongjeok', 4, 4]],
  foe: [['yugeumpil', 13, 4, 5, 'guard'], ['yunseon', 11, 2, 3], ['spear', 9, 4], ['infantry', 9, 5], ['infantry', 10, 7], ['cavalry', 11, 1], ['cavalry', 11, 8], ['archer', 12, 3, 0, 'guard'], ['archer', 12, 6, 0, 'guard'], ['spear', 13, 5, 0, 'guard']],
  size: [5, 6], spots: [[5, 4], [5, 5], [4, 5], [4, 6], [5, 3]], choose: FORT,
  win: { hold: 9 },
  turns: [
    [1, [], Y(null, '유금필이 다시 임존군을 쳤다. 옛날 백제가 무너진 뒤에도 흑치상지가 끝까지 버티던 산성이 있는 곳이다.'),
      G('hyeongjeok')('여기서는 당나라 군사도 애를 먹었소. 동쪽 문 하나만 막고 아홉 턴을 버팁시다.')],
    [4, [come('archer-1', 'archer-2')], X('hyeongjeok', '옛 백제 사람들이 쓰던 돌이다. 아끼지 말고 던져라!')],
    [6, [come('yugeumpil', 'spear-2')], X('yugeumpil', '안에 있는 자들도 제법이구나.')],
    [8, [], T(null, '임존성이 떨어지던 날, 형적 들 수백 명이 몸을 버렸다. 고려는 3천여 명을 베거나 사로잡았다고 적었다.')],
  ],
});

// 925년 10월. 조물성에서 두 임금이 맞섰다. 상군과 중군은 견훤에게 밀렸다. 맵은 왕건 편과 같다.
export const jomul925 = fight('조물성, 두 임금이 맞서다', 'goryeo', mirror(jomul2Map), {
  bonus: 12,
  me: [['gyeonhwon', 1, 5], ['sangdal', 2, 4]],
  foe: [['wanggeon', 13, 5, 5, 'hold'], ['jegung', 8, 2, 4], ['wangchung', 8, 8, 4], ['baksugyeong', 11, 5, 4, 'guard'], ['spear', 7, 3], ['spear', 7, 7], ['infantry', 9, 2], ['infantry', 9, 8], ['cavalry', 11, 1], ['cavalry', 11, 9], ['archer', 10, 3], ['archer', 10, 7]],
  size: [6, 7], spots: [[2, 5], [2, 6], [1, 4], [1, 6], [3, 5]], choose: KING,
  win: 'jegung wangchung',
  turns: [
    [1, [], S(null, '동광 3년 10월. 견훤이 기병 3천을 이끌고 조물성에 이르렀다. 태조도 정예 군사로 와서 겨루었다. 견훤의 군사가 몹시 날카로워 승부가 나지 않았다.'),
      G('sangdal')('저쪽은 군사를 셋으로 나누었습니다. 제궁의 상군과 왕충의 중군을 깨뜨리면 왕건도 말을 돌릴 겁니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('gyeonhwon', '왕 공! 부채는 잘 쓰고 있소? 오늘은 바람이 꽤 셀 거요!')],
    [7, [come('baksugyeong')], Y(null, '상군과 중군은 졌고, 박수경과 은녕의 하군만 이겼다.')],
    [9, [weaken(0.92, 'gyeonhwon')], Y(null, '유금필이 군사를 이끌고 와서 모이자 고려의 군세가 크게 떨쳤다. 견훤이 화친을 청했다.')],
  ],
});

// 925년 12월. 거창 등 스무 남짓한 성을 쳐서 빼앗았다.
export const geochang = fight('겨울의 거창', 'silla', `
  mmmm...f..mmmm
  mm....ccccc.mm
  mf....c...c.fm
  m.........c..m
  ....f.c...c...
  ......c...c...
  m.....ccccc..m
  mf....rr....fm
  mm...rr....mmm
  mmmmrrr.f.mmmm`, {
  bonus: 9,
  me: [['gyeonhwon', 1, 4], ['gwanheun', 1, 5]],
  foe: [['geochangLord', 9, 3, 5, 'hold'], ['spear', 6, 3, 0, 'hold'], ['infantry', 4, 3], ['infantry', 5, 5], ['cavalry', 11, 4], ['archer', 7, 2, 0, 'hold'], ['archer', 7, 5, 0, 'hold'], ['cavalry', 10, 7], ['infantry', 8, 3, 0, 'hold'], ['spear', 8, 4, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [2, 3]], choose: KING,
  win: 'geochangLord',
  turns: [
    [1, [], S(null, '12월. 볼모를 바꾼 지 두 달 만에 견훤이 거창 등 스무 남짓한 성을 쳐서 빼앗았다.'),
      G('gwanheun')('고려와는 화친했지만 신라와는 아무 약속도 하지 않았지요. 겨울이라 문 앞에 눈이 쌓이기 전에 끝냅시다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('geochangLord', '화친했다는 말을 듣고 군사를 돌려보냈더니……!')],
    [7, [], X('gyeonhwon', '약속은 약속한 사람끼리만 지키는 것이다. ……적어도 나는 그렇게 배웠다.')],
  ],
});

export const lastPass = fight('스무 번째 성', 'silla', `
  mmmmcccccmmmm
  mmmcc...ccmmm
  mmmc.....cmmm
  mmmcc...ccmmm
  mm..cc.cc..mm
  m.....f.....m
  mf...m.m...fm
  m...mm.mm...m
  ....mm.mm....
  .f.........f.
  ....f...f....`, {
  bonus: 10,
  me: [['gyeonhwon', 6, 10], ['yanggeom', 7, 10]],
  foe: [['passLord', 6, 1, 5, 'hold'], ['spear', 6, 7], ['spear', 6, 4, 0, 'guard'], ['infantry', 3, 5], ['infantry', 9, 5], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['infantry', 2, 7], ['infantry', 10, 7], ['spear', 6, 2, 0, 'hold']],
  size: [5, 6], spots: [[5, 9], [7, 9], [6, 9], [4, 9]], choose: KING,
  win: 'passLord',
  turns: [
    [1, [], S(null, '거창에서 시작해 스무 남짓한 성이 차례로 견훤의 손에 들어왔다.'),
      G('yanggeom')('마지막 성이 가장 험합니다, 아버지. 가운데 좁은 길은 한 사람씩밖에 못 지나니 양옆으로 돌아가는 편이 낫겠습니다.')],
    [4, [come('infantry-3', 'infantry-4')], X('passLord', '열아홉 성이 넘어갔다고? 그럼 여기서 스무 번째를 막아 보자.')],
    [7, [], X('yanggeom', '아버지, 이만하면 저도 고을 하나 맡을 만하지 않습니까?'), X('gyeonhwon', '녀석. 조물성부터 가져와 보고 말해라.')],
  ],
});

// 926년 4월. 볼모 진호가 죽자 왕신을 죽이고 웅진으로 나아갔다. 왕건은 성벽을 굳게 지키고 나오지 않게 했다.
export const ungjinMarch = fight('성문을 닫은 웅진', 'goryeo', `
  f....f.......f
  ......ccccc...
  ..f...c...c...
  ......c...c.f.
  ..........c...
  ..........c...
  ......c...c.f.
  ..f...c...c...
  ......ccccc...
  f..........f..
  rrrrrrrrrrrrrr`, {
  bonus: 10,
  me: [['gyeonhwon', 1, 4], ['choipil', 1, 5]],
  foe: [['goryeoWarden', 9, 4, 6, 'hold'], ['spear', 6, 4, 0, 'hold'], ['spear', 6, 5, 0, 'hold'], ['infantry', 7, 4, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['cavalry', 12, 4], ['cavalry', 12, 5], ['infantry', 8, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: KING,
  win: 'goryeoWarden',
  turns: [
    [1, [], T(null, '견훤은 진호가 고려에서 죽임을 당했다 여기고 왕신을 죽인 뒤 웅진으로 나아갔다. 왕건은 여러 성에 벽을 굳게 지키고 나오지 말라고 명했다.'),
      G('choipil')('저들이 나오지 않으니 우리가 들어가야 합니다. 문 앞의 창병 둘을 한꺼번에 치시지요.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('goryeoWarden', '나가지 마라! 임금의 명이다. 욕을 하든 울든 문을 열지 마라!')],
    [7, [], X('gyeonhwon', '왕건! 내 조카를 죽여 놓고 벽 뒤에 숨느냐!'), T(null, '왕건은 신하들에게 말했다. “견훤을 두려워하는 것이 아니다. 악이 가득 차서 스스로 넘어지기를 기다릴 뿐이다.”')],
  ],
});

// 927년 정월. 왕건이 몸소 용주를 쳤고 신라도 군사를 내어 도왔다. 맵은 왕건 편과 같다.
export const yongjuHold = fight('용주를 지키다', 'goryeo', same(yongjuMap), {
  me: [['yongjuChief', 5, 5]],
  foe: [['wanggeon', 13, 5, 5, 'hold'], ['sinsunggyeom', 13, 4, 4], ['spear', 10, 4], ['spear', 10, 5], ['infantry', 10, 3], ['infantry', 10, 6], ['cavalry', 10, 1], ['cavalry', 10, 8], ['archer', 13, 3, 0, 'guard', '신라 궁병'], ['archer', 13, 6, 0, 'guard', '신라 궁병']],
  size: [5, 6], spots: [[6, 4], [6, 5], [5, 4], [6, 3], [6, 6]], choose: FORT,
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '정월. 왕건이 몸소 용주를 쳤다. 신라왕도 군사를 내어 도왔다.'),
      G('yongjuChief')('문은 남쪽과 동쪽에 있소. 벽 안에 있으면 덜 다치니 문만 막고 버팁시다.')],
    [4, [come('sinsunggyeom', 'infantry-1')], X('sinsunggyeom', '성을 지키는 솜씨가 아깝소. 화살이 떨어지기 전에 나오시오!')],
    [7, [come('wanggeon', 'archer-1', 'archer-2')], T(null, '용주는 고려에 항복했다.')],
  ],
});

// 927년 3월. 918년에 백제에 붙었던 운주의 성주 긍준이 성 아래에서 왕건에게 졌다.
export const unjuGate = fight('운주 성주 긍준', 'goryeo', `
  ......f......f
  ccccc......f..
  c...c.........
  c...c....f....
  c.............
  c.............
  c...c....f....
  c...c.........
  ccccc......f..
  ......f......f`, {
  us: '운주',
  me: [['geungjun', 3, 4]],
  foe: [['wanggeon', 12, 5, 5, 'hold'], ['hongyu', 9, 4, 4], ['infantry', 8, 3], ['infantry', 8, 6], ['spear', 9, 5], ['cavalry', 10, 1], ['cavalry', 10, 8], ['archer', 11, 4, 0, 'guard'], ['archer', 11, 5, 0, 'guard'], ['spear', 12, 4, 0, 'hold']],
  size: [5, 6], spots: [[3, 5], [2, 4], [2, 5], [4, 5], [3, 3]], choose: FORT,
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '웅주와 운주 등 열 남짓한 고을은 왕건이 임금이 된 해에 백제로 돌아섰다. 927년 3월, 왕건이 운주에 들어와 성주 긍준을 성 아래에서 깨뜨렸다.'),
      G('geungjun')('이 문 하나가 내 전부요. 완산에서 군사가 올지 안 올지는 묻지 맙시다. 아홉 턴이오.')],
    [4, [come('infantry-1', 'infantry-2')], X('hongyu', '성주가 문 앞까지 나와 있다. 붙잡아라!')],
    [7, [come('wanggeon')], X('geungjun', '……저 임금은 베지 말라고 소리치는구나. 이상한 사람이다.')],
  ],
});

// 927년 3월. 근품성을 잃었다. 빠져나가는 싸움으로 각색했다. 맵은 왕건 편과 같다.
export const geunpumFall = fight('근품성에서 빠져나오다', 'goryeo', same(geunpumMap), {
  me: [['geunpumChief', 6, 3]],
  foe: [['wanggeon', 6, 9, 5, 'hold'], ['baksugyeong', 5, 6, 4], ['spear', 7, 6], ['infantry', 6, 7], ['infantry', 4, 7], ['infantry', 9, 7], ['cavalry', 1, 7], ['cavalry', 11, 7], ['archer', 5, 8, 0, 'guard'], ['archer', 8, 8, 0, 'guard']],
  size: [5, 6], spots: [[5, 4], [6, 4], [7, 4], [5, 3], [7, 3]], choose: FORT,
  win: { reach: [[0, 8], [0, 9], [12, 8], [12, 9]], to: '골짜기 밖' },
  turns: [
    [1, [], T(null, '운주에서 이긴 지 사흘 만에 왕건이 근품성을 쳐서 떨어뜨렸다.'),
      G('geunpumChief')('성은 이미 틀렸소. 문을 나가 왼쪽이든 오른쪽이든 골짜기 끝으로 빠져나갑시다. 살아서 다시 옵시다.')],
    [4, [come('archer-1', 'archer-2')], X('baksugyeong', '달아나는 군사는 두어라. 성부터 거두어라.')],
    [6, [], X('geunpumChief', '두고 보자. 이 성은 가을이 가기 전에 도로 우리 것이 된다.')],
  ],
});

// 927년 4월. 고려의 수군이 강주의 네 고을을 떨어뜨렸다. 맵은 왕건 편과 같다.
export const gangjuBay = sail('강주 바다의 윤빈', 'goryeo', same(gangjuMap), {
  me: [['yunbin', 11, 4]],
  foe: [['yeongchang', 2, 4, 5], ['neungsik', 2, 5, 5], ['nuseon', 1, 4], ['nuseon', 1, 5], ['kwaeseon', 4, 3], ['kwaeseon', 4, 6], ['kwaeseon', 3, 0], ['kwaeseon', 3, 6], ['nuseon', 0, 3, 0, 'guard'], ['nuseon', 0, 6, 0, 'guard']],
  size: [5, 6], spots: [[11, 3], [11, 5], [12, 4], [12, 5], [10, 4]], choose: SEA,
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '4월. 고려의 해군장군 영창과 능식이 수군을 이끌고 강주를 쳤다.'),
      G('yunbin')('섬 사이로 들어오는 배만 막으면 됩니다. 흩어지지 말고 아홉 턴만 버팁시다.')],
    [4, [come('nuseon-3', 'nuseon-4')], X('neungsik', '섬이 많아 배를 숨기기 좋구나. 허리를 찔러라!')],
    [7, [], S(null, '뒷날 태조는 견훤에게 이렇게 적어 보냈다. “윤빈을 바닷가에서 쫓으니 버린 갑옷이 산처럼 쌓였다.”')],
  ],
});

// 927년 4월. 웅주. 왕건이 쳤으나 이기지 못했다. 맵은 왕건 편과 같다.
export const ungjuGuard = fight('임금을 돌려보낸 웅주', 'goryeo', same(ungjuMap), {
  bonus: 11,
  me: [['ungjuChief', 11, 4]],
  foe: [['wanggeon', 1, 4, 5, 'hold'], ['baehyeongyeong', 4, 4, 4], ['hongyu', 4, 6, 4], ['spear', 6, 3], ['spear', 6, 6], ['infantry', 5, 5], ['cavalry', 4, 1], ['cavalry', 4, 9], ['archer', 3, 3], ['archer', 3, 7], ['infantry', 1, 5, 0, 'hold']],
  size: [5, 6], spots: [[10, 4], [10, 5], [11, 5], [12, 4], [12, 5]], choose: FORT,
  win: 'baehyeongyeong hongyu',
  turns: [
    [1, [], T(null, '을축일. 왕건이 웅주를 쳤으나 이기지 못했다.'),
      G('ungjuChief')('여울을 건너오는 적이 가장 약하오. 문 앞에서 기다렸다가 물에서 올라오는 자부터 칩시다.')],
    [4, [come('archer-1', 'archer-2')], X('hongyu', '성벽이 왜 이리 높은가!')],
    [7, [], X('ungjuChief', '송악의 임금이 말을 돌린다! 완산에 알려라. 웅주는 그대로 있다고!')],
  ],
});

// 927년 7월. 대량성을 잃고 추허조가 사로잡혔다. 맵은 왕건 편과 같다.
export const chuheojoLast = fight('추허조와 대야성', 'goryeo', same(daeryangMap), {
  me: [['chuheojo', 11, 5]],
  foe: [['gimnak', 2, 5, 5], ['jaechung', 2, 4, 5], ['spear', 5, 4], ['infantry', 5, 6], ['infantry', 4, 3], ['infantry', 4, 7], ['cavalry', 5, 1], ['cavalry', 5, 8], ['archer', 3, 2], ['archer', 3, 8], ['spear', 1, 5, 0, 'guard']],
  size: [5, 6], spots: [[10, 5], [9, 5], [10, 4], [11, 4], [11, 6]], choose: FORT,
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '7월. 원보 재충과 김락이 대량성을 쳤다. 지키던 장수는 추허조였다.'),
      G('chuheojo')('스무 해를 두드려 얻은 성이오. 지키는 일이 빼앗는 일보다 어려울 줄은 몰랐소.')],
    [4, [come('spear-2')], X('gimnak', '벼랑이 험하다고 문까지 험하지는 않다. 들이쳐라!')],
    [7, [weaken(0.85, 'chuheojo')], X('chuheojo', '폐하께 전해라. 늙은 추허조가 성을 잃었다고. 변명은 하지 않겠다고.')],
    [8, [], T(null, '성이 깨지고 추허조 들 서른 남짓이 사로잡혔다.')],
  ],
});

// 때를 알 수 없다. 왕건의 답서에 마리성 가에서 수오를 깃발 아래 베었다고 나온다. 맵은 왕건 편과 같다.
export const suoLast = fight('마리성의 깃발', 'goryeo', same(mariMap), {
  me: [['suo', 8, 4]],
  foe: [['wanggeon', 0, 4, 5, 'hold'], ['sinsunggyeom', 2, 4, 4], ['spear', 4, 4], ['infantry', 4, 3], ['infantry', 4, 6], ['cavalry', 4, 0], ['cavalry', 4, 7], ['archer', 3, 3], ['archer', 3, 6], ['spear', 0, 5, 0, 'hold']],
  size: [5, 6], spots: [[7, 4], [7, 5], [8, 3], [9, 4], [8, 5]], choose: FORT,
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '8월. 왕건이 강주를 돌아보러 가는 길에 고사갈이성의 흥달이 귀순했다. 백제의 성주들이 잇달아 항복했다.'),
      G('suo')('이웃 성이 다 문을 열었다 하오. 그래도 여기 한 곳은 닫아 둡시다. 아홉 턴이라도.')],
    [4, [come('spear-1')], X('sinsunggyeom', '성주, 혼자 남아서 무엇을 지키시오?')],
    [6, [come('wanggeon')], X('suo', '내가 여기 있었다는 것을 지키오.')],
    [8, [], S(null, '뒷날 태조는 견훤에게 이렇게 적었다. “마리성 가에서 수오를 큰 깃발 아래에서 베었소.”')],
  ],
});
