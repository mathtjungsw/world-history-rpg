import { A, G, X, Y, come, fight, startle, weaken } from './kit.js';

// 1362년 무렵부터 1366년까지. 떠돌이 시절의 싸움. 앞의 세 싸움은 책마다 해가 조금씩 다르다.

// 히바 근처의 사막. 예순 명과 천 명
export const sixtyRiders = fight('사막의 예순 명', 'iran', `
  ..............
  ...mm.....f...
  ..mm..........
  ..............
  ..............
  ..............
  .m........f...
  ..mm..........
  .....f........
  ..............`, {
  theme: 'sand', name: '테켈', names: { cavalry: '히바 기병', horsearcher: '히바 기마 궁수', infantry: '히바 병사' },
  me: [['timur', 2, 4], ['husaynM', 3, 6]],
  foe: [['tekelT', 10, 4, 4], ['cavalry', 7, 3, 0, 'advance'], ['cavalry', 7, 5, 0, 'advance'], ['horsearcher', 8, 2, 0, 'advance'], ['horsearcher', 8, 7, 0, 'advance'], ['cavalry', 9, 3], ['cavalry', 9, 5], ['infantry', 11, 4]],
  size: [5, 6], spots: [[2, 5], [3, 4], [1, 4], [2, 3], [1, 5]], choose: 'tollun ilchiB aljaiT akbughaT jakuB',
  win: 'tekelT', bonus: 11,
  turns: [
    [1, [], Y(null, '1362년 무렵. 나라를 잃고 떠돌던 티무르와 후사인의 일행은 예순 명이었다. 히바를 다스리는 테켈이 천 명을 이끌고 따라붙었다.'), G('husaynM')('처남 매부가 나란히 죽게 생겼군! 테켈 하나만 쓰러뜨리면 나머지는 흩어질 걸세. 저 자를 노리세.')],
    [3, [come('cavalry-3', 'cavalry-4')], Y(null, '엘치 바하두르는 말을 잃고도 서서 활을 쏘았다. 티무르가 달려가 그의 활을 꺾어 버렸다. 그렇게 두면 죽을 때까지 물러서지 않을 사람이었기 때문이다.')],
    [5, [weaken(0.86, 'tekelT'), startle('iran')], Y(null, '티무르의 화살이 테켈의 얼굴에 맞았다. 그가 말에서 떨어지자 창이 뒤따랐다.')],
    [8, [], Y(null, '저쪽은 쉰 명, 이쪽은 일곱 명이 남았다. 후사인의 말이 쓰러지자 그의 아내 딜샤드가 자기 말을 내주었다.')],
  ],
});

// 1362~1363년 무렵. 평생의 상처
export const sistanArrow = fight('시스탄의 화살', 'iran', `
  mm....f....mmm
  m...........mm
  ....f....f....
  .......m......
  ......mm...f..
  ..f...........
  .......f......
  ...........f..
  m..f.......mmm
  mm.......mmmmm`, {
  theme: 'sand', name: '시스탄', names: { infantry: '시스탄 보병', horsearcher: '시스탄 기마 궁수', archer: '시스탄 활잡이', cavalry: '시스탄 기병' },
  me: [['timur', 2, 4], ['husaynM', 2, 6]],
  foe: [['sistanA', 10, 4, 4], ['archer', 6, 2, 0, 'guard'], ['archer', 5, 7, 0, 'guard'], ['infantry', 7, 2], ['infantry', 8, 6], ['cavalry', 9, 3], ['cavalry', 9, 5], ['archer', 11, 3, 0, 'guard'], ['archer', 11, 6, 0, 'guard']],
  size: [5, 7], spots: [[1, 4], [2, 3], [2, 5], [1, 6], [3, 5], [1, 5]], choose: 'tollun ilchiB aljaiT akbughaT jakuB muayyadA',
  win: 'sistanA', bonus: 12,
  turns: [
    [1, [], Y(null, '시스탄의 왕이 반란을 눌러 달라고 불렀다. 성 몇 개를 되찾아 주자 왕의 마음이 바뀌었다. 돌아가는 길목에 시스탄 사람들이 숨어 있었다.'), G('husaynM')('도와준 값이 이건가. 길 양쪽 숲에 활잡이가 있네. 하나씩 걷어내며 나아가세.')],
    [3, [come('infantry-1', 'infantry-2')], Y(null, '화살이 티무르의 손에 깊이 박혔다. 그 손은 끝내 다 낫지 않았다.')],
    [5, [come('cavalry-1', 'cavalry-2')], A(null, '나를 끌고 간 자의 이야기를 달리 전하겠다. 그는 양을 훔치다가 양치기의 화살 두 대에 어깨와 다리를 다쳤다. 그때부터 사람들은 그를 절름발이라 불렀다.')],
    [7, [weaken(0.86, 'sistanA'), startle('iran')], X('timur', '손은 굳어도 고삐는 쥘 수 있다. 다리는 절어도 말은 절지 않는다!')],
  ],
});

// 1363~1364년 무렵. 돌다리를 사이에 두고
export const stoneBridge = fight('돌다리의 불빛', 'steppe', `
  mm....rr....mm
  m.....r......m
  ......r...f...
  ..f...rr......
  .......r......
  ..............
  .......r...f..
  ...f...rr.....
  ........r....m
  m.......r...mm`, {
  name: '모굴',
  me: [['timur', 3, 5], ['muayyadA', 5, 4]],
  foe: [['bikichekM', 11, 5, 4], ['cavalry', 8, 4, 0, 'advance'], ['cavalry', 8, 6, 0, 'advance'], ['horsearcher', 9, 5, 0, 'advance'], ['horsearcher', 9, 3], ['horsearcher', 9, 7], ['cavalry', 10, 4], ['cavalry', 10, 6], ['cavalry', 12, 4]],
  size: [6, 7], spots: [[4, 5], [4, 4], [4, 6], [3, 4], [3, 6]], choose: 'tollun ilchiB jakuB akbughaT aljaiT sayfuddinT',
  win: 'bikichekM', bonus: 12,
  turns: [
    [1, [], Y(null, '돌다리에서 모굴의 이만 명을 이천 명으로 막아야 했다. 아침 아홉 시에 시작한 싸움이 밤까지 이어졌다.'), G('muayyadA')('오백 명은 다리를 지키겠습니다. 다리는 좁으니 저들이 아무리 많아도 몇 명씩밖에 못 건넙니다.')],
    [4, [come('horsearcher-2', 'horsearcher-3')], Y(null, '그날 밤 티무르는 나머지 군사를 이끌고 강을 헤엄쳐 건너 산에 올랐다.')],
    [6, [weaken(0.86, 'bikichekM', 'cavalry-3', 'cavalry-4', 'cavalry-5'), startle('steppe')], Y(null, '이튿날 밤, 언덕마다 불을 피웠다. 헤아릴 수 없는 대군이 온 줄 안 모굴군은 갑자기 두려움에 사로잡혔다.')],
    [9, [weaken(0.86, 'bikichekM')], X('bikichekM', '불이 별보다 많다! 저 많은 놈들이 다 어디에 있었단 말이냐?')],
  ],
});

// 1365년 라마단. 진창 싸움
export const mireBattle = fight('진창 싸움', 'steppe', `
  ......rr......
  ..f....r......
  ..............
  ......r.......
  ...r......r...
  ......r.......
  ..........f...
  ...r..........
  .......rr.....
  f......r......`, {
  theme: 'fog', name: '모굴',
  me: [['timur', 2, 6], ['jakuB', 4, 6]],
  foe: [['ilyasKhoja', 11, 4, 5, 'guard'], ['bikichekM', 8, 3, 2], ['cavalry', 7, 2, 0, 'advance'], ['cavalry', 7, 6, 0, 'advance'], ['horsearcher', 8, 5], ['horsearcher', 9, 7], ['cavalry', 9, 2], ['cavalry', 10, 3, 0, 'guard'], ['cavalry', 10, 5, 0, 'guard'], ['horsearcher', 12, 5]],
  size: [6, 7], spots: [[3, 5], [3, 6], [2, 5], [4, 5], [1, 6]], choose: 'tollun ilchiB akbughaT muayyadA sayfuddinT aljaiT',
  win: 'bikichekM', bonus: 13,
  turns: [
    [1, [], Y(null, '1365년. 모굴 사람들이 비를 부르는 돌을 써서 폭풍을 불렀다고 한다. 말이 배까지 진창에 빠졌고, 옷은 젖어 걸음을 옮길 수 없었다.'), G('jakuB')('오른쪽의 후사인 쪽이 밀리고 있습니다. 저희라도 앞을 뚫어야 합니다. 적장 하나만 꺾고 물러날 틈을 만듭시다.')],
    [3, [weaken(0.88, 'cavalry-1', 'cavalry-2')], Y(null, '티무르가 적의 앞줄을 깨고 후사인에게 사람을 보냈다. “지금 함께 나아가면 끝낼 수 있소!” 후사인은 전령을 때려서 쓰러뜨렸다.')],
    [5, [come('horsearcher-1', 'horsearcher-2', 'cavalry-3')], Y(null, '두 번째로 보낸 사람은 후사인의 친척이었다. 이번에도 욕설만 돌아왔다. “내가 달아났단 말이냐? 이기면 너희를 가만두지 않겠다.”')],
    [8, [weaken(0.84, 'bikichekM')], X('timur', '이길 싸움을 우리 손으로 지는구나. 오늘 일은 잊지 않겠다.')],
  ],
});

// 1366년. 이백사십삼 명이 만 이천 명의 성을 빼앗는다.
export const karshiNight = fight('카르시의 밤', 'steppe', `
  ..f...rccccccc
  ......rc.....c
  ...f..rc.....c
  ......r......c
  ..............
  ......r......c
  ...f..rc.....c
  ......rc.....c
  ..f...rccccccc
  ......r.......`, {
  theme: 'night', name: '후사인 편', names: { infantry: '잠에서 깬 병사', spear: '문지기', archer: '벽 위의 파수꾼', cavalry: '무사의 기병' },
  me: [['timur', 3, 4], ['mubashirB', 5, 4]],
  foe: [['musaK', 11, 4, 4, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 9, 3], ['infantry', 9, 5], ['infantry', 8, 6], ['cavalry', 11, 2], ['cavalry', 11, 6], ['malikBa', 12, 5, 2]],
  size: [6, 8], spots: [[4, 4], [4, 3], [4, 5], [3, 3], [3, 5], [2, 4]], choose: 'tollun jakuB sayfuddinT akbughaT muayyadA aqtimurB shaykhAliB sarayMulk',
  win: 'musaK malikBa', bonus: 13,
  turns: [
    [1, [], Y(null, '1366년. 헤라트로 달아난다는 소문을 낸 티무르가 이백사십삼 명을 데리고 되돌아왔다. 그는 두 사람만 데리고 해자의 물길을 건너 벽을 더듬었다.'), G('mubashirB')('물이 무릎까지 찼지만 건널 만했습니다. 사다리를 걸 자리도 찾았습니다. 문지기부터 조용히 눕히십시오.')],
    [3, [startle('steppe')], Y(null, '문이 열리자 나팔을 불었다. 자다 깬 사람들은 땅이 흔들리는 줄 알았다.')],
    [6, [come('malikBa', 'cavalry-1', 'cavalry-2')], Y(null, '날이 밝자 무사의 칠천 명과 말릭의 오천 명이 성을 에워쌌다. 티무르는 성문마다 장수를 나누어 세우고, 몇십 명씩 문을 열고 나가 치게 했다.')],
    [9, [weaken(0.84, 'musaK', 'malikBa'), startle('steppe')], Y(null, '무사가 달아났다. 티무르는 그의 아내 아르주 말릭을 쫓다가 그만두었다. 그때 배 속에 있던 딸이 뒷날 티무르의 아내 투만 아가가 되었다.')],
  ],
});
