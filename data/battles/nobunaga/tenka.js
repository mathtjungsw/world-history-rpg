import { G, K, X, come, fight, sail, startle, weaken } from './kit.js';

// 1574년부터 1578년까지. 나가시마에서 나가시노를 지나 고즈키까지. 『신장공기』 권7~권11을 따른다.
const HOST = 'murai hanbei shibata sakumaN niwa hashiba takigawa akechi sassa inaba';

// 1574년 7~9월. 나가시마. 배로 에워쌌다. 마지막에 있었던 일은 이야기에서 다룬다.
export const nagashima = sail('나가시마를 에워싼 배', 'ikko', `
  ssssssssssssss
  sssssssssmmsss
  ssssmmssssssss
  ssssmmssssssss
  ssssssssssssss
  ssssssssssssss
  sssssssssmmsss
  ssssmmsssmmsss
  ssssssssssssss
  ssssssssssssss`, {
  bonus: 10,
  me: [['nobunaga', 1, 5], ['kuki', 2, 4]],
  foe: [['nagashimaChief', 12, 4, 4, 'hold'], ['seki', 6, 4], ['seki', 7, 2], ['seki', 7, 7], ['atake', 8, 4], ['atake', 8, 5], ['seki', 10, 3], ['seki', 11, 8], ['atake', 11, 5, 0, 'hold'], ['seki', 12, 2, 0, 'hold']],
  size: [5, 6], spots: [[1, 4], [2, 5], [1, 6], [2, 6]], choose: HOST,
  win: 'nagashimaChief',
  turns: [
    [1, [], K(null, '1574년 7월. 두 번 물러났던 나가시마로 세 번째 군사를 냈다. 맏아들 노부타다가 동쪽, 사쿠마와 시바타가 서쪽, 노부나가가 가운데였다. 구키 요시타카의 큰 배를 앞세워 이세와 오와리의 배 수백 척이 바다를 덮었다.'), G('kuki')('강과 바다가 만나는 곳이라 섬 사이가 좁습니다. 큰 배로 길을 막고 멀리서 쏘십시오. 작은 배가 붙으면 옆의 배가 떼어 주십시오.')],
    [4, [come('atake-2', 'seki-4')], X('nagashimaChief', '네 해를 지켜 온 섬이다. 물길은 우리가 더 잘 안다!')],
    [7, [weaken(0.9, 'nagashimaChief')], K(null, '큰 철포로 담과 망루를 부수자 섬들이 항복을 청했다. 노부나가는 받아 주지 않고 굶기기로 했다.')],
  ],
});

// 1575년 4월 19일. 신보리
export const shinbori = fight('신보리의 불화살', 'daimyo', `
  ..f....f......
  ..cccccccc..f.
  ..c......c....
  f.c......c....
  .............f
  ..............
  ..c......c....
  ..c......c..f.
  ..cccccccc....
  ....f....f....`, {
  theme: 'night', name: '미요시', bonus: 9,
  me: [['nobunaga', 13, 5]],
  foe: [['kozai', 4, 4, 4, 'hold'], ['spear', 10, 3, 0, 'guard'], ['spear', 10, 6, 0, 'guard'], ['infantry', 9, 4, 0, 'guard'], ['infantry', 9, 5, 0, 'guard'], ['archer', 8, 3, 0, 'hold'], ['archer', 8, 6, 0, 'hold'], ['musket', 7, 4, 0, 'hold'], ['spear', 5, 5, 0, 'hold'], ['cavalry', 11, 9]],
  size: [6, 7], spots: [[12, 4], [12, 5], [12, 3], [12, 6], [13, 4], [13, 6]], choose: 'araki harada murai hanbei shibata sakumaN niwa hosokawa akechi hachiya',
  win: 'kozai',
  turns: [
    [1, [], K(null, '1575년 4월. 10만이라는 큰 군사로 오사카 둘레의 곡식을 모두 베었다. 노부나가도 손수 낫을 들었다. 사카이 가까운 신보리에는 고자이와 소고가 들어 있었다. 19일 밤, 사방에서 불화살이 날았다.'), G('nobunaga')('풀을 던져 도랑을 메워라. 앞문과 뒷문으로 뛰쳐나올 것이니 문 앞을 비우지 마라.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], K(null, '적이 앞문과 뒷문으로 베며 뛰쳐나왔다.')],
    [7, [], K(null, '사로잡힌 고자이는 눈을 사시로 뜨고 입을 비틀어 얼굴을 감추었다. 밤이었는데도 노부나가가 알아보고 옛일을 꾸짖은 뒤 베었다. 이 싸움 뒤 가와치의 성은 모두 헐렸다.')],
  ],
});

// 1575년 5월 21일 새벽. 도비노스산. 사카이 다다쓰구
export const tobinosu = fight('도비노스산으로 돌아간 밤', 'takeda', `
  mmmmmf...fmmmm
  mmmf......fmmm
  mmf..cccc..fmm
  mf...c..c...mm
  m....c......mm
  mf..........fm
  mm...f...f...m
  mmf.........mm
  mmmf...f...fmm
  mmmmf....fmmmm`, {
  theme: 'night', bonus: 9,
  me: [['tadatsugu', 6, 8]],
  foe: [['tobinosuChief', 7, 3, 3, 'hold'], ['spear', 6, 5], ['infantry', 8, 5], ['infantry', 4, 4], ['spear', 10, 4], ['archer', 5, 2, 0, 'guard'], ['archer', 8, 2, 0, 'guard'], ['cavalry', 9, 7], ['spear', 6, 3, 0, 'hold']],
  size: [5, 6], spots: [[5, 8], [7, 9], [6, 9], [8, 9], [6, 7]], choose: 'kanemori honda murai satoKii okudaira ishikawaK sakakibara otaG maeda',
  win: 'tobinosuChief',
  ours: '도쿠가와·오다',
  turns: [
    [1, [], K(null, '1575년 5월 20일 밤. 이에야스의 장수 사카이 다다쓰구가 활과 철포를 잘 쓰는 이 2천에, 노부나가의 철포 500정과 가나모리 등을 더해 4천으로 강을 건넜다. 남쪽 깊은 산을 돌아 나가시노 성 위 도비노스산으로 올라갔다.'), G('tadatsugu')('우리가 저 진을 태우면 다케다는 등이 막힙니다. 날이 새기 전에 붙읍시다.')],
    [3, [startle('takeda')], K(null, '21일 진시, 깃발을 세우고 함성을 지르며 철포 수백 정을 한꺼번에 쏘았다. 성을 에워쌌던 이들은 꿈에도 생각지 못한 일이었다.')],
    [6, [], K(null, '성안의 군사와 하나가 되어 적진의 막사를 차례차례 태웠다. 에워쌌던 일곱 대장이 호라이지 쪽으로 무너졌다. 같은 때, 아래쪽 들판에서도 싸움이 시작되고 있었다.')],
  ],
});

// 1575년 5월 21일. 나가시노
export const nagashino = fight('나가시노, 시타라의 울타리', 'takeda', `
  mf.....f......f
  ....rr.........
  ....rr....f....
  ...............
  ....rr.........
  ....rr......f..
  ...............
  ....rr....f....
  ....rr.........
  ...............
  f...rr....f...f`, {
  bonus: 11,
  me: [['nobunaga', 1, 5], ['ieyasu', 2, 7]],
  foe: [['katsuyori', 13, 5, 4, 'guard'], ['yamagata', 8, 7, 3], ['baba', 9, 3, 3], ['obata', 10, 5, 2], ['cavalry', 7, 5], ['cavalry', 8, 2], ['cavalry', 8, 8], ['cavalry', 10, 1], ['cavalry', 10, 9], ['spear', 11, 4], ['spear', 11, 6], ['infantry', 13, 4, 0, 'guard'], ['archer', 13, 6, 0, 'guard']],
  size: [7, 8], spots: [[2, 3], [2, 5], [2, 4], [2, 6], [1, 4], [2, 2]], choose: 'sassa maeda harada murai hanbei takigawa niwa hashiba honda sakumaN',
  win: 'katsuyori',
  turns: [
    [1, [], K(null, '시타라의 들은 땅이 움푹하여 3만 군사가 적에게 보이지 않았다. 앞에는 말을 막는 울타리를 세웠다. 다케다 가쓰요리는 강을 건너 1만 5천으로 스무 정 앞까지 나왔다. “이토록 가까이 온 것은 하늘이 준 것이다. 한 사람도 상하지 않고 이기겠다.”'), G('nobunaga')('다섯 봉행이 철포 천 정쯤을 맡는다. 개울을 건너느라 느려진 말을 쏘아라. 창 든 이가 앞에 서고 총은 뒤에 서라. 울타리 밖으로 멀리 쫓지 마라.')],
    [3, [], K(null, '첫째로 야마가타가 북을 울리며 덤벼들었다가 총에 맞아 물러났다. 둘째로 쇼요켄, 셋째로 붉은 갑옷의 오바타 무리가 덤볐다. 다가오면 쏘고, 물러나면 끌어냈다.')],
    [5, [come('baba')], K(null, '넷째로 검은 갑옷의 덴큐 무리, 다섯째로 바바 미노노카미. 번갈아 덤빌 때마다 절반이 넘게 쓰러졌다. 이쪽은 한 부대도 울타리 밖으로 내지 않았다.')],
    [8, [come('katsuyori')], K(null, '해 뜰 때부터 미시까지 싸운 끝에 사람이 없어진 다케다 군이 무너졌다. 바바 미노노카미는 물러나며 비할 데 없이 싸우다 죽었다. 이름난 무사와 병사 1만 남짓이 죽었다고 이 책은 적었다.')],
  ],
});

// 1575년 8월 15일. 에치젠. 그 뒤에 있었던 일은 이야기에서 다룬다.
export const fuchu = fight('비바람 속의 에치젠', 'ikko', `
  mmmff......fmm
  mmf..........m
  mf....cccc...f
  m.....c..c....
  ......c..c....
  .........c....
  mf....c..c...f
  mmf...cccc...m
  mmmf........mm
  mmmmff....fmmm`, {
  bonus: 9,
  me: [['hashiba', 1, 4], ['akechi', 1, 5]],
  foe: [['chikugo', 7, 4, 4, 'hold'], ['wakabayashi', 4, 3, 2], ['spear', 4, 5], ['infantry', 5, 2], ['infantry', 5, 7], ['musket', 6, 3, 0, 'guard'], ['musket', 6, 6, 0, 'guard'], ['spear', 10, 4], ['infantry', 11, 6], ['archer', 7, 6, 0, 'hold']],
  size: [6, 7], spots: [[2, 4], [2, 5], [2, 3], [2, 6], [3, 4]], choose: 'hanbei hidenaga murai shibata niwa takigawa maeda sassa kanemori inaba',
  win: 'chikugo',
  turns: [
    [1, [], K(null, '8월 15일. 봉기한 무리가 다스리던 에치젠으로 3만 군사가 바다와 산으로 들어갔다. 비바람이 몹시 부는 날이었다. 하시바와 아케치가 와카바야시 부자의 성을 부수고 불태웠다.'), G('hashiba')('고개의 성들은 뒤가 끊기면 알아서 비울 겁니다. 우리는 곧장 후추로 갑시다. 오늘 밤 안에요.')],
    [4, [come('spear-2', 'infantry-3')], K(null, '밤에 후추의 류몬지를 빼앗고 불을 놓았다. 뒤쪽 연기를 본 고개 위의 무리들은 간이 떨어져 후추로 달아나 왔다.')],
    [7, [], K(null, '그 길목에서 두 장수가 기다리고 있었다. 후추의 마을에서만 2천 명 넘게 베었다.')],
  ],
});

// 1575년 11월 10일 밤. 이와무라. 맏아들 노부타다
export const iwamura = fight('이와무라의 야습', 'takeda', `
  mmmmff...ffmmm
  mmmf.......fmm
  mmf...f.....fm
  mm...........m
  mf....ccc....f
  m.....ccc.....
  mf...........f
  mm...f....f..m
  mmf........fmm
  mmmff....ffmmm`, {
  theme: 'night', bonus: 10,
  me: [['nobutada', 7, 5], ['kawajiri', 6, 4]],
  foe: [['akiyama', 7, 0, 3, 'guard'], ['spear', 3, 3], ['infantry', 3, 6], ['cavalry', 11, 3], ['infantry', 12, 6], ['spear', 6, 8], ['infantry', 8, 8], ['archer', 5, 1], ['archer', 9, 1], ['spear', 7, 2]],
  size: [6, 7], spots: [[7, 4], [6, 5], [8, 4], [8, 5], [5, 4]], choose: 'murai ikeda satoKii inaba otaG moriN hachiya kanemori takigawa',
  win: 'akiyama',
  turns: [
    [1, [], K(null, '반년째 에워싸고 있던 이와무라 성. 11월 10일 밤, 성안의 군사가 스이쇼산의 진으로 몰래 나와 덮쳤다. 가와지리 히데타카 등이 여기저기서 막았다.'), G('nobutada')('불을 밝혀라! 내가 앞에 서겠다. 성으로 돌아가지 못하게 울타리 쪽을 막아라.')],
    [4, [], K(null, '노부타다가 앞장서 달려들어 적을 성으로 몰아넣고, 산으로 흩어진 이들을 찾아냈다. 이름난 무사 1100여 명을 베었다. 그의 나이 열아홉이었다.')],
    [7, [come('akiyama')], K(null, '힘이 다한 성은 목숨을 살려 달라며 항복했다. 그러나 인사하러 온 아키야마 등 세 장수는 기후로 끌려가 나가라강 가에서 처형되었고, 남은 이들은 싸우다 불에 탔다.')],
  ],
});

// 1576년 5월 7일. 덴노지. 노부나가가 다리에 총을 맞았다.
export const tennoji = fight('덴노지로 간 홑옷의 백 기', 'ikko', `
  ..f......f.....
  ....cccccc.....
  .f..c....c...f.
  ....c....c.....
  ..........c....
  ....c....c.....
  ....ccc.cc..f..
  ...............
  .f......f......
  ...............
  .....f.....f...
  ...............`, {
  bonus: 10,
  me: [['nobunaga', 7, 11], ['akechi', 7, 3], ['sakumaN', 6, 10]],
  foe: [['raian', 11, 4, 4, 'guard'], ['musket', 6, 7], ['musket', 9, 7], ['spear', 7, 8], ['spear', 4, 8], ['infantry', 10, 8], ['infantry', 2, 5], ['spear', 11, 6], ['musket', 11, 2], ['infantry', 5, 0], ['archer', 9, 0], ['spear', 3, 4]],
  size: [7, 8], spots: [[8, 11], [6, 11], [5, 11], [8, 10], [9, 11]], choose: 'murai hanbei takigawa hashiba niwa inaba hosokawa hachiya hori matsunaga',
  win: 'raian',
  turns: [
    [1, [], K(null, '5월 3일. 기즈로 나갔던 하라다 나오마사가 오사카의 철포 수천 정에 에워싸여 전사하고, 덴노지에 든 아케치와 사쿠마의 아들도 갇혔다. “사흘 닷새도 버티기 어렵다”는 소식에 노부나가는 홑옷 차림으로 겨우 백 기쯤을 데리고 나섰다.'), G('nobunaga')('적은 1만 5천, 이쪽은 3천쯤이다. 눈앞에서 죽게 두면 세상이 뭐라 하겠느냐. 아시가루 사이에 섞여 나도 앞에 선다.')],
    [3, [weaken(0.92, 'nobunaga')], K(null, '빗발처럼 쏟아지는 총알에 노부나가가 다리를 맞았다. 그래도 멈추지 않고 뚫고 들어가 덴노지의 군사와 하나가 되었다.')],
    [6, [come('raian', 'musket-3')], K(null, '모두가 이번에는 이만하자고 말렸으나, 노부나가는 “적이 이렇게 가까이 있는 것은 하늘이 준 때”라며 다시 나아갔다. 오사카 성문까지 쫓아가 2700여 명을 베었다. 그 뒤로 오사카 둘레에 성 열 개를 쌓았다.')],
  ],
});

// 1576년 7월 15일. 기즈강 어귀. 모리 수군에 졌다.
export const kizu1 = sail('기즈강 어귀의 불 항아리', 'mori', `
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ffsssssssssssm
  ...sssssssssmm
  ...sssssssssss
  ffssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss`, {
  me: [['manabe', 4, 4]],
  foe: [['kodama', 11, 5, 3], ['seki', 8, 2], ['seki', 8, 7], ['seki', 9, 3], ['seki', 9, 6], ['atake', 10, 4], ['seki', 10, 1], ['seki', 10, 8], ['atake', 11, 2], ['atake', 11, 7]],
  size: [5, 6], spots: [[4, 5], [5, 3], [5, 6], [4, 3], [4, 6]], choose: 'hosokawa numano murai niwa takigawa hanbei hori otaG hachiya',
  win: { hold: 8 },
  turns: [
    [1, [], K(null, '7월 15일. 모리의 수군이 큰 배 7, 8백 척으로 오사카에 군량을 들이러 왔다. 마나베 시치사부로 등이 300여 척으로 기즈강 어귀를 막았다. 세 배 가까운 차이였다.'), G('manabe')('저쪽이 많소. 넓은 데로 나가면 둘러싸이니 강어귀를 등지고 버팁시다.')],
    [3, [come('atake-2', 'atake-3')], X('kodama', '화약을 넣은 항아리를 던져라. 나무배는 잘 탄다!')],
    [6, [weaken(0.82, 'manabe')], K(null, '모리의 배들이 이쪽 배를 에워싸고 불 항아리를 던져 태웠다. 마나베와 누마노를 비롯해 이름난 이들이 많이 전사했다. 군량은 오사카로 들어갔다. 노부나가는 불타지 않는 배를 생각하기 시작했다.')],
  ],
});

// 1577년 2월. 사이카
export const saika = fight('사이카강의 철포', 'ikko', `
  f...rrr....f..
  ....rrr..ccccc
  .f..rrr..c...c
  .........c...c
  ....rrr......c
  ....rrr......c
  .........c...c
  .f..rrr..c...c
  ....rrr..ccccc
  f...rrr....f..`, {
  name: '사이카', bonus: 11,
  me: [['nobunaga', 1, 4], ['hori', 1, 5]],
  foe: [['magoichi', 11, 4, 4, 'hold'], ['musket', 7, 3], ['musket', 7, 6], ['musket', 8, 4], ['musket', 8, 5], ['spear', 7, 2], ['spear', 7, 7], ['musket', 9, 3, 0, 'hold'], ['musket', 9, 6, 0, 'hold'], ['infantry', 11, 6, 0, 'hold'], ['archer', 11, 2, 0, 'hold']],
  size: [7, 8], spots: [[2, 3], [2, 6], [1, 3], [1, 6], [0, 4], [0, 5]], choose: 'araki hosokawa murai hanbei sakumaN niwa hashiba akechi takigawa gamo',
  win: 'magoichi',
  turns: [
    [1, [], K(null, '1577년 2월. 혼간지를 돕는 사이카는 철포로 이름난 고장이었다. 산길과 바닷길로 나누어 들어갔다.'), G('hori')('강가에 울타리를 세우고 기다립니다. 달려드는 말은 총병의 가장 무서운 적이니, 건너기만 하면 됩니다.')],
    [3, [weaken(0.9, 'hori')], K(null, '호리 히데마사의 군사가 기세 좋게 강을 건넜으나, 맞은편 언덕이 높아 말이 오르지 못했다. 그 자리에 총알이 쏟아져 여러 무사를 잃고 물러났다.')],
    [6, [come('musket-3', 'musket-4')], K(null, '바닷길에서는 호소카와의 부하 시모즈 곤나이가 첫 창을 맞대었다. 노부나가가 불러 칭찬하니 모두가 부러워했다.')],
    [9, [], K(null, '대나무 묶음을 앞세워 스즈키 마고이치의 성을 밤낮으로 쳤다. 3월, 마고이치 등 일곱 사람이 다시는 맞서지 않겠다는 글을 써 바치고 용서받았다.')],
  ],
});

// 1577년 10월 1일. 가타오카. 열다섯과 열셋의 형제
export const kataoka = fight('가타오카의 두 형제', 'daimyo', `
  mmmfcccccfmmm
  mmf.c...c.fmm
  mf..c...c..fm
  m...cc.cc...m
  ....f...f....
  mf..........m
  m...f....f..f
  .............
  ..f...f...f..
  .............`, {
  name: '마쓰나가', bonus: 10,
  me: [['tadaoki', 6, 8], ['akechi', 5, 8]],
  foe: [['ebina', 6, 1, 4, 'hold'], ['spear', 6, 5], ['infantry', 4, 5], ['infantry', 8, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['spear', 6, 3, 0, 'hold'], ['musket', 5, 1, 0, 'hold'], ['musket', 7, 1, 0, 'hold'], ['infantry', 6, 2, 0, 'hold']],
  size: [6, 7], spots: [[7, 8], [4, 8], [8, 8], [5, 7], [7, 7]], choose: 'hosokawa murai hanbei tsutsui niwa hachiya otaG hori gamo',
  win: 'ebina',
  turns: [
    [1, [], K(null, '1577년 8월, 마쓰나가 히사히데가 또 등을 돌렸다. 그의 편인 모리 에비나가 가타오카 성에 들었다. 호소카와의 맏아들 요이치로 다다오키는 열다섯, 아우 돈고로는 열셋이었다.'), G('tadaoki')('첫 번째로 들어가는 사람은 저와 아우입니다. 말리지 마십시오, 아버지!')],
    [4, [come('spear-2')], K(null, '형제가 첫 번째로 성에 뛰어들자 모두가 뒤를 이었다. 적은 천수각에서 화살과 총알이 떨어질 때까지 쏘고 칼을 들고 나왔다.')],
    [7, [], K(null, '에비나를 비롯한 150명이 전사했다. 아케치의 군사도 스무 명 넘게 잃었다. 노부나가는 나이도 차지 않은 두 사람의 솜씨가 비할 데 없다며 직접 상장을 써 주었다.')],
  ],
});

// 1577년 10월 10일. 시기산
export const shigisan = fight('시기산의 불', 'daimyo', `
  mmmmmcccmmmmm
  mmmfcc.ccfmmm
  mmf.c...c.fmm
  mm..cc.cc..mm
  mf....f....fm
  m...........m
  mf..ccccc..fm
  mm..c...c..mm
  mmf.......fmm
  mmmf..f..fmmm
  mmmm.....mmmm
  mmmmf...fmmmm`, {
  theme: 'night', name: '마쓰나가', bonus: 11,
  me: [['nobutada', 6, 10]],
  foe: [['matsunaga', 6, 1, 4, 'hold'], ['spear', 4, 8], ['spear', 8, 8], ['infantry', 6, 7, 0, 'guard'], ['musket', 5, 6, 0, 'guard'], ['musket', 7, 6, 0, 'guard'], ['infantry', 3, 5], ['infantry', 9, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['spear', 6, 3, 0, 'hold'], ['musket', 6, 2, 0, 'hold']],
  size: [7, 8], spots: [[5, 10], [7, 10], [4, 10], [8, 10], [6, 11], [5, 9], [7, 9]], choose: 'sakumaN hashiba murai hanbei akechi niwa hosokawa tsutsui hachiya gamo',
  win: 'matsunaga',
  turns: [
    [1, [], K(null, '10월 10일 저녁. 노부타다가 사쿠마, 하시바, 아케치, 니와를 나누어 시기산 성으로 올려 보냈다.'), G('nobutada')('밤에 산을 오르는 싸움이다. 아래 성곽을 먼저 빼앗아 숨을 돌리고, 그다음 천수각으로 간다.')],
    [5, [come('infantry-2', 'infantry-3')], X('matsunaga', '세 번째다. 이번에는 용서를 빌지 않겠다.')],
    [8, [], K(null, '화살도 떨어진 마쓰나가는 천수각에 불을 놓고 타 죽었다. 꼭 열 해 전 같은 달 같은 날 밤, 그의 싸움으로 나라의 큰 불전이 불탔었다. 사람들은 가스가 신이 한 일이라고 혀를 내둘렀다.')],
  ],
});

// 1577년 11월 27일~12월. 고즈키
export const kozuki = fight('고즈키의 이레', 'mori', `
  mmmmccccccmmm
  mmmmc....cmmm
  mmmfc....cfmm
  mmf.cc..cc.fm
  mm..........m
  mf..f....f..f
  rrr.rrrrrr.rr
  .............
  ..f...f...f..
  .............`, {
  name: '우키타', bonus: 11,
  me: [['hashiba', 6, 8], ['kanbei', 5, 8]],
  foe: [['kozukiLord', 6, 1, 4, 'hold'], ['ukita', 11, 5, 3, 'guard'], ['spear', 3, 5], ['infantry', 6, 5], ['infantry', 9, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['spear', 7, 3, 0, 'hold'], ['musket', 5, 2, 0, 'hold'], ['musket', 8, 2, 0, 'hold'], ['cavalry', 11, 7]],
  size: [6, 7], spots: [[7, 8], [4, 8], [8, 8], [5, 7], [7, 7]], choose: 'hanbei hidenaga murai kyusaku shikanosuke hachisuka hachiya otaG araki',
  win: 'kozukiLord ukita',
  turns: [
    [1, [], K(null, '북쪽 나라에서 말도 없이 돌아와 노부나가의 노여움을 산 하시바는, 서쪽에서 큰 공을 세워 갚겠다며 밤낮으로 뛰었다. 11월 27일 고즈키를 에워쌌다.'), G('kanbei')('우키타가 뒤에서 옵니다. 성과 원군 사이로 들어가지 말고, 여울을 하나 정해 차례로 건너십시오.')],
    [4, [come('ukita')], K(null, '원군으로 온 우키타의 군사를 쫓아 버리고 다시 성을 에워쌌다.')],
    [8, [], K(null, '이레째, 성안 사람들이 성주의 머리를 베어 들고 나와 목숨을 빌었다. 하시바는 머리를 아즈치로 보내고, 남은 이들은 모두 끌어내어 두 나라의 경계에 매달아 처형했다. 『신장공기』는 숨기지 않고 그렇게 적었다.')],
  ],
});

// 1578년 6~7월. 간키
export const kanki = fight('간키 성의 망루', 'daimyo', `
  .f...f.....f..
  ...ccccccccc..
  ...c...c...c.f
  ...c...c...c..
  .......c...c..
  ...........c..
  ...c...c...c..
  .f.c...c...c.f
  ...ccccccccc..
  ....f.....f...`, {
  name: '벳쇼', bonus: 11,
  me: [['nobutada', 1, 4], ['nobutaka', 1, 6]],
  foe: [['kankiLord', 9, 4, 4, 'hold'], ['spear', 3, 4, 0, 'guard'], ['spear', 3, 5, 0, 'guard'], ['archer', 3, 3, 0, 'guard'], ['archer', 3, 6, 0, 'guard'], ['infantry', 2, 1], ['musket', 5, 4, 0, 'hold'], ['musket', 5, 6, 0, 'hold'], ['spear', 7, 5, 0, 'guard'], ['musket', 7, 4, 0, 'guard'], ['infantry', 9, 6, 0, 'hold'], ['infantry', 2, 8]],
  size: [7, 8], spots: [[1, 5], [1, 3], [1, 7], [0, 4], [0, 5], [0, 6]], choose: 'niwa takigawa murai hanbei araki sakumaN akechi inaba gamo hosokawa',
  win: 'kankiLord',
  turns: [
    [1, [], K(null, '1578년. 하리마의 벳쇼가 등을 돌려 미키 성에 들었다. 노부타다의 군사가 먼저 간키 성을 에워쌌다. 6월 말, 단숨에 바깥 성벽을 무너뜨리고 본성의 도랑까지 뛰어들었다.'), G('nobutada')('성곽이 두 겹이다. 문 하나를 뚫었다고 서두르지 말고 총부터 가려라.')],
    [3, [weaken(0.92, 'nobutaka')], K(null, '노부타카가 아시가루와 앞을 다투다 다쳤다. 한 번에 되지 않자, 대나무 묶음을 대고 망루 둘을 높이 짜 올려 큰 철포를 쏘고 흙산을 쌓았다.')],
    [7, [come('spear-3')], K(null, '7월 16일 니와와 다키가와가 안으로 들어가 간키 민부를 베었다. 불꽃을 흩뜨리며 싸우는 사이 천수각이 타 내렸다. 서쪽 성곽에 있던 이들은 아라키와 사쿠마가 빌어 용서받았다.')],
  ],
});
