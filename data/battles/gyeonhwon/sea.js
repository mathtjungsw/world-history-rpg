import { daeryang as daeryangMap } from '../wanggeon/war.js';
import { deokjinpo as deokjinpoMap, jindo as jindoMap, najuSiege as najuMap } from '../wanggeon/sea.js';
import { FOUND, G, KING, S, SEA, T, X, come, fight, mirror, sail, same, startle, weaken } from './kit.js';

// 909년부터 920년까지. 나주의 바다에서 지고, 세 번째에 대야성을 얻기까지. 『고려사』 태조세가와 『삼국사기』를 따른다.
const name = '궁예군';

// 909년. 견훤이 오월로 보내던 배를 왕건이 잡았다. 국서를 다른 배로 옮길 때까지 버티는 것은 각색이다.
export const wuyueShip = sail('오월로 가는 배', 'goryeo', `
  ssssssssssssf
  ssssssssssssm
  ssssmmsssssss
  sssmffmssssss
  ssssmmsssssss
  sssssssssssss
  sssssssssssss
  ssssssssmmsss
  sssssssmffmss
  ssssssssmmsss`, {
  name,
  me: [['envoyCaptain', 9, 5]],
  foe: [['wanggeon', 0, 5, 4, 'hold'], ['jonghui', 2, 4, 2], ['kwaeseon', 2, 3], ['kwaeseon', 2, 7], ['nuseon', 1, 6], ['kwaeseon', 6, 0], ['kwaeseon', 5, 9], ['nuseon', 0, 4, 0, 'hold']],
  size: [4, 5], spots: [[9, 4], [8, 5], [9, 6], [10, 5]], choose: SEA,
  win: { hold: 8 },
  turns: [
    [1, [], T(null, '개평 3년. 왕건이 수군을 이끌고 광주 염해현에 머물렀다. 견훤이 오월로 보내는 배가 그 앞을 지났다.'),
      G('envoyCaptain')('국서를 작은 배로 옮겨 실어야 합니다. 여덟 턴만 이 배를 지켜 주시오.')],
    [4, [come('nuseon-2')], X('wanggeon', '저 배에 무엇이 실렸기에 저리 필사적인가. 놓치지 마라.')],
    [7, [come('wanggeon')], T(null, '왕건은 견훤이 오월로 보내던 배를 잡아 돌아갔다. 궁예가 크게 기뻐하며 상을 주었다.')],
  ],
});

// 909년. 진도군이 함락되고 고이도는 싸우지 않고 항복했다. 맵은 왕건 편과 같다.
export const jindoIsle = sail('진도의 물길', 'goryeo', same(jindoMap), {
  name,
  me: [['jindoChief', 9, 4]],
  foe: [['wanggeon', 0, 4, 4, 'hold'], ['jonghui', 2, 5, 3], ['gimeon', 2, 3, 3], ['nuseon', 3, 4], ['kwaeseon', 3, 2], ['kwaeseon', 3, 7], ['kwaeseon', 1, 1], ['kwaeseon', 1, 8], ['nuseon', 0, 5, 0, 'hold']],
  size: [4, 5], spots: [[8, 3], [8, 5], [9, 5], [8, 4]], choose: SEA,
  win: { hold: 9 },
  turns: [
    [1, [], T(null, '왕건이 정주에서 싸움배를 고쳐 종희와 김언을 부장으로 삼고, 군사 2천5백으로 진도군을 쳤다.'),
      G('jindoChief')('여기 물살은 하루에 네 번 바뀝니다. 아홉 턴만 버티면 물이 저들을 밀어낼 겁니다.')],
    [4, [come('nuseon-2')], X('gimeon', '물길을 아는 자들이다. 배를 묶듯이 붙여서 나아가라!')],
    [7, [come('wanggeon')], T(null, '진도는 함락되었다. 이웃한 고이도 사람들은 북쪽 배들의 엄정한 모습을 바라보고 싸우지 않고 항복했다.')],
  ],
});

// 910년. 금성이 궁예에게 붙은 것에 노해 보병과 기병 3천으로 에워쌌다. 맵은 왕건 편과 같다.
export const geumseongSiege = fight('금성의 열흘', 'goryeo', same(najuMap), {
  name, bonus: 11,
  me: [['gyeonhwon', 7, 10], ['chuheojo', 6, 10]],
  foe: [['jonghui', 6, 6, 4, 'hold'], ['gangseonhil', 7, 8, 3, 'guard'], ['spear', 6, 7, 0, 'hold'], ['spear', 7, 7, 0, 'hold'], ['infantry', 4, 5], ['infantry', 10, 5], ['archer', 5, 6, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['cavalry', 1, 4], ['cavalry', 13, 6], ['infantry', 7, 4, 0, 'hold']],
  size: [5, 6], spots: [[5, 9], [8, 9], [6, 9], [9, 9]], choose: FOUND,
  win: 'jonghui gangseonhil',
  turns: [
    [1, [], S(null, '개평 4년. 견훤이 금성이 궁예에게 붙은 것에 노하여, 보병과 기병 3천으로 에워싸고 열흘이 지나도록 풀지 않았다.'),
      G('gyeonhwon')('남쪽 문이 가장 넓다. 문 앞에 나온 군사부터 치고, 안의 활은 성벽 그늘에서 피해라.')],
    [4, [come('infantry-1', 'infantry-2')], X('jonghui', '열흘째다. 배에서 소식이 올 때까지만 버텨라!')],
    [7, [come('cavalry-1', 'cavalry-2')], X('gyeonhwon', '내 땅의 옆구리에 박힌 가시다. 이걸 두고 북쪽을 볼 수는 없다.')],
    [9, [], S(null, '궁예가 수군을 보내 뒤를 들이치자 견훤은 군사를 이끌고 물러났다. 금성은 끝내 나주라는 새 이름으로 남았다.')],
  ],
});

// 912년. 덕진포. 불타는 바다에서 작은 배를 타고 달아났다. 맵은 왕건 편과 같다.
export const burningSea = sail('덕진포, 불타는 바다', 'goryeo', same(deokjinpoMap), {
  name,
  me: [['gyeonhwon', 6, 5], ['neungae', 6, 4]],
  foe: [['wanggeon', 1, 5, 4, 'guard'], ['gimeon', 3, 4, 3], ['jonghui', 3, 6, 3], ['nuseon', 4, 3], ['nuseon', 4, 7], ['kwaeseon', 9, 2], ['kwaeseon', 9, 8], ['kwaeseon', 11, 4], ['kwaeseon', 11, 6], ['nuseon', 13, 3, 0, 'guard'], ['nuseon', 13, 7, 0, 'guard']],
  size: [5, 6], spots: [[7, 5], [7, 4], [7, 6], [6, 6]], choose: SEA,
  win: { reach: [[14, 4], [14, 5], [14, 6]], to: '동쪽 뭍' },
  turns: [
    [1, [], T(null, '견훤이 몸소 싸움배를 늘어세웠다. 목포에서 덕진포까지 머리와 꼬리가 맞물리고 물과 뭍에 군사가 가득했다.'),
      G('neungae')('바람이 바뀌었소! 저쪽에서 불을 놓으면 우리 배가 다 탑니다. 동쪽 뭍으로 빠져나가시오, 형님!')],
    [2, [weaken(0.9, 'nuseon-1', 'nuseon-2')], T(null, '왕건이 바람을 타고 불을 놓으니 타고 빠져 죽은 군사가 절반이 넘었다.')],
    [4, [come('nuseon-3', 'nuseon-4')], X('gyeonhwon', '큰 배가 다 무슨 소용이냐. 작은 배를 대라. 살아 있으면 바다는 또 있다!')],
    [6, [], T(null, '견훤은 작은 배를 타고 달아났다. 이때 삼한 땅의 절반 넘게를 궁예가 차지했다.')],
  ],
});

// 916년. 대야성을 다시 쳤으나 이기지 못했다. 성 밖의 싸움만 이기는 것으로 각색했다. 맵은 왕건 편의 대량성과 같다.
export const daeya916 = fight('두 번째 대야성', 'silla', same(daeryangMap), {
  bonus: 10,
  me: [['gyeonhwon', 1, 5], ['chuheojo', 1, 4]],
  foe: [['daeyaCaptain', 7, 5, 5], ['daeyaLord', 12, 5, 5, 'hold'], ['spear', 7, 3], ['infantry', 7, 7], ['cavalry', 6, 1], ['cavalry', 6, 8], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 9, 5, 0, 'hold'], ['spear', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[1, 6], [2, 5], [2, 4], [0, 5]], choose: FOUND,
  win: 'daeyaCaptain',
  turns: [
    [1, [], S(null, '신덕왕 5년 8월. 견훤이 대야성을 쳤으나 이기지 못했다.'),
      G('chuheojo')('이번에는 성 밖에 나온 장수부터 잡읍시다. 저 사람만 없으면 다음에는 문이 열릴 겁니다.')],
    [4, [come('spear-1', 'infantry-1')], X('daeyaCaptain', '열다섯 해 전에 돌아간 사람이 또 왔구나. 이번에도 돌아가게 해 주마!')],
    [7, [], S(null, '성은 끝내 떨어지지 않았다. 그해 10월 땅이 흔들리고 우레 같은 소리가 났다.')],
  ],
});

// 920년 10월. 보병과 기병 1만으로 대야성을 함락했다. 스무 해 만이다.
export const daeya920 = fight('스무 해 만의 대야성', 'silla', same(daeryangMap), {
  bonus: 11,
  me: [['gyeonhwon', 1, 5], ['chuheojo', 1, 4]],
  foe: [['daeyaLord', 12, 5, 5, 'hold'], ['infantry', 6, 5], ['spear', 7, 3], ['spear', 7, 7], ['cavalry', 7, 1], ['cavalry', 7, 8], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 9, 5, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold'], ['archer', 12, 3, 0, 'hold']],
  size: [6, 7], spots: [[1, 6], [2, 5], [2, 4], [0, 5], [0, 4]], choose: KING,
  win: 'daeyaLord',
  turns: [
    [1, [], S(null, '경명왕 4년 10월. 견훤이 보병과 기병 1만을 이끌고 대야성을 쳤다. 처음 이 성 앞에 선 지 스무 해째였다.'),
      G('chuheojo')('이 벼랑의 돌 하나하나를 외웠습니다. 문 앞의 군사를 먼저 끌어내지요.')],
    [4, [come('infantry-1', 'infantry-2')], X('daeyaLord', '세 번째구나. 견훤, 나도 이 성에서 늙었다.')],
    [7, [weaken(0.9, 'daeyaLord')], X('gyeonhwon', '늙은 사람끼리 이제 그만하자. 문을 열면 성안 사람은 건드리지 않겠다.')],
    [10, [], S(null, '대야성이 함락되었다. 견훤은 군사를 진례성으로 옮겼다.')],
  ],
});

// 920년 10월. 구사. 『고려사』는 대량과 구사 두 고을을 빼앗았다고 적었다.
export const gusa = fight('구사의 산성', 'silla', `
  mmmmf...fmmmm
  mmmcccccccmmm
  mmmc.....cmmm
  mm.c.....c.mm
  mm.ccc.ccc.mm
  mf....r....fm
  m....rr.....m
  ..f..r...f...
  .....rr......
  .f....r...f..`, {
  bonus: 9,
  me: [['gyeonhwon', 7, 9], ['yonggae', 8, 9]],
  foe: [['gusaLord', 6, 2, 5, 'hold'], ['spear', 6, 4, 0, 'hold'], ['infantry', 7, 6], ['infantry', 3, 6], ['cavalry', 10, 6], ['cavalry', 2, 5], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['spear', 6, 3, 0, 'hold']],
  size: [5, 6], spots: [[7, 8], [8, 8], [9, 9], [9, 8]], choose: KING,
  win: 'gusaLord',
  turns: [
    [1, [], T(null, '견훤이 신라를 침범하여 대량과 구사 두 고을을 빼앗고 진례군까지 이르렀다.'),
      G('yonggae')('문이 하나뿐인 산성이오. 밖의 군사를 치우고, 문은 튼튼한 장수가 맡읍시다.')],
    [4, [come('spear-1')], X('gusaLord', '대야성이 하루아침에 무너졌다니, 믿을 수가 없다!')],
    [7, [], X('gyeonhwon', '하루아침이 아니다. 스무 해다.')],
  ],
});

// 920년. 진례성. 신라가 아찬 김율을 고려에 보내 도움을 청하자, 왕건이 군사를 보냈고 견훤은 물러났다.
export const jinrye = fight('진례성 앞에서', 'silla', `
  f...f.....f....
  ..........cccc.
  ..f...f...c..c.
  ..........c..c.
  .............c.
  ..........c..c.
  ..f...f...c..c.
  ..........cccc.
  f...f.....f....
  ....rrrrr......`, {
  bonus: 10,
  me: [['gyeonhwon', 1, 4], ['sangdal', 1, 5]],
  foe: [['jinryeLord', 12, 4, 5, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 8, 2], ['infantry', 8, 7], ['cavalry', 6, 1], ['archer', 10, 4, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['infantry', 11, 3, 0, 'hold'], ['spear', 11, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: KING,
  win: 'jinryeLord',
  turns: [
    [1, [], S(null, '견훤이 진례로 나아가자 신라왕이 아찬 김율을 태조에게 보내 구원을 청했다.'),
      G('sangdal')('여기서 서라벌은 며칠 길입니다. 북쪽 군사가 오기 전에 끝냅시다.')],
    [4, [come('infantry-1', 'infantry-2')], X('jinryeLord', '조금만 버텨라. 고려에서 군사가 온다!')],
    [7, [startle('silla')], X('gyeonhwon', '고려라……. 부채와 화살을 받아 놓고 창을 보내시겠다.')],
    [9, [], T(null, '왕건이 군사를 보내 구하게 하자 견훤이 듣고 물러났다. 이때부터 두 나라 사이에 틈이 생겼다.')],
  ],
});
