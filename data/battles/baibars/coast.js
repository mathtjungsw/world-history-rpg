import { G, K, LATE, SULTAN, T, X, come, fight, startle, weaken } from './kit.js';

// 1263~1271년. 바닷가의 성들. 술탄이 몸소 이끈 포위와 습격

// 1263년 4월. 과수원과 풍차 사이로 온 첫 방문.
export const acreGate = fight('아크레의 문 앞', 'frank', `
  sscc.cccc.cc
  ssc........c
  sscc.cc.cccc
  s...........
  s.f..f..f.f.
  s...........
  s.ff..c..ff.
  s...........
  s..f.....f..
  s...........
  s.f...f...f.`, {
  me: [['baibars', 6, 9], ['rumiBB', 4, 9]],
  foe: [['sarginesBB', 4, 3, 4], ['orchardBB', 6, 5, 2], ['cavalry', 7, 3], ['cavalry', 3, 5], ['cavalry', 9, 5], ['spear', 5, 3], ['archer', 5, 2, 0, 'guard'], ['archer', 8, 3], ['infantry', 8, 6]],
  size: [5, 7], spots: [[5, 9], [7, 9], [8, 9], [5, 8], [7, 8], [3, 9]], choose: SULTAN,
  win: 'sarginesBB', names: { archer: '아크레 석궁병' },
  turns: [
    [1, [], K(null, '1263년 4월 14일 밤, 술탄은 타보르산의 진영에서 가려 뽑은 기병만 데리고 달려 새벽에 아크레 앞에 나타났다. 성 밖의 과수원과 탑에 있던 사람들이 문으로 몰려들었다.'), G('오늘은 성을 뺏으러 온 게 아니다. 우리가 하룻밤이면 온다는 걸 보여 주러 왔다. 이웃끼리 얼굴은 알고 지내야지.')],
    [3, [come('cavalry-2', 'cavalry-3')], X('rumiBB', '저 과수원 배가 잘 익었습니다. …예, 싸움부터 하겠습니다. 배는 그다음에.')],
    [5, [weaken(0.88, 'sarginesBB'), startle('frank')], T(null, '왕이 남겨 둔 기사 조프루아 드 사르진이 문 앞에서 맞서다 화살에 다쳤다. 프랑크는 성문까지 밀려 들어갔다.')],
  ],
});

// 1265년 2월 27일. 말 매는 쇠말뚝을 밟고 오른 벽.
export const caesarea = fight('카이사레아', 'frank', `
  sssssssssssss
  ss..ccccc..ss
  ss..c...c..ss
  s...cc.cc...s
  s...........s
  ccccc...ccccc
  .c.........c.
  .cccc.c.cccc.
  .............
  ...f.....f...
  .............
  f...........f`, {
  me: [['baibars', 6, 10], ['aframBB', 4, 10]],
  foe: [['caesareaBB', 6, 2, 5], ['greenBB', 6, 6, 3], ['archer', 3, 7, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 4, 4], ['infantry', 8, 4], ['cannon', 6, 4, 0, 'hold']],
  size: [5, 7], spots: [[5, 10], [7, 10], [8, 10], [5, 9], [7, 9], [6, 9]], choose: SULTAN,
  win: 'caesareaBB', name: '카이사레아',
  turns: [
    [1, [], K(null, '1265년 2월 27일 새벽, 사냥하러 갔다던 술탄이 카이사레아 앞에 서 있었다. 병사들은 말 매는 쇠말뚝을 벽에 박고 고삐를 걸어 사방에서 기어올랐다.'), G('사다리가 아직 안 왔다고? 말뚝 있잖아. 말은 잠깐 서 있으라고 해라.')],
    [3, [weaken(0.92, 'greenBB')], K(null, '도시는 하루에 떨어졌지만 성채가 남았다. 돌기둥을 가로로 박아 쌓은 벽이라 아래를 파도 무너지지 않았다. 술탄은 교회 지붕에 올라 활을 쏘았다.'), X('aframBB', '누가 쌓았는지 인사라도 하고 싶은 벽입니다. 인사는 투석기로 하지요.')],
    [6, [weaken(0.86, 'caesareaBB'), startle('frank')], K(null, '술탄은 바퀴 달린 덮개 수레를 타고 벽 밑까지 가서 구멍을 살폈다. 하루는 방패를 들고 싸우다 돌아왔는데, 방패에 화살이 빽빽했다.')],
  ],
});

// 1265년 3월 21일~4월 말. 마흔 날의 땅굴.
export const arsuf = fight('아르수프의 마흔 날', 'hospitaller', `
  sssssssssssss
  s.ccccccccc.s
  s.c...c...c.s
  s.cc.....cc..
  s..c.....c...
  ...ccc.ccc...
  ..rr.....rr..
  .............
  ..c...f...c..
  .............
  .............`, {
  me: [['baibars', 6, 9], ['aframBB', 3, 9]],
  foe: [['arsufBB', 6, 2, 5], ['tunnelBB', 6, 5, 3], ['archer', 4, 5, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['infantry', 5, 4], ['infantry', 7, 4], ['spear', 6, 4], ['cavalry', 5, 3], ['cannon', 7, 3, 0, 'hold']],
  size: [5, 7], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [5, 8], [7, 8]], choose: SULTAN,
  win: 'arsufBB', names: { archer: '구호기사단 석궁병' },
  turns: [
    [1, [], K(null, '1265년 3월 21일, 술탄은 아르수프를 에워쌌다. 마른 도랑을 나무로 메우고 양쪽에서 땅굴을 팠다. 성안의 구호기사들은 밤에 기름과 나무통을 굴려 그 나무를 다 태웠다.'), G('탔으면 다시 쌓는다. 삽 이리 다오. …왜들 보나. 술탄도 손이 두 개다.')],
    [3, [come('cavalry-1', 'spear-1')], K(null, '술탄은 때로는 도랑 속에서, 때로는 땅굴 입구에서, 때로는 바닷가에서 활을 쏘았다. 투석기의 줄도 몸소 당겼다. 병사들은 그가 곁에 있어도 하던 일을 멈추지 않았다.'), X('aframBB', '폐하, 당기실 때 허리를 쓰셔야 합니다. 어제는 팔로 당기셨지요? 돌이 우리 쪽 솥에 떨어졌습니다.')],
    [6, [weaken(0.86, 'arsufBB', 'tunnelBB'), startle('hospitaller')], K(null, '마흔 날 만에 앞 성벽이 무너지고 깃발이 올랐다. 물을 나르고 돌을 끌던 수도자와 여자들도 함께 환호했다.')],
  ],
});

// 1266년 6월 13일~7월 22일. 갈릴리의 산성.
export const safed = fight('사파드의 산성', 'templar', `
  m...ccc...m
  m..cc.cc..m
  m..c...c..m
  m.cc...cc.m
  ...c...c...
  ..ccc.ccc..
  .f.......f.
  ...........
  .c...c...c.
  ...........
  f.........f`, {
  me: [['baibars', 5, 9], ['bilikBB', 4, 9]],
  foe: [['safedBB', 5, 2, 5], ['sallyBB', 5, 6, 3], ['archer', 3, 5, 0, 'guard'], ['archer', 7, 5, 0, 'guard'], ['cavalry', 4, 7], ['cavalry', 7, 7], ['spear', 5, 4], ['infantry', 4, 3], ['infantry', 6, 3], ['cannon', 5, 3, 0, 'hold']],
  size: [5, 7], spots: [[3, 9], [6, 9], [7, 9], [2, 9], [8, 9], [5, 10]], choose: SULTAN,
  win: 'safedBB', names: { archer: '성전기사단 석궁병' },
  turns: [
    [1, [], K(null, '1266년 여름, 갈릴리를 내려다보는 사파드. 성전기사단의 가장 단단한 산성이다. 술탄은 벽에서 첫 돌을 뜯는 석공에게 금화 삼백 닢을 걸었다.'), G('술 마시는 사람은 목을 매단다. 다친 사람은 의사 천막으로 가라. 이 두 가지만 외워라.')],
    [3, [come('sallyBB', 'cavalry-1', 'cavalry-2')], K(null, '첫 돌격에서 많은 사람이 쓰러졌다. 지친 장수들이 흩어져 쉬자, 술탄은 몽둥이를 들고 깨우고 다녔다. 무슬림이 이토록 위험한데 그대들은 쉬는가!'), X('bilikBB', '저는 안 쉬었습니다! 눈만 감고 있었습니다! 눈을 감고 생각을… 예, 갑니다!')],
    [6, [weaken(0.86, 'safedBB'), startle('templar')], K(null, '술탄은 성안의 시리아 병사들에게만 안전을 약속한다고 외치게 했다. 그날부터 성안의 사람들이 서로를 의심했다.')],
  ],
});

// 1267년 5월 2일. 프랑크의 깃발을 들고 온 군대.
export const borrowedFlags = fight('빌려 온 깃발', 'frank', `
  s....f..cccc
  s.......c...
  ss..f...cc.c
  s...........
  s..c.....f..
  s...........
  ss....f.....
  s.f.......c.
  s...........
  s...........
  ss.f....f..f`, {
  me: [['baibars', 6, 9], ['baysariBB', 4, 9]],
  foe: [['plainBB', 7, 3, 4], ['millBB', 3, 4, 3, 'guard'], ['cavalry', 5, 4], ['cavalry', 9, 5], ['cavalry', 10, 3], ['infantry', 6, 5], ['infantry', 9, 3], ['archer', 4, 3], ['archer', 9, 2, 0, 'guard'], ['spear', 8, 4]],
  size: [5, 7], spots: [[5, 9], [7, 9], [8, 9], [3, 9], [6, 8], [5, 8]], choose: SULTAN,
  win: 'plainBB', names: { archer: '아크레 석궁병' },
  turns: [
    [1, [], T(null, '1267년 5월 2일, 술탄은 성전기사단과 구호기사단의 깃발을 앞세우고 아크레 들판에 나타났다. 밭에 있던 사람들은 제 편인 줄 알고 손을 멈추지 않았다.'), G('저 깃발은 잠깐 빌린 거다. 돌려줄 때 좀 구겨져 있겠지만.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], X('baysariBB', '폐하, 어떤 농부가 저한테 기도를 부탁했습니다. 제가 성전기사인 줄 알고요. …기도는 해 줬습니다. 도망치라고.')],
    [6, [weaken(0.86, 'plainBB'), startle('frank')], T(null, '밭에서 일하던 가난한 사람들이 오백 명 넘게 죽었다. 아크레 사람들은 성벽 위에서 그것을 보았다.')],
  ],
});

// 1268년 4월 5~15일. 강 위의 벼랑.
export const beaufort = fight('벼랑 위의 보포르', 'templar', `
  rmm.ccc.mmm
  rmm.c.c.mmm
  rm..c.c..mm
  rm..cc...mm
  rr........m
  rm.ccc.cc.m
  rm.c....c.m
  rr.cc..cc.m
  rm........m
  rr.........
  rm..f...f..`, {
  me: [['baibars', 5, 9], ['aframBB', 7, 9]],
  foe: [['beaufortBB', 5, 2, 5], ['outworkBB', 5, 6, 3], ['archer', 3, 5, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['infantry', 6, 7], ['infantry', 5, 5], ['spear', 6, 4], ['cavalry', 7, 6], ['cannon', 5, 3, 0, 'hold']],
  size: [5, 7], spots: [[4, 9], [6, 9], [8, 9], [3, 9], [5, 10], [6, 10]], choose: SULTAN,
  win: 'beaufortBB', names: { archer: '성전기사단 석궁병' },
  turns: [
    [1, [], K(null, '1268년 4월, 리타니강 벼랑 위의 보포르. 아랍 말로는 샤키프라 한다. 성전기사단이 옛 성 앞에 새 성을 하나 더 지어 놓았다. 술탄은 투석기 스물여섯 대를 세웠다.'), G('성이 둘이면 지킬 사람도 둘로 갈라진다. 앞의 것부터 두드려라. 뒤의 것은 소리를 듣게 두고.')],
    [3, [come('cavalry-1', 'infantry-1')], X('aframBB', '투석기 스물여섯 대에 이름을 다 붙였습니다. 저게 셋째입니다. 셋째는 오른쪽으로 좀 휘어요. 사람도 셋째가 그렇지요.')],
    [5, [weaken(0.88, 'beaufortBB', 'outworkBB')], K(null, '지킬 사람이 모자라자 성안의 군사들이 새 성에 스스로 불을 지르고 옛 성으로 물러났다. 술탄이 그 자리에 투석기를 옮겨 놓았다.')],
    [7, [startle('templar')], K(null, '열흘 만에 문이 열렸다. 여자와 아이들은 티레로 보내 주고, 싸운 사람들은 포로가 되었다.')],
  ],
});

// 1271년 3월 3일~4월 8일. 두 겹 성벽의 큰 성.
export const krak = fight('크라크 데 슈발리에', 'hospitaller', `
  mm.........mm
  m..ccccccc..m
  m.cc.....cc.m
  ..c..ccc..c..
  ..c.cc.cc.c..
  ..c.c...c.c..
  ..c.......c..
  ..cccc.cccc..
  .............
  ...c.....c...
  .............
  f...........f`, {
  me: [['baibars', 6, 10], ['bilikBB', 4, 10]],
  foe: [['krakBB', 6, 5, 6], ['outerBB', 6, 7, 3], ['archer', 3, 7, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['spear', 6, 6], ['infantry', 4, 6], ['infantry', 8, 6], ['cavalry', 3, 5], ['cannon', 6, 4, 0, 'hold']],
  size: [6, 8], spots: [[5, 10], [7, 10], [8, 10], [3, 10], [9, 10], [5, 9], [6, 9], [7, 9]], choose: LATE,
  win: 'krakBB', names: { archer: '구호기사단 석궁병' },
  turns: [
    [1, [], K(null, '1271년 3월, 큰비가 그치자 술탄은 히슨 알아크라드에 투석기를 세웠다. 프랑크가 크라크 데 슈발리에라 부르는, 두 겹 성벽의 큰 성이다. 두 해 전 그는 기병 마흔 명과 이 언덕에 올라 소리친 적이 있다. 기사들이여, 나와 보라!'), G('그때는 마흔 명이었다. 오늘은 좀 더 데려왔다고 전해라.')],
    [3, [come('cavalry-1', 'infantry-1')], X('bilikBB', '성벽 안에 성벽이 또 있습니다. 양파를 까는 것 같습니다. 까다가 우는 것까지요.')],
    [5, [weaken(0.88, 'krakBB', 'outerBB')], K(null, '바깥 성벽이 떨어지자 붙잡힌 사람 가운데 농부들은 밭으로 돌려보냈다. 땅은 갈아야 하니까.')],
    [7, [startle('hospitaller')], K(null, '4월 8일, 안쪽 성의 기사들이 살려 준다는 약속을 받고 문을 열었다. 술탄은 기사들을 트리폴리로 보내고, 이 성을 몸소 고쳐 쌓았다.')],
  ],
});

// 1271년 6월. 튜턴 기사단의 외딴 성과 비둘기 한 마리.
export const montfort = fight('몽포르의 비둘기', 'teutonic', `
  mmm...ccc..mm
  mm...cc.cc.mm
  mm...c...c..m
  mm..cc...cc.m
  mm..c.....c.m
  m...ccc.ccc.m
  mf.........fm
  m.....f.....m
  rr.........rr
  .rrr.....rrr.
  ....rr.rr....
  .............`, {
  me: [['baibars', 6, 8], ['sunqurBB', 5, 8]],
  foe: [['montfortBB', 7, 2, 5], ['pigeonBB', 7, 4, 3], ['archer', 5, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['spear', 7, 5], ['infantry', 6, 4], ['infantry', 8, 4], ['cavalry', 6, 6], ['cannon', 7, 3, 0, 'hold']],
  size: [5, 7], spots: [[4, 8], [7, 8], [8, 8], [5, 7], [7, 7], [4, 7], [9, 8]], choose: LATE,
  win: 'montfortBB', names: { archer: '튜턴 기사단 석궁병' },
  turns: [
    [1, [], K(null, '1271년 6월, 튜턴 기사단의 몽포르. 아랍 말로는 알쿠라인이라 한다. 술탄이 성을 겨누는데 비둘기 한 마리가 머리 위를 지나갔다. 화살 하나에 비둘기가 떨어졌고, 다리에 편지가 묶여 있었다. 우리 진영에 숨은 첩자가 보낸 것이었다.'), K('baibars', '이 새를 가져다 저 사람들에게 편지를 읽어 주어라. 내 소식을 전해 주는 이가 있다니 반가운 일이다.')],
    [3, [come('cavalry-1', 'spear-1')], X('sunqurBB', '편지에 뭐라고 썼습니까? 저도 나옵니까? …안 나온다고요? 첩자가 일을 대충 하네요!')],
    [6, [weaken(0.86, 'montfortBB', 'pigeonBB'), startle('teutonic')], K(null, '열흘 남짓 만에 문이 열렸다. 기사들은 제 짐만 들고 아크레로 갔고, 술탄은 성을 헐게 하고 7월 초에 아크레 앞을 지나갔다.')],
  ],
});
