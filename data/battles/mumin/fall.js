import { A, EAST, G, H, Q, SEA, WEST, X, come, fight, startle, weaken } from './kit.js';
// 1145~1160년. 강을 막은 도시와 북소리의 매복, 바닷가 부족의 반격, 동쪽으로 간 두 번의 원정
export const fas = fight('막아 둔 강', 'murabit', `
  ccccc.....ccccc
  c....d...r....c
  c....ddrrr....c
  c.............c
  cccc.ccccc.cccc
  ...............
  .f...rrr.....f.
  ....rr.rr......
  ...............
  .f...........f.
  mm...........mm`, {
  name: '페스',
  me: [['mumin', 7, 8], ['ismailQM', 5, 8]],
  foe: [['sahrawiQM', 7, 3, 2, 'guard'], ['dyerQM', 5, 5, 1], ['infantry', 9, 5], ['spear', 3, 5], ['spear', 11, 5], ['cavalry', 12, 3], ['archer', 3, 3], ['archer', 11, 3]],
  size: [5, 7], spots: [[3, 8], [4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: WEST,
  win: 'sahrawiQM dyerQM',
  turns: [
    [1, [], A(null, '페스의 포위는 아홉 달을 끌었다. 압드 알무민은 도시를 지나는 강을 나무와 흙으로 막았다. 물은 배가 다닐 만한 호수가 되었다.'), X('ismailQM', '둑이 울고 있습니다. 더는 못 버팁니다.'), G('아래에 사람이 산다. …알고 있다. 둑을 터라.')],
    [3, [come('dyerQM', 'infantry-1')], X('dyerQM', '물이 온다! 염색 통부터 올려! 빨강이 파랑하고 섞인다!')],
    [5, [startle('murabit'), weaken(0.82, 'sahrawiQM', 'dyerQM')], Q(null, '한꺼번에 쏟아진 물이 성벽을 무너뜨리고 이천 채가 넘는 집을 쓸어 갔다고 이븐 아비 자르는 전한다. 수많은 사람이 물에 빠져 죽었다.'), X('ismailQM', '치료사 티트리트가 물로 내려갔습니다. 싸울 사람은 싸우고, 자기는 사람을 건지겠답니다.'), G('…같이 가서 건져라. 어느 편이냐고 묻지 말고.')],
  ],
});
export const miknasa = fight('올리브밭 너머', 'murabit', `
  .c....c.c....c.
  ...............
  cccc.ccccc.cccc
  ...............
  .ff..f...f..ff.
  ...............
  .ff..f...f..ff.
  ...............
  ...............
  .f...........f.
  ...............`, {
  name: '메크네스',
  me: [['mumin', 7, 8], ['yaghmurQM', 5, 8]],
  foe: [['miknasQM', 7, 1, 2, 'guard'], ['oliveQM', 5, 3, 1], ['spear', 9, 3], ['infantry', 3, 3], ['infantry', 11, 3], ['cavalry', 13, 3], ['archer', 4, 1], ['archer', 10, 1]],
  size: [5, 7], spots: [[3, 8], [4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: WEST,
  win: { hold: 7 },
  turns: [
    [1, [], H(null, '페스를 에워싼 채 압드 알무민은 메크네스로 옮겨 갔다. 올리브밭에 둘러싸인 작은 도시가 좀처럼 문을 열지 않았다.'), X('yaghmurQM', '전하, 페스에서 소식이 올 때까지만 버티면 됩니다.'), G('올리브는 따지 마라. 남의 밭이다. …떨어진 건 괜찮고.')],
    [3, [come('oliveQM', 'infantry-1')], X('oliveQM', '떨어진 것도 내 거다! 우리 할머니가 심은 나무다!')],
    [5, [come('cavalry-1', 'spear-1')], H(null, '페스의 문이 밤사이 안에서 열렸다는 소식이 왔다. 압드 알무민은 이 포위를 야흐야 이븐 야그무르에게 맡기고 떠났다.'), G('페스가 열렸다고? 야흐야, 여기는 자네가 맡아. 올리브 값 치르는 것도.')],
  ],
});
export const sala = fight('빵 한 장의 나루', 'murabit', `
  ssc...c.c...css
  ss...........ss
  sscccc.c.ccccss
  ss...........ss
  s.............s
  ...............
  rrrrNrrrrrNrrrr
  ...............
  ...............
  .f...........f.
  f.............f`, {
  name: '살레',
  me: [['mumin', 7, 8], ['wahidQM', 5, 8]],
  foe: [['salaQM', 7, 1, 2, 'guard'], ['ferryQM', 6, 4, 1], ['infantry', 9, 4], ['spear', 4, 4], ['infantry', 11, 4], ['cavalry', 12, 4], ['archer', 5, 1], ['archer', 9, 1]],
  size: [5, 7], spots: [[3, 8], [4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: WEST,
  names: { infantry: '살레 시민', spear: '나루의 뱃사람' },
  win: 'salaQM ferryQM',
  turns: [
    [1, [], H(null, '마라케시로 가는 길에 압드 알무민은 바닷가의 살레에 이르러 가벼운 싸움을 벌였다.'), X('wahidQM', '병사들이 묻습니다. 여기서 전하께서 헤엄치셨다는데 정말입니까?'), G('어깨가 기억해. 비 오는 날마다. …오늘은 다 같이 배를 타세.')],
    [3, [come('ferryQM', 'infantry-1')], X('ferryQM', '뱃삯은 한 사람에 빵 한 장! 삼십 년째 안 올렸다! 군대는 단체라도 안 깎아 준다!')],
    [5, [startle('murabit'), weaken(0.82, 'salaQM', 'ferryQM')], H(null, '싸움은 짧았다. 압드 알무민은 도시로 들어가 이븐 알아샤라의 집에 머물렀다.'), G('뱃삯 밀린 거 있어. 한 사람 몫. 적어 뒀으니까 받아.'), X('ferryQM', '…설마 그때 그 헤엄치던 놈이냐?')],
  ],
});
export const marrakush = fight('북이 울릴 때까지', 'murabit', `
  .c...c...c...c.
  ...............
  cccc.ccccc.cccc
  ...............
  ....f.....f....
  ...............
  ff...........ff
  f.............f
  ...............
  ....f.....f....
  ...............`, {
  region: 'arid', name: '마라케시',
  me: [['mumin', 7, 9], ['wasQM', 6, 9]],
  foe: [['sirQM', 7, 3, 2], ['frankQM', 7, 1, 1, 'guard'], ['cavalry', 9, 4], ['cavalry', 5, 4], ['infantry', 10, 5], ['spear', 4, 5], ['archer', 4, 1], ['archer', 10, 1]],
  size: [5, 7], spots: [[5, 9], [8, 9], [9, 9], [5, 10], [6, 10], [7, 10], [8, 10], [1, 8], [13, 8]], choose: WEST,
  win: 'sirQM frankQM',
  turns: [
    [1, [], A(null, '압드 알무민은 마라케시 앞 언덕에 집과 높은 탑을 짓고 열한 달을 에워쌌다. 이날은 숲에 군대를 숨기고 일부러 물러나게 했다.'), X('wasQM', '전하, 지금 칠까요? 지금? …지금은요?'), G('아직. 욕심이 다 나올 때까지 기다려. 북은 한 번밖에 못 친다.')],
    [3, [come('sirQM', 'cavalry-1', 'cavalry-2', 'infantry-1')], X('sirQM', '산 놈들이 달아난다! 저 진영에 쌓인 밀가루가 전부 우리 거다!')],
    [5, [startle('murabit'), weaken(0.8, 'sirQM', 'frankQM')], A(null, '북이 울리자 숨어 있던 군대가 옆에서 나왔다. 달아나던 사람들이 문에 몰려 서로 밟혀 죽었다. 얼마 뒤 굶주림에 지친 유럽인 용병들이 아그마트 문을 열었다.'), X('wasQM', '쳤습니다! 제가 쳤어요! …그런데 왜 아무도 기뻐 보이지 않지요.')],
  ],
});
export const barghawata = fight('바닷가의 반격', 'barghawata', `
  ssss.......ssss
  ss...........ss
  s...f.....f...s
  ...............
  ....m.....m....
  ...............
  .f...........f.
  ...............
  ...............
  .f...........f.
  f.............f`, {
  me: [['mumin', 7, 8], ['barrazQM', 5, 8]],
  foe: [['sahrawiQM', 7, 1, 2], ['berghaQM', 4, 3, 1], ['cavalry', 11, 3], ['cavalry', 2, 3], ['cavalry', 9, 2], ['spear', 6, 3], ['infantry', 8, 4], ['archer', 5, 1], ['archer', 9, 1]],
  size: [5, 7], spots: [[3, 8], [4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: EAST,
  win: 'sahrawiQM berghaQM',
  turns: [
    [1, [], Q(null, '1148년, 바닷가의 바르가와타 부족이 다시 일어났다. 페스에서 빠져나간 앗사흐라위가 그들을 도와 압드 알무민을 크게 물리쳤다. 압드 알무민은 흩어진 군대를 다시 모았다.'), X('barrazQM', '전하께서 지시는 건 처음 봅니다.'), G('나는 본 적 많아. 정원에서, 세우타에서, 뱃사공한테도. 다시 선다!')],
    [3, [come('sahrawiQM', 'cavalry-1', 'cavalry-2')], X('sahrawiQM', '페스에서는 물이 이겼지. 여기는 막을 강이 없다!')],
    [5, [startle('barghawata'), weaken(0.82, 'sahrawiQM', 'berghaQM')], Q(null, '압드 알무민은 곧 되받아쳐 이겼다. 앗사흐라위는 달아났다가 용서를 청했고, 받아들여졌다.'), G('야흐야, 이제 그만 뛰어다니자. 자네도 말도 늙겠다.')],
  ],
});
export const alu = fight('새벽의 움 알알루', 'sanhaja', `
  mmm..f...f..mmm
  mm...........mm
  m.............m
  ....f.....f....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  .f...........f.
  mm...........mm`, {
  name: '부지의 산하자',
  me: [['mumin', 7, 8], ['anmarQM', 5, 8]],
  foe: [['maymunQM', 7, 1, 2, 'guard'], ['hunterQM', 4, 2, 1], ['cavalry', 10, 2], ['cavalry', 2, 3], ['infantry', 6, 3], ['infantry', 9, 3], ['spear', 8, 2], ['archer', 5, 1], ['archer', 10, 1]],
  size: [5, 7], spots: [[3, 8], [4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: EAST,
  win: 'maymunQM hunterQM',
  turns: [
    [1, [], H(null, '1152년, 압드 알무민은 바다를 건너는 척하다가 갑자기 동쪽으로 달렸다. 알제를 지나 움 알알루에서 부지의 군대와 만났다.'), X('anmarQM', '저쪽 깃발이 아직도 다 안 펴졌습니다.'), G('우리가 이렇게 빨리 올 줄 몰랐겠지. 깃발 펴는 동안 가자.')],
    [3, [come('hunterQM', 'cavalry-1')], X('hunterQM', '전하는 어디 계시냐고? 사냥 가셨다! 늘 그렇지 뭐!')],
    [5, [startle('sanhaja'), weaken(0.82, 'maymunQM', 'hunterQM')], H(null, '산하자 군대가 무너졌고 다음 날 부지가 열렸다. 야흐야 왕은 늘 준비해 두던 배 두 척에 보물을 싣고 떠났다.'), G('부지다…. 저 문 옆에 작은 가게가 하나 있었는데.')],
  ],
});
export const tunis = fight('성벽 앞의 큰 바람', 'tunis', `
  sss.c.....c.sss
  sss.........sss
  scccc.ccc.ccccs
  s.............s
  ...............
  ..f.........f..
  ...............
  ....f.....f....
  ...............
  .f...........f.
  ...............`, {
  me: [['mumin', 7, 8], ['hasanQM', 5, 8]],
  foe: [['khurasanQM', 7, 1, 2, 'guard'], ['souqQM', 5, 3, 1], ['infantry', 9, 3], ['spear', 3, 4], ['spear', 11, 4], ['cavalry', 13, 4], ['archer', 5, 1], ['archer', 9, 1]],
  size: [5, 7], spots: [[3, 8], [4, 8], [6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: SEA,
  names: { infantry: '튀니스 시민', spear: '시장의 창병' },
  win: 'khurasanQM souqQM',
  turns: [
    [1, [], A(null, '1159년 7월, 육지의 군대와 배 일흔 척이 튀니스에 함께 닿았다. 문을 열라는 말을 거절당하자 이튿날 공격이 시작되었다.'), X('hasanQM', '길목마다 문이 달려 있습니다. 어느 문부터 두드려야 합니까?'), G('시장부터 살펴라. 아직 집에 돌아가지 못한 사람이 많다.')],
    [3, [come('souqQM', 'infantry-1')], X('souqQM', '향료 가게부터 지켜라! 후추가 바람에 날리면 양쪽 다 운다!')],
    [5, [startle('tunis'), weaken(0.82, 'khurasanQM', 'souqQM')], A(null, '도시가 떨어지려는 순간 큰 바람이 불어 군대가 물러났다. 그날 밤 도시의 어른 열일곱 사람이 찾아와 살려 달라고 청했다.'), G('바람이 말려 줬구나. 문 앞에 보초를 세워라. 우리 병사가 못 들어가게.')],
  ],
});
export const mahdia = fight('바다로 뻗은 손', 'normans', `
  sssss.....sssss
  sssss.....sssss
  ssss.......ssss
  sssccc.c.cccsss
  sss.........sss
  ss...........ss
  s..f.......f..s
  s.............s
  ...............
  .f...........f.
  f.............f`, {
  me: [['mumin', 7, 8], ['hasanQM', 5, 8], ['abdullahQM', 9, 8]],
  foe: [['princeQM', 7, 1, 2, 'guard'], ['raidQM', 6, 4, 1], ['cavalry', 9, 5], ['cavalry', 3, 5], ['infantry', 8, 4], ['spear', 5, 5], ['archer', 6, 2], ['archer', 9, 2], ['fleetQM', 4, 2, 1, 'guard']],
  size: [5, 7], spots: [[3, 8], [4, 8], [6, 8], [8, 8], [10, 8], [6, 9], [7, 9], [8, 9]], choose: SEA,
  names: { cavalry: '노르만 기사', infantry: '노르만 보병' },
  win: 'princeQM raidQM',
  turns: [
    [1, [], A(null, '마흐디야는 손목처럼 가는 땅 끝에 손바닥처럼 놓인 도시였다. 안에는 여러 왕의 아들과 이름난 기사들이 있었다. 압드 알무민은 땅을 가로질러 벽을 쌓게 했다.'), X('hasanQM', '저기 제 방 창문이 보입니다. …등불을 끄고 나왔던가요.'), G('가서 확인하자. 서두르지는 말고. 밀도 보리도 산처럼 있으니까.')],
    [3, [come('raidQM', 'cavalry-1')], X('raidQM', '치고 빠진다! 점심은 안에서, 저녁은 저 천막에서 먹자!')],
    [5, [startle('normans'), weaken(0.82, 'princeQM', 'raidQM')], A(null, '시칠리아의 배 백오십 척이 나타나 바다 싸움이 벌어졌다. 압드 알무민은 바닷가에 엎드려 울며 기도했다. 적선 일곱 척이 잡히고 나머지는 돌아갔다. 성은 그 뒤로도 여섯 달을 버텼다.'), G('…다 끝났나? 내 이마에 모래 붙었지. 웃지 마. 배 이야기부터 해 봐.')],
  ],
});
