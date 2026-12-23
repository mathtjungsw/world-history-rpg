import { alesia, alesiaNight, vingeanne } from '../caesar/revolt.js';
import { B, D, G, INSIDE, UNITED, X, come, fight, same, weaken } from './kit.js';

// 기원전 52년 여름과 가을. 세 갈래 기병전부터 알레시아의 마지막 날까지. 『갈리아 원정기』 7권 66~88장을 따른다.
// 밖에서 온 구원군과 안의 군사는 같은 날 함께 싸웠다. 구원군 장수를 고르면 바깥쪽 자리에 선다.

const RELIEF = 'viridomarus vercassivellaunus sedulius eporedorixYoung lucterius';

// 세 갈래의 기병. 행렬을 두 번 뚫겠다고 맹세하고 달려들었으나 게르만 기병이 언덕을 빼앗아 무너졌다. (66~67장) 맵은 카이사르 편과 같다.
export const threeColumns = fight('두 번 뚫겠다는 맹세', same(vingeanne), {
  me: [['vercingetorix', 10, 6], ['cotus', 9, 5], ['cavarillus', 10, 7]],
  foe: [['germanCaptain', 5, 1, 3], ['labienus', 4, 5, 2], ['caesar', 1, 5, 2, 'hold'], ['cavalry', 6, 1], ['cavalry', 6, 3], ['cavalry', 5, 5], ['cavalry', 5, 7], ['cavalry', 6, 8], ['infantry', 4, 4, 0, 'hold'], ['infantry', 3, 6, 0, 'hold'], ['cavalry', 7, 2]],
  names: { cavalry: '게르만 기병' },
  size: [6, 7], spots: [[9, 4], [10, 5], [9, 7], [11, 5]], choose: UNITED,
  win: { hold: 7 },
  turns: [
    [1, [], B(null, '기병들은 한목소리로 외쳤다. 적의 행렬을 말을 타고 두 번 꿰뚫지 못한 자는 지붕 아래 들지 못하고, 아이와 부모와 아내에게 가지 못하게 하자고.'),
      G('cotus')('세 갈래로 나누어 치기로 했소. 우리 갈래가 무너지지 않으면 저들은 멈춰 서야 하오.')],
    [3, [come('infantry-1', 'infantry-2')], X('cavarillus', '저 기병은 갈리아 말을 안 하는데? 라인강 건너에서 데려온 놈들이다!')],
    [6, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3')], B(null, '게르만 기병이 오른쪽 언덕 꼭대기를 차지하고, 베르킨게토릭스가 보병과 함께 서 있던 강까지 쫓아왔다. 나머지는 에워싸일까 두려워 흩어졌다.')],
  ],
});

// 알레시아로 가는 길. 로마군이 해가 있는 동안 뒤쫓아 뒤쪽의 삼천 명쯤을 죽였다. (68장)
export const roadToAlesia = fight('알레시아로 가는 길', `
  fff....f....mm
  f.........mmmm
  ..........m.cc
  ...f........cc
  ..........f.cc
  ............cc
  ..f.........cc
  ..........m.cc
  f.........mmmm
  fff...f....fmm`, {
  me: [['vercingetorix', 8, 4], ['critognatus', 8, 5]],
  foe: [['labienus', 1, 4, 3], ['germanCaptain', 1, 6, 2], ['cavalry', 3, 2], ['cavalry', 4, 4], ['cavalry', 4, 5], ['cavalry', 3, 7], ['cavalry', 5, 1], ['cavalry', 5, 8], ['infantry', 0, 5], ['archer', 0, 4]],
  size: [6, 7], spots: [[8, 3], [8, 6], [9, 4], [9, 5], [9, 6]], choose: UNITED,
  win: { hold: 7 },
  turns: [
    [1, [], B(null, '기병이 모두 무너지자 베르킨게토릭스는 곧바로 군사를 돌려 만두비족의 성 알레시아로 향하고, 짐도 서둘러 뒤따르게 했다.'),
      G('critognatus')('수레가 성문에 들어갈 때까지요. 숲과 바위 사이에서 등을 맞댑시다.')],
    [4, [], X('vercingetorix', '뒤에 처진 사람을 버리지 마라. 저 안에 우리가 먹을 서른 날이 있다.')],
    [6, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], B(null, '해가 있는 동안 뒤쫓은 로마군은 뒤쪽의 삼천 명쯤을 죽였다. 카이사르는 다음 날 알레시아 앞에 진을 쳤다.')],
  ],
});

// 알레시아 앞들의 기병전. 게르만 기병에게 밀려 문 앞에 몰렸고, 베르킨게토릭스는 진영이 비지 않게 성문을 닫게 했다. (70장)
export const plainRiders = fight('성문을 닫아라', `
  mm.cccccccc.mm
  m..cccccccc..m
  ...cc....cc...
  f...........f.
  ..............
  ....f....f....
  ..............
  r............r
  rr..........rr
  ..f........f..
  ...cccccccc...`, {
  me: [['vercingetorix', 6, 3], ['lucterius', 7, 4]],
  foe: [['germanCaptain', 7, 8, 3], ['labienus', 6, 10, 2, 'hold'], ['cavalry', 4, 6], ['cavalry', 9, 6], ['cavalry', 5, 7], ['cavalry', 8, 7], ['cavalry', 3, 8], ['cavalry', 10, 8], ['infantry', 5, 10, 0, 'hold'], ['infantry', 8, 10, 0, 'hold'], ['archer', 7, 9]],
  names: { cavalry: '게르만 기병' },
  size: [6, 7], spots: [[5, 3], [8, 3], [6, 2], [7, 2], [5, 4]], choose: UNITED,
  win: { hold: 8 },
  turns: [
    [1, [], B(null, '성 앞에는 길이 삼천 걸음쯤 되는 들이 있었다. 벽을 쌓기 시작한 로마군과 온 힘을 다한 기병 싸움이 벌어졌다.'),
      G('lucterius')('들 한가운데로 끌려 나가면 안 됩니다. 돌벽 가까이에서 싸우고 돌아옵시다!')],
    [4, [come('infantry-1', 'infantry-2')], B(null, '카이사르가 군단을 진영 앞에 세우자 로마 기병의 기운이 살아났다. 쫓긴 갈리아 기병은 좁은 문 앞에서 서로 엉켰다.')],
    [6, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3')], X('vercingetorix', '성문을 닫아라! 지금 모두 성안으로 뛰어들면 진영이 빈다. 여기서 막는다!')],
  ],
});

// 벽을 쌓는 로마군. 로마 군사가 나무와 곡식을 구하러 멀리 나가 줄어들 때마다 성문 여러 곳에서 뛰쳐나가 공사를 쳤다. (73장) 상대로 나온 마무라는 카이사르의 공병대장이다.
export const wallBuilders = fight('벽을 쌓는 사람들', `
  mmmccccccccmmm
  mm..cccccc..mm
  m............m
  ..............
  ...f......f...
  ..............
  ..rrr....rrr..
  ..............
  .cc.cc..cc.cc.
  ..............
  ff..........ff`, {
  bonus: 9,
  me: [['vercingetorix', 6, 3], ['critognatus', 7, 3]],
  foe: [['mamurra', 6, 9, 3, 'hold'], ['infantry', 5, 7], ['infantry', 8, 7], ['infantry', 6, 8, 0, 'hold'], ['spear', 7, 8, 0, 'hold'], ['archer', 5, 8, 0, 'guard'], ['archer', 8, 8, 0, 'guard'], ['infantry', 2, 8], ['infantry', 11, 8], ['cavalry', 1, 9], ['cavalry', 12, 9]],
  names: { infantry: '삽을 든 군단병' },
  size: [5, 6], spots: [[5, 3], [8, 3], [5, 2], [8, 2]], choose: INSIDE,
  win: 'mamurra',
  turns: [
    [1, [], B(null, '로마 군사들이 나무와 곡식을 구하러 멀리 나가 수가 줄면, 갈리아 사람들은 여러 문으로 한꺼번에 뛰쳐나와 공사를 치려 했다.'),
      G('critognatus')('구덩이가 아직 이어지지 않은 가운데로 가야 하오. 저 공병대장만 없으면 벽도 멈추오.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('mamurra', '삽을 놓지 마라! 오늘 백 걸음을 못 쌓으면 내일 밤에 잠은 없다!')],
    [6, [weaken(0.9, 'mamurra')], B(null, '그래서 카이사르는 적은 수로도 지킬 수 있게 말뚝 구덩이와 ‘백합’, 쇠갈고리를 줄줄이 더 묻게 했다.')],
  ],
});

// 구원군이 온 다음 날. 한낮부터 해 질 녘까지 기병이 싸우는 동안 성안의 군사는 가장 가까운 도랑을 메우고 나설 채비를 했다. (79~80장)
export const reliefArrives = fight('들판을 메운 기병', `
  f...f....f...f
  ..............
  ..............
  ...f......f...
  ..............
  ..cccccccccc..
  .cc........cc.
  ..............
  ...rrr..rrr...
  ...f......f...
  m....cccc....m
  mm.cccccccc.mm`, {
  me: [['vercingetorix', 6, 10], ['commius', 6, 1]],
  foe: [['antonius', 6, 6, 2], ['germanCaptain', 2, 7, 3, 'hold'], ['cavalry', 4, 4], ['cavalry', 9, 4], ['cavalry', 6, 4], ['cavalry', 11, 7, 0, 'hold'], ['infantry', 5, 5, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['archer', 4, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 6, 7], ['infantry', 8, 7]],
  size: [6, 7], spots: [[7, 1], [5, 1], [8, 1], [7, 10], [5, 10]], choose: `${RELIEF} ${INSIDE}`,
  win: { hold: 8 },
  turns: [
    [1, [], B(null, '알레시아에서는 들이 한눈에 내려다보였다. 구원군을 본 사람들은 달려 나와 서로 기뻐하고, 가까운 도랑을 나뭇단으로 덮고 흙으로 메웠다.'),
      G('commius')('기병 사이에 활잡이를 섞어 두었소. 저들이 달려들면 활이 먼저 말할 거요.')],
    [5, [come('germanCaptain', 'cavalry-4')], B(null, '모두가 보는 앞이라 용감한 일도 비겁한 일도 숨길 수 없었다. 한낮부터 해가 지도록 누가 이기는지 알 수 없었다.')],
    [7, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3')], B(null, '한쪽에서 게르만 기병이 떼를 지어 달려들어 갈리아 기병을 밀어내자, 남은 궁병들이 에워싸였다. 성에서 나온 이들은 슬퍼하며 돌아갔다.')],
  ],
});

// 한밤의 나팔. 구원군의 함성을 듣고 나팔을 불어 군사를 이끌고 나왔으나, 도랑을 메우다 때를 놓쳤다. (81~82장) 맵은 카이사르 편과 같다.
export const midnightHorn = fight('한밤의 나팔', same(alesiaNight), {
  theme: 'night',
  me: [['vercingetorix', 6, 8], ['commius', 6, 2]],
  foe: [['antonius', 5, 5, 2, 'guard'], ['trebonius', 8, 6, 2, 'guard'], ['infantry', 4, 6], ['infantry', 6, 6], ['infantry', 10, 6], ['infantry', 7, 5], ['infantry', 3, 5], ['archer', 2, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['spear', 11, 6]],
  size: [6, 7], spots: [[7, 2], [5, 2], [8, 2], [7, 8], [5, 8]], choose: `${RELIEF} ${INSIDE}`,
  win: { hold: 8 },
  turns: [
    [1, [], B(null, '구원군은 한밤에 소리 없이 다가와 갑자기 함성을 질렀다. 그 소리를 듣고 베르킨게토릭스도 나팔을 불어 군사를 이끌고 성에서 나왔다.'),
      G('commius')('어둠 속에 무엇이 묻혀 있는지 모르오. 함부로 뛰지 말고 벽에 붙은 놈부터 치시오.')],
    [3, [come('antonius', 'trebonius')], B(null, '어둠 때문에 앞이 보이지 않아 양쪽에서 많은 이가 다쳤다. 안토니우스와 트레보니우스는 먼 보루의 군사를 빼내 밀리는 곳으로 보냈다.')],
    [6, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], X('vercingetorix', '나뭇단을 더 가져와라! 도랑 하나만 더 메우면 저들의 손을 잡는다!')],
  ],
});

// 가파른 벽. 들판의 벽이 너무 커서 뚫지 못하자 가파른 곳을 쳐서, 탑의 군사를 몰아내고 도랑을 메우고 갈고리로 벽을 뜯어냈다. (84, 86장) 수비대장은 이름이 전하지 않는다.
export const steepWall = fight('갈고리로 뜯어낸 벽', `
  mmmm.cccc.mmmm
  mm..cccccc..mm
  m............m
  ..f........f..
  ..............
  ...mm....mm...
  ..............
  .cccc.cc.cccc.
  .c..c.cc.c..c.
  ..............
  f...f....f...f`, {
  bonus: 9,
  me: [['vercingetorix', 6, 2], ['critognatus', 7, 2]],
  foe: [['redoubtCaptain', 6, 8, 3, 'hold'], ['decimus', 7, 10, 2, 'hold'], ['infantry', 6, 6], ['infantry', 8, 6], ['spear', 5, 8, 0, 'hold'], ['archer', 6, 7, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['archer', 3, 7, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['infantry', 2, 6], ['infantry', 11, 6]],
  names: { archer: '탑 위의 군사' },
  size: [5, 6], spots: [[5, 2], [8, 2], [5, 3], [8, 3], [6, 3]], choose: INSIDE,
  win: 'redoubtCaptain',
  turns: [
    [1, [], B(null, '성채에서 제 편을 본 베르킨게토릭스는 성을 나섰다. 긴 갈고리와 움직이는 지붕, 벽을 당길 갈고리를 모두 들고 나왔다.'),
      G('critognatus')('들판 쪽 벽은 너무 크오. 가파른 이쪽이 도리어 얇소. 탑의 대장을 떨어뜨립시다!')],
    [4, [come('decimus')], B(null, '갈리아 사람들은 수많은 무기를 던져 탑을 지키던 이들을 몰아내고, 흙과 나뭇단으로 도랑을 메우고, 갈고리로 벽과 가리개를 뜯어냈다.')],
    [6, [weaken(0.9, 'redoubtCaptain')], X('vercingetorix', '벽이 넘어간다! 저 너머에 형제들이 있다!')],
  ],
});

// 마지막 날. 북쪽 언덕에서는 베르카시벨라우누스가, 안에서는 베르킨게토릭스가 함께 쳤다. (83~88장) 맵은 카이사르 편과 같다.
export const lastDay = fight('붉은 망토가 보일 때까지', same(alesia), {
  me: [['vercingetorix', 6, 8], ['vercassivellaunus', 7, 1], ['sedulius', 5, 1]],
  foe: [['antistius', 5, 4, 2, 'hold'], ['caninius', 9, 4, 2, 'hold'], ['labienus', 13, 4, 3, 'hold'], ['caesar', 1, 6, 3, 'hold'], ['infantry', 4, 4], ['infantry', 7, 4], ['infantry', 5, 5], ['infantry', 8, 5], ['archer', 6, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['spear', 6, 5], ['cavalry', 13, 6, 0, 'hold'], ['cavalry', 1, 5, 0, 'hold']],
  size: [7, 8], spots: [[4, 1], [8, 1], [7, 8], [5, 8], [6, 1]], choose: `commius viridomarus eporedorixYoung lucterius ${INSIDE}`,
  win: { hold: 9 },
  turns: [
    [1, [], B(null, '한낮이 되자 베르카시벨라우누스가 북쪽 언덕의 진영을 덮쳤다. 갈리아 사람들은 이 벽을 뚫지 못하면 모든 희망을 잃는다고 여겼다.'),
      G('vercassivellaunus')('흙을 던져 구덩이부터 덮어라! 지친 사람은 뒤로, 새 사람은 앞으로!')],
    [4, [come('labienus')], B(null, '카이사르는 라비에누스에게 여섯 부대를 주어 북쪽 언덕으로 보냈다. 로마 군사에게는 더 던질 무기도 힘도 남지 않았다.')],
    [6, [come('caesar', 'cavalry-1', 'cavalry-2')], B(null, '옷의 빛깔을 보고 카이사르가 온 것을 알았다. 양쪽에서 함성이 오르고, 이어 벽 위에서도 함성이 답했다. 그때 갈리아군의 등 뒤에 기병이 나타났다.')],
    [8, [], X('vercingetorix', '……저편의 함성이 멀어진다. 다들 들었느냐. 멀어지고 있다.')],
  ],
});
