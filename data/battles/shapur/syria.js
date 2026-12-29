import { A, D, G, K, N, X, come, fight, startle, weaken } from './kit.js';

// 로마와의 두 번째 전쟁(252~256년). 비문은 빼앗은 도시 서른일곱 곳을 하나씩 적는다.
// 안티오크가 무너진 해는 253년으로 보는 학자가 많지만 256년이나 260년으로 보기도 하고, 두 번 무너졌다고도 한다.

// 253년(또는 252년). 비문에 로마군의 수가 처음 나온다.
export const barbalissos = fight('바르발리소스의 육만 명', 'rome', `
  ...f......rrrr
  ...........rrr
  .....f......rr
  ............rr
  .............r
  .............r
  ............rr
  .....f......rr
  ...........rrr
  ...f......rrrr`, {
  theme: 'sand',
  me: [['shapur', 1, 4], ['hormizdArdashir', 2, 5]],
  foe: [['syriaLegate', 12, 4, 4, 'hold'], ['eagleBearer', 9, 5, 3], ['infantry', 8, 3], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 2], ['spear', 9, 7], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['cavalry', 10, 1], ['cavalry', 10, 8], ['spear', 11, 5, 0, 'guard']],
  size: [6, 8], spots: [[1, 5], [2, 4], [2, 3], [1, 3], [2, 6], [1, 6], [3, 4]], choose: 'perozAspbed surenSasan papakHazaruft elephantMaster andiganNarseh karenPeroz kartir courtPhysician vahunam hamazasp',
  win: 'syriaLegate',
  turns: [
    [1, [], K(null, '황제는 다시 거짓말을 하고 아르메니아에 잘못을 저질렀다. 우리는 로마 사람의 땅을 치러 갔다.'), G('저들은 강을 등지고 서 있다. 물러설 곳이 없는 군대는 무섭지만, 한 번 밀리면 끝까지 밀린다. 가운데를 눌러라.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('hormizdArdashir', '아버지, 왼쪽은 제가 맡겠습니다. 아르메니아에서 온 말들이 싸우고 싶어 안달입니다.')],
    [6, [], X('syriaLegate', '독수리 깃발을 강가에 세워라. 깃발이 선 곳에서 한 걸음도 물러서지 마라!')],
    [8, [startle('rome'), weaken(0.84, 'syriaLegate', 'eagleBearer')], X(null, '부대의 대열 끝이 강둑에 닿았다. 깃발을 받치는 병사가 손을 바꿔 쥐었다.')],
  ],
});

// 안티오크. 암미아누스는 사람들이 극장에 앉아 있을 때 적이 들이닥쳤다고 전한다. 성안의 싸움은 각색이다.
export const antiochStreets = fight('안티오크의 큰길', 'rome', `
  mmmm..cc..mmm
  mmf...cc...mm
  mf....c.....c
  f.....c.....c
  .............
  .............
  .....rc.....c
  ....rrc.....c
  ...rr.cc...cc
  rrrr..ccccccc`, {
  me: [['shapur', 2, 4], ['hormizdArdashir', 3, 5]],
  foe: [['antiochGuard', 11, 4, 4, 'hold'], ['theatreWatch', 8, 3, 3], ['spear', 6, 4], ['spear', 6, 5], ['infantry', 7, 4], ['infantry', 9, 6], ['archer', 7, 1, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['cavalry', 10, 3], ['archer', 10, 6, 0, 'guard'], ['infantry', 9, 5]],
  size: [6, 8], spots: [[2, 5], [2, 3], [3, 4], [1, 4], [1, 5], [3, 3], [2, 6]], choose: 'perozAspbed papakHazaruft elephantMaster surenSasan andiganNarseh karenPeroz kartir courtPhysician hormizdScribe vahunam',
  win: 'antiochGuard',
  turns: [
    [1, [], A(null, '깊은 고요 속에서 배우와 그 아내가 극장에서 흉내 놀이를 보이고 있었고, 사람들은 넋을 잃고 바라보았다.'), G('산 위로 돌아온 길이라 저들은 아직 우리를 모른다. 문이 닫히기 전에 큰길을 차지해라.')],
    [3, [come('infantry-1', 'cavalry-1')], X('theatreWatch', '극장 쪽이 왜 저리 시끄러운가? …산 위를 봐라! 페르시아 군사다!')],
    [6, [], X('antiochGuard', '시민들을 강 쪽 문으로 내보내라. 우리는 여기서 시간을 번다!')],
    [8, [startle('rome'), weaken(0.85, 'antiochGuard')], X(null, '극장을 빠져나가는 사람들과 달려오는 병사들이 뒤엉켰다.')],
  ],
});

// 에메사. 비문의 도시 목록에 에메사는 없다. 6세기의 말랄라스는 사제가 농부와 투석꾼을 이끌고 막았다고 전한다.
export const emesaSlingers = fight('에메사의 사제', 'palmyra', `
  ff....f...cc.
  f.........c..
  .....f....c..
  .............
  .............
  .............
  .............
  .....f....c..
  f.........c..
  ff....f...cc.`, {
  them: '에메사',
  theme: 'sand',
  me: [['shapur', 3, 4], ['surenSasan', 2, 5]],
  foe: [['sampsigeramus', 10, 4, 3], ['emesaSlinger', 9, 3, 3], ['archer', 9, 2], ['archer', 9, 7], ['archer', 10, 6], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 5], ['horsearcher', 11, 3], ['infantry', 11, 5], ['spear', 12, 4]],
  names: { archer: '에메사 투석꾼', infantry: '에메사 농부', spear: '에메사 창병', horsearcher: '사막의 낙타꾼' },
  size: [6, 8], spots: [[2, 4], [3, 5], [2, 3], [3, 3], [2, 6], [3, 6], [1, 4]], choose: 'perozAspbed papakHazaruft elephantMaster andiganNarseh karenPeroz kartir courtPhysician hormizdScribe vahunam bahramGilan',
  win: { hold: 8 },
  turns: [
    [1, [], X(null, '에메사에 이른 사산군 앞에 사제와 투석꾼이 나섰다. 말랄라스의 서술을 바탕으로 꾸민 장면이다.'), G('전리품을 실은 수레가 뒤에 길게 늘어섰다. 저들을 쫓지 말고, 수레가 빠져나갈 때까지만 막아라.')],
    [3, [come('horsearcher-1', 'infantry-3')], X('sampsigeramus', '왕이여, 이 도시의 신은 검은 돌이오. 돌은 겁을 모르고, 우리도 그렇소.')],
    [6, [weaken(0.9, 'sampsigeramus', 'emesaSlinger')], X('emesaSlinger', '투구를 보지 말고 말의 이마를 봐라. 돌 하나에 하나씩이다!')],
  ],
});

// 256년쯤. 이 포위전을 적은 글은 하나도 남지 않았고, 발굴된 땅굴과 흙둑, 무기로만 안다. 왕이 직접 왔는지는 알 수 없다.
export const duraMines = fight('두라, 땅 밑의 싸움', 'rome', `
  .......cccccc
  ....f..c....c
  .......c....c
  .......c....c
  .......m....c
  ............c
  .......c....c
  .......c....c
  ....f..c....c
  .......cccccc`, {
  theme: 'sand',
  me: [['shapur', 2, 4], ['sapperMaster', 4, 5]],
  foe: [['duraCommander', 11, 5, 4, 'hold'], ['counterMiner', 8, 5, 3], ['infantry', 7, 5], ['infantry', 8, 4], ['spear', 8, 6], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['archer', 7, 1, 0, 'guard'], ['archer', 7, 8, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['infantry', 10, 3], ['infantry', 10, 7]],
  size: [6, 8], spots: [[2, 5], [3, 5], [3, 4], [2, 3], [3, 6], [2, 6], [1, 4]], choose: 'papakHazaruft elephantMaster andiganNarseh perozAspbed karenPeroz kartir courtPhysician hormizdScribe vahunam surenSasan',
  win: 'duraCommander',
  turns: [
    [1, [], D(null, '페르시아군은 사막 쪽 성벽 앞에 자리를 잡고, 탑 밑으로 땅굴을 팠다. 로마군은 벽 안쪽에 흙을 쌓아 벽을 두껍게 했다.'), G('벽을 넘으려 하지 마라. 탑 하나가 가라앉으면 길이 열린다. 땅굴 어귀를 지키며 때를 기다려라.')],
    [3, [come('infantry-1')], X('counterMiner', '땅 밑에서 곡괭이 소리가 난다. 우리도 판다. 놈들의 굴로 뚫고 들어가라!')],
    [6, [], D(null, '열아홉째 탑 아래의 좁은 굴에서 로마 군사 스무 명 남짓과 페르시아 군사 한 명의 뼈가 나왔다. 둘레에 유황과 역청이 남아 있었다.')],
    [8, [startle('rome'), weaken(0.84, 'duraCommander', 'counterMiner')], X('sapperMaster', '버팀목에 불을 붙였습니다. 왕이시여, 탑이 주저앉습니다!')],
  ],
});
