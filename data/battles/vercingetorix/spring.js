import { noviodunum } from '../caesar/revolt.js';
import { B, G, RISING, SPRING, X, come, fight, mirror, startle, weaken } from './kit.js';

// 기원전 52년 겨울부터 아바리쿰이 무너진 밤까지. 『갈리아 원정기』 7권 4~28장을 따른다.

const TRIBE = { infantry: '전사', spear: '창병', archer: '궁병' };

// 게르고비아. 숙부 고반니티오 들에게 쫓겨났다가 사람을 모아 돌아와, 자기를 쫓아낸 이들을 몰아냈다. (4장) 싸움의 모습은 각색
export const retakeGergovia = fight('게르고비아로 돌아온 청년', `
  mmmccccccccmmm
  mm.cccccccc.mm
  m...c....c...m
  m..f......f..m
  mmm..mmmm..mmm
  m............m
  ..f........f..
  ..............
  f....f..f....f
  ff..........ff`, {
  side: 'tribe', name: '고반니티오 편', words: TRIBE, bonus: 9,
  me: [['vercingetorix', 6, 8], ['critognatus', 7, 8]],
  foe: [['gobannitio', 6, 1, 2, 'hold'], ['infantry', 4, 3], ['infantry', 9, 3], ['archer', 4, 2, 0, 'hold'], ['spear', 7, 2, 0, 'hold'], ['infantry', 6, 5], ['cavalry', 11, 5]],
  size: [3, 4], spots: [[5, 7], [8, 7]], choose: RISING,
  win: 'gobannitio',
  turns: [
    [1, [], B(null, '베르킨게토릭스는 성에서 쫓겨났으나 그만두지 않았다. 들판에서 가난한 이들과 갈 곳 없는 이들을 모았다.'),
      G('critognatus')('산길은 둘뿐이오. 길목을 막은 이부터 치우고, 다친 사람은 뒤로 물립시다.')],
    [3, [come('spear-1', 'archer-1')], X('gobannitio', '조카야, 네 아비가 어떻게 죽었는지 잊었느냐! 왕이 되겠다는 자는 이 성에 둘 수 없다!')],
    [5, [weaken(0.9, 'gobannitio')], X('vercingetorix', '숙부, 저는 왕이 되려는 것이 아니라 주인을 없애려는 겁니다.')],
  ],
});

// 고르고비나. 카이사르가 아이두이에게 딸려 준 보이족의 성을 에워쌌다가, 카이사르가 온다는 말에 풀었다. (9~12장)
export const gorgobina = fight('보이족의 성을 에워싸다', `
  ff....f....mmm
  f.......cccccc
  ........c....c
  ...f....c....c
  ..............
  ........c....c
  ..f.....c....c
  f.......cccccc
  .....f.......f
  ff........f.ff`, {
  side: 'tribe', name: '보이족', words: TRIBE,
  me: [['vercingetorix', 4, 4], ['drappes', 4, 5]],
  foe: [['boiiChief', 10, 4, 2, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['archer', 8, 3], ['archer', 8, 5], ['infantry', 9, 4], ['cavalry', 9, 8], ['spear', 7, 1], ['infantry', 7, 7]],
  size: [4, 5], spots: [[4, 3], [3, 4], [4, 6]], choose: SPRING,
  win: { hold: 7 },
  turns: [
    [1, [], B(null, '베르킨게토릭스는 보이족의 성을 치기로 했다. 카이사르가 제 편을 지켜 주지 못하면 온 갈리아가 그를 떠날 것이었다.'),
      G('drappes')('성을 꼭 무너뜨릴 것 없소. 에워싸고 버티면 로마군이 추운 겨울 막사에서 기어 나올 거요.')],
    [4, [come('boiiChief')], X('boiiChief', '카이사르가 버티라고 전갈을 보냈다! 문을 열고 저놈들을 밀어내라!')],
    [6, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], X('drappes', '왔소! 카이사르가 군단 여덟을 끌고 나왔다는 소식이오!')],
  ],
});

// 노비오두눔. 앞서간 기병이 로마 기병을 몰아붙였으나 게르만 기병 사백에게 뒤집혔다. (12~13장) 맵은 카이사르 편을 뒤집었다.
export const cavalryAhead = fight('앞서간 기병', mirror(noviodunum), {
  me: [['vercingetorix', 4, 4], ['vercassivellaunus', 4, 5]],
  foe: [['basilus', 8, 4, 2], ['germanCaptain', 9, 5, 2, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 6], ['cavalry', 8, 2], ['cavalry', 10, 3, 0, 'hold'], ['cavalry', 9, 6, 0, 'hold'], ['infantry', 10, 4, 0, 'guard']],
  names: { cavalry: '로마 기병', infantry: '성문의 백인대' },
  size: [4, 5], spots: [[5, 3], [3, 4], [4, 6]], choose: SPRING,
  win: { hold: 7 },
  turns: [
    [1, [], B(null, '베르킨게토릭스의 본대보다 앞서간 기병이 멀리 나타나자, 항복하던 성 사람들이 함성을 지르며 다시 무기를 들었다.'),
      G('vercassivellaunus')('기병은 뭉쳐 있을 때 강해. 흩어져 쫓지 말고, 다친 사람은 본대 쪽으로 물려.')],
    [4, [come('germanCaptain', 'cavalry-4', 'cavalry-5')], B(null, '카이사르는 처음부터 곁에 두었던 게르만 기병 사백 명쯤을 보냈다. 갈리아 기병은 그 돌격을 견디지 못하고 본대로 물러났다.')],
    [6, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'cavalry-3')], X('vercingetorix', '돌아온 사람부터 세어라. 말은 다시 구할 수 있다.')],
  ],
});

// 아바리쿰 둘레. 먹을 것을 구하러 흩어진 로마군을 덮쳐 큰 손해를 입혔다. (16장) 호위관은 이름이 전하지 않는다.
export const hungryLegions = fight('흩어진 로마 식량대', `
  ff...f.....fff
  f..........f.f
  ....cc........
  ....cc...f....
  ..f...........
  .........f..cc
  f...........cc
  ...f..........
  .......f.....f
  ff....f.....ff`, {
  bonus: 8,
  me: [['vercingetorix', 1, 5], ['drappes', 1, 6]],
  foe: [['forageTribune', 10, 4, 3, 'hold'], ['infantry', 6, 4], ['infantry', 7, 6], ['cavalry', 8, 2], ['cavalry', 9, 7], ['archer', 10, 6, 0, 'hold'], ['infantry', 9, 4, 0, 'hold'], ['spear', 11, 3, 0, 'hold'], ['infantry', 12, 6]],
  size: [5, 6], spots: [[1, 4], [2, 5], [2, 6], [1, 7]], choose: SPRING,
  win: 'forageTribune',
  turns: [
    [1, [startle('rome')], B(null, '베르킨게토릭스는 로마군이 먹을 것을 구하러 나가는 것을 낱낱이 살피다가, 멀리 흩어지면 덮쳐 큰 손해를 입혔다.'),
      G('drappes')('마을이 다 타서 멀리까지 나왔소. 수레 곁의 호위관만 치면 나머지는 자루를 버리고 뛸 거요.')],
    [3, [come('infantry-3', 'spear-1')], X('forageTribune', '자루를 버리지 마라! 이것마저 없으면 오늘도 굶는다!')],
    [6, [weaken(0.9, 'forageTribune')], B(null, '로마군은 때를 바꾸고 길을 바꾸어 나가며 되도록 막으려 했다.')],
  ],
});

// 아바리쿰이 무너진 밤. 사만 명 가운데 팔백 명쯤이 그에게 닿았고, 그는 길에 사람을 세워 맞이했다. (28장) 뒤쫓는 기병과 싸우는 것은 각색
export const eightHundred = fight('팔백 명의 밤길', `
  cccc.rr..f..ff
  cccc..r.....f.
  ccc...r.......
  cc......f.....
  ....rr........
  ...rrr....f...
  ....r.........
  cc......f.....
  ccc..f.......f
  cccc....f...ff`, {
  theme: 'night',
  me: [['vercingetorix', 9, 4], ['critognatus', 9, 5]],
  foe: [['basilus', 3, 3, 2], ['cavalry', 5, 3], ['cavalry', 5, 7], ['cavalry', 4, 2], ['cavalry', 4, 8], ['infantry', 6, 3], ['infantry', 6, 6], ['archer', 3, 7], ['infantry', 2, 4], ['trebonius', 1, 6, 2]],
  size: [5, 6], spots: [[9, 3], [9, 6], [10, 4], [8, 6]], choose: `avaricumSurvivor ${SPRING}`,
  win: { hold: 8 },
  turns: [
    [1, [], B(null, '사만 명쯤 되던 사람 가운데, 첫 함성을 듣고 성에서 뛰쳐나온 팔백 명이 겨우 베르킨게토릭스에게 닿았다.'),
      G('critognatus')('늪 사이의 길 둘로 옵니다. 우리는 이쪽에서 길목만 지키면 되오.')],
    [4, [], B(null, '밤이 깊었으므로 그는 말없이 그들을 받아들였다. 멀리까지 길에 벗들과 우두머리들을 세워, 저마다 제 부족이 있는 곳으로 데려가게 했다.')],
    [6, [weaken(0.87, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], X('vercingetorix', '묻지 마라. 오늘 밤은 아무것도 묻지 말고, 불가에 자리부터 내줘라.')],
  ],
});
