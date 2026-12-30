import { CITY, DOAB, FIRST, G, HILL, L, P, SEVEN, X, come, fight } from './kit.js';

// 짧은 공성 기록에서 병력과 돌파구를 복원할 수 없다. 안뜰·성밖의 길·화포 배치는 임무용이다.
const line = [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9]];
const court = { reach: [[6, 1], [7, 1], [8, 1]], to: '성 안뜰' };

export const jassarwal = fight('문 안의 사람들', 'misl', `
  m...c.....c..ff
  m.............f
  mcccc..ccc..ccc
  m..............
  mm..........ff.
  ..f......f.....
  ......f........
  ff.............
  .............ff
  ..............f
  ..f............`, {
  name: '자사르왈 수비대', me: [['ranjit', 7, 8]],
  foe: [['spear', 7, 1, 1, 'guard'], ['musket', 4, 1], ['archer', 10, 1], ['infantry', 5, 3], ['infantry', 11, 3], ['cavalry', 4, 4], ['spear', 8, 4]],
  size: [4, 5], spots: line, choose: FIRST,
  win: court, bonus: 8,
  turns: [
    [1, [], L(null, '1800년. 바탈라를 도운 란지트가 이번에는 자사르왈 요새를 에워쌌다.'), X(null, '성 안에서 아이 울음소리가 났다. 포를 끄는 소들이 멈춰 서자 더 또렷이 들렸다.'), G('포를 멈춘 동안에 저 문까지 가자.')],
    [3, [come('cavalry-1', 'infantry-2')], X(null, '성 위의 목소리  “뒤로 물러나! 우리 식구들 집이 바로 이 밑이야.”')],
    [5, [], G('마당에 깃발을 세워라. 우리 쪽에서도 쏘지 못하게.')],
  ],
});

export const dilawar = fight('같은 이름의 두 사람', 'misl', `
  fff.........mmm
  ..f....f.....mm
  ..............m
  ......ff.......
  .ff............
  ...f.....f...ff
  ...............
  .......f.......
  ...............
  ...f.......f...
  ..ff......ff...`, {
  name: '와지라바드군', me: [['ranjit', 7, 8]],
  foe: [['cavalry', 3, 3, 1], ['cavalry', 10, 2, 1], ['cavalry', 7, 2], ['musket', 4, 2], ['musket', 9, 3], ['spear', 6, 4], ['infantry', 11, 4], ['infantry', 8, 4]],
  size: [4, 5], spots: line, choose: FIRST,
  win: { hold: 6 },
  turns: [
    [1, [], L(null, '란지트가 잠무를 거쳐 돌아왔다. 와지라바드의 조드 싱이 바와 케스라 싱을 도우러 온 딜라와르가르에서 몇 차례 교전이 벌어졌다.'), X(null, '기수  “조드 싱이라면 바탈라에서 쫓아낸 그 사람입니까?”'), G('저 사람은 와지라바드 사람이야. 이름만 보고 먼저 달려들지 마.')],
    [3, [come('cavalry-1', 'cavalry-2')], X(null, '한쪽 길에 말 떼가 모습을 드러내자 반대편에서도 땅이 울렸다.')],
    [5, [come('musket-1', 'musket-2')], G('전령이 돌아올 때까지 여기서 기다린다. 말로 할 수 있는 일이 하나 남았다.')],
  ],
});

export const gujratFirst = fight('두 번 두드린 도시', 'misl', `
  ...c.......c...
  ...............
  ccc..ccccc..ccc
  ...............
  ......ff.......
  .f..........ff.
  ...............
  ....ff.........
  ...............
  .f..........fff
  ff..f.........f`, {
  name: '구지라트군', me: [['ranjit', 7, 8]],
  foe: [['sahibRS', 7, 1, 1, 'guard'], ['cannon', 4, 1, 1, 'guard', '서쪽 포대'], ['cannon', 10, 1, 1, 'guard', '동쪽 포대'], ['musket', 6, 3], ['spear', 9, 3], ['cavalry', 3, 4], ['cavalry', 11, 4], ['infantry', 5, 4]],
  size: [4, 6], spots: line, choose: DOAB,
  win: 'sahibRS',
  turns: [
    [1, [], L(null, '1801년. 란지트는 칼리안왈라의 파테 싱을 카수르로 보내고 자신은 사히브 싱이 들어간 구지라트를 포위했다. 양쪽에서 포성이 쉴 새 없이 울렸다.'), X('sahibRS', '저쪽이 한 발 쏘면 우리는 두 발이다!'), G('저 포 둘부터 재우자. 사히브 싱이 저 뒤에서 버티고 있어.')],
    [3, [come('cavalry-1', 'cavalry-2')], X(null, '포수  “연기 때문에 문이 몇 갠지도 모르겠습니다.”')],
    [5, [], L(null, '라티프는 성벽이 여러 군데 무너졌다고 썼다.'), X('sahibRS', '성벽 다시 쌓는 값하고 저 사람이 부르는 값을 견줘 보게.')],
  ],
});

export const sujanpur = fight('몇 문을 실었을까', 'pahari', `
  mmm.c.....c...m
  mm...........mm
  mmccc..cc..cccm
  m.............m
  .......f......m
  .f.........ff..
  ..f......ff....
  m..............
  mm..........ff.
  mm.............
  m.............m`, {
  name: '수잔푸르군', me: [['ranjit', 7, 8]],
  foe: [['spear', 8, 1, 1, 'guard'], ['cannon', 6, 1, 1, 'guard'], ['musket', 10, 1], ['archer', 4, 1], ['infantry', 5, 3], ['infantry', 9, 3], ['cavalry', 3, 4], ['spear', 11, 4]],
  size: [4, 6], spots: line, choose: DOAB,
  win: court, bonus: 9,
  turns: [
    [1, [], L(null, '구지라트 일대의 다툼 뒤에 라티프가 들려주는 다음 이야기는 수잔푸르 포위다. 성을 가진 두 사람은 부드 싱과 상가트 싱이었다.'), X(null, '수레꾼  “돌아올 때 포를 실으면 소를 몇 마리나 더 데려가야 합니까?”'), G('우선 성 안에 들어가서 직접 세어 보자.')],
    [3, [come('infantry-1', 'infantry-2')], X(null, '골짜기로 돌아온 메아리가 다음 포성과 뒤섞였다.')],
    [5, [], X(null, '수레꾼  “소리만 들으면 열 문도 넘겠습니다!”'), G('그러니 귀로 세면 안 돼.')],
  ],
});

export const bandFort = fight('두 달째의 말먹이', 'misl', `
  ffc.......c..ff
  ...............
  ccc..ccc..ccccc
  ...............
  ....ff.....f...
  ..f.........ff.
  .....f.........
  ...ff..........
  ...............
  ...........f...
  ff....f....ff..`, {
  name: '반드 수비대', me: [['ranjit', 7, 8]],
  foe: [['musket', 5, 1, 1, 'guard'], ['musket', 10, 1, 1, 'guard'], ['cavalry', 3, 3], ['spear', 6, 3], ['spear', 9, 3], ['cavalry', 10, 4], ['infantry', 7, 4], ['archer', 8, 1]],
  size: [4, 6], spots: line, choose: DOAB,
  win: { hold: 7 },
  turns: [
    [1, [], L(null, '란지트는 핀디 바티안을 거쳐 반드 요새를 포위했다. 두 달이 걸렸다.'), X(null, '말지기  “어제는 이쪽 언덕에서 풀을 베었습니다. 내일은 어디까지 가야 할지요.”'), G('일단 풀을 싣고 돌아오는 길목부터 지켜야겠어.')],
    [3, [come('cavalry-1', 'cavalry-2')], X(null, '성에서 나온 말들이 풀짐을 실은 수레를 향해 달려갔다.')],
    [6, [come('musket-1', 'musket-2')], G('수레 지나가면 이리 붙어! 오늘 밤도 이 길을 써야 해.')],
  ],
});

export const kasurAgain = fight('길을 끊은 대가', 'nawab', `
  ....ff......ff.
  ..f..........ff
  ...............
  .....f...ff....
  .......f.......
  fff.........fff
  ....f..........
  .....ff....f...
  ...............
  ..f............
  ff............f`, {
  name: '카수르군', me: [['ranjit', 7, 8], ['fatehRS', 8, 7]],
  foe: [['kutbRS', 7, 1, 1, 'guard'], ['musket', 5, 2], ['musket', 9, 2], ['spear', 6, 3], ['cavalry', 3, 3], ['cavalry', 11, 4], ['cavalry', 8, 4], ['infantry', 4, 4], ['infantry', 10, 4]],
  size: [5, 6], spots: line, choose: CITY,
  win: { hold: 7 },
  turns: [
    [1, [], L(null, '니잠 웃딘이 죽고 동생 쿠트브 웃딘이 카수르를 맡았다. 란지트와 파테 싱은 다시 카수르로 왔다. 이번에는 여러 달을 들이고도 뜻대로 성을 얻을 수 없었다.'), X('fatehRS', '저 수레에는 병사가 없네. 곡식 자루뿐이야.'), G('그게 저 성안으로 들어가면 우린 또 한 달을 기다려야 해.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], X(null, '수레 주인  “누가 값을 쳐 줍니까? 밭을 짓밟고 이제 거둔 것마저 막으면요?”')],
    [6, [come('kutbRS', 'musket-1')], X('fatehRS', '여기 앉아서 우리가 먹은 보리도 저 사람 밭에서 났겠군.')],
  ],
});

export const doladhi = fight('하룻밤의 주인', 'misl', `
  fff...f........
  ...............
  ...f.......f...
  f.....ff.......
  .ff.........ff.
  ......f........
  ...............
  ...fff......ff.
  ...............
  f.........ff...
  ff.............`, {
  name: '파티알라군', me: [['ranjit', 7, 8]],
  foe: [['spear', 7, 1, 2, 'guard'], ['musket', 5, 1, 1], ['musket', 9, 1, 1], ['cavalry', 3, 3], ['cavalry', 10, 3], ['cavalry', 8, 4], ['infantry', 6, 4], ['infantry', 4, 4], ['spear', 11, 5]],
  size: [5, 6], spots: line, choose: CITY,
  win: { reach: [[5, 1], [6, 1], [7, 1]], to: '돌라디 마을길' }, bonus: 8,
  turns: [
    [1, [], P(null, '1806년. 진드와 나바의 요청을 받은 란지트가 수틀레지강을 건넜다. 나바와 파티알라가 다투는 땅에 진드까지 끼어들었다. 돌라디에는 파티알라군이 있었다.'), X(null, '마을 사람  “세금을 내라는 사람이 벌써 셋입니다. 나리까지 오시면 넷인가요?”'), G('오늘은 저 길을 좀 빌려야겠소.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], X(null, '마을 사람  “하루만 빌려 간다던 지난번 군대가 지금 내려오는 저 사람들이오.”')],
    [5, [], G('더 쫓지 마. 마을 너머 만수르푸르 쪽을 봐야 해.')],
  ],
});

export const dipalpur = fight('새 주인의 나이', 'nawab', `
  ...c.......c...
  ...............
  cccc..cccc..ccc
  ...............
  .....f..ff.....
  .ff.........ff.
  ........f......
  ....f......f...
  ...............
  f...........ff.
  ff...........ff`, {
  name: '디팔푸르군', me: [['ranjit', 7, 8]],
  foe: [['spear', 6, 1, 2, 'guard'], ['spear', 9, 1, 1, 'guard'], ['musket', 4, 1], ['musket', 11, 1], ['archer', 7, 3], ['cavalry', 3, 4], ['cavalry', 11, 4], ['infantry', 5, 3], ['infantry', 10, 3]],
  size: [5, 6], spots: line, choose: SEVEN,
  win: court, bonus: 9,
  turns: [
    [1, [], L(null, '1807년. 카수르에서 이긴 란지트는 곧이어 디팔푸르를 포위했다.'), X(null, '서기  “새로 들어올 세금을 누구 몫으로 적을까요?”'), G('아들 이름으로 한 장 따로 써 두게. 도장은 안에 들어가서 찍겠네.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-2')], X(null, '서기  “왕자님이 땅 이름부터 익히셔야겠군요.”')],
    [5, [], X(null, '마을 원로  “우리 집마다 해마다 얼마를 냈는지도 잊지 말고 가르쳐 주시오.”')],
  ],
});

export const multanTown = fight('한 도시의 두 겹 문', 'nawab', `
  ...ccccccccc...
  ...c.......c...
  ...............
  cccc..ccc..cccc
  ...............
  ..ff...f...ff..
  ...............
  ....ff......ff.
  ...............
  ..f............
  fff..........ff`, {
  name: '물탄군', me: [['ranjit', 7, 8]],
  foe: [['spear', 7, 1, 2, 'guard'], ['musket', 5, 1, 1, 'guard'], ['musket', 9, 1, 1, 'guard'], ['cannon', 8, 2, 1, 'guard'], ['spear', 5, 4], ['spear', 10, 4], ['cavalry', 3, 4], ['cavalry', 11, 4], ['infantry', 7, 4]],
  size: [5, 6], spots: line, choose: SEVEN,
  win: { reach: [[6, 2], [7, 2], [8, 2]], to: '시가지' }, bonus: 9,
  turns: [
    [1, [], L(null, '1807년 봄. 란지트의 군대가 물탄에 왔다. 유력 주민들이 재산을 싸 들고 안쪽 요새로 옮겨 갔다.'), X(null, '포수  “저 문 뒤로 또 문이 보이는데요.”'), G('오늘 들어갈 곳은 시장까지야. 그 너머는 가 봐야 알겠네.')],
    [3, [come('cavalry-1', 'cavalry-2')], X(null, '상인  “열쇠를 두고 왔어! 가게 문을 잠가야 하는데!”')],
    [5, [], X(null, '포수  “안쪽 문을 부수려면 라호르에서부터 포를 더 끌어와야겠습니다.”')],
  ],
});

export const sialkot = fight('이레 동안 버틴 문', 'misl', `
  m..c.......c...
  m..............
  mcccc..cc..cccc
  ...............
  ...ff.....f...f
  ...f.........ff
  ........ff.....
  .....f.........
  ...............
  .fff.......f...
  ff...........ff`, {
  name: '시알코트군', me: [['ranjit', 7, 8]],
  foe: [['cannon', 6, 1, 1, 'guard'], ['cannon', 9, 1, 1, 'guard'], ['spear', 7, 1, 2, 'guard'], ['musket', 5, 3], ['musket', 10, 3], ['infantry', 9, 4], ['infantry', 5, 4], ['cavalry', 2, 4], ['cavalry', 12, 4]],
  size: [5, 6], spots: line, choose: HILL,
  win: court, bonus: 7,
  turns: [
    [1, [], L(null, '1808년. 란지트의 군대가 시알코트 시가지를 휩쓸자 지완 싱은 사람들을 이끌고 요새에 들어갔다. 성문 앞에서 이레 동안 싸움이 이어졌다.'), X(null, '목수  “오늘도 문짝이 어제하고 똑같습니다.”'), G('밤새 누군가 고쳤다는 말이군.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1')], X(null, '성 안 목수  “대문을 살리려면 우리 집 들보라도 빼 와야겠어.”')],
    [6, [], G('무너지면 문지방을 넘는다. 지완 싱은 살려서 데려와.')],
  ],
});
