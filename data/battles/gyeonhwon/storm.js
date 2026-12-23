import { byeongsan as byeongsanMap, cheongju928 as cheongjuMap, gaeun as gaeunMap, jeosubong as jeosubongMap, uiseong as uiseongMap, yangsan as yangsanMap } from '../wanggeon/hold.js';
import { byeokjin as byeokjinMap, geunpum as geunpumMap, gongsan as gongsanMap, samnyeon as samnyeonMap } from '../wanggeon/war.js';
import { FORT, G, S, STORM, T, X, Y, come, fight, mirror, sail, same, startle, weaken } from './kit.js';

// 927년 9월부터 930년 정월까지. 근품성을 불태우고 공산에서 크게 이긴 뒤 고창에서 지기까지. 『삼국사기』와 『고려사』를 따른다.
// 서라벌에서 벌어진 일은 싸움이 아니라 약탈이었으므로 전투로 만들지 않고 이야기로 전한다.

// 927년 9월. 근품성을 쳐서 불태웠다. 맵은 왕건 편과 같다.
export const geunpumBurn = fight('불타는 근품성', 'goryeo', same(geunpumMap), {
  bonus: 9,
  me: [['gyeonhwon', 6, 9], ['gwanheun', 5, 9]],
  foe: [['goryeoWarden', 6, 2, 6, 'hold'], ['spear', 6, 6], ['infantry', 6, 5], ['infantry', 3, 7], ['infantry', 9, 7], ['archer', 5, 6, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['spear', 6, 4, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['archer', 7, 3, 0, 'hold']],
  size: [5, 6], spots: [[7, 9], [6, 8], [5, 8], [7, 8]], choose: STORM,
  win: 'goryeoWarden',
  turns: [
    [1, [], S(null, '천성 2년 9월. 견훤이 근품성을 쳐서 불태우고, 신라의 고울부로 나아갔다.'),
      G('gwanheun')('반년 만에 다시 왔습니다. 골목이 좁으니 앞사람이 다치면 뒷사람과 바꾸며 올라가시지요.')],
    [4, [come('spear-1', 'infantry-2')], X('goryeoWarden', '봄에 얻은 성을 가을에 잃을 수는 없다!')],
    [6, [], X('gyeonhwon', '지키려고 온 것이 아니다. 불을 놓아라. 우리는 더 멀리 간다.')],
  ],
});

// 927년 9월. 고울부. 신라의 서울 바로 곁이다. 능문은 925년에 고려에 붙으려 했던 이곳의 장군이다. 그가 지켰다는 것은 각색이다.
export const goulbu = fight('서라벌의 문턱, 고울부', 'silla', `
  mm..f....f..mm
  m............m
  ...cccc.ccc...
  ...c......c...
  .f.c......c.f.
  ..........c...
  ...c......c...
  ...cccccccc...
  m....f.......m
  mm.........fmm`, {
  bonus: 9,
  me: [['gyeonhwon', 1, 5], ['sangdal', 1, 6]],
  foe: [['neungmun', 8, 4, 6, 'hold'], ['spear', 3, 5, 0, 'guard'], ['infantry', 5, 4], ['infantry', 5, 1], ['cavalry', 7, 1], ['cavalry', 12, 5], ['archer', 4, 3, 0, 'hold'], ['archer', 4, 6, 0, 'hold'], ['spear', 7, 5, 0, 'hold'], ['infantry', 6, 8]],
  size: [5, 6], spots: [[2, 5], [2, 4], [2, 6], [0, 5]], choose: STORM,
  win: 'neungmun',
  turns: [
    [1, [], S(null, '견훤이 고울부를 들이치고 서라벌 들머리까지 다가왔다. 신라왕이 태조에게 급히 구원을 청했다.'),
      G('sangdal')('여기만 지나면 서라벌입니다. 북쪽 군사 1만이 오고 있다 하니 오래 머물 수 없습니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('neungmun', '서울에 불을 올려라! 폐하께서 아셔야 한다!')],
    [7, [], X('neungmun', '……아무 대답이 없구나. 서울에서는 아직도 모르는가.')],
  ],
});

// 927년. 공산 동수. 왕건의 정예 기병 5천을 에워쌌다. 맵은 왕건 편과 같다.
// 왕건은 겨우 몸만 빠져나갔으므로 쓰러뜨릴 적으로 두지 않고 말로 전한다.
export const gongsanNet = fight('공산의 그물', 'goryeo', same(gongsanMap), {
  bonus: 11,
  me: [['gyeonhwon', 7, 1], ['sangdal', 7, 2]],
  foe: [['sinsunggyeom', 7, 5, 6, 'guard'], ['cavalry', 6, 4], ['cavalry', 8, 4], ['horsearcher', 5, 5], ['horsearcher', 9, 5], ['spear', 6, 6, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['cavalry', 4, 6], ['cavalry', 10, 6], ['infantry', 7, 7, 0, 'guard'], ['archer', 7, 6, 0, 'guard']],
  size: [6, 7], spots: [[6, 2], [8, 2], [6, 1], [8, 1], [5, 1]], choose: STORM,
  win: 'sinsunggyeom',
  turns: [
    [1, [], T(null, '서라벌 소식에 크게 노한 왕건이 정예 기병 5천을 이끌고 공산 동수에서 견훤을 맞았다. 견훤의 군사가 왕건을 에워싸 몹시 급했다.'),
      G('sangdal')('골짜기 어귀는 다 막았습니다. 가운데 금빛 투구 옆에 붙어 있는 저 장수, 신숭겸만 넘어뜨리면 끝입니다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('gyeonhwon', '저기 왕건이 있다. 다른 자는 두고 저 사람만 잡아라!')],
    [6, [come('sinsunggyeom', 'spear-1', 'spear-2')], X('sinsunggyeom', '여기서는 한 발도 못 지나간다. 나를 넘고 가라!')],
    [9, [], T(null, '신숭겸이 힘껏 싸우다 전사했다. 고려의 군대가 모두 무너지고, 왕건은 겨우 몸만 빠져나갔다.')],
  ],
});

// 927년. 미리사 앞. 견훤의 편지에 좌장 김락의 뼈가 미리사 앞에 드러났다고 나온다.
export const mirisa = fight('미리사 앞의 김락', 'goryeo', `
  mmm...f...mmmm
  mm.........mmm
  mf..f....f..fm
  m............m
  .....mm.......
  .....mm....f..
  ..............
  m...f....f...m
  mf..........fm
  mmm..f..f..mmm`, {
  bonus: 9,
  me: [['gyeonhwon', 1, 4], ['gimhwon', 1, 5]],
  foe: [['gimnak', 11, 4, 6, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 6], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 10, 4, 0, 'guard'], ['spear', 10, 5, 0, 'guard'], ['archer', 9, 2], ['archer', 9, 7], ['infantry', 11, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: STORM,
  win: 'gimnak',
  turns: [
    [1, [], S(null, '같은 싸움에서 고려의 좌장 김락이 미리사 앞에서 쓰러졌다. 뒷날 견훤이 왕건에게 보낸 글에 나온다.'),
      G('gimhwon')('두 달 전 대야성에서 추허조를 잡아간 장수입니다. 그날의 빚을 여기서 갚읍시다.')],
    [4, [come('infantry-1', 'infantry-2')], X('gimnak', '전하께서 산을 넘으실 때까지다! 하나라도 더 붙들어라!')],
    [7, [come('gimnak')], X('gyeonhwon', '왕건은 놓쳤어도 저런 장수를 둘이나 잃었다. 한쪽 팔을 벤 셈이지.')],
  ],
});

// 927년. 이긴 기세로 대목군을 빼앗고 들에 쌓인 곡식을 모두 태웠다.
export const daemok = fight('대목군의 들판', 'goryeo', `
  f....f.....f.
  .............
  ..f......ccc.
  .........c.c.
  ...........c.
  .........c.c.
  ..f......ccc.
  .............
  f.....f....f.
  rrrr....rrrrr`, {
  bonus: 9,
  me: [['gyeonhwon', 1, 4], ['choipil', 1, 5]],
  foe: [['goryeoWarden', 10, 4, 6, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 6, 2], ['infantry', 6, 6], ['archer', 8, 3], ['archer', 8, 5], ['cavalry', 8, 1], ['cavalry', 8, 7]],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: STORM,
  win: 'goryeoWarden',
  turns: [
    [1, [], T(null, '견훤이 이긴 기세를 타고 대목군을 빼앗았다. 들에 쌓아 둔 곡식을 모두 불태웠다.'),
      G('choipil')('성은 작습니다. 저들도 공산 소식을 들었는지 줄이 흔들립니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('goryeoWarden', '볏가리에 손대지 마라! 그건 군량이 아니라 백성들 겨울 밥이다!')],
    [7, [], X('gyeonhwon', '……나도 농사꾼의 아들이다. 그래서 어디를 태우면 아픈지 안다.')],
  ],
});

// 927년 10~11월. 성산진과 벽진군. 간 장수의 이름은 전하지 않는다. 김훤이 갔다는 것은 각색이다.
export const seongsan = fight('성산진의 색상', 'goryeo', `
  mmm..f...f..mm
  mm...........m
  m...mm........
  ....mmm...f...
  .....mm.......
  ..............
  ...f......mm..
  .........mmm..
  m.........m..m
  mm..f...f...mm`, {
  bonus: 9,
  me: [['gimhwon', 1, 5], ['aesik', 1, 6]],
  foe: [['saeksang', 11, 4, 6, 'guard'], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 5], ['cavalry', 7, 1], ['cavalry', 7, 8], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['spear', 11, 5, 0, 'guard']],
  size: [5, 6], spots: [[2, 5], [2, 6], [1, 4], [2, 4]], choose: 'sangdal hungyeom choipil hanjang jonghun gongdal minhap ubong gudo hyobong',
  win: 'saeksang',
  turns: [
    [1, [], S(null, '뒷날 견훤은 글에 “겨울 초에 도두 색상이 성산진 아래에서 손이 묶였다”고 자랑했다.'),
      G('gimhwon')('색상은 물러설 줄 모르는 사람이라 하오. 기다리면 제 발로 나올 거요.')],
    [4, [come('spear-1', 'archer-1', 'archer-2')], X('saeksang', '벼를 베어 가는 놈들을 보고 어떻게 앉아만 있느냐!')],
    [7, [come('saeksang')], T(null, '정조 색상이 싸우다 전사했다.')],
  ],
});

// 벽진군. 이총언이 지키던 외로운 성. 맵은 왕건 편과 같다.
export const byeokjinSiege = fight('이총언의 외로운 성', 'goryeo', same(byeokjinMap), {
  bonus: 10,
  me: [['gimhwon', 6, 9], ['hanjang', 7, 9]],
  foe: [['iyeong', 6, 8, 6, 'guard'], ['ichongeon', 6, 3, 6, 'hold'], ['spear', 6, 7, 0, 'hold'], ['spear', 7, 7, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['infantry', 2, 5], ['cavalry', 11, 4], ['cavalry', 12, 6], ['archer', 5, 6, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['infantry', 2, 7]],
  size: [5, 6], spots: [[5, 9], [8, 9], [6, 10], [7, 10]], choose: 'sangdal hungyeom choipil aesik jonghun gongdal minhap ubong gudo hyobong',
  win: 'iyeong',
  turns: [
    [1, [], T(null, '10월. 견훤이 장수를 보내 벽진군을 침노하고, 대목과 소목 두 고을의 벼를 베었다.'),
      G('gimhwon')('성주 이총언은 일흔이 넘었는데도 한 번도 문을 연 적이 없다 하오. 문밖에 나온 아들부터 상대합시다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('ichongeon', '아들아, 안으로 들어오너라! 성은 나갈 때보다 지킬 때 쓰는 것이다.')],
    [7, [], Y(null, '이총언은 신라와 백제가 다투는 곳에 외로운 성으로 서서 우뚝하게 동남쪽의 버팀목이 되었다. 성은 끝내 떨어지지 않았다.')],
  ],
});

// 928년 정월. 강주를 구하러 가던 고려군이 초팔성을 지나다 성주 흥종에게 졌다.
export const chopal = fight('초팔성의 흥종', 'goryeo', `
  mmmm......mmmm
  mmm..f..f..mmm
  mm..........mm
  m....mm.mm...m
  .....m...m....
  ..............
  .....m...m....
  m....mm.mm...m
  mm..........mm
  mmm..f..f..mmm`, {
  bonus: 9,
  me: [['heungjong', 11, 5]],
  foe: [['gimsang', 4, 5, 6, 'guard'], ['jikryang', 4, 4, 5], ['spear', 6, 5], ['infantry', 7, 4], ['infantry', 7, 6], ['cavalry', 5, 2], ['cavalry', 5, 8], ['archer', 3, 3], ['archer', 3, 7], ['infantry', 3, 5, 0, 'guard']],
  size: [5, 6], spots: [[11, 4], [10, 5], [11, 6], [12, 5], [12, 4]], choose: FORT,
  win: 'gimsang jikryang',
  turns: [
    [1, [], T(null, '11년 정월. 고려의 원윤 김상과 정조 직량이 강주를 구하러 가다가 초팔성을 지났다. 성주 흥종이 길을 막았다.'),
      G('heungjong')('남의 집 앞을 지나려면 인사는 해야지요. 골짜기 양쪽에서 끼고 칩시다.')],
    [4, [come('archer-1', 'archer-2')], X('gimsang', '작은 성 하나에 발이 묶이다니. 강주가 기다리고 있는데!')],
    [7, [come('gimsang')], T(null, '고려군이 흥종에게 졌고, 김상은 전사했다.')],
  ],
});

// 928년 5월. 진경 들이 고자군으로 양식을 나르러 간 틈에 몰래 강주를 습격했다.
export const gangjuRaid = fight('비어 있는 강주', 'goryeo', `
  mmm..f...f...
  mm........ccc
  m...f.....c.c
  ..........c.c
  ............c
  ............c
  ..f.......c.c
  ..........c.c
  ...f......ccc
  sss.....f....
  ssssss.......`, {
  bonus: 8,
  me: [['gyeonhwon', 1, 4], ['yonggeom', 1, 5]],
  foe: [['yumun', 11, 5, 6, 'hold'], ['spear', 10, 4, 0, 'hold'], ['spear', 10, 5, 0, 'hold'], ['infantry', 7, 3], ['infantry', 7, 6], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 6, 0, 'guard'], ['cavalry', 8, 1], ['infantry', 11, 3, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: `${STORM} yonggeom`,
  win: 'yumun',
  turns: [
    [1, [startle('goryeo')], T(null, '5월 경신일. 강주의 원보 진경 들이 고자군으로 양식을 나르러 갔다. 견훤이 몰래 군사를 움직여 강주를 습격했다.'),
      G('yonggeom')('성안에 군사가 얼마 없습니다, 아버지. 첫 턴에는 저들이 놀라 움직이지 못합니다.')],
    [4, [come('infantry-1', 'infantry-2')], X('yumun', '진경 장군은 언제 돌아오느냐. 하필 오늘……!')],
    [7, [weaken(0.9, 'yumun')], T(null, '강주의 장군 유문이 견훤에게 항복했다.')],
  ],
});

export const gojagun = fight('돌아온 진경', 'goryeo', `
  f....f.....f..
  ..............
  ...f......mm..
  ..........mmm.
  ....rr........
  ...rrr........
  ....rr....f...
  .....r........
  ...f..........
  ........f...f.
  sssss.........`, {
  bonus: 9,
  me: [['gyeonhwon', 1, 4], ['yonggeom', 1, 5]],
  foe: [['jingyeong', 12, 5, 6, 'guard'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 8, 3], ['infantry', 8, 7], ['cavalry', 9, 1], ['cavalry', 9, 9], ['archer', 11, 4, 0, 'guard'], ['archer', 11, 6, 0, 'guard'], ['infantry', 11, 5, 0, 'guard', '양식을 나르던 보병']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: `${STORM} yonggeom`,
  win: 'jingyeong',
  turns: [
    [1, [], T(null, '진경 들이 급히 돌아와 싸웠으나 졌다. 죽은 이가 3백 명을 넘었다.'),
      G('yonggeom')('양식을 지고 온 군사들입니다. 지쳐 있을 때 치시지요.')],
    [4, [come('infantry-3', 'archer-1', 'archer-2')], X('jingyeong', '성문 위의 깃발이…… 우리 것이 아니다!')],
    [7, [], X('gyeonhwon', '남해로 나가는 문이 다시 열렸다. 용검아, 이 고을은 네 형 양검에게 맡기겠다.')],
  ],
});

// 928년 7월. 왕건이 삼년산성을 몸소 쳤으나 이기지 못했다. 맵은 왕건 편과 같다.
export const samnyeonWall = fight('무너지지 않는 삼년산성', 'goryeo', same(samnyeonMap), {
  me: [['samnyeonChief', 8, 4]],
  foe: [['wanggeon', 12, 9, 6, 'hold'], ['baehyeongyeong', 11, 6, 5], ['hongyu', 12, 6, 5], ['spear', 11, 4], ['spear', 11, 5], ['infantry', 11, 7], ['infantry', 9, 7], ['cavalry', 10, 8], ['archer', 12, 7], ['archer', 11, 8], ['spear', 13, 9, 0, 'hold']],
  size: [5, 6], spots: [[9, 4], [9, 3], [9, 5], [8, 3], [8, 5]], choose: FORT,
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '즉위 11년 7월. 왕건이 몸소 삼년산성을 쳤으나 이기지 못하고 청주로 갔다.'),
      G('samnyeonChief')('옛사람들이 세 해 동안 쌓은 돌벽이오. 문은 동쪽 하나뿐이니 거기만 막읍시다. 열 턴이면 저들도 지칩니다.')],
    [4, [come('archer-1', 'archer-2')], X('hongyu', '사다리가 벽 반도 안 닿는다!')],
    [7, [come('wanggeon')], X('samnyeonChief', '저기 임금이 몸소 왔구나. 구경할 만하다. 그래도 문은 못 열어 준다!')],
  ],
});

// 928년. 청주. 유금필에게 져서 독기진까지 쫓겼다. 물러나는 싸움으로 각색했다. 맵은 왕건 편과 같다.
export const dokgijin = fight('독기진까지 쫓긴 길', 'goryeo', same(cheongjuMap), {
  me: [['gimhwon', 8, 4], ['aesik', 8, 5], ['hanjang', 9, 6]],
  foe: [['yugeumpil', 5, 4, 7], ['baksulhui', 5, 5, 5], ['cavalry', 6, 1], ['cavalry', 6, 8], ['infantry', 11, 4], ['infantry', 11, 6], ['spear', 12, 5, 0, 'guard'], ['archer', 12, 3, 0, 'guard'], ['archer', 12, 7, 0, 'guard']],
  size: [5, 6], spots: [[9, 4], [9, 5], [8, 6]], choose: 'sangdal hungyeom choipil jonghun gongdal minhap ubong gudo hyobong deoksul',
  win: { reach: [[13, 3], [13, 4], [13, 5], [13, 6]], to: '독기진' },
  turns: [
    [1, [], Y(null, '백제의 장수 김훤과 애식, 한장이 3천여 명으로 청주를 쳤다. 유금필이 꿈을 꾸고 달려와 싸워 이기고 독기진까지 쫓아왔다.'),
      G('aesik')('탕정에서 성을 쌓는다던 유금필이 왜 여기 있습니까! 동쪽 독기진으로 물러납시다. 앞을 막은 군사만 뚫으면 됩니다.')],
    [3, [come('spear-1')], X('yugeumpil', '하룻밤 졸았더니 좋은 꿈을 꾸었다. 너희에게는 나쁜 꿈이겠구나.')],
    [6, [], Y(null, '이 싸움에서 백제 군사 3백여 명이 죽거나 사로잡혔다.')],
  ],
});

// 928년 8월. 관흔이 양산에 성을 쌓다가 왕충에게 쫓겨 대야성으로 물러났다. 맵은 왕건 편과 같다.
export const yangsanWork = fight('양산에 성을 쌓는 관흔', 'goryeo', same(yangsanMap), {
  me: [['gwanheun', 10, 4]],
  foe: [['wangchung', 1, 4, 6, 'guard'], ['spear', 5, 4], ['infantry', 5, 3], ['infantry', 5, 6], ['cavalry', 4, 1], ['cavalry', 4, 8], ['archer', 2, 3], ['archer', 2, 5], ['spear', 1, 5, 0, 'guard']],
  size: [5, 6], spots: [[10, 3], [10, 5], [9, 5], [11, 4], [8, 4]], choose: FORT,
  win: { hold: 8 },
  turns: [
    [1, [], S(null, '8월. 견훤이 장군 관흔에게 명하여 무리를 이끌고 양산에 성을 쌓게 했다. 태조가 명지성의 장군 왕충에게 치게 했다.'),
      G('gwanheun')('벽이 아직 다 올라가지 않았다. 빈 곳마다 사람이 벽이 되어라. 여덟 턴이다.')],
    [4, [come('wangchung', 'spear-2')], X('wangchung', '남의 산에 허락도 없이 돌을 쌓다니!')],
    [6, [], T(null, '관흔은 물러나 대야성을 지키며 군사를 풀어 대목군의 벼를 베었다. 그러고는 오어곡에 군사를 나누어 두니 죽령 길이 막혔다.')],
  ],
});

// 928년 11월. 날랜 군사를 뽑아 오어곡성을 함락했다. 『삼국사기』에는 부곡성으로 나온다.
export const oeogok = fight('오어곡성', 'goryeo', `
  mmmmccccccmmmm
  mmmmc....cmmmm
  mmm.c....c.mmm
  mm..c....c..mm
  m...cc..cc...m
  m............m
  mm..m....m..mm
  mmf.mm..mm.fmm
  mm..........mm
  m...f....f...m
  mm..........mm`, {
  bonus: 9,
  me: [['gyeonhwon', 6, 9], ['sangdal', 7, 9]],
  foe: [['yangji', 6, 2, 6, 'hold'], ['myeongsik', 7, 2, 6, 'hold'], ['spear', 6, 4, 0, 'hold'], ['spear', 7, 4, 0, 'hold'], ['infantry', 6, 5], ['infantry', 7, 6], ['archer', 5, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['cavalry', 2, 5], ['cavalry', 11, 5]],
  size: [6, 7], spots: [[5, 9], [8, 9], [6, 8], [7, 8], [5, 8]], choose: STORM,
  win: 'yangji myeongsik',
  turns: [
    [1, [], T(null, '11월. 견훤이 굳센 군사를 뽑아 오어곡성을 쳐서 빼앗고, 지키던 군사 1천 명을 죽였다.'),
      G('sangdal')('문 앞까지 길이 하나로 모입니다. 양옆 기병부터 치우고 들어가시지요.')],
    [4, [come('infantry-1', 'infantry-2')], X('yangji', '죽령 길이 막혀 구하러 올 사람도 없소. 어찌하겠소?'), X('myeongsik', '송악에 식구들이 있소. 그래도…… 군사들은 살려야 하지 않겠소.')],
    [7, [weaken(0.9, 'yangji', 'myeongsik')], T(null, '장군 양지와 명식 등 여섯 사람이 나와 항복했다. 고려는 그 처자들을 군사들 앞에 돌려 보인 뒤 저자에서 죽였다.')],
  ],
});

// 929년 7월. 의성부. 갑옷 입은 군사 5천으로 쳤고 성주 홍술이 전사했다. 맵은 왕건 편과 같다.
export const uiseongStorm = fight('의성부의 네 문', 'goryeo', same(uiseongMap), {
  bonus: 10,
  me: [['gyeonhwon', 6, 9], ['gwanheun', 7, 9]],
  foe: [['hongsul', 6, 4, 5, 'hold'], ['archer', 6, 6, 0, 'hold'], ['spear', 5, 4, 0, 'hold'], ['infantry', 4, 5, 0, 'hold'], ['infantry', 9, 5, 0, 'hold'], ['infantry', 1, 3], ['infantry', 12, 3], ['archer', 7, 4, 0, 'hold'], ['cavalry', 1, 2], ['cavalry', 12, 2]],
  size: [5, 6], spots: [[5, 9], [8, 9], [6, 8], [7, 8]], choose: STORM,
  win: 'hongsul',
  turns: [
    [1, [startle('goryeo')], S(null, '7월. 견훤이 갑옷 입은 군사 5천으로 의성부를 쳤다.'),
      G('gwanheun')('성안에서 이제야 북을 칩니다. 문이 넷이라 지키는 쪽도 군사가 나뉩니다. 남쪽 문 한 곳에 힘을 모으시지요.')],
    [4, [come('infantry-3', 'infantry-4')], X('hongsul', '갑옷 5천이라. 송악에 서른 벌을 바친 것이 엊그제 같은데.')],
    [7, [weaken(0.9, 'hongsul')], X('gyeonhwon', '홍술! 문을 열면 이 고을을 그대로 주겠다!'), X('hongsul', '고을은 받을 수 있어도 마음은 두 번 못 줍니다.')],
    [9, [], S(null, '성주 장군 홍술이 전사했다. 태조는 통곡하며 “나는 두 손을 잃었다”고 말했다.')],
  ],
});

// 929년 7월. 순주. 장군 원봉이 달아났다.
export const sunjuNight = fight('순주의 원봉', 'goryeo', `
  mmm..f....f.mm
  mm..........mm
  mf...ccccc..fm
  m....c...c...m
  ...f.....c....
  .........c.f..
  m....c...c...m
  mf...ccccc..fm
  mm..........mm
  mmm.f...f..mmm`, {
  bonus: 9,
  me: [['gyeonhwon', 1, 4], ['yanggeom', 1, 5]],
  foe: [['wonbong', 8, 4, 7, 'hold'], ['spear', 5, 4, 0, 'hold'], ['spear', 5, 5, 0, 'hold'], ['infantry', 6, 1], ['infantry', 6, 8], ['archer', 6, 3, 0, 'hold'], ['archer', 6, 6, 0, 'hold'], ['cavalry', 11, 3], ['cavalry', 11, 6], ['infantry', 7, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [2, 3], [2, 6]], choose: STORM,
  win: 'wonbong',
  turns: [
    [1, [], T(null, '견훤이 의성부를 친 뒤 순주를 침노하자 장군 원봉이 달아났다.'),
      G('yanggeom')('홍술이 죽었다는 소문이 우리보다 먼저 도착했습니다. 서쪽 문이 흔들립니다.')],
    [4, [come('infantry-1', 'infantry-2')], X('wonbong', '홍술 공마저……. 이 성으로 5천을 어떻게 막는단 말인가.')],
    [7, [], S(null, '『삼국사기』 신라본기는 원봉이 견훤에게 항복했다고 적었다. 태조는 앞서 세운 공을 보아 용서하고 고을의 이름만 낮추었다.')],
  ],
});

// 929년 10월. 태어난 고을 가은을 에워쌌으나 이기지 못했다. 옛 집터에 닿는 것은 각색이다. 맵은 왕건 편과 같다.
export const hometown = fight('고향 집으로 가는 길', 'goryeo', same(gaeunMap), {
  me: [['gyeonhwon', 6, 10], ['neungae', 7, 10]],
  foe: [['gonghwon', 8, 2, 7, 'hold'], ['spear', 6, 6, 0, 'hold'], ['infantry', 5, 5, 0, 'hold'], ['infantry', 7, 5, 0, 'hold'], ['infantry', 5, 8], ['infantry', 8, 8], ['archer', 4, 5, 0, 'hold'], ['archer', 8, 5, 0, 'hold'], ['cavalry', 11, 5], ['cavalry', 1, 6], ['spear', 6, 4, 0, 'hold']],
  size: [5, 6], spots: [[5, 9], [7, 9], [6, 9], [8, 9]], choose: STORM,
  win: { reach: [[4, 3], [5, 3], [4, 4], [5, 4]], to: '옛 집터' },
  turns: [
    [1, [], S(null, '10월. 견훤이 가은현을 에워쌌으나 이기지 못하고 돌아갔다. 견훤이 태어난 고을이다.'),
      G('neungae')('형님, 저기 왼쪽 담 안이 우리 집터요. 감나무가 아직 있을지 모르겠소.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('gonghwon', '이 고을 사람들이 문을 열지 않는 까닭을 백제 임금만 모르는구려.')],
    [6, [], X('gyeonhwon', '숲속에 뉘어 놓은 아기에게 호랑이가 젖을 먹였다지. 그 숲이 저기다. 저기까지만 가 보자.')],
  ],
});

// 929년 무렵부터 여섯 해 동안 나주로 가는 바닷길이 막혔다. 『고려사』 유금필전에 나온다. 상귀가 이끌었다는 것과 싸움의 모습은 각색이다.
export const najuSeaway = sail('막힌 나주 뱃길', 'goryeo', `
  mmsssssssssss
  msssssmmsssss
  sssssmffmssss
  ssssssmmsssss
  sssssssssssss
  sssssssssssss
  sssmmssssssss
  ssmffmsssssss
  sssmmsssssmss
  sssssssssmfms`, {
  bonus: 10,
  me: [['sanggwi', 1, 4], ['sangae', 1, 5]],
  foe: [['gyeonseo', 11, 4, 7, 'guard'], ['nuseon', 8, 4], ['nuseon', 8, 5], ['kwaeseon', 7, 6], ['kwaeseon', 9, 1], ['kwaeseon', 8, 8], ['nuseon', 11, 3, 0, 'guard'], ['nuseon', 11, 5, 0, 'guard'], ['kwaeseon', 12, 4, 0, 'guard']],
  size: [5, 6], spots: [[2, 4], [2, 5], [0, 4], [0, 5]], choose: 'gimchong hungyeom choigyeon jihwon jonghun gudo sangdal choipil gongdal ubong',
  win: 'gyeonseo',
  turns: [
    [1, [], Y(null, '나주의 마흔 남짓한 고을은 고려의 울타리였다. 견서와 권직, 인일 들이 가서 다스렸으나, 백제에게 빼앗겨 여섯 해 동안 바닷길이 통하지 않았다.'),
      G('sangae')('나주에 군량을 싣고 가는 배입니다. 이 길만 끊으면 나주는 저절로 마릅니다.')],
    [4, [come('nuseon-1', 'nuseon-2')], X('gyeonseo', '덕진포에서 진 자들이 다시 배를 띄웠다고?')],
    [7, [come('gyeonseo')], X('sanggwi', '열일곱 해를 기다렸다. 이번에는 불을 우리가 놓는다!')],
  ],
});

export const najuBack = fight('되찾은 나주', 'goryeo', mirror({ rows: `
  ..f....rr...f.
  .cccccc.rr....
  .c....c..rr...
  .c....c...r...
  .c............
  .c............
  .c....c...r...
  .c....c..rr...
  .cccccc.rr....
  ..f....rr...f.`.trim().split('\n').map((row) => row.trim()) }), {
  bonus: 10,
  me: [['yonggeom', 1, 4], ['jihwon', 1, 5]],
  foe: [['gwonjik', 10, 4, 7, 'hold'], ['inil', 8, 7, 6], ['spear', 7, 4, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['infantry', 5, 4], ['infantry', 5, 5], ['archer', 8, 3, 0, 'hold'], ['archer', 9, 6, 0, 'hold'], ['cavalry', 6, 8], ['infantry', 9, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: 'gimchong hungyeom sangdal jonghun gudo choipil gongdal ubong choigyeon neungae',
  win: 'gwonjik inil',
  turns: [
    [1, [], Y(null, '왕건은 뒷날 장수들에게 말했다. “나주의 마흔 고을이 백제에 빼앗겨 여섯 해 동안 바닷길이 막혔으니 누가 나를 위해 달래 주겠는가.”'),
      G('jihwon')('스무여섯 해 전에 이 옆에서 무주를 지켰지요. 이제야 마주 보고 문을 두드립니다.')],
    [4, [come('spear-1', 'spear-2')], X('gwonjik', '배는 왜 오지 않느냐! 바다가 이렇게 조용할 리가 없다!')],
    [7, [], X('yonggeom', '아버지가 평생 등에 박고 다니신 가시를 오늘 뽑았다고 전해라.')],
  ],
});

// 929년 12월. 고창군을 에워쌌다. 고을 사람 김선평과 권행, 장길이 고려를 도왔다. 싸움의 모습은 각색이다.
export const gochangRing = fight('고창을 에워싸다', 'goryeo', `
  mmm...rr...mmm
  mm....rr....mm
  m..f..rr..f..m
  ......rr......
  ...ccc..ccc...
  ...c......c...
  .f...........f
  ...c......c...
  ...cccccccc...
  m............m
  mm..f....f..mm`, {
  bonus: 10,
  me: [['gyeonhwon', 1, 6], ['singeom', 1, 5]],
  foe: [['gwonhaeng', 4, 6, 7, 'hold'], ['janggil', 9, 6, 7, 'hold'], ['gimseonpyeong', 6, 5, 7, 'hold'], ['spear', 3, 6, 0, 'hold'], ['infantry', 5, 5, 0, 'hold'], ['infantry', 5, 3], ['infantry', 6, 9], ['archer', 4, 5, 0, 'hold'], ['archer', 4, 7, 0, 'hold'], ['cavalry', 12, 4], ['cavalry', 11, 9]],
  size: [6, 7], spots: [[2, 6], [2, 5], [2, 7], [1, 7], [1, 4]], choose: STORM,
  win: 'gwonhaeng janggil',
  turns: [
    [1, [], T(null, '12월. 견훤이 고창군을 에워쌌다. 성안에는 3천여 명이 있었다.'),
      G('singeom')('여기를 얻으면 죽령이 닫히고 신라는 섬이 됩니다. 문을 지키는 두 사람부터 치겠습니다, 아버지.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('gwonhaeng', '서라벌에서 한 일을 우리가 모를 줄 아는가. 이 문은 못 연다.')],
    [7, [], X('gyeonhwon', '……어디를 가도 그 말이구나.')],
  ],
});

// 930년 정월. 저수봉. 유금필이 떨쳐 쳐서 뚫었다. 상달이 지켰다는 것은 각색이다. 맵은 왕건 편과 같다.
export const jeosuPass = fight('저수봉을 지키다', 'goryeo', same(jeosubongMap), {
  me: [['sangdal', 7, 3], ['ubong', 7, 4]],
  foe: [['yugeumpil', 7, 9, 7], ['wanggeon', 7, 10, 7, 'hold'], ['spear', 6, 8], ['spear', 8, 8], ['infantry', 3, 7], ['infantry', 11, 7], ['cavalry', 2, 8], ['cavalry', 12, 8], ['archer', 5, 9], ['archer', 9, 9]],
  size: [5, 6], spots: [[6, 4], [8, 4], [6, 3], [8, 3]], choose: 'choipil hungyeom gimhwon jonghun hyobong deoksul gongdal gudo minhap hanjang',
  win: { hold: 9 },
  turns: [
    [1, [], Y(null, '왕건이 예안진에 이르러 돌아갈 길부터 의논하자 유금필이 말했다. “싸우기도 전에 질 것부터 걱정하니 어찌 된 일입니까. 나아가 급히 치게 해 주십시오.”'),
      G('sangdal')('고개는 여기 하나다. 바위 사이 좁은 길만 막고 아홉 턴을 버티자.')],
    [4, [come('archer-1', 'archer-2')], X('yugeumpil', '고창의 3천 명을 적에게 넘길 수는 없다. 올라가라!')],
    [7, [weaken(0.9, 'sangdal', 'ubong')], Y(null, '유금필이 저수봉에서 떨쳐 쳐 크게 깨뜨렸다.')],
  ],
});

// 930년 정월 병술일. 병산 아래에서 저물녘까지 싸워 졌다. 맵은 왕건 편과 같다.
export const seoksanDusk = fight('석산의 저물녘', 'goryeo', same(byeongsanMap), {
  me: [['gyeonhwon', 12, 5], ['gimak', 13, 5], ['singeom', 12, 4]],
  foe: [['wanggeon', 1, 5, 8, 'hold'], ['gimseonpyeong', 6, 4, 6], ['gwonhaeng', 6, 6, 6], ['janggil', 5, 5, 6], ['spear', 7, 3], ['spear', 7, 7], ['infantry', 8, 5], ['cavalry', 7, 1], ['cavalry', 7, 9], ['archer', 5, 3], ['archer', 5, 7], ['cavalry', 2, 4, 0, 'hold']],
  size: [7, 8], spots: [[11, 5], [11, 4], [11, 6], [12, 6], [13, 4]], choose: STORM,
  win: { hold: 10 },
  turns: [
    [1, [], T(null, '정월 병술일. 왕건은 고창군 병산에, 견훤은 석산에 진을 쳤다. 서로 5백 걸음쯤 떨어져 있었다. 싸움은 저물녘까지 이어졌다.'),
      G('singeom')('고을 사람들까지 저쪽에 붙었습니다. 해가 질 때까지, 열 턴만 대열을 지키시지요.')],
    [4, [come('archer-1', 'archer-2')], X('gimseonpyeong', '경애왕의 원수를 갚읍시다!')],
    [7, [come('wanggeon', 'cavalry-3'), weaken(0.92, 'gimak')], X('gyeonhwon', '공산에서 이긴 군사들이 왜 뒤를 돌아보느냐! 앞을 봐라!')],
    [9, [], S(null, '견훤이 졌다. 죽은 이가 8천 명이 넘었고, 시랑 김악이 사로잡혔다.')],
  ],
});

// 고창에서 진 이튿날, 남은 군사를 모아 순주성을 깨뜨렸다.
export const nextDaySunju = fight('이튿날의 순주', 'goryeo', mirror({ rows: `
  mmm..f....f.mm
  mm..........mm
  mf...ccccc..fm
  m....c...c...m
  ...f.....c....
  .........c.f..
  m....c...c...m
  mf...ccccc..fm
  mm..........mm
  mmm.f...f..mmm`.trim().split('\n').map((row) => row.trim()) }), {
  bonus: 9,
  me: [['gyeonhwon', 12, 5], ['choipil', 12, 4]],
  foe: [['wonbong', 5, 4, 8, 'hold'], ['spear', 8, 4, 0, 'hold'], ['spear', 8, 5, 0, 'hold'], ['infantry', 7, 1], ['infantry', 7, 8], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['cavalry', 2, 3], ['cavalry', 2, 6], ['infantry', 6, 5, 0, 'hold']],
  size: [5, 6], spots: [[11, 4], [11, 5], [11, 3], [11, 6]], choose: STORM,
  win: 'wonbong',
  turns: [
    [1, [], S(null, '이튿날 견훤이 남은 군사를 모아 순주성을 습격해 깨뜨렸다.'),
      G('choipil')('어제 진 군대가 오늘 성을 친다고는 아무도 생각하지 못할 겁니다.')],
    [4, [come('infantry-1', 'infantry-2')], X('wonbong', '백제군은 고창에서 무너졌다고 했잖은가! 저 깃발은 뭐냐!')],
    [7, [], S(null, '장군 원봉은 막지 못하고 성을 버린 채 밤에 달아났다. 견훤은 백성들을 사로잡아 전주로 옮겼다.')],
  ],
});
