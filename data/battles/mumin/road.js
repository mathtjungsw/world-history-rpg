import { A, G, H, HILL, ROAD, WEST, X, come, fight, startle, weaken } from './kit.js';
// 1140~1145년. 일곱 해 원정의 가운데. 진흙 들판과 바닷가 도시, 물루야의 요새, 틀렘센 앞의 두 산, 오란의 벼랑
export const karnata = fight('마른 땅과 진흙', 'murabit', `
  ...............
  .f...........f.
  ...............
  rrrr.rrrrr.rrrr
  r..rrr...rrr..r
  ...............
  ...............
  mm..f.....f..mm
  m.............m
  mm...........mm
  mmm..f...f..mmm`, {
  region: 'highland',
  me: [['mumin', 7, 8], ['yaghmurQM', 5, 8]],
  foe: [['tashfinQM', 7, 0, 2, 'guard'], ['reverterQM', 4, 2, 2], ['cavalry', 10, 2], ['cavalry', 1, 2], ['spear', 6, 2], ['spear', 8, 1], ['archer', 5, 1], ['archer', 9, 1]],
  size: [4, 6], spots: [[4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [9, 9]], choose: HILL,
  win: { hold: 7 },
  turns: [
    [1, [], A(null, '압드 알무민은 카르나타산의 나무가 우거진 단단한 땅에 진을 쳤다. 마주 선 타슈핀의 들판은 며칠째 내린 비로 말의 어깨까지 빠지는 진흙이 되었다.'), X('yaghmurQM', '저쪽은 창 자루를 땔감으로 쓴답니다.'), G('그럼 우리가 할 일은 하나다. 여기서 안 움직이는 것.')],
    [3, [come('reverterQM', 'cavalry-1')], X('reverterQM', '바르셀로나에서도 진흙은 봤지. 말에서 내려! 걸어서 간다!')],
    [5, [come('spear-1', 'cavalry-2')], A(null, '낮에는 싸우고 밤에는 쉬었다. 서로 다가가면 물러나고 물러나면 다가갔다. 평지의 군대는 추위와 배고픔에 지쳐 갔다.'), G('저 사람들 우리보다 먼저 배고플 거야. …지리, 빵 냄새 저쪽으로 좀 보내 봐.')],
  ],
});
export const sebta = fight('카디의 도시', 'sebta', `
  sss..c...c..sss
  sssc.......csss
  ssscc.ccc.ccsss
  sss.........sss
  ss...........ss
  ss..f.....f..ss
  s.............s
  ...............
  .f...........f.
  ...............
  f.............f`, {
  me: [['mumin', 7, 8], ['jamiQM', 5, 8]],
  foe: [['iyadQM', 7, 1, 2, 'guard'], ['harborQM', 6, 3, 1], ['infantry', 9, 3], ['infantry', 4, 4], ['spear', 10, 4], ['archer', 5, 1], ['archer', 9, 1], ['spear', 7, 4]],
  size: [4, 6], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], choose: HILL,
  names: { infantry: '세우타 시민', spear: '세우타 뱃사람' },
  win: { hold: 7 },
  turns: [
    [1, [], H(null, '1142년 무렵, 압드 알무민은 바닷가 도시 세우타를 에워쌌다. 이름난 학자이자 재판관인 카디 이야드가 시민들을 이끌고 성벽에 섰다.'), X('jamiQM', '성벽 위의 저 노인은 책을 들고 있습니다.'), G('이야드 선생이다. 나도 그분 책으로 배웠어. …인사는 이겨서 하자.')],
    [3, [come('harborQM', 'infantry-1')], X('harborQM', '우리는 바다가 뒷문이다! 앞문만 막아서 뭘 하게?')],
    [5, [come('infantry-2', 'spear-1')], H(null, '이야드의 믿음과 용기 덕분에 도시는 굳게 버텼다. 압드 알무민은 포위를 풀고 산으로 돌아섰다.'), G('졌다. 선생이 가르쳐 준 대로 졌어. 짐 싸자.')],
  ],
});
export const muluya = fight('강가의 요새들', 'zenata', `
  .c...c...c...c.
  ...............
  cccc.ccccc.cccc
  ...............
  ..f.........f..
  ...............
  rrrrBrrrrrBrrrr
  ...............
  ...............
  .f...........f.
  mm...........mm`, {
  region: 'arid', name: '물루야',
  me: [['mumin', 7, 8], ['barrazQM', 5, 8]],
  foe: [['muluyaQM', 7, 1, 2, 'guard'], ['reedQM', 5, 3, 1], ['infantry', 9, 3], ['spear', 3, 4], ['cavalry', 12, 3], ['cavalry', 1, 4], ['archer', 4, 1], ['archer', 10, 1]],
  size: [4, 6], spots: [[4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [9, 9]], choose: ROAD,
  win: 'muluyaQM reedQM',
  turns: [
    [1, [], H(null, '기야타와 부투야의 산을 거둔 압드 알무민은 물루야강으로 내려가 그 둘레의 요새를 하나씩 차지하며 제나타의 땅으로 들어갔다.'), X('barrazQM', '어제까지 저 요새에 월급을 받던 사람이 저입니다. 뒷문은 늘 고장이지요.'), G('넘어온 첫날부터 솔직해서 좋다. 다리부터 건너자.')],
    [3, [come('reedQM', 'cavalry-1')], X('reedQM', '갈대밭은 내 이불이고 강은 내 담이다. 이불 밟지 마라!')],
    [5, [startle('zenata'), weaken(0.82, 'muluyaQM', 'reedQM')], H(null, '요새가 차례로 항복했다. 강 너머는 제나타 부족들의 넓은 들이었다.'), G('뒷문이 진짜 고장이네! 고쳐 놓고 가자. 이제 우리 집이니까.')],
  ],
});
export const sirat = fight('돌아온 원군', 'zenata', `
  ...f.......f...
  ...............
  .f...........f.
  ....f.....f....
  ...............
  ...............
  ..f.........f..
  ...............
  .f...........f.
  mm...........mm
  mmm..f...f..mmm`, {
  region: 'arid', build: 'timber', name: '람투나와 제나타',
  me: [['mumin', 7, 8], ['makhukhQM', 5, 8]],
  foe: [['hammamaQM', 7, 1, 2, 'guard'], ['sayyidQM', 4, 2, 1], ['cavalry', 11, 2], ['cavalry', 2, 3], ['cavalry', 8, 3], ['spear', 6, 3], ['archer', 5, 1], ['archer', 9, 1]],
  size: [4, 6], spots: [[4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [9, 9]], choose: WEST,
  names: { cavalry: '제나타 기병', spear: '람투나 창병', archer: '람투나 궁병' },
  win: 'hammamaQM sayyidQM',
  turns: [
    [1, [], H(null, '무와히드 편에 선 와만누 부족이 크게 져서 족장 이븐 마쿠흐와 육백 명이 죽었다. 아들 타슈핀이 달려와 도움을 청하자 압드 알무민은 곧바로 길을 나섰다.'), X('makhukhQM', '아버지께서 전하를 기다리다 돌아가셨습니다.'), G('늦었다. 미안하다. …그러니까 오늘은 안 늦는다. 말에 타라.')],
    [3, [come('sayyidQM', 'cavalry-1')], X('sayyidQM', '우리 땅에 남의 싸움이 둘이나 들어왔다! 둘 다 나가라!')],
    [5, [startle('zenata'), weaken(0.82, 'hammamaQM', 'sayyidQM')], H(null, '압드 알무민은 시라트에서 람투나와 제나타의 진영을 깨뜨렸다. 뒷날 이 부족들의 족장도 그의 편에 섰다.'), G('저 족장은 다치지 않게 해라. 화낼 만했어.')],
  ],
});
export const sakhra = fight('자랑하는 손님', 'sanhaja', `
  mm...f...f...mm
  m.............m
  ...............
  ..f.........f..
  ...............
  ...............
  ....f.....f....
  ...............
  m.............m
  mm...........mm
  mmmm.f...f.mmmm`, {
  region: 'highland', name: '부지의 산하자',
  me: [['mumin', 7, 8], ['anmarQM', 5, 8]],
  foe: [['tahirQM', 7, 2, 2], ['boastQM', 4, 2, 1], ['cavalry', 10, 2], ['cavalry', 2, 2], ['infantry', 6, 3], ['spear', 8, 3], ['archer', 5, 1], ['archer', 9, 1]],
  size: [4, 6], spots: [[4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [9, 9]], choose: WEST,
  win: 'tahirQM boastQM',
  turns: [
    [1, [], H(null, '틀렘센 앞의 두 산에 두 군대가 마주 앉았다. 부지에서 온 타헤르 장군은 도착한 날 큰소리쳤다. “당신들의 주인이 될 압드 알무민을 잡아 넘기고, 나는 집에 가겠소.”'), X('anmarQM', '저 말이 이쪽 산까지 들립니다.'), G('집에 가고 싶은 건 나도 그래. 말에 올라라. 마중 나가자.')],
    [3, [come('boastQM', 'cavalry-1')], X('boastQM', '장군님 말씀 받아 적었습니다! “점심 전에 끝난다”!')],
    [5, [startle('sanhaja'), weaken(0.82, 'tahirQM', 'boastQM')], H(null, '타헤르가 앞장서 달려 나왔고 무와히드 기병이 맞받았다. 그 뒤로 산하자 군대와 그 장군을 다시 본 사람은 없었다.'), G('점심 전에 끝난 건 맞네.')],
  ],
});
export const oran = fight('오란의 벼랑', 'murabit', `
  sssssssssssssss
  mmsssssssssssmm
  mm...c.c.c...mm
  m.............m
  ...............
  .f...........f.
  ...............
  ....f.....f....
  ...............
  .....m...m.....
  .f...........f.
  mm...........mm`, {
  build: 'timber',
  me: [['mumin', 7, 10], ['hafsQM', 4, 9]],
  foe: [['tashfinQM', 7, 3, 2, 'guard'], ['filuQM', 4, 3, 1], ['cavalry', 11, 3], ['cavalry', 2, 3], ['spear', 6, 3], ['infantry', 9, 3], ['archer', 6, 2], ['archer', 8, 2]],
  size: [4, 6], spots: [[3, 9], [6, 9], [8, 9], [11, 9], [7, 9], [6, 10], [8, 10], [9, 10]], choose: WEST,
  win: 'tashfinQM filuQM',
  turns: [
    [1, [], H(null, '1145년 3월, 타슈핀은 오란으로 물러나 바다 건너에서 올 배를 기다렸다. 무와히드군이 그 진영을 갑자기 덮쳤다.'), X('hafsQM', '배 열 척이 저기 떠 있소. 저 사람만 못 보고 있군.'), G('배보다 먼저 닿아야 한다. 벼랑 쪽은 비워 둬라. 발밑이 없다.')],
    [3, [come('filuQM', 'cavalry-1')], X('filuQM', '전하, 배가 보입니다! 조금만, 조금만 더!')],
    [5, [startle('murabit'), weaken(0.82, 'tashfinQM', 'filuQM')], H(null, '타슈핀은 작은 수도원 성채에 갇혔다. 둘레에 불이 피어올랐다. 밤이 되자 그는 말을 타고 나왔다가 어둠 속 벼랑에서 떨어져 죽었다.'), G('…여섯 해를 마주 봤는데, 얼굴은 한 번도 가까이서 못 봤구나.')],
  ],
});
