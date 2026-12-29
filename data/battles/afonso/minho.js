import { G, H, MINHO, P, PLAIN, X, YOUNG, come, fight, startle, weaken } from './kit.js';
// 1128~1141년과 1160년대 끝. 어머니와 매부, 갈리시아의 백작들, 황제와 겨룬 북쪽의 싸움
export const sanmamede = fight('어머니의 깃발', 'leones', `
  ff...........ff
  f.............f
  ...............
  .....f...f.....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  f.............f
  ff...........ff`, {
  name: '트라바 백작군', region: 'highland',
  me: [['afonso', 7, 8], ['sueiroAF', 5, 8]],
  foe: [['fernaoAF', 7, 1, 1, 'guard'], ['guardTAF', 9, 2, 1], ['cavalry', 5, 2], ['infantry', 3, 3], ['infantry', 11, 3], ['archer', 7, 3], ['spear', 6, 4]],
  size: [3, 5], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [8, 9]], choose: YOUNG,
  win: 'guardTAF fernaoAF',
  turns: [
    [1, [], P(null, '1128년 6월, 세례 요한의 날. 다른 나라에서 온 이들이 어머니 테레자의 마음을 얻어 포르투갈을 가지려 했다. 아들은 벗들과 이 땅의 귀족들을 모아 기마랑이스 가까운 들에서 맞섰다.'), X('sueiroAF', '저쪽 깃발이 우리 깃발이랑 똑같습니다. 어느 쪽을 쳐야 합니까?'), G('어머니 옆에 선 사람이요. 어머니 말고, 그 옆.')],
    [3, [come('spear-1', 'cavalry-1', 'guardTAF')], X('fernaoAF', '열여덟 살에게 나라를 맡기라고? 투구도 아직 헐렁한데!'), G('투구는 자랄 겁니다. 제가.')],
    [5, [startle('leones'), weaken(0.84, 'fernaoAF', 'guardTAF')], P(null, '그들은 도령의 눈앞에서 달아나다 붙잡혔다. 도령은 나라를 손에 넣었다.')],
  ],
});
export const seia = fight('누이의 남편이 잠근 성', 'leones', `
  m....c...c....m
  m.............m
  ...............
  cccc.ccccc.cccc
  ...............
  ..f.........f..
  ...............
  mf...........fm
  ...............
  ...............
  m.............m`, {
  name: '베르무두군', region: 'highland',
  me: [['afonso', 7, 8], ['egasAF', 5, 8]],
  foe: [['vermudoAF', 7, 1, 1, 'guard'], ['porterAF', 9, 2, 1], ['archer', 3, 2], ['archer', 11, 2], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 6, 2]],
  size: [3, 5], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [8, 9]], choose: YOUNG,
  win: 'porterAF vermudoAF',
  turns: [
    [1, [], P(null, '세이아 성에 있던 베르무두 페레스가 반란을 일으키려 했다. 도령의 누이와 혼인한 사람이었다. 도령은 이 소식을 듣고 기사들과 함께 달려갔다.'), X('egasAF', '누이께는 뭐라고 하시겠습니까?'), G('안부를 전하러 갔는데 문이 잠겨 있었다고 하지요.')],
    [3, [come('spear-1', 'spear-2', 'porterAF')], X('porterAF', '반란은 내일부터라고 들었는데! 문에 기름칠도 안 했단 말이오!')],
    [5, [startle('leones'), weaken(0.84, 'vermudoAF', 'porterAF')], P(null, '도령은 그를 성에서 쫓아냈다. 베르무두는 이 땅을 떠났다.')],
  ],
});
export const cerneja = fight('두 사람이 뛰어든 까닭', 'leones', `
  mm....f.f....mm
  m.............m
  ...............
  ..f.........f..
  ...............
  ....f.....f....
  ...............
  ...............
  .f...........f.
  ...............
  mm...........mm`, {
  region: 'highland',
  me: [['afonso', 7, 8], ['lidadorAF', 5, 8]],
  foe: [['rodrigoAF', 7, 2, 2, 'guard'], ['twoAF', 5, 2, 2], ['cavalry', 9, 2], ['cavalry', 3, 3], ['spear', 6, 4], ['spear', 9, 4], ['archer', 11, 2], ['infantry', 7, 4]],
  size: [4, 6], spots: [[6, 8], [8, 8], [4, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: YOUNG,
  win: 'twoAF rodrigoAF',
  turns: [
    [1, [], H(null, '1137년, 투이와 리미아의 백작 둘이 성을 들고 아폰수에게 넘어왔다. 황제의 편에 남은 로드리고 벨라와 페르난도 페레스 백작이 세르네하에서 길을 막았다.'), X('lidadorAF', '페르난도 백작이라면 그 페르난도입니까? 어머님 옆에 섰던?'), G('옆자리가 바뀌었을 뿐이네. 이번에는 황제 옆이야.')],
    [4, [come('cavalry-1', 'cavalry-2', 'twoAF')], X('twoAF', '백작님! 앞으로 너무 나가셨습니다! 제발 한 번만 뒤를 보십시오!')],
    [6, [startle('leones'), weaken(0.84, 'rodrigoAF', 'twoAF')], H(null, '로드리고 벨라가 붙잡혔다. 그러자 그의 군사 둘이 끌고 가는 이들 한가운데로 뛰어들어 백작을 빼내 함께 달아났다.')],
  ],
});
export const allariz = fight('보병이 던진 창', 'leones', `
  mm...........mm
  m.....c.c.....m
  ...............
  cccc.ccccc.cccc
  ...............
  .....f...f.....
  ...............
  ..f.........f..
  ...............
  ...............
  m.............m`, {
  name: '리미아', region: 'highland',
  me: [['afonso', 7, 8]],
  foe: [['fannesAF', 7, 1, 2, 'guard'], ['javelinAF', 9, 2, 2], ['archer', 3, 2], ['archer', 11, 2], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 5, 2], ['infantry', 7, 4]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: PLAIN,
  names: { infantry: '리미아 투창병' },
  win: 'javelinAF fannesAF',
  turns: [
    [1, [], H(null, '1140년 무렵, 아폰수는 다시 갈리시아로 들어갔다. 알라리스의 성주 페르난두 아네스가 아들과 형제와 벗을 모두 데리고 나왔다. 삼 년 전에도 끝까지 버틴 사람이었다.'), X('fannesAF', '또 오셨소? 지난번에 부순 문도 아직 못 고쳤는데.'), G('그럼 이번에는 두드리지 않아도 되겠군.')],
    [4, [come('infantry-1', 'infantry-2', 'javelinAF')], X('javelinAF', '저 번쩍거리는 사람을 맞히면 됩니까? 이름은 몰라도 되지요?')],
    [6, [startle('leones'), weaken(0.84, 'fannesAF', 'javelinAF')], H(null, '성 몇 곳을 얻었지만 포르투갈의 이름난 기사 여럿이 붙잡혔다. 아폰수도 이름 없는 보병이 던진 창에 맞아, 한동안 갑옷을 입지 못했다.')],
  ],
});
export const valdevez = fight('놀러 온 기사들', 'leones', `
  mm...........mm
  m.............m
  ...............
  f.............f
  ....rrr.rrr....
  ...............
  ...............
  f.............f
  mm...........mm
  m.............m
  mm...........mm`, {
  name: '레온', region: 'highland',
  me: [['afonso', 7, 8], ['egasAF', 5, 7]],
  foe: [['radimiroAF', 7, 2, 2, 'guard'], ['furtadoAF', 9, 2, 2], ['cavalry', 5, 2], ['cavalry', 3, 2], ['cavalry', 11, 2], ['spear', 6, 1], ['spear', 8, 1], ['archer', 7, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [6, 7], [8, 7], [9, 7], [6, 9], [7, 9], [8, 9]], choose: PLAIN,
  names: { cavalry: '레온의 기사' },
  win: 'furtadoAF radimiroAF',
  turns: [
    [1, [], P(null, '황제가 카스티야와 갈리시아의 군대를 모아 발데베스까지 왔다. 왕은 그가 올 길을 먼저 막고 이쪽에 천막을 쳤다. 저쪽은 저쪽에 쳤다.'), H(null, '앞서 가던 라디미로 백작이 먼저 산을 내려왔다가 붙잡혔다.'), G('위쪽 자리를 먼저 잡았으니 물은 저쪽이 길으러 와야 하네.')],
    [3, [come('cavalry-1', 'cavalry-2', 'furtadoAF')], P(null, '저쪽 기사가 놀러 나오면 이쪽 기사가 곧바로 나가 함께 놀았다. 사람들은 이것을 부푸르디움이라 불렀다. 창을 들고 말을 달려 서로 떨어뜨리는 놀이였다.'), X('furtadoAF', '한 판만 하고 오겠습니다, 형님! 점심은 남겨 두십시오!')],
    [6, [startle('leones'), weaken(0.84, 'radimiroAF', 'furtadoAF')], P(null, '왕의 기사들은 황제의 형제 페르난도 푸르타도와 폰세 데 카브레라 백작, 베르무두 페레스까지 붙잡았다. 황제는 모든 일이 포르투갈 왕에게 잘 풀리는 것을 보았다.'), X('egasAF', '전하, 포로 자리가 모자랍니다. 매부님도 또 오셨습니다.')],
  ],
});
export const tui = fight('나는 교회를 범하였다', 'leones', `
  c....c...c....c
  ...............
  ..c.........c..
  cccc.ccccc.cccc
  ...............
  ...............
  dddd..ddd..dddd
  ...............
  ...............
  .f...........f.
  ...............`, {
  name: '투이', region: 'highland',
  me: [['afonso', 7, 9]],
  foe: [['tuiAF', 7, 1, 2, 'guard'], ['bellAF', 9, 2, 2], ['archer', 3, 1], ['archer', 11, 1], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 6, 2], ['cavalry', 7, 5], ['infantry', 8, 1]],
  size: [5, 7], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 8], [8, 8], [6, 10], [8, 10]], choose: MINHO,
  win: 'bellAF tuiAF',
  turns: [
    [1, [], H(null, '왕은 사위인 레온 왕 페르난도의 땅으로 군대를 이끌고 갔다. 갈리시아 귀족 몇은 이미 선물을 받고 길을 비켜 두었다. 미뉴강을 건너 투이를 쳤다. 지키던 이들은 성당으로 들어가 버텼다.'), X('tuiAF', '여기는 성당입니다! 전하께서 서른 해 전에 여기 투이에서 화해를 맹세하셨잖습니까!'), G('…그때는 젊었소.')],
    [4, [come('spear-1', 'spear-2', 'cavalry-1')], X('bellAF', '종을 칠까요, 활을 쏠까요? 줄이 둘 다 내 손에 있어서 헷갈립니다!')],
    [6, [startle('leones'), weaken(0.84, 'tuiAF', 'bellAF')], H(null, '1169년 왕은 투이 성당에 땅을 주면서 문서에 이렇게 적었다. “내가 에워싸고 범한 투이 교회를 위하여.”')],
  ],
});
