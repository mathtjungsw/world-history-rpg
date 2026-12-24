import { fight as open, come, startle, weaken } from '../liubei/kit.js';
import { adapted as X, guideBy as G, record } from '../lines.js';

// 1018년 12월부터 이듬해 2월까지, 거란의 세 번째 큰 침입. 강감찬이 상원수로 몸소 나선 싸움만 담는다.
// 강민첨의 내구산, 조원의 마탄, 김종현의 개경은 그가 보낸 장수들의 싸움이라 이야기로 다룬다.
// 귀주에 강민첨과 김종현이 있던 것은 기록이고, 나머지 고려 장수와 거란 장수의 자리, 맵과 배치, 병력, 턴은 게임용 각색이다. 레벨은 순서표(scenario-ganggamchan.js)에서 정한다.
const KANG = (by, text) => record('고려사 강감찬전', by, text);
const LIAO = (part) => (by, text) => record(`요사 ${part}`, by, text);
const fight = (title, map, data) => open(title, 'khitan', map, { mine: 'goryeo', name: '거란', ...data });

// 쇠가죽으로 막아 둔 내를 한꺼번에 터뜨린다.
export const heunghwa = fight('흥화진의 쇠가죽 둑', `
  mm...f.rr..f..m
  m......rr.....f
  ...f...rrr..f..
  .......rr......
  ...............
  ...............
  .......rr......
  ...f..rrr...f..
  m......rr.....f
  mm...f.rr..f..m`, {
  me: [['ganggamchan', 12, 5], ['gangminchem', 10, 4]],
  foe: [['jakgo', 5, 5, 4], ['cavalry', 8, 4, 0, 'advance'], ['cavalry', 8, 5, 0, 'advance'], ['cavalry', 7, 3], ['horsearcher', 7, 6], ['infantry', 6, 4], ['spear', 5, 3], ['archer', 4, 6]],
  size: [4, 5], spots: [[11, 4], [11, 6], [10, 6]], choose: 'yucham jowon bakjonggeom jichaemun hongyeop gimjonghyeon',
  win: 'jakgo', bonus: 9, theme: 'snow',
  turns: [
    [1, [startle('khitan'), ...['cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1'].map((unit) => ({ type: 'hurt', unit, rate: 0.2 }))], KANG(null, '굵은 밧줄로 쇠가죽을 꿰어 성 동쪽의 큰 내를 막고 기다렸다. 적이 이르자 막은 것을 터뜨리고 숨은 군사를 내보냈다.'), G('gangminchem')('물에 놀란 적은 한 차례 움직이지 못합니다. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르십시오.'), G('gangminchem')('원수께서는 책략으로 싸우십니다. 적을 어지럽히거나 불을 놓고, 앞에는 저희를 세우십시오.')],
    [2, [come('jakgo', 'cavalry-3', 'horsearcher-1')], X('jakgo', '겨울 내에 어디서 이런 물이 났느냐! 말을 언덕으로 올려라!')],
    [5, [weaken(0.9, 'jakgo')], X('ganggamchan', '물은 한 번뿐이다. 그 한 번에 놀란 마음이 가라앉기 전에 몰아쳐라.')],
  ],
});

// 개경을 눈앞에 두고 돌아선 적을 연주와 위주에서 덮친다.
export const yeonwi = fight('돌아가는 길목, 연주와 위주', `
  mmm...f...f..mm
  mm.............
  m....f......f..
  ....mm.........
  ....m......f...
  ...............
  ....m......f...
  ....mm.........
  m....f......f..
  mm.............
  mmm...f...f..mm`, {
  me: [['ganggamchan', 2, 5], ['jowon', 3, 4]],
  foe: [['agwadal', 10, 5, 4], ['gocheongmyeong', 12, 3, 3], ['cavalry', 8, 3, 0, 'advance'], ['cavalry', 8, 7, 0, 'advance'], ['horsearcher', 9, 5], ['infantry', 11, 7], ['spear', 11, 4], ['archer', 12, 6], ['horsearcher', 13, 8]],
  size: [4, 6], spots: [[3, 6], [2, 4], [2, 6], [3, 5]], choose: 'gangminchem yucham bakjonggeom jichaemun hongyeop gimjonghyeon',
  win: 'agwadal', bonus: 9, theme: 'snow',
  turns: [
    [1, [], KANG(null, '거란이 군사를 돌려 연주와 위주에 이르자, 감찬 등이 덮쳐 오백여 명을 베었다.'), X('ganggamchan', '집으로 가는 군사는 앞만 본다. 옆에서 쳐라.')],
    [3, [come('agwadal', 'horsearcher-1', 'spear-1')], X('agwadal', '노략질한 것을 버리지 마라! 길을 막는 자는 밟고 지나간다!')],
    [6, [weaken(0.9, 'agwadal', 'gocheongmyeong')], X('jowon', '저들의 말이 비틀거립니다. 빈 들에서 먹일 풀이 없었던 것입니다.')],
  ],
});

// 두 내 사이의 들. 김종현의 군사가 올 때까지 버틴다.
export const gujuField = fight('두 내 사이의 들', `
  f..rr.....rr..f
  ...rr.....rr...
  ....r.....r....
  ...............
  ...rr..f..rr...
  ...rr.....rr...
  ...............
  ....r.....r....
  ...rr.....rr...
  f..rr.....rr..f`, {
  me: [['ganggamchan', 5, 5], ['gangminchem', 7, 5]],
  foe: [['haeri', 13, 5, 4], ['yayulpalga', 14, 3, 2, 'hold'], ['cavalry', 12, 3, 0, 'advance'], ['cavalry', 12, 6, 0, 'advance'], ['horsearcher', 12, 2, 0, 'advance'], ['horsearcher', 12, 7, 0, 'advance'], ['infantry', 13, 3], ['infantry', 13, 6], ['spear', 13, 4]],
  size: [5, 6], spots: [[7, 3], [7, 6], [6, 4], [6, 6], [6, 5]], choose: 'yucham bakjonggeom jowon hongyeop jichaemun',
  win: { hold: 8 },
  turns: [
    [1, [], KANG(null, '2월, 거란 군사가 귀주를 지나자 감찬 등이 동쪽 들에서 맞아 싸웠다. 양쪽 군대가 서로 버티어 이기고 짐이 가려지지 않았다.'), X('ganggamchan', '물러서지만 않으면 된다. 남쪽에서 종현이 오고 있다.')],
    [3, [come('haeri', 'infantry-1', 'infantry-2')], X('haeri', '천운군은 앞으로! 저 늙은 대장의 깃발부터 꺾어라!')],
    [5, [come('spear-1', 'yayulpalga')], LIAO('야율팔가전')('yayulpalga', '적이 두 내를 다 건너면 반드시 죽기로 싸울 것이니 위태로운 길입니다. 두 내 사이에서 치는 것만 못합니다.')],
    [7, [], X('gangminchem', '남쪽에 먼지가 오릅니다! 우리 깃발입니다!')],
  ],
});

// 김종현이 오고 바람이 바뀐다.
export const southWind = fight('바람이 북쪽으로 분다', `
  mm....f....f..m
  m..............
  f.............f
  ....f.....f....
  ...............
  .......f.......
  ...............
  ....f.....f....
  ...............
  f.............f
  mm....f....f..m`, {
  me: [['ganggamchan', 4, 8], ['gangminchem', 3, 6], ['gimjonghyeon', 11, 9]],
  foe: [['haeri', 6, 3, 5], ['gocheongmyeong', 9, 2, 4], ['yayulpalga', 5, 1, 2, 'hold'], ['cavalry', 5, 4], ['cavalry', 9, 4], ['spear', 6, 4], ['spear', 8, 4], ['infantry', 7, 3], ['archer', 7, 1], ['horsearcher', 11, 3], ['horsearcher', 3, 3]],
  size: [6, 7], spots: [[5, 7], [4, 7], [10, 8], [12, 8], [5, 9]], choose: 'yucham bakjonggeom jowon hongyeop jichaemun',
  win: 'haeri gocheongmyeong', bonus: 10,
  turns: [
    [1, [], KANG(null, '종현이 군사를 이끌고 달려왔다. 문득 비바람이 남쪽에서 불어와 깃발이 북쪽을 가리켰다.'), X('gimjonghyeon', '원수, 늦지 않았습니까! 개경에서 밤낮으로 달려왔습니다.')],
    [2, [startle('khitan')], KANG(null, '우리 군사가 그 기세를 타고 떨쳐 치니 용기가 절로 곱절이 되었다.'), X('ganggamchan', '비가 저들의 눈으로 들어간다. 지금이다, 모두 앞으로!')],
    [4, [come('gocheongmyeong', 'spear-1', 'spear-2')], X('haeri', '눈을 뜰 수가 없다! 활줄도 젖었다! 그래도 버텨라!')],
    [6, [weaken(0.84, 'haeri', 'gocheongmyeong')], KANG(null, '거란 군사가 북쪽으로 달아났다.')],
  ],
});

// 달아나는 적을 쫓아 돌내를 건넌다.
export const stoneStream = fight('돌내를 건너서', `
  mm...f.rr..f..m
  m.....rrr......
  ......rr....f..
  ...............
  ...f..rr.......
  ......rr.......
  ...............
  ......rr....f..
  m.....rrr......
  mm...f.rr..f..m`, {
  me: [['ganggamchan', 13, 5], ['gangminchem', 11, 3], ['gimjonghyeon', 11, 7]],
  foe: [['agwadal', 5, 3, 5, 'guard'], ['yayulpalga', 3, 5, 4], ['jakgo', 5, 7, 4, 'guard'], ['cavalry', 8, 4], ['cavalry', 8, 5], ['spear', 6, 3], ['spear', 6, 6], ['infantry', 7, 2], ['infantry', 7, 7], ['archer', 4, 4], ['horsearcher', 4, 6]],
  size: [6, 7], spots: [[12, 4], [12, 6], [12, 5], [13, 4], [13, 6]], choose: 'yucham bakjonggeom jowon hongyeop jichaemun',
  win: 'agwadal yayulpalga', bonus: 10,
  turns: [
    [1, [...['cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2'].map((unit) => ({ type: 'hurt', unit, rate: 0.15 }))], KANG(null, '우리 군사가 뒤쫓아 쳐서 돌내를 건넜다.'), LIAO('고려전')(null, '천운군과 우피실군, 두 군대에서 물에 빠져 죽은 이가 많았다.')],
    [3, [come('yayulpalga', 'jakgo', 'archer-1')], X('yayulpalga', '내 말대로 두 내 사이에서 쳤는데 이리되었다. 이 책임은 내가 진다. 막아라!')],
    [6, [weaken(0.88, 'agwadal', 'yayulpalga', 'jakgo')], LIAO('고려전')(null, '천운군의 해리, 요련장의 아과달, 객성사 작고, 발해군의 고청명이 모두 싸움터에서 죽었다.')],
  ],
});

// 반령의 들까지. 소배압은 갑옷과 무기를 버리고 달아났다.
export const banryeong = fight('반령에 버려진 갑옷', `
  mmmm..f...mmmmm
  mm.........mmmm
  m...f........mm
  ........m......
  ..f.....mm.....
  ...............
  ..f.....mm.....
  ........m......
  m...f........mm
  mm.........mmmm
  mmmm..f...mmmmm`, {
  me: [['ganggamchan', 14, 5], ['gangminchem', 12, 4], ['gimjonghyeon', 12, 6]],
  foe: [['sobaeap', 2, 5, 6, 'hold'], ['jakgo', 7, 5, 4, 'guard'], ['yayulpalga', 4, 3, 4], ['cavalry', 6, 3], ['cavalry', 6, 7], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 5, 5], ['archer', 3, 4], ['archer', 3, 6], ['horsearcher', 4, 7]],
  size: [6, 7], spots: [[13, 4], [13, 6], [12, 5], [13, 5], [12, 3]], choose: 'yucham bakjonggeom jowon hongyeop jichaemun',
  win: 'sobaeap', bonus: 11,
  turns: [
    [1, [], KANG(null, '반령에 이르기까지 쓰러진 주검이 들을 덮었고, 사로잡은 사람과 말과 낙타, 갑옷과 무기는 이루 셀 수 없었다.'), X('ganggamchan', '저 고개를 넘으면 다시 온다. 다시는 오지 못하게 하여라.')],
    [3, [come('jakgo', 'cavalry-1', 'cavalry-2')], X('sobaeap', '짐은 버려라! 갑옷도 버려라! 말을 가볍게 하여 고개를 넘어라!')],
    [6, [come('yayulpalga', 'spear-1', 'spear-2')], LIAO('소배압전')(null, '적이 양쪽에서 활을 쏘니, 배압은 갑옷과 무기를 버리고 달아났다.')],
    [9, [weaken(0.88, 'sobaeap', 'jakgo', 'yayulpalga')], KANG(null, '살아 돌아간 자가 겨우 수천 명이었다. 거란의 패배가 이때처럼 심한 적이 없었다.')],
  ],
});
