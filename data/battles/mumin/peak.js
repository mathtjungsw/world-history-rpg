import { A, FIRST, G, H, HILL, Q, X, come, fight, startle, weaken } from './kit.js';
// 1130~1140년. 산에서 내려온 첫 싸움과 큰 패배, 다시 산줄기를 따라 나선 길
export const aghmat = fight('여드레째 아침', 'murabit', `
  mm...........mm
  m.....f.f.....m
  ...............
  ..f.........f..
  ...............
  rrrrrBrrrBrrrrr
  ...............
  ..f.........f..
  ...............
  m.............m
  mm...f...f...mm`, {
  region: 'arid',
  me: [['mumin', 7, 8], ['hafsQM', 5, 8]],
  foe: [['beggouQM', 7, 1, 2, 'guard'], ['taabbastQM', 4, 3, 1], ['cavalry', 11, 3], ['cavalry', 2, 2], ['spear', 6, 3], ['infantry', 9, 3], ['archer', 5, 2], ['archer', 9, 1]],
  size: [4, 6], spots: [[6, 8], [8, 8], [9, 8], [5, 9], [6, 9], [8, 9], [9, 9]], choose: FIRST,
  win: 'beggouQM taabbastQM',
  turns: [
    [1, [], Q(null, '1130년, 이븐 투마르트는 군대를 압드 알무민에게 맡겨 마라케시로 보냈다. 아그마트에서 무라비트의 큰 군대가 길을 막았고, 싸움은 여드레를 이어 갔다.'), X('hafsQM', '여드레째요. 저쪽도 지쳤고, 우리도 지쳤고, 내 신발은 어제 죽었소.'), G('신발은 적어 둬. 이기면 내가 사 준다. …비싼 건 말고.')],
    [3, [come('taabbastQM', 'cavalry-1')], X('taabbastQM', '산에서 책이나 읽던 자들이다! 평지에서는 말이 선생이다!')],
    [5, [startle('murabit'), weaken(0.82, 'beggouQM', 'taabbastQM')], Q(null, '여드레 끝에 무라비트의 진영이 무너졌다. 남은 사람들은 마라케시로 달아나 문을 닫았다.'), G('쫓되 줄은 지켜라. 산 아래에서는 이기는 것보다 흩어지는 게 빠르다.')],
  ],
});
export const bahira = fight('정원을 등지고', 'murabit', `
  .c...c.c...c.
  .............
  cccc.ccc.cccc
  .............
  .f.........f.
  .............
  .............
  ..f.......f..
  .............
  ff..f...f..ff
  fff.ff.ff.fff`, {
  region: 'arid',
  me: [['mumin', 6, 7], ['bashirQM', 5, 7]],
  foe: [['zubayrQM', 6, 3, 2], ['sijilQM', 0, 4, 1], ['cavalry', 10, 4], ['cavalry', 2, 4], ['cavalry', 0, 6], ['spear', 5, 3], ['spear', 8, 3], ['archer', 4, 1], ['archer', 8, 1]],
  size: [4, 6], spots: [[4, 7], [7, 7], [8, 7], [4, 8], [5, 8], [6, 8], [7, 8], [8, 8]], choose: FIRST,
  names: { cavalry: '시질마사에서 온 기병' },
  win: { hold: 7 },
  turns: [
    [1, [], A(null, '스무 날 넘게 마라케시를 에워싸던 무와히드군 앞에 시질마사의 큰 지원군이 나타났다. 성문도 열렸다. 앞뒤에서 한꺼번에 쳐들어왔다.'), X('bashirQM', '형제, 등 뒤가 정원이오. 나무 사이로는 말이 못 들어오지.'), G('그럼 나무를 등지자. 한쪽만 막으면 된다. 해가 질 때까지만!')],
    [3, [come('sijilQM', 'cavalry-3')], X('sijilQM', '산사람들이 우물도 없는 들판까지 내려왔구나. 돌아갈 길은 내가 샀다!')],
    [5, [come('cavalry-1', 'cavalry-2')], A(null, '앞장서던 알바시르가 쓰러지자 사람들은 압드 알무민의 곁으로 모였다. 그는 싸우면서 드리는 짧은 기도로 한낮과 오후의 기도를 대신했다.'), G('…어두워진다. 다친 사람부터 산으로. 나는 맨 뒤에 간다.')],
  ],
});
export const tadla = fight('산 아래 첫 원정', 'murabit', `
  ..f.........f..
  ...............
  ....f.....f....
  ...............
  ...............
  rrrBrrrrrrrBrrr
  ...............
  .f...........f.
  ...............
  mm...........mm
  mmm...f.f...mmm`, {
  region: 'highland', name: '타들라',
  me: [['mumin', 7, 8], ['ismailQM', 5, 8]],
  foe: [['tadlaQM', 7, 1, 2, 'guard'], ['millQM', 11, 3, 1], ['infantry', 5, 3], ['spear', 9, 4], ['cavalry', 12, 2], ['cavalry', 2, 3], ['archer', 6, 2], ['archer', 9, 2]],
  size: [4, 6], spots: [[4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [9, 9]], choose: HILL,
  win: 'tadlaQM millQM',
  turns: [
    [1, [], Q(null, '1132년 이른 봄, 새 지도자가 된 압드 알무민이 틴말을 나와 처음 향한 곳은 타들라였다. 사람들은 그를 받아들이지 않고 무기를 들었다.'), X('ismailQM', '길잡이 파드마가 그러는데, 저 물은 어제까지만 얕았답니다. 다리로 가라네요.'), G('파드마 말이 맞으면 저녁은 내가 산다. 다리로!')],
    [3, [come('millQM', 'cavalry-1')], X('millQM', '밀가루 값도 안 낸 손님이 군대를 데려왔네! 문 닫았소!')],
    [5, [startle('murabit'), weaken(0.82, 'tadlaQM', 'millQM')], Q(null, '타들라는 약탈당했고 많은 사람이 붙잡혀 갔다.'), G('…저 집 곡식 자루에 이름을 적어 둬라. 누구 것인지는 알아야지.')],
  ],
});
export const tasha = fight('이름이 셋인 바위 성', 'ghomara', `
  mm....c.c....mm
  m.............m
  mcccc.ccc.ccccm
  mm...........mm
  ...............
  ..f.........f..
  ...............
  ....m.....m....
  ...............
  .f...........f.
  mm...........mm`, {
  region: 'highland',
  me: [['mumin', 7, 8], ['aznajQM', 5, 8]],
  foe: [['mezerualQM', 7, 1, 2, 'guard'], ['stoneQM', 5, 3, 1], ['spear', 9, 3], ['spear', 3, 4], ['infantry', 10, 5], ['archer', 4, 1], ['archer', 10, 1], ['infantry', 7, 4]],
  size: [4, 6], spots: [[6, 8], [8, 8], [9, 8], [4, 9], [5, 9], [7, 9], [8, 9], [9, 9]], choose: HILL,
  names: { spear: '우남 부족 창병', infantry: '메제르다트 부족 보병' },
  win: 'mezerualQM stoneQM',
  turns: [
    [1, [], H(null, '압드 알무민은 드라 골짜기를 얻은 뒤 바위산 위의 성 타차부트로 갔다. 북쪽 산에서 온 우남과 메제르다트 부족이 그곳을 지키고 있었다.'), X('aznajQM', '성 이름이 책마다 다릅니다. 타차부트, 타스기무트….'), G('들어가서 주인한테 물어보자. 문을 두드려라.')],
    [3, [come('stoneQM', 'infantry-1')], X('stoneQM', '이름을 틀리게 부르는 놈부터 돌을 맞는다! 다 틀렸다!')],
    [5, [startle('ghomara'), weaken(0.82, 'mezerualQM', 'stoneQM')], H(null, '성은 무너졌고 지키던 두 부족은 우두머리와 함께 칼에 죽었다. 그 뒤 여러 곳의 부족이 무리를 지어 산으로 넘어왔다.'), G('주인이 없으니 이름을 물어볼 사람도 없구나.')],
  ],
});
export const ghiyata = fight('산이 먼저 아는 길', 'ghomara', `
  mmm..m...m..mmm
  mm...........mm
  m....f...f....m
  ...............
  mm..m.....m..mm
  ...............
  ..f.........f..
  m.............m
  mm...........mm
  m....f...f....m
  mm...........mm`, {
  region: 'highland', name: '기야타',
  me: [['mumin', 7, 8], ['wanudinQM', 5, 8]],
  foe: [['ghiyataQM', 7, 1, 2, 'guard'], ['beeQM', 4, 3, 1], ['spear', 10, 3], ['spear', 6, 3], ['infantry', 8, 4], ['infantry', 1, 5], ['archer', 5, 1], ['archer', 9, 1]],
  size: [4, 6], spots: [[4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9], [7, 10]], choose: HILL,
  win: 'ghiyataQM beeQM',
  turns: [
    [1, [], Q(null, '1139년 가을, 압드 알무민은 일곱 해가 걸릴 긴 원정에 나섰다. 산줄기만 따라 북쪽으로 올라가 타자와 기야타의 산에 이르렀다.'), X('wanudinQM', '평지로 가면 열흘 길을 산으로 가니 석 달입니다.'), G('산에는 열매도 있고 땔감도 있어. 평지에는 타슈핀의 기병이 있고.')],
    [3, [come('beeQM', 'spear-1')], X('beeQM', '우리 산 꿀을 그냥 지나가며 먹겠다고? 벌한테는 허락받았나!')],
    [5, [startle('ghomara'), weaken(0.82, 'ghiyataQM', 'beeQM')], Q(null, '타자의 땅과 기야타의 산이 차례로 무릎을 꿇었다.'), G('꿀값 적어 둬. …많이 먹었네. 누가 이렇게 많이 먹었어?'), X('wanudinQM', '지리가 빵에 발라 주니까 다들….')],
  ],
});
