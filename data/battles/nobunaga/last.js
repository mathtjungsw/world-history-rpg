import { G, K, X, come, fight, sail, startle, weaken } from './kit.js';

// 1578년부터 1582년까지. 철갑선에서 혼노지까지. 『신장공기』 권11~권15를 따른다.

// 1578년 6월 26일. 구마노 앞바다. 구키의 큰 배 여섯 척
// 『신장공기』는 “큰 배”라고만 적었다. 쇠를 둘렀다는 말은 같은 때 승려의 일기 『다몬인 일기』에 전한다.
export const kumano = sail('구마노 앞바다의 큰 배', 'ikko', `
  mfssssssssssss
  fsssssssssssss
  ssssssssssssss
  ssssssssssmsss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  fsssssmsssssss
  mfssssssssssss
  mmfsssssssssss`, {
  name: '사이카', bonus: 9,
  me: [['kuki', 2, 4, 'tekko'], ['takigawa', 2, 6]],
  foe: [['saikaCaptain', 12, 5, 4, 'guard'], ['seki', 6, 3], ['seki', 6, 5], ['seki', 7, 2], ['seki', 7, 8], ['seki', 8, 4], ['seki', 8, 6], ['atake', 10, 5], ['seki', 11, 2], ['seki', 11, 8]],
  size: [5, 6], spots: [[2, 5], [3, 5], [3, 3], [2, 3], [3, 7]], choose: 'hosokawa numano murai niwa hanbei hori otaG hachiya nobutaka',
  win: 'saikaCaptain',
  turns: [
    [1, [], K(null, '노부나가가 구키 요시타카에게 큰 배 여섯 척을 짓게 했다. 다키가와도 흰 배 한 척을 지었다. 1578년 6월 26일 구마노 앞바다로 나서자, 사이카와 다니와의 작은 배들이 수없이 몰려와 화살과 총을 쏘았다.'), G('kuki')('느린 대신 단단한 배요. 불 항아리도 겁나지 않소. 가까이 오도록 두었다가 한꺼번에 쏩시다.')],
    [3, [come('atake-1')], K(null, '구키는 작은 배를 곁들여 산처럼 꾸민 일곱 척으로 적을 달래듯 가까이 끌어들였다.')],
    [6, [], K(null, '큰 철포를 한꺼번에 쏘아 많은 배를 부수자 다시는 다가오지 못했다. 7월 17일 사카이에 닿으니 구경하는 이마다 놀랐다. 이튿날부터 오사카의 바닷길이 막혔다.')],
  ],
});

// 1578년 11월 6일. 기즈강 어귀 두 번째
export const kizu2 = sail('기즈강 어귀, 다시', 'mori', `
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ffssssssssssss
  ...sssssssssss
  ...sssssssssss
  ffssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss`, {
  bonus: 10,
  me: [['kuki', 4, 4, 'tekko']],
  foe: [['kodama', 12, 5, 4, 'guard'], ['seki', 8, 2], ['seki', 8, 7], ['seki', 7, 4], ['seki', 7, 5], ['atake', 9, 3], ['atake', 9, 6], ['seki', 10, 1], ['seki', 10, 8], ['atake', 11, 4], ['atake', 11, 6]],
  size: [5, 6], spots: [[4, 5], [4, 3], [4, 6], [3, 3], [3, 6]], choose: 'takigawa hosokawa numano murai niwa hanbei hori hachiya nobutaka',
  win: 'kodama',
  turns: [
    [1, [], K(null, '11월 6일. 모리의 배 600여 척이 다시 기즈로 왔다. 구키가 나아가자 저들이 에워쌌다. 진시부터 남쪽으로 내려가며 오시까지 바다에서 싸웠다.'), G('kuki')('두 해 전 이 자리에서 우리 배가 모두 탔소. 오늘은 다를 것이오. 대장이 탄 배만 노려 쏘시오.')],
    [4, [come('atake-3', 'atake-4')], K(null, '처음에는 막아 내기 어려워 보였다. 그러나 여섯 척에는 큰 철포가 많았다. 적선을 가까이 끌어들여 대장의 배로 보이는 것을 쏘아 부수었다.')],
    [7, [come('kodama')], K(null, '적은 두려워 더 다가오지 못하고, 구키는 수백 척을 기즈 쪽으로 몰아넣었다. 구경하던 사람들 가운데 감탄하지 않는 이가 없었다.')],
  ],
});

// 1578년 12월 8일. 이타미. 만미 센치요의 죽음
export const itami = fight('이타미의 겨울밤', 'daimyo', `
  .f....f.....f.
  ..cccccccccc..
  ..c........c..
  ..c..cccc..c..
  .....c..c..c..
  .....c.....c..
  ..c..cccc..c..
  ..c........c..
  ..cccc..cccc..
  ..............
  .f....f.....f.`, {
  theme: 'night', name: '아라키', bonus: 12,
  me: [['nobunaga', 0, 5], ['hori', 1, 4]],
  foe: [['araki', 7, 4, 4, 'hold'], ['spear', 2, 4, 0, 'guard'], ['spear', 2, 5, 0, 'guard'], ['archer', 2, 3, 0, 'guard'], ['archer', 2, 6, 0, 'guard'], ['musket', 4, 4, 0, 'hold'], ['musket', 4, 6, 0, 'hold'], ['infantry', 6, 9], ['infantry', 9, 9], ['spear', 9, 5, 0, 'hold'], ['musket', 5, 3, 0, 'guard'], ['musket', 5, 6, 0, 'guard']],
  size: [7, 8], spots: [[1, 5], [0, 4], [0, 6], [1, 6], [0, 3], [1, 3]], choose: 'nakagawa takayama takigawa niwa murai hanbei gamo hachiya inaba hosokawa',
  win: 'araki',
  turns: [
    [1, [], K(null, '10월, 셋쓰를 맡겼던 아라키 무라시게가 등을 돌렸다. 노부나가는 믿지 못하고 “부족한 것이 있으면 들어주겠다”며 세 번이나 사람을 보냈다. 아라키는 오지 않았다. 12월 8일 저녁, 이타미 성을 쳤다.'), G('hori')('철포로 먼저 두드리고, 활 부대가 불화살로 마을을 태우기로 했습니다. 담 곁은 위험하니 서두르지 마십시오.')],
    [4, [weaken(0.92, 'hori')], K(null, '밤까지 담 곁에서 싸웠으나 뚫지 못했다. 노부나가의 아낌을 받던 만미 센치요가 이 밤 전사했다.')],
    [8, [come('araki')], K(null, '이날로 성은 떨어지지 않았다. 노부나가는 둘레에 성채를 열셋이나 쌓고 긴 포위로 바꾸었다. 싸움은 해를 넘겼다.')],
  ],
});

// 1579년. 단바. 야가미와 구로이
export const tanba = fight('단바의 구로이 성', 'daimyo', `
  mmmmmcccmmmmm
  mmmfcc.ccfmmm
  mmf.c...c.fmm
  mm..cc.cc..mm
  mf.........fm
  m....f.f....m
  mf.........fm
  mmf..f.f..fmm
  mm.........mm
  mf.........fm
  mmf..f.f..fmm`, {
  name: '아카이', bonus: 11,
  me: [['akechi', 6, 9]],
  foe: [['akai', 6, 1, 5, 'hold'], ['spear', 6, 6], ['infantry', 4, 5], ['infantry', 8, 5], ['cavalry', 3, 4], ['cavalry', 9, 4], ['archer', 5, 3, 0, 'guard'], ['archer', 7, 3, 0, 'guard'], ['spear', 6, 3, 0, 'hold'], ['musket', 5, 2, 0, 'hold'], ['musket', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[5, 9], [7, 9], [5, 8], [7, 8], [4, 9], [8, 9]], choose: 'hosokawa tadaoki murai niwa tsutsui gamo hachiya hori otaG',
  win: 'akai',
  turns: [
    [1, [], K(null, '아케치 미쓰히데는 단바에서 하타노의 성을 한 해 넘게 에워쌌다. 도랑과 울타리를 겹겹이 둘러 짐승도 지나지 못했다. 성안 사람들은 풀과 나뭇잎을 먹고 소와 말을 먹었다. 6월, 하타노 형제 셋이 잡혀 아즈치에서 처형되었다. 8월에는 구로이 성으로 갔다.'), G('akechi')('급히 쳐서 얻는 성보다 기다려서 얻는 성이 많았습니다. 오늘은 저들이 먼저 나올 것입니다. 나오면 바로 따라 들어갑시다.')],
    [4, [come('spear-2')], K(null, '적이 군사를 내보내자, 아케치의 군사가 물러나는 이들에 섞여 바깥 성벽 안까지 밀고 들어갔다.')],
    [8, [], K(null, '이름난 무사 십여 명을 베자 성이 항복했다. 노부나가는 오래 단바에 있으며 거듭 세운 공이 비할 데 없다고 글을 써 주었다. 세 해 뒤, 이 사람의 이름은 다르게 불린다.')],
  ],
});

// 1579년 9월 10일. 미키 성으로 들어가려는 군량
export const hirata = fight('미키로 가는 군량', 'mori', `
  ..f....f.....f
  ..............
  .f....f....ccc
  ...........c..
  ....ccc.......
  ....c.c.......
  ....ccc....c..
  .f....f....ccc
  ..............
  ..f....f.....f`, {
  name: '벳쇼·모리', bonus: 10,
  me: [['hashiba', 1, 5], ['tani', 5, 5]],
  foe: [['besshoJ', 9, 5, 4], ['spear', 8, 3], ['spear', 8, 7], ['infantry', 7, 2], ['infantry', 7, 8], ['cavalry', 10, 1], ['cavalry', 10, 8], ['archer', 9, 3], ['musket', 9, 7], ['musket', 11, 4, 0, 'guard'], ['spear', 7, 5]],
  size: [6, 7], spots: [[2, 4], [2, 6], [3, 5], [1, 4], [1, 6]], choose: 'hidenaga hachisuka kyusaku murai hachiya gamo hori otaG',
  win: 'besshoJ',
  turns: [
    [1, [], K(null, '1579년 9월 10일. 굶주린 미키 성에 군량을 들이려고 하리마의 무리와 모리, 기이의 군사가 한 덩어리로 왔다. 성안에서도 때를 맞추어 나와 다니 오젠의 진을 덮쳤다.'), G('hashiba')('다니 공의 진이 위험합니다! 쌀 한 섬도 성에 들여보내지 마십시오. 한베에가 살아 있었다면 이 길목을 벌써 막아 두었을 텐데….')],
    [3, [weaken(0.8, 'tani')], K(null, '다니 오젠이 전사했다. 하시바가 틈을 보고 달려들었다.')],
    [6, [come('musket-2')], K(null, '벳쇼 진다유와 산다유 등 이름난 이들과 이름 모를 기이, 아키의 무사 수십 명을 베었다. 이 싸움 뒤 미키 성은 더 버틸 힘을 잃었다.')],
  ],
});

// 1579년 10월 15일. 이타미의 바깥 성. 다키가와의 꾀. 그 뒤에 있었던 일은 이야기에서 다룬다.
export const joroduka = fight('조로즈카의 문', 'daimyo', `
  f....f......f.
  ..ccccc..ccccc
  ..c...c..c...c
  .........c...c
  .............c
  .............c
  .........c...c
  ..c...c..c...c
  ..ccccc..ccccc
  f....f......f.`, {
  theme: 'night', name: '아라키', bonus: 9,
  me: [['takigawa', 0, 4]],
  foe: [['nomuraTango', 11, 4, 5, 'hold'], ['spear', 4, 3], ['infantry', 4, 6], ['musket', 6, 3, 0, 'guard'], ['musket', 6, 6, 0, 'guard'], ['infantry', 7, 4], ['spear', 7, 5], ['spear', 9, 4, 0, 'guard'], ['spear', 9, 5, 0, 'guard'], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 6, 0, 'hold']],
  size: [6, 7], spots: [[0, 5], [1, 4], [1, 5], [0, 3], [0, 6], [1, 3]], choose: 'hachiya niwa murai takayama nakagawa gamo hori inaba hosokawa',
  win: 'nomuraTango',
  turns: [
    [1, [], K(null, '9월 2일 밤, 아라키 무라시게는 대여섯 사람만 데리고 이타미를 빠져나갔다. 아내와 아이들, 가신들의 가족은 성에 남았다. 다키가와 가즈마스가 성안의 아시가루 대장 넷을 돌려세워, 10월 15일 조로즈카의 문으로 군사를 들였다.'), G('takigawa')('안쪽 성까지 놀라 달아나는 이들을 따라 들어갑니다. 길이 열린 동안 끝까지 갑시다.')],
    [4, [come('spear-1', 'infantry-2')], K(null, '부모와 아이, 형제를 잃은 이들이 울며 성안으로 뛰어들었다. 성과 마을 사이의 무사 집들이 불탔다.')],
    [7, [], K(null, '노무라 단고가 항복을 빌었으나 받아 주지 않았다. 아라키의 누이인 그의 아내는 성안에서 소식을 듣고, 살아도 산 것이 아니라며 울었다.')],
  ],
});

// 1580년 윤3월. 가가. 시바타
export const nonoichi = fight('노노이치의 강 건너', 'ikko', `
  ..f...rr...f..
  ......rr..cccc
  .f....rr..c..c
  ..........c..c
  ......rr.....c
  ......rr.....c
  ..........c..c
  .f....rr..c..c
  ......rr..cccc
  ..f...rr...f..`, {
  bonus: 10,
  me: [['shibata', 1, 4], ['sakumaMori', 1, 5]],
  foe: [['nonoichiChief', 12, 4, 5, 'hold'], ['spear', 8, 3], ['spear', 8, 6], ['infantry', 9, 2], ['infantry', 9, 7], ['musket', 9, 4], ['musket', 9, 5], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['spear', 11, 5, 0, 'hold']],
  size: [6, 7], spots: [[2, 3], [2, 6], [1, 3], [1, 6], [0, 4]], choose: 'maeda sassa fuwa murai kanemori hori inaba otaG hachiya',
  win: 'nonoichiChief',
  turns: [
    [1, [], K(null, '1580년 윤3월 9일. 에치젠을 맡은 시바타 가쓰이에가 데도리강을 건너 가가로 들어갔다. 봉기한 무리는 노노이치에서 강을 앞에 두고 버텼다.'), G('shibata')('북쪽 일은 우리 몫이다. 여울은 둘. 마타자에몬은 위, 구라노스케는 아래로 가라!')],
    [4, [come('spear-3')], X('nonoichiChief', '백 년을 우리끼리 다스린 땅이다. 다이묘 따위는 없어도 된다!')],
    [7, [], K(null, '무리를 쫓아내고 배 수백 척에 실은 군량을 빼앗았다. 군사는 노토의 경계까지 나아갔다. 무사 없이 백 년 가까이 이어진 가가의 나라가 이렇게 끝났다.')],
  ],
});

// 1581년 3월 25일 밤. 다카텐진
export const takatenjin = fight('다카텐진의 마지막 밤', 'takeda', `
  mmmmccccccmmm
  mmmfc....cfmm
  mmf.c....c.mm
  mm..cc..cc..m
  mf..........f
  m............
  .....f...f...
  .............
  ..f...f.....f
  .............`, {
  theme: 'night', ours: '도쿠가와', bonus: 9,
  me: [['ieyasu', 6, 8]],
  foe: [['okabe', 6, 4, 4], ['spear', 5, 4], ['spear', 8, 4], ['infantry', 4, 4], ['infantry', 9, 4], ['infantry', 7, 3], ['archer', 6, 2], ['archer', 7, 2], ['musket', 6, 1], ['cavalry', 10, 5], ['spear', 3, 5]],
  size: [6, 7], spots: [[5, 8], [7, 8], [4, 7], [8, 7], [6, 7], [3, 8]], choose: 'tadatsugu honda sakakibara ishikawaK murai okudaira otaG niwa inaba',
  win: 'okabe',
  turns: [
    [1, [], K(null, '1581년 3월. 이에야스가 에워싼 다카텐진 성은 절반 넘게 굶어 죽었다. 25일 밤 해시, 남은 이들이 울타리를 뜯고 쏟아져 나왔다.'), G('ieyasu')('굶은 사람도 죽기를 각오하면 무섭습니다. 자리를 지키며 받아 냅시다.')],
    [3, [come('archer-1', 'archer-2', 'musket-1')], X('okabe', '가쓰요리 공은 오지 않으신다. 그래도 나는 이 성의 사람이다. 가자!')],
    [6, [], K(null, '688명을 베었다. 오카베 모토노부도 그 가운데 있었다. 오케하자마 뒤 나루미 성을 지키다 항복했던 그 사람이다. 스무 해가 지나 있었다. 가쓰요리는 끝내 구하러 오지 않아 이름을 잃었다.')],
  ],
});

// 1581년 9월. 이가
export const iga = fight('이가의 네 고을', 'daimyo', `
  mmmff....ffmmm
  mmf........fmm
  mf...f..f...fm
  m......f.....m
  mf..f......f.m
  mm.....f....mm
  mf..f....f..fm
  m............m
  mmf...ff...fmm
  mmmf......fmmm
  mmmmf....fmmmm`, {
  name: '이가', bonus: 10,
  me: [['nobukatsu', 6, 9]],
  foe: [['igaChief', 7, 1, 5, 'guard'], ['archer', 4, 3], ['archer', 9, 3], ['spear', 5, 5], ['spear', 8, 5], ['archer', 3, 6], ['archer', 10, 6], ['infantry', 6, 3], ['infantry', 7, 6], ['musket', 6, 1, 0, 'guard'], ['spear', 8, 1, 0, 'guard']],
  size: [6, 7], spots: [[5, 9], [7, 9], [5, 8], [8, 8], [6, 8], [7, 8]], choose: 'takigawa niwa gamo hori tsutsui murai ikeda hachiya otaG inaba',
  win: 'igaChief',
  turns: [
    [1, [], K(null, '1581년 9월. 노부나가의 둘째 아들 노부카쓰가 이가로 들어갔다. 두 해 전 제멋대로 쳐들어갔다가 크게 지고 아버지에게 꾸지람을 들은 곳이었다. 이번에는 여러 길로 큰 군사가 함께 왔다.'), G('nobukatsu')('이가 사람들은 숲에서 활을 쏘고 사라지오. 지난번에는 그것에 당했소. 숲을 하나씩 비우며 갑시다.')],
    [4, [come('infantry-1')], X('igaChief', '우리에게는 주인이 없다. 지킬 것은 우리 마을뿐이다!')],
    [7, [], K(null, '성과 절, 신사가 남김없이 불탔다. 산으로 달아난 사람들까지 찾아내어, 이름 있는 이만 75명, 그 밖에는 수를 알 수 없이 베었다고 적혀 있다. 노부나가는 10월에 와서 산 위에서 이 고을을 보았다.')],
  ],
});

// 1582년 2월 16일. 도리이 고개. 기소 요시마사
export const torii = fight('도리이 고개의 눈', 'takeda', `
  mmmmmf..fmmmm
  mmmmf....fmmm
  mmmf......fmm
  mmf...ff...fm
  mm..........m
  mmf........fm
  mmmf......fmm
  mmf..f..f..fm
  mm..........m
  mmf...f....fm`, {
  theme: 'snow', ours: '기소·오다', bonus: 9,
  me: [['kiso', 6, 8]],
  foe: [['imafuku', 6, 1, 5, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 4, 3], ['infantry', 8, 3], ['cavalry', 6, 5], ['archer', 5, 2], ['archer', 8, 2], ['infantry', 7, 1, 0, 'guard']],
  size: [5, 6], spots: [[5, 8], [7, 8], [4, 8], [8, 8], [6, 7]], choose: 'inaba murai kanemori otaG satoKii hachiya hori gamo dan',
  win: 'imafuku',
  turns: [
    [1, [], K(null, '1582년 2월. 다케다의 사위 기소 요시마사가 노부나가 편으로 돌아섰다. 가쓰요리가 1만 5천으로 스와에 진을 쳤다. 16일, 이마후쿠 지쿠젠이 도리이 고개로 올라왔다.'), G('kiso')('이 고개는 제 집 마당입니다. 눈 쌓인 비탈로 끌어들여 치겠습니다. 어머니와 아이들을 볼모로 두고 왔으니… 저는 물러설 데가 없습니다.')],
    [4, [come('infantry-3')], K(null, '기소의 군사가 나라이 고개에서 달려 올라가 맞붙었다. 이름난 무사 마흔 남짓을 베었다.')],
    [7, [come('imafuku')], K(null, '고개를 지켜 내자 다케다 쪽 성들이 하나둘 싸우지 않고 비워졌다. 무거운 세금과 부역에 지친 백성들은 제 집에 불을 놓고 이쪽으로 왔다.')],
  ],
});

// 1582년 3월 2일. 다카토
export const takato = fight('다카토 성의 벚나무', 'takeda', `
  mmmccccccccmmm
  mmfc......cfmm
  mf.c......c.fm
  m..c..cc..c..m
  m..c......c..m
  ...ccc..ccc...
  ..............
  rrrrr..rrrrrrr
  rrrrr..rrrrrrr
  ..............
  .f....f....f..`, {
  bonus: 11,
  me: [['nobutada', 6, 9], ['moriN', 5, 9]],
  foe: [['nishina', 6, 1, 5, 'hold'], ['oyamada', 7, 4, 3, 'hold'], ['spear', 5, 6], ['spear', 6, 6], ['infantry', 8, 6], ['spear', 6, 5, 0, 'guard'], ['archer', 4, 5, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['musket', 5, 4, 0, 'hold'], ['cavalry', 11, 6], ['infantry', 5, 1, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['spear', 8, 1, 0, 'hold']],
  size: [7, 8], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [7, 10], [6, 10]], choose: 'kawajiri dan takigawa murai inaba hori otaG satoKii hachiya kanemori',
  win: 'nishina',
  turns: [
    [1, [], K(null, '3월 2일 새벽. 다카토 성에는 가쓰요리의 아우 니시나 고로가 있었다. 세 쪽이 벼랑이고 아래로 큰 강이 흘렀다. 노부타다가 직접 창을 들고 담 곁으로 다가갔다.'), K('nobutada', '울타리를 뜯어라. 담 위로 올라라. 한 번에 들어간다!'), G('moriN')('강에는 여울이 하나뿐입니다. 저와 단이 먼저 건너 문을 두드리겠습니다.')],
    [4, [come('spear-3')], K(null, '모두가 뒤질세라 담을 넘었다. 스와 쇼에몬의 아내는 칼을 뽑아 들고 비할 데 없이 싸웠다. 열대여섯 된 고운 소년은 부엌 구석에서 활로 여럿을 쏘아 맞히고, 살이 떨어지자 칼로 싸우다 죽었다.')],
    [8, [come('nishina')], K(null, '니시나 고로와 오야마다 빗추를 비롯해 400여 명이 죽었다. 이날 저녁 가쓰요리는 새로 지은 성에 불을 놓고 떠났다. 떠날 때 5, 6백이던 무사가 끝에는 마흔한 명이었다.')],
  ],
});

// 1582년 4월 7일. 가와나카지마. 모리 나가요시
export const naganuma = fight('가와나카지마의 봉기', 'takeda', `
  .f....f.....f.
  ..............
  ...rr....f....
  ...rr.........
  ..............
  ..............
  ...rr....f....
  ...rr.........
  ..............
  .f....f.....f.`, {
  name: '시나노 봉기', bonus: 9,
  me: [['moriN', 1, 4]],
  foe: [['imokawa', 12, 5, 5, 'guard'], ['spear', 7, 3], ['spear', 7, 6], ['infantry', 6, 1], ['infantry', 6, 8], ['infantry', 8, 4], ['archer', 9, 3], ['archer', 9, 7], ['cavalry', 10, 1], ['spear', 10, 5]],
  size: [5, 6], spots: [[1, 3], [1, 5], [0, 4], [2, 5], [0, 5]], choose: 'inaba dan murai otaG hori satoKii hachiya kanemori kawajiri',
  win: 'imokawa',
  turns: [
    [1, [], K(null, '4월 7일. 새로 시나노 북쪽을 맡은 모리 나가요시에게 8천 명이 봉기하여 나가누마로 나왔다. 아케치도 하시바도 없는 먼 땅이었다.'), G('moriN')('아버지는 우사야마에서 물러서지 않으셨다. 나도 그렇게 하겠다. 수가 많아도 줄이 없는 무리다. 곧장 뚫는다!')],
    [4, [come('cavalry-1')], K(null, '모리가 틈을 보고 와락 달려들어 7, 8리를 쫓아갔다.')],
    [7, [], K(null, '들에서 1200명 남짓을 베었다. 그리고 오쿠라의 옛 성에서는 여자와 아이 천여 명까지 베었다고 적혀 있다. 이긴 싸움이라 부르기 어려운 일이었다.')],
  ],
});

// 1582년 6월 2일. 혼노지
export const honnoji = fight('혼노지', 'akechi', `
  ...............
  .cccccc.cccccc.
  .c...........c.
  .c..ccc.ccc..c.
  .c..c.....c..c.
  ....c.....c....
  ....c.....c....
  .c..c.....c..c.
  .c..ccc.ccc..c.
  .c...........c.
  .cccccc.cccccc.
  ...............`, {
  theme: 'night',
  me: [['nobunaga', 7, 5], ['ranmaru', 6, 5]],
  foe: [['saitoK', 7, 0, 4], ['akechiS', 7, 11, 4], ['infantry', 0, 5], ['infantry', 0, 6], ['spear', 14, 5], ['spear', 14, 6], ['musket', 6, 0], ['musket', 8, 11], ['archer', 8, 0], ['archer', 6, 11], ['infantry', 9, 0], ['spear', 5, 11], ['spear', 5, 0], ['infantry', 9, 11]],
  size: [6, 7], spots: [[8, 5], [7, 6], [6, 6], [8, 6], [5, 5], [9, 5]], choose: 'takahashi yasuke hariami yuasa yashiro ogura moriB ban',
  win: { hold: 8 },
  turns: [
    [1, [], K(null, '1582년 6월 2일 새벽. 바깥이 시끄러웠다. 아랫사람들의 다툼인 줄 알았으나 함성이 오르고 총알이 날아들었다.'), K('nobunaga', '이것은 모반이냐. 누구의 짓이냐.'), K('ranmaru', '아케치의 사람들로 보입니다.'), K('nobunaga', '어쩔 수 없다.'), G('ranmaru')('모두 안쪽 전각으로 드십시오. 문이 넷입니다. 저희가 한 문씩 막겠습니다.')],
    [3, [], K(null, '마구간에서 스물네 사람이 뛰쳐나가 싸우다 죽었다. 마을에 묵던 유아사와 오구라는 소식을 듣고 적 사이에 섞여 절로 들어와 함께 싸웠다.')],
    [5, [weaken(0.9, 'nobunaga')], K(null, '노부나가는 활을 잡아 두세 번 쏘았다. 때가 되었는지 줄이 끊어졌다. 다음에는 창을 들고 싸우다 팔꿈치를 찔렸다.')],
    [7, [weaken(0.85, 'ranmaru')], K('nobunaga', '여자들은 괜찮다. 어서 나가거라.'), K(null, '곁에 있던 여자들을 내보냈다. 전각에는 이미 불이 번지고 있었다.')],
  ],
});

// 1582년 6월 2일. 니조의 새 궁. 노부타다
export const nijo = fight('니조의 새 궁', 'akechi', `
  ....f.....f...
  .cccccccccccc.
  .c..........c.
  .c..cccc....c.
  .c..c..c......
  .c.....c......
  .c..cccc....c.
  .c..........c.
  .cccccc..cccc.
  ..............
  ....f.....f...`, {
  me: [['nobutada', 6, 5], ['inoko', 6, 4]],
  foe: [['akechiMi', 13, 5, 5, 'guard'], ['akechiS', 12, 4, 3], ['infantry', 13, 4], ['spear', 13, 3], ['infantry', 7, 9], ['spear', 8, 9], ['infantry', 6, 10], ['spear', 9, 10], ['musket', 13, 6], ['archer', 13, 7], ['musket', 7, 10], ['cavalry', 13, 8]],
  size: [6, 7], spots: [[8, 5], [9, 4], [7, 7], [8, 7], [5, 5], [9, 5]], choose: 'saitoShingo mouri dan murai ozawa nonomura fukuzumi shimoishi',
  win: { hold: 8 },
  turns: [
    [1, [], K(null, '묘카쿠지에 묵던 노부타다는 아버지에게 가려 했으나, 무라이 부자가 달려와 말했다. “혼노지는 이미 떨어졌습니다. 니조의 새 궁이 단단하니 그리로 드십시오.” 왕자와 어린 황손은 궁궐로 보냈다.'), K('nobutada', '이런 모반을 하는 자들이 우리를 놓아줄 리 없다. 아랫것들 손에 걸리면 뒷날까지 분할 것이다. 여기서 싸우다 배를 가르겠다.'), G('inoko')('문은 동쪽과 남쪽 둘입니다. 저희가 막을 테니 도련님은 안에 계십시오.')],
    [3, [], K(null, '오자와 로쿠로사부로는 마을에 묵고 있었다. 집주인과 이웃이 숨겨 주겠다고 말렸으나 듣지 않고 궁으로 뛰어들었다. 이웃 사람들이 아쉬워 뒤따라가며 배웅했다. 요시모토를 벤 모리 신스케도 이곳에 있었다.')],
    [5, [come('akechiMi')], K(null, '적이 옆의 고노에 저택 지붕에 올라 담 안을 내려다보며 활과 철포를 쏘았다.')],
    [7, [weaken(0.85, 'nobutada', 'inoko')], K(null, '서로 얼굴을 아는 사이끼리의 싸움이라 칼끝에서 불이 튀었다. 사람은 줄고 불이 번졌다. 노부타다는 마루의 널을 떼고 그 밑에 자기 몸을 감추라 이르고 배를 갈랐다. 스물여섯이었다.')],
  ],
});
