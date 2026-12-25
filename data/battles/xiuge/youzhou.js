import { record } from '../lines.js';
import { C, G, L, R, S, SOUTH, STEPPE, T, X, YOU, come, fight, startle, weaken } from './kit.js';

const K = record.bind(null, '요사 목종 본기');

// 965년 7월, 상경 북쪽의 유림욕. 오고부가 상경까지 내려와 약탈하자 소간을 보냈다.
export const yulinValley = fight('느릅나무 골짜기', 'wugu', `
  mmf......fmm
  mf...f....fm
  m..........m
  .....f......
  ............
  ..f......f..
  ............
  m....f.....m
  mf........fm
  mm........mm`, {
  me: [['xiuge', 6, 8], ['xiaoganBei', 5, 8]],
  foe: [['wuguRaider', 6, 1, 2], ['horsearcher', 4, 2], ['horsearcher', 8, 2], ['infantry', 5, 3], ['infantry', 7, 4], ['archer', 3, 3], ['cavalry', 9, 3], ['horsearcher', 6, 2], ['archer', 9, 1]],
  size: [4, 6], spots: [[4, 8], [7, 8], [5, 7], [6, 7], [7, 7]], choose: STEPPE,
  win: 'wuguRaider',
  turns: [
    [1, [], K(null, '오고가 상경 북쪽 유림욕의 백성을 약탈하자 임아 소간을 보내 치게 했다.'), S(null, '오고와 실위가 배반하자 휴가가 소간을 따라 토벌했다.'), X('xiaoganBei', '처음 나온 싸움이지? 골짜기에서는 앞만 보게. 양쪽 비탈은 내가 봄세.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], X('wuguRaider', '상경의 임금은 낮에 자고 밤에 마신다지! 깨기 전에 말이나 다 몰고 가자!')],
    [7, [weaken(0.86, 'wuguRaider')], G('느릅나무 잎이 흔들리지 않는 쪽이 비어 있다. 거기로 돌아라.')],
  ],
});

// 966년 겨울, 오고의 겨울 야영지. 이듬해 정월에 돌아왔다.
export const wuguWinter = fight('눈밭의 천막들', 'wugu', `
  ff.........ff
  f...........f
  ....f...f....
  .............
  .............
  rrrrr...rrrrr
  .............
  ..f.......f..
  .............
  f...........f`, {
  theme: 'snow', me: [['xiuge', 6, 8], ['xiaoganBei', 7, 8]],
  foe: [['wuguChief', 6, 1, 2], ['wuguRaider', 4, 3, 1], ['horsearcher', 8, 3], ['horsearcher', 3, 2], ['horsearcher', 9, 2], ['infantry', 6, 4], ['infantry', 5, 3], ['archer', 7, 2], ['archer', 5, 1], ['cavalry', 10, 3], ['infantry', 7, 4]],
  size: [5, 7], spots: [[5, 8], [4, 8], [8, 8], [5, 7], [6, 7], [7, 7]], choose: STEPPE,
  win: 'wuguChief',
  turns: [
    [1, [], X('wuguChief', '작년에 항복했더니 사슴 세를 두 배로 물렸다. 이제 항복도 비싸서 못 하겠다!'), G('얼음 여울은 가운데 세 칸이다. 말발굽에 털가죽을 감아라. 소리보다 미끄러지는 것이 무섭다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], X('xiaoganBei', '천막을 태우지는 말게. 겨울에 천막을 태우면 봄에 더 많은 적이 생기네.')],
    [8, [startle('wugu')], K(null, '967년 정월, 소간과 야율현적이 오고를 토벌하고 돌아왔다.')],
  ],
});

// 979년 7월 계미일 저녁, 고량하. 야율사가 물러나는 사이 휴가와 사진이 양쪽에서 쳤다.
export const gaolianghe = fight('고량하', 'dasong', `
  ..f.......f..
  .............
  .............
  ....f...f....
  .............
  rrr.rrrrr.rrr
  .............
  .............
  ..f.......f..
  .............
  m...........m`, {
  theme: 'night', me: [['xiuge', 2, 4], ['xiezhen', 10, 4]],
  foe: [['mengxuanzhe', 5, 7, 1], ['liuyuSong', 8, 7, 1], ['songTaizong', 6, 9, 2, 'guard'], ['infantry', 4, 6], ['infantry', 6, 6], ['spear', 7, 6], ['spear', 9, 6], ['archer', 5, 8], ['archer', 7, 8], ['cavalry', 3, 8], ['cavalry', 10, 8], ['infantry', 6, 7]],
  size: [6, 8], spots: [[3, 4], [1, 3], [2, 3], [9, 4], [11, 3], [10, 3], [3, 3]], choose: YOU,
  win: 'mengxuanzhe liuyuSong',
  turns: [
    [1, [], T(null, '야율사가 고량하에서 싸우다 조금 물러났다. 휴가와 사진이 옆에서 가로질러 쳐 크게 깨뜨렸다.'), X('xiezhen', '자네는 왼쪽, 나는 오른쪽. 한가운데서 만나세. 늦는 쪽이 술을 사는 걸세.'), G('횃불을 두 개씩 들어라! 저들이 우리를 세다가 지치게 하자!')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], L('야율학고')(null, '구원군이 이르자 성 안의 야율학고가 문을 열고 진을 벌여 사방에서 북을 울렸다. 백성이 크게 외치니 소리가 천지를 흔들었다.')],
    [8, [startle('dasong'), weaken(0.84, 'mengxuanzhe', 'liuyuSong')], X('songTaizong', '성은 닷새면 떨어진다 하지 않았느냐! 저 불빛은 다 어디서 온 것이냐!')],
  ],
});

// 같은 밤. 삼십여 리를 쫓으며 세 군데를 다쳤다.
export const thirtyLi = fight('서른 리의 밤', 'dasong', `
  .............
  ..f......f...
  .............
  ......f......
  ...f.........
  .........f...
  .............
  ..f....f.....
  .............
  .............
  .............`, {
  theme: 'night', me: [['xiuge', 6, 1]],
  foe: [['cuihanSong', 6, 8, 2], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 4, 6], ['spear', 8, 6], ['archer', 5, 6], ['archer', 7, 6], ['cavalry', 2, 5], ['cavalry', 10, 5], ['infantry', 6, 5], ['archer', 6, 7]],
  size: [6, 8], spots: [[4, 1], [5, 1], [7, 1], [8, 1], [5, 0], [6, 0], [7, 0]], choose: SOUTH,
  win: 'cuihanSong',
  turns: [
    [1, [], S(null, '달아나는 적을 삼십여 리 쫓아 만여 명을 베었다. 휴가는 몸 세 곳을 다쳤다.'), X('cuihanSong', '승세를 탔으니 놓칠 수 없다고 아뢴 것이 나다. 뒤는 내가 막는다. 폐하를 모셔라!')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], G('괜찮다. 내 피가 아니라고 해 두자. …절반은 정말 내 피가 아니다.')],
    [7, [weaken(0.84, 'cuihanSong')], T(null, '무기와 갑옷, 부절과 도장, 군량과 돈과 비단을 얻은 것이 헤아릴 수 없었다.')],
  ],
});

// 이튿날. 말을 탈 수 없어 가벼운 수레로 탁주까지 쫓았다.
export const cartToZhuozhou = fight('가벼운 수레', 'dasong', `
  .............
  ...f.....f...
  .............
  .....f.......
  rrrr...rrrrrr
  .............
  ..f......f...
  .............
  ....f........
  .........f...
  .............
  .............`, {
  me: [['xiuge', 6, 10], ['cartDriver', 5, 10]],
  foe: [['fuqianSong', 6, 2, 2], ['kongshouzheng', 4, 3, 1], ['cavalry', 8, 5], ['cavalry', 4, 6], ['infantry', 5, 3], ['infantry', 7, 3], ['spear', 6, 5], ['archer', 5, 5], ['archer', 8, 3], ['cavalry', 10, 5], ['infantry', 3, 2]],
  size: [6, 8], spots: [[7, 10], [4, 10], [8, 10], [5, 9], [6, 9], [7, 9]], choose: SOUTH,
  win: { reach: [[4, 0], [5, 0], [6, 0], [7, 0], [8, 0]], to: '탁주 어귀' },
  turns: [
    [1, [], S(null, '이튿날 새벽 송나라 임금이 달아났다. 휴가는 다친 몸이라 말을 탈 수 없어 가벼운 수레로 탁주까지 쫓았다.'), X('cartDriver', '장군님, 이 수레는 양털 나르던 겁니다. 털은 덜컹거려도 말이 없는데, 장군님은 아프시면 말씀을 하셔야 합니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'spear-1')], X('kongshouzheng', '수레에 앉은 저 장수를 잡아라! …아니, 왜 저 수레가 제일 앞에 있느냐!')],
    [8, [startle('dasong')], T(null, '송나라 임금은 겨우 몸만 빠져나가 탁주에 이르러 몰래 나귀 수레를 타고 달아났다.')],
  ],
});

// 979년 9월, 만성. 첫날 싸움. 유연한이 서하에 먼저 진을 쳤다.
export const manchengFirst = fight('만성의 첫날', 'dasong', `
  mm.........mm
  m...........m
  ....f....f...
  .............
  .............
  rrrr..r..rrrr
  .............
  .............
  ...f.....f...
  .............
  m...........m`, {
  me: [['xiuge', 6, 2]],
  foe: [['liutinghan', 6, 8, 2], ['dinghan', 8, 6, 1], ['infantry', 5, 6], ['infantry', 7, 6], ['spear', 4, 7], ['spear', 9, 7], ['archer', 5, 8], ['archer', 7, 8], ['cavalry', 2, 7], ['cavalry', 10, 7], ['infantry', 6, 7]],
  size: [6, 8], spots: [[5, 2], [7, 2], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1]], choose: SOUTH,
  win: 'liutinghan',
  turns: [
    [1, [], S(null, '황제가 한광사와 야율사에게 송나라를 쳐 남경이 에워싸인 일을 갚게 했다. 휴가는 본부의 군사를 이끌고 만성에서 싸웠다.'), R('유정한')(null, '유정한이 먼저 서하에 진을 쳤다.')],
    [4, [come('dinghan', 'cavalry-1', 'cavalry-2')], X('dinghan', '다리는 하나다! 저 다리를 빼앗는 사람이 오늘 고기를 먹는다!')],
    [7, [weaken(0.84, 'liutinghan')], G('저쪽 깃발이 줄어드는데 먼지는 늘고 있다. 물러나는 것이 아니라 모이는 것이다. 오늘은 여기서 끊어라.')],
  ],
});

// 이튿날. 거짓 항복에 속은 한광사의 군대가 무너지고, 휴가만 군사를 가다듬어 막았다.
export const manchengHill = fight('높은 곳의 깃발', 'dasong', `
  mm...........mm
  m......m......m
  .....m...m.....
  ....m.....m....
  ...............
  ...f.......f...
  ...............
  ...............
  ....f.....f....
  ...............
  ...............`, {
  me: [['xiuge', 7, 3]],
  foe: [['zhaoyanjin', 7, 9, 1], ['cuihanSong', 4, 8, 1], ['lihanqiong', 10, 8, 1], ['lijilong', 7, 7, 1], ['infantry', 6, 7], ['infantry', 8, 7], ['spear', 5, 9], ['spear', 9, 9], ['cavalry', 1, 7], ['cavalry', 13, 7], ['archer', 6, 10], ['archer', 8, 10]],
  size: [6, 8], spots: [[6, 3], [8, 3], [6, 4], [7, 4], [8, 4], [7, 2], [6, 2]], choose: SOUTH,
  win: { hold: 8 },
  turns: [
    [1, [], S(null, '휴가가 군사를 이끌고 높은 곳에 올라 바라보았다. 잠깐 사이에 남쪽 군대가 크게 이르러 북을 울리며 달려왔다. 한광사는 어찌할 바를 몰랐고, 군사들은 깃발과 북을 버리고 달아났다.'), G('달아나는 사람을 욕하지 마라. 우리가 서 있으면 저 사람들도 어디로 와야 할지 안다. 깃발을 높이 들어라!')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], C('zhaoyanjin', '우리 군사가 별처럼 흩어져 있으니 적이 틈을 타면 어떻게 하겠소? 합쳐서 치는 것이 낫소. 싸움에 지면 나 혼자 책임지겠소.')],
    [6, [come('spear-1', 'spear-2', 'archer-1', 'archer-2')], L('야율말지')(null, '여러 군대가 무너져 흩어졌으나 말지의 부대만은 어지럽지 않았다. 천천히 깃발과 북을 가다듬어 돌아왔다.')],
    [8, [startle('dasong')], S(null, '휴가가 군사를 가다듬어 나아가 치니 적이 그제야 물러났다.')],
  ],
});
