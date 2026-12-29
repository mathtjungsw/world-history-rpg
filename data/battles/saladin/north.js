import { A, N, X, come, fight, startle, weaken } from './kit.js';

// 1188년부터 1189년 초. 안티오키아로 가는 북쪽의 성들과 비 속의 두 산성

const POOL = 'isaHakkari qaymaz isfahani mashtub dildirim aladil afdal jawali yazkush kukburi jurdik';

// 라타키아. 두 성채가 한 능선에 이어져 있었다.
export const latakia = fight('라타키아의 두 성채', 'frank', `
  ssss.f...cccc
  sss......c..c
  sss.........c
  ss......cc.cc
  ss......c...c
  ss..........c
  sss.....cccc.
  sss..........
  ssss......f..
  sssss........
  sssss..f.....`, {
  bonus: 11,
  me: [['saladin', 6, 8], ['zahir', 7, 8]],
  foe: [['latakiaLord', 10, 1, 5, 'guard'], ['spear', 7, 4], ['spear', 7, 6], ['infantry', 7, 5], ['archer', 9, 4, 0, 'guard'], ['archer', 10, 5, 0, 'guard'], ['cavalry', 5, 2], ['cavalry', 11, 7], ['infantry', 10, 3, 0, 'hold'], ['spear', 10, 2, 0, 'hold'], ['archer', 11, 1, 0, 'guard']],
  size: [6, 7], spots: [[5, 8], [8, 8], [6, 9], [7, 9], [8, 9]], choose: POOL,
  win: 'latakiaLord',
  turns: [
    [1, [], N(null, '1188년 7월, 바닷가 도시 라타키아에 닿았다. 언덕 위에 성채 둘이 나란히 이어져 있었다. 시가지에서 위를 올려다보면 두 성채가 항구로 내려오는 길을 굽어보고 있었다.'), X('zahir', '아버지, 이번에는 제가 아버지 곁에서 싸웁니다.')],
    [4, [come('infantry-2', 'spear-3')], N(null, '세 쪽에서 굴을 팠다. 북쪽 굴의 길이가 예순 자, 너비가 넉 자에 이르렀다.')],
    [7, [weaken(0.92, 'latakiaLord', 'archer-1', 'archer-2')], N(null, '판사가 올라가 말을 나누자 성안 사람들이 목숨과 식구와 재물을 약속받고 내려왔다.')],
  ],
});

// 사흐윤. 솥에서 끓던 밥을 먹으며 싸웠다.
export const sahyun = fight('사흐윤의 골짜기', 'frank', `
  mmmmmmmmmmmmm
  mmcccc.cccmmm
  mmc..c...c.mm
  mm.......c..m
  mmc..c...c..m
  mmcccc.cccf.m
  mmmm.....f..m
  mmm.........m
  mm..f.......m
  m...........m
  mm....f....mm`, {
  bonus: 12,
  me: [['saladin', 7, 9], ['zahir', 9, 8]],
  foe: [['sahyunLord', 3, 3, 5, 'guard'], ['spear', 6, 6], ['spear', 8, 6], ['infantry', 7, 5], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['cavalry', 11, 4], ['spear', 6, 3, 0, 'hold'], ['infantry', 5, 3, 0, 'hold'], ['infantry', 4, 6, 0, 'hold'], ['archer', 4, 3, 0, 'guard']],
  size: [6, 7], spots: [[6, 8], [8, 9], [5, 9], [9, 9], [7, 8]], choose: POOL,
  win: 'sahyunLord',
  turns: [
    [1, [], N(null, '사흐윤은 산 끝에 있어 세 쪽이 깊은 골짜기이고, 한쪽은 바위를 파낸 예순 자 도랑으로 끊겨 있었다. 성벽은 세 겹이었다.')],
    [4, [weaken(0.93, 'archer-1', 'archer-2')], N(null, '앗자히르가 알레포에서 투석기를 끌고 왔다. 그의 돌이 성벽 한 조각을 크게 무너뜨렸다.'), X('zahir', '저기 틈이 보입니다! 한 사람씩은 올라갈 수 있습니다!')],
    [7, [come('infantry-2', 'spear-3', 'infantry-3')], N(null, '병사들이 바깥마당으로 뛰어들었다. 부엌에는 막 익은 음식이 솥째 있었다. 사람들은 솥의 밥을 집어 먹으며 성채와 싸웠다.')],
    [9, [], A(null, '성안 사람들은 예루살렘 사람들과 같은 몸값을 내고 떠났다.')],
  ],
});

// 부르자이. 세 무리가 번갈아 쳤다.
export const burzey = fight('부르자이의 세 차례', 'frank', `
  mmmmcccccmmmm
  mmmmc...cmmmm
  mmm.c...c.mmm
  mm..cc.cc..mm
  mm....f....mm
  m...f...f...m
  m...........m
  mm...f.f...mm
  m...........m
  m...........m
  mm..f...f..mm`, {
  bonus: 12,
  me: [['saladin', 6, 9], ['taqi', 5, 8]],
  foe: [['burzeyLord', 6, 1, 6, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 6, 3], ['archer', 5, 1, 0, 'guard'], ['archer', 7, 1, 0, 'guard'], ['infantry', 3, 3], ['infantry', 9, 3], ['spear', 6, 2, 0, 'hold'], ['infantry', 5, 2, 0, 'hold'], ['infantry', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[7, 8], [4, 9], [8, 9], [7, 9], [5, 9]], choose: 'zahir isaHakkari qaymaz isfahani mashtub dildirim aladil afdal jawali yazkush kukburi jurdik',
  win: 'burzeyLord',
  turns: [
    [1, [], N(null, '부르자이는 단단하기로 속담에 오르는 성이었다. 재어 보니 높이가 오백일흔 자 남짓이었다. 살라딘은 군대를 셋으로 나누어 번갈아 치게 했다.'), X('taqi', '첫 무리가 지치면 둘째가, 둘째가 지치면 셋째가 갑니다. 저들은 한 무리뿐입니다.')],
    [4, [weaken(0.93, 'spear-1', 'spear-2', 'infantry-1')], A(null, '한낮이 되자 셋째 무리가 쉬던 이들까지 한꺼번에 일어나 언덕을 올랐다.')],
    [7, [startle('frank'), come('spear-3', 'infantry-4', 'infantry-5')], A(null, '성안에 갇혀 있던 포로들이 싸우는 소리를 듣고 함께 외쳤다. 프랑크는 이미 성안까지 들어온 줄 알고 무기를 놓았다.')],
    [9, [], N(null, '성주와 그 집안 열일곱 사람이 사로잡혔다. 살라딘은 그들을 불쌍히 여겨 풀어 주고 안티오키아의 친척에게 보냈다.')],
  ],
});

// 바그라스. 안티오키아의 문 앞이다.
export const baghras = fight('바그라스', 'frank', `
  mmmm.cccc.mmm
  mmm..c..c..mm
  mmm..c..c..mm
  mm...cc.c...m
  m...........m
  m....f..f...m
  .............
  ...f.....f...
  .............
  f...........f
  ff....f....ff`, {
  bonus: 11,
  me: [['saladin', 6, 8], ['mashtub', 5, 7]],
  foe: [['baghrasTemplar', 6, 1, 5, 'guard'], ['spear', 6, 4], ['spear', 8, 4], ['infantry', 7, 4], ['archer', 7, 1, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['cavalry', 3, 5], ['cavalry', 10, 5], ['infantry', 7, 3, 0, 'hold'], ['spear', 4, 2, 0, 'hold'], ['spear', 9, 2, 0, 'hold']],
  size: [6, 7], spots: [[7, 8], [4, 8], [8, 8], [5, 9], [7, 9]], choose: 'zahir isaHakkari qaymaz isfahani taqi dildirim aladil afdal jawali yazkush kukburi jurdik',
  win: 'baghrasTemplar',
  turns: [
    [1, [], A(null, '장수들은 바그라스가 안티오키아에 너무 가깝다고 걱정했다. 살라딘은 신의 뜻을 물은 뒤 군대의 큰 몫을 안티오키아 쪽에 세워 두고 성을 쳤다.')],
    [4, [come('spear-3', 'spear-4')], A(null, '성이 너무 높아 투석기의 돌이 닿지 않았다. 물도 모자랐다.'), X('mashtub', '이 산에서는 우리가 갇힌 것 같습니다.')],
    [7, [], A(null, '그런데 갑자기 성문이 열리고 한 사람이 나와 목숨을 약속해 달라고 했다. 병사들은 잘못 들은 줄 알았다.')],
  ],
});

// 사파드. 비를 맞으며 투석기를 세웠다.
export const safad = fight('사파드의 비', 'frank', `
  mmmmccccccmmm
  mmm.c....cmmm
  mm..c....c.mm
  mm..cc..cc.mm
  m...........m
  mf....f....fm
  m...........m
  m..f.....f..m
  .............
  .............
  ff....f....ff`, {
  bonus: 12,
  me: [['saladin', 6, 8], ['aladil', 7, 9], ['ibnShaddad', 5, 9]],
  foe: [['safadTemplar', 6, 1, 5, 'guard'], ['spear', 5, 4], ['spear', 8, 4], ['infantry', 6, 4], ['infantry', 7, 4], ['archer', 5, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['cavalry', 2, 6], ['cavalry', 10, 6], ['infantry', 6, 3, 0, 'hold'], ['spear', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[5, 8], [8, 8], [4, 9], [6, 9], [9, 9]], choose: 'qaymaz isfahani jurdik mashtub dildirim taqi afdal jawali yazkush kukburi zahir isaHakkari',
  win: 'safadTemplar',
  turns: [
    [1, [], N(null, '1188년 겨울, 비가 쏟아져 길이 진흙이 되었다. 다마스쿠스에서 겨울을 나자는 말을 살라딘은 듣지 않았다.'), N('saladin', '사람의 목숨은 짧고, 언제 끝날지 아무도 모른다.')],
    [3, [], N(null, '그날 밤 살라딘은 투석기 다섯 대를 세울 자리를 정했다.'), N('saladin', '다섯 대가 다 설 때까지 우리는 자지 않는다.'), X('ibnShaddad', '밤새 심부름꾼이 오갔습니다. 저는 빗속에서 이 대화를 들은 가장 행복한 사람이었지요.')],
    [6, [come('infantry-3', 'spear-3')], N(null, '한 달 동안 싸움이 이어졌다. 성안의 먹을 것이 바닥났다.')],
    [9, [weaken(0.92, 'safadTemplar')], X('safadTemplar', '빵이 떨어졌다. 깃발을 내려라...')],
  ],
});

// 카우카브. 바람과 진흙 속에서 마지막까지 버틴 성이다.
export const kawkab = fight('카우카브의 진흙', 'frank', `
  ffm.......mff
  f..........mm
  ....ccccc...m
  ....c...c....
  ....c...c....
  ....cc.cc....
  .............
  ..f.......f..
  .............
  f...........f
  rrrr..f..rrrr`, {
  bonus: 13,
  me: [['saladin', 6, 8], ['qaymaz', 5, 8]],
  foe: [['kawkabKnight', 6, 3, 6, 'guard'], ['spear', 5, 6], ['spear', 7, 6], ['infantry', 6, 6], ['archer', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['cavalry', 2, 5], ['cavalry', 10, 5], ['infantry', 6, 5, 0, 'hold'], ['infantry', 6, 4, 0, 'hold'], ['spear', 2, 2, 0, 'hold'], ['spear', 10, 2, 0, 'hold']],
  size: [7, 8], spots: [[7, 8], [4, 8], [8, 8], [5, 9], [7, 9], [3, 9]], choose: 'ibnShaddad aladil isfahani jurdik mashtub dildirim taqi afdal jawali yazkush kukburi zahir',
  win: 'kawkabKnight',
  turns: [
    [1, [], N(null, '비와 바람이 심해 말을 탄 이도 걷는 이도 진흙에 빠졌다. 카우카브의 기사들은 성벽 위에서 사람을 잘 맞혔다.'), X('qaymaz', '지난해 이 언덕 아래에서 우리 야영지가 밤에 당했습니다. 이번에는 제가 갚겠습니다.')],
    [4, [come('infantry-2', 'infantry-3')], N(null, '아무도 천막에서 나서지 못할 날씨에 살라딘은 성에 바짝 붙어 돌담을 쌓고 그 뒤에서 싸웠다.')],
    [7, [come('spear-3', 'spear-4')], N(null, '굴이 성벽에 닿았다. 기사들은 살라딘이 물러나지 않을 것을 알았다.')],
    [10, [], A(null, '1189년 1월, 성이 넘어왔다. 약속을 받은 기사들은 모두 티레로 갔고, 그곳은 살라딘과 맞설 사람들로 가득 찼다.')],
  ],
});
