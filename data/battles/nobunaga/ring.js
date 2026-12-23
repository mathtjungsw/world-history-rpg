import { G, K, X, come, fight, sail, startle, weaken } from './kit.js';

// 1571년부터 1573년까지. 사방에서 조여 오던 때부터 오다니까지. 『신장공기』 권4~권6을 따른다.
const HOST = 'murai hanbei shibata sakumaN niwa hashiba takigawa akechi sassa inaba';

// 1571년 5월 6일. 미노우라. 100여 기로 산 뒤를 돌아온 도키치로
export const minoura = fight('미노우라로 달린 백 기', 'azai', `
  mmmmf...f...ss
  mmm.........ss
  mmf...f......s
  mm...........s
  mf.....f...f..
  m.............
  mm..f.........
  mmm......f...s
  mmmf........ss
  mmmmf...f...ss`, {
  bonus: 10,
  me: [['hashiba', 4, 4]],
  foe: [['asaiShichi', 11, 4, 3, 'guard'], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 8, 2], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 9, 8], ['archer', 10, 3], ['archer', 10, 5], ['cavalry', 11, 1]],
  size: [5, 6], spots: [[4, 3], [4, 5], [3, 4], [3, 5], [5, 4]], choose: 'hachisuka kyusaku hanbei murai hidenaga niwa kawajiri otaG ikeda',
  win: 'asaiShichi',
  turns: [
    [1, [], K(null, '1571년 5월 6일. 아자이 시치로가 봉기한 무리 5천을 이끌고 호리와 히구치의 성을 쳤다. 도키치로는 요코야마 성에 군사를 남기고 겨우 백여 기로, 적에게 보이지 않게 산 뒤를 돌아 달려왔다.'), G('hashiba')('합쳐 봐야 우리는 오륙백, 저쪽은 5천. 하지만 저쪽은 줄이 엉성합니다. 뒤쪽부터 하나씩 떼어 먹읍시다.')],
    [4, [], K(null, '히구치의 부하 다라오가 전사하자, 그 소식을 들은 하인 쓰치카와가 적진으로 뛰어들어 뒤를 따랐다.')],
    [7, [come('asaiShichi')], K(null, '봉기한 무리라 끝내 무너졌다. 아자이 나가마사는 얻은 것 없이 군사를 거두었다.')],
  ],
});

// 1571년 5월 16일. 오타구치. 나가시마 첫 싸움에서 물러날 때
export const otaguchi = fight('오타구치의 외길', 'ikko', `
  mmmmff..rrrrr
  mmmmf...rrrrr
  mmmf...rrrrrr
  mmmf...rrrrrr
  mmf...rrrrrrr
  mmf...rrrrrrr
  mmmf...rrrrrr
  mmmf...rrrrrr
  mmmmf...rrrrr
  mmmm....rrrrr
  mmmmm...rrrrr
  mmmmm...rrrrr`, {
  me: [['shibata', 5, 4], ['ujiie', 4, 5]],
  foe: [['spear', 6, 0], ['infantry', 5, 0], ['infantry', 7, 1], ['musket', 6, 1], ['spear', 5, 1], ['musket', 4, 1], ['archer', 3, 7], ['infantry', 4, 8, 0, 'guard'], ['spear', 5, 10, 0, 'guard'], ['spear', 7, 10, 0, 'guard'], ['infantry', 6, 10, 0, 'guard'], ['musket', 6, 11, 0, 'guard']],
  size: [5, 6], spots: [[5, 5], [5, 6], [4, 6], [4, 4]], choose: 'inaba murai hanbei niwa takigawa ikeda kawajiri hachiya otaG',
  win: { reach: [[5, 11], [6, 11], [7, 11]], to: '산 아래 들' },
  turns: [
    [1, [], K(null, '동생 히코시치가 나가시마의 봉기에 몰려 배를 가른 지 반년. 5월 12일 세 길로 나가시마를 쳤으나 얻은 것이 없었다. 16일 물러날 때, 오른쪽은 큰 강, 왼쪽은 산비탈인 외길에 적이 활과 철포를 미리 보내 두었다.'), G('shibata')('뒤는 내가 막는다. 말 한 필 지날 길이니 앞사람이 멈추면 다 죽는다. 걸어라!')],
    [3, [weaken(0.85, 'shibata')], K(null, '적이 와락 달려들어 시바타 가쓰이에가 다치고 물러났다. 두 번째로 우지이에 보쿠젠이 뒤를 맡았다.')],
    [6, [weaken(0.82, 'ujiie')], K(null, '미노의 세 사람 가운데 하나였던 우지이에 보쿠젠과 그의 가신 여럿이 이 길에서 전사했다.')],
  ],
});

// 1571년 9월 1일. 시무라
export const shimura = fight('시무라 성', 'ikko', `
  f......f.....f
  ...cccccccc...
  ...c......c...
  .f.c......c.f.
  ..............
  ..............
  .f.c......c.f.
  ...c......c...
  ...cccccccc...
  f......f.....f`, {
  bonus: 9,
  me: [['nobunaga', 1, 4], ['sakumaN', 1, 5]],
  foe: [['shimuraChief', 7, 4, 4, 'hold'], ['spear', 3, 4, 0, 'guard'], ['spear', 3, 5, 0, 'guard'], ['archer', 3, 3, 0, 'guard'], ['archer', 3, 6, 0, 'guard'], ['infantry', 2, 1], ['infantry', 2, 8], ['musket', 5, 4, 0, 'hold'], ['musket', 5, 5, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['infantry', 10, 5, 0, 'guard']],
  size: [6, 7], spots: [[1, 3], [1, 6], [0, 4], [0, 5], [0, 3]], choose: 'niwa shibata murai hanbei hashiba takigawa akechi sassa inaba otaG',
  win: 'shimuraChief',
  turns: [
    [1, [], K(null, '9월 1일. 봉기한 무리가 든 시무라 성을 노부나가가 보는 앞에서 네 장수가 사방으로 쳤다.'), G('sakumaN')('문이 좁아 서로 엉키기 쉽습니다. 총과 활로 문지기를 먼저 떼어 내시지요.')],
    [4, [come('musket-1', 'musket-2')], X('shimuraChief', '물러나면 극락이 없다. 앞으로 가라!')],
    [7, [], K(null, '성을 깨뜨리고 670명을 베었다. 이것을 본 이웃 오가와 성은 인질을 내고 항복했다. 군사는 곧 서쪽으로 향했다. 어디로 가는지 아무도 몰랐다.')],
  ],
});

// 1572년 11월 3일. 도라고젠산. 하시바가 지키던 둑
export const toragoze = fight('도라고젠산의 둑', 'azai', `
  mmmff....f...m
  mmf..........m
  mf....f....f..
  m.............
  cc.......f....
  cc............
  m.............
  mf....f....f..
  mmf..........m
  mmmff....f...m`, {
  name: '아자이·아사쿠라', bonus: 10,
  me: [['hashiba', 2, 4], ['hidenaga', 2, 5]],
  foe: [['asaiShichi', 9, 5, 2], ['infantry', 7, 3], ['infantry', 7, 6], ['spear', 8, 2], ['spear', 8, 7], ['cavalry', 10, 3], ['cavalry', 10, 8], ['archer', 11, 4], ['archer', 11, 6], ['asakuraVan', 12, 5, 3, 'guard']],
  size: [5, 6], spots: [[3, 3], [3, 6], [2, 3], [2, 6]], choose: 'hachisuka kyusaku hanbei murai niwa kawajiri otaG inaba ikeda',
  win: 'asaiShichi asakuraVan',
  turns: [
    [1, [], K(null, '노부나가는 오다니 성 코앞의 도라고젠산에 요새를 짓고 하시바 히데요시를 두었다. 요코야마까지 이어지는 길을 닦고 둑을 쌓았다. 11월 3일, 그 둑을 헐려고 아자이와 아사쿠라가 나왔다.'), G('hashiba')('저 둑이 없어지면 우리 밥줄이 끊깁니다. 한 삽도 못 뜨게 합시다!')],
    [4, [], K(null, '앞장선 아자이 시치로를 맞아 한참을 싸우다 밀어냈다.')],
    [7, [come('asakuraVan')], K(null, '적은 이름난 이들을 잃고 물러났다. 산 위 요새는 더 단단해졌다. 이 겨울, 동쪽에서 다케다 신겐이 움직였다.')],
  ],
});

// 1572년 12월 22일. 미카타가하라
export const mikata = fight('미카타가하라의 겨울 해', 'takeda', `
  ..f....f....f..
  ...............
  f...f.....f...f
  ...............
  ......f........
  ...............
  .f.........f...
  .......f.......
  ...............
  mmmm..f....mmmm
  mmmmmm...mmmmmm
  mmmmmmcccmmmmmm`, {
  me: [['ieyasu', 7, 5], ['hirateN', 5, 5]],
  foe: [['shingen', 7, 0, 5, 'guard'], ['yamagata', 3, 1, 3], ['baba', 11, 1, 3], ['cavalry', 1, 3], ['cavalry', 13, 3], ['cavalry', 5, 1], ['cavalry', 9, 1], ['spear', 4, 3], ['spear', 10, 3], ['infantry', 8, 2], ['cavalry', 7, 10, 0, 'guard'], ['spear', 6, 10, 0, 'guard'], ['spear', 8, 10, 0, 'guard']],
  size: [6, 7], spots: [[6, 6], [8, 6], [9, 5], [6, 5], [8, 5]], choose: 'tadatsugu honda sakakibara ishikawaK sakumaN murai otaG kawajiri takigawa',
  win: { reach: [[6, 11], [7, 11], [8, 11]], to: '하마마쓰 성문' },
  ours: '도쿠가와·오다',
  turns: [
    [1, [], K(null, '1572년 12월 22일. 다케다 신겐이 하마마쓰 성 앞을 지나 미카타가하라로 나아갔다. 이에야스가 성을 나와 맞섰다. 노부나가가 보낸 사쿠마와 히라테도 함께 있었다.'), G('ieyasu')('성 앞을 지나가는데 가만히 있을 수는 없었소. 그러나 이길 수 없는 싸움이오. 남쪽 성문까지 물러납시다.')],
    [3, [weaken(0.82, 'hirateN')], K(null, '다케다는 ‘물 건너는 이’라 부르는 3백 명을 앞세워 돌을 던지게 하고 북을 울리며 밀려왔다. 첫 싸움에 히라테 나가마사가 전사했다.')],
    [6, [come('shingen')], K(null, '노부나가에게 쫓겨나 이에야스에게 와 있던 옛 시동 네 사람도 나란히 싸우다 죽었다. 기요스의 갑옷장수 다마코시 산주로는 돌아가라는 말을 듣고도 “여기서 돌아가면 뒤에 할 말이 없다”며 함께 싸우다 죽었다. 스물네댓 살이었다.'), K(null, '이에야스는 외길을 막아선 적을 말 위에서 활로 쏘아 넘어뜨리고 빠져나가 성을 지켰다.')],
  ],
});

// 1573년 2월 29일. 이마카타타. 호수의 배 싸움
export const imakatata = sail('이마카타타의 호수', 'daimyo', `
  ssssssssssssss
  ssssssssssfmms
  sssssssssssfms
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  ssssssssssssss
  sssssssssssfms
  ssssssssssfmms
  ssssssssssssss`, {
  name: '장군', bonus: 9,
  me: [['akechi', 2, 4]],
  foe: [['kojoin', 11, 4, 3, 'hold'], ['seki', 7, 3], ['seki', 7, 6], ['atake', 8, 4], ['seki', 8, 1], ['seki', 8, 8], ['atake', 10, 5, 0, 'hold'], ['seki', 10, 3, 0, 'hold']],
  size: [4, 5], spots: [[2, 3], [2, 5], [1, 4], [3, 6]], choose: 'niwa murai hanbei hachiya hosokawa otaG kawajiri takigawa',
  win: 'kojoin',
  turns: [
    [1, [], K(null, '1573년 2월. 노부나가가 세운 장군 요시아키가 노부나가를 등졌다. 장군 편이 된 이시야마 성은 사흘 만에 헐렸고, 29일에는 호숫가 이마카타타를 쳤다. 아케치 미쓰히데가 방패를 두른 배를 타고 동쪽에서 다가갔다.'), G('akechi')('배에서는 산도 숲도 없습니다. 큰 배는 두 칸까지 쏘고, 작은 배는 붙어야 싸웁니다. 붙기 전에 쏘아 줄이십시오.')],
    [4, [come('seki-5')], X('kojoin', '장군의 부름을 받았다. 물러설 수 없다!')],
    [6, [], K(null, '진시부터 싸워 오시에 아케치가 담을 넘었다. 이 싸움으로 시가 고을이 가라앉고, 미쓰히데는 사카모토에 성을 두었다.')],
  ],
});

// 1573년 7월 18일. 마키시마
export const makishima = fight('우지강을 건너 마키시마로', 'daimyo', `
  f....f......f.
  ..............
  .....f....f...
  rrr.rrrrrr.rrr
  rrr.rrrrrr.rrr
  ...cccccccc...
  ...c......c...
  ...c......c...
  ...........c..
  .f.c......c.f.
  ...cccccccc...`, {
  name: '장군', bonus: 10,
  me: [['nobunaga', 6, 1], ['inaba', 4, 1]],
  foe: [['yoshiaki', 7, 8, 3, 'hold'], ['spear', 3, 5, 0, 'guard'], ['spear', 10, 5, 0, 'guard'], ['infantry', 2, 5], ['infantry', 11, 5], ['archer', 5, 5, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['musket', 6, 6, 0, 'hold'], ['spear', 6, 8, 0, 'hold'], ['cavalry', 1, 8], ['infantry', 8, 7, 0, 'hold']],
  size: [6, 7], spots: [[3, 1], [7, 1], [10, 1], [9, 1], [5, 1]], choose: 'akechi hosokawa hashiba araki murai niwa shibata sakumaN gamo hachiya',
  win: 'yoshiaki',
  turns: [
    [1, [], K(null, '7월 18일. 장군 요시아키가 우지강 가운데 섬 마키시마에 들어갔다. 천하에 이만한 곳이 없다고 여긴 자리였다. 물이 넘실거려 모두 머뭇거리자, 노부나가가 말했다.'), K('nobunaga', '미룰 일이 아니다. 내키지 않으면 내가 먼저 건너겠다.'), G('inaba')('겐페이 때의 옛일처럼 뵤도인 앞과 위쪽 여울, 두 길로 건너겠습니다.')],
    [4, [come('cavalry-1')], K(null, '사시에 두 길에서 한꺼번에 강을 건너 고함을 질렀다. 담을 허물고 불을 놓으며 치고 들어갔다.')],
    [7, [weaken(0.88, 'yoshiaki')], K(null, '요시아키는 어린 아들을 인질로 내고 항복했다. “원한은 은혜로 갚는다. 뒷사람의 비웃음에 맡기겠다.” 노부나가는 목숨을 살려 와카에로 보냈다. 240년 가까이 이어진 아시카가 장군의 시대가 저물었다.')],
  ],
});

// 1573년 7월 말. 요도 성. 이와나리 지카라
export const yodo = fight('요도 성의 맞붙이', 'daimyo', `
  rrrrrrrrrrrrr
  r..ccccccccc.
  r..c.......c.
  r..c.......c.
  ...........c.
  ...........c.
  r..c.......c.
  r..c.......c.
  r..ccccccccc.
  rrr...rrrrrrr
  ..f....f.....`, {
  name: '미요시', bonus: 9,
  me: [['hosokawa', 1, 4]],
  foe: [['iwanari', 8, 5, 4], ['spear', 3, 4, 0, 'guard'], ['spear', 3, 5, 0, 'guard'], ['archer', 3, 3, 0, 'guard'], ['archer', 3, 6, 0, 'guard'], ['infantry', 5, 4, 0, 'hold'], ['infantry', 5, 5, 0, 'hold'], ['musket', 6, 3, 0, 'hold'], ['cavalry', 7, 6, 0, 'hold']],
  size: [5, 6], spots: [[1, 5], [1, 3], [1, 6], [0, 4], [0, 5]], choose: 'murai hanbei akechi niwa araki hachiya otaG gamo ikeda',
  win: 'iwanari',
  turns: [
    [1, [], K(null, '이와나리 지카라가 요도 성에 들었다. 7월 말 호소카와 후지타카가 치러 갔고, 히데요시의 꾀로 성안의 두 사람이 마음을 돌렸다.'), G('hosokawa')('칠 때를 맞추어 안에서 문을 닫기로 했소. 이와나리는 밖으로 나와 싸울 수밖에 없을 것이오.')],
    [3, [come('iwanari', 'cavalry-1')], K(null, '이와나리가 뛰쳐나간 뒤 등 뒤에서 문이 닫혔다. 그는 이리 베고 저리 베며 싸웠다.')],
    [6, [], K(null, '호소카와의 부하 시모즈 곤나이가 그와 맞붙어 강물에 함께 굴러떨어졌고, 물속에서 머리를 베었다. 노부나가는 입고 있던 겉옷을 벗어 시모즈에게 입혀 주었다.')],
  ],
});

// 1573년 8월 12일. 오즈쿠. 비바람 속에 앞장선 노부나가
export const ozuku = fight('오즈쿠의 비바람', 'asakura', `
  mmmmccccccmmmm
  mmmmc....cmmmm
  mmmfc....cfmmm
  mmf.cc..cc.fmm
  mm..........mm
  mf..f....f..fm
  m............m
  mm..f....f..mm
  mmf........fmm
  mmmf......fmmm
  mmmmf....fmmmm`, {
  theme: 'night', bonus: 10,
  me: [['nobunaga', 6, 9]],
  foe: [['yakuzuChief', 7, 1, 4, 'hold'], ['spear', 6, 5], ['infantry', 4, 5], ['infantry', 9, 5], ['archer', 5, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['spear', 6, 3, 0, 'hold'], ['spear', 7, 3, 0, 'hold'], ['musket', 6, 2, 0, 'hold'], ['infantry', 11, 6]],
  size: [6, 7], spots: [[5, 9], [7, 9], [8, 9], [6, 8], [7, 8], [5, 8]], choose: 'sassa kawajiri murai hanbei gamo niwa takigawa ikeda otaG hachiya',
  win: 'yakuzuChief',
  turns: [
    [1, [], K(null, '8월. 아사쿠라 요시카게가 오다니를 구하러 내려왔다. 노부나가가 산 위의 오즈쿠를 빼앗으면 그 길이 끊긴다. 12일 밤, 비바람이 심해 적이 마음을 놓은 사이에 노부나가가 곁의 군사만 데리고 앞장서 올랐다.'), G('nobunaga')('이런 밤에 누가 오겠느냐고 생각할 때 가야 한다. 산길은 하나다. 소리 내지 말고 붙어라.')],
    [2, [startle('asakura')], X('yakuzuChief', '빗소리… 가 아니다! 불을 밝혀라!')],
    [7, [], K(null, '성을 지키던 이들이 항복했다. 노부나가는 죽이지 않고 놓아주었다. 성이 떨어진 것을 요시카게가 알아야 달아날 터였기 때문이다. “오늘 밤 반드시 달아난다. 놓치지 마라.” 그는 여러 번 말했다.')],
  ],
});

// 1573년 8월 13~14일. 도네 고개의 추격
export const tonezaka = fight('도네 고개의 추격', 'asakura', `
  mmmmm..mmmmmmm
  mmmm...fmmmmmm
  mmmf....fmmmmm
  mmm..f...fmmmm
  mmmf......mmmm
  mmmmf..f...mmm
  mmmmm......fmm
  mmmmf...f...mm
  mmmf........mm
  mmf...f....fmm
  mm..........mm
  mmf...f...fmmm`, {
  bonus: 9,
  me: [['nobunaga', 6, 10]],
  foe: [['yoshikage', 6, 1, 3, 'guard'], ['innami', 6, 5, 2], ['infantry', 6, 8], ['infantry', 9, 7], ['spear', 5, 7], ['spear', 9, 5], ['archer', 7, 6], ['cavalry', 8, 4], ['archer', 6, 3, 0, 'guard'], ['spear', 5, 2, 0, 'guard'], ['infantry', 7, 2, 0, 'guard']],
  size: [6, 7], spots: [[5, 10], [7, 10], [5, 9], [7, 9], [8, 10], [4, 10]], choose: 'maeda sassa murai hanbei hashiba shibata takigawa gamo niwa ikeda',
  win: 'yoshikage',
  turns: [
    [1, [], K(null, '13일 밤. 짐작대로 요시카게가 달아났다. 그러나 앞장서야 할 장수들이 머뭇거려, 노부나가가 먼저 달려 나갔다. 뒤늦게 온 이들이 용서를 빌었다. “몇 번이나 일렀는데 놓쳤으니, 내가 앞설 수밖에 없지 않느냐.”'), G('nobunaga')('갈림길에서 도네 고개로 가라. 이름난 자들은 주인이 달아난 쪽으로 간다. 고개를 넘기 전에 따라잡는다.')],
    [4, [come('cavalry-1', 'spear-2')], K(null, '아사쿠라의 이름난 무사들이 돌아서서 싸우고 또 돌아서서 싸웠다. 나카무라, 가와이, 그리고 미노에서 쫓겨난 사이토 다쓰오키도 이 길에서 죽었다. 벤 머리가 3천이 넘었다.')],
    [7, [come('yoshikage')], K(null, '가네마쓰 마타시로가 맨발에 피투성이로 머리를 들고 왔다. 노부나가는 늘 허리에 차고 다니던 짚신을 풀어 주었다. “이럴 때 쓰려고 차고 다녔다.”'), K(null, '사로잡힌 인나미 야로쿠자에몬은 살려 주겠다는 말을 듣고 큰 소리로 옛일을 이야기한 뒤, 벗들이 모두 죽었는데 살 수 없다며 배를 갈랐다.')],
  ],
});

// 1573년 8월 27~28일. 오다니
export const odani = fight('오다니, 가운데 성곽', 'azai', `
  mmmcccccccmmm
  mmmc.....cmmm
  mmmc.....cmmm
  mmfccc.cccfmm
  mmmc.....cmmm
  mm.c.....c.mm
  m........c..m
  m..ccc.ccc..m
  mf...f.f...fm
  ..f.......f..
  .............
  f...f...f...f`, {
  bonus: 11,
  me: [['hashiba', 6, 10], ['hidenaga', 5, 10]],
  foe: [['azai', 6, 1, 4, 'hold'], ['hisamasa', 7, 5, 2, 'hold'], ['spear', 6, 8], ['infantry', 3, 8], ['infantry', 9, 8], ['spear', 6, 7, 0, 'guard'], ['archer', 5, 7, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['musket', 5, 5, 0, 'hold'], ['spear', 6, 3, 0, 'hold'], ['archer', 5, 2, 0, 'hold'], ['infantry', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[7, 10], [4, 10], [8, 10], [5, 9], [7, 9]], choose: 'hanbei kyusaku murai niwa shibata kawajiri otaG hachiya gamo inaba',
  win: 'hisamasa azai',
  turns: [
    [1, [], K(null, '8월 27일 밤. 히데요시가 가운데 성곽인 교고쿠 마루로 올라가 아버지 히사마사와 아들 나가마사 사이를 끊었다.'), G('hashiba')('아버지와 아들이 서로 못 돕게 되었습니다. 아래쪽 히사마사부터. …나가마사 공은, 될 수 있으면 살려서 모시고 싶습니다만.')],
    [4, [come('spear-1')], K(null, '히사마사가 먼저 배를 갈랐다. 늘 곁에서 춤추던 쓰루마쓰 다유가 목을 쳐 드리고, 같은 자리에 앉는 것은 죄송하다며 마루 아래로 내려가 뒤따랐다.')],
    [8, [come('infantry-3')], K(null, '28일 노부나가가 직접 올라왔고, 나가마사도 배를 갈랐다. 노부나가의 매제였다. 열 살 난 맏아들은 찾아내어 세키가하라에서 처형했다. 오래 쌓인 원한을 풀었다고 이 책은 적었다.')],
  ],
});

// 1573년 10월 25일. 나가시마에서 두 번째로 물러날 때
export const tado = fight('다도산의 비', 'ikko', `
  rrrrf....fmmm
  rrrrr....fmmm
  rrrrrr...fmmm
  rrrrrr....fmm
  rrrrrrr...fmm
  rrrrrr....fmm
  rrrrrr...fmmm
  rrrrr....fmmm
  rrrrr...f.fmm
  rrrrr...fmmmm
  rrrrrr...mmmm
  rrrrrr...mmmm`, {
  theme: 'snow',
  me: [['nobunaga', 8, 5], ['hayashiS', 7, 4]],
  foe: [['spear', 7, 0], ['infantry', 6, 0], ['infantry', 8, 0], ['archer', 7, 1], ['archer', 8, 1], ['spear', 6, 1], ['archer', 9, 1], ['archer', 8, 9, 0, 'guard'], ['archer', 8, 2], ['spear', 7, 10, 0, 'guard'], ['spear', 6, 10, 0, 'guard'], ['infantry', 8, 10, 0, 'guard']],
  size: [6, 7], spots: [[7, 5], [8, 6], [7, 6], [6, 5], [8, 4]], choose: 'murai hanbei niwa shibata takigawa hachiya inaba sakumaN otaG gamo',
  win: { reach: [[6, 11], [7, 11], [8, 11]], to: '산 아래 들' },
  turns: [
    [1, [], K(null, '10월 25일. 북이세의 성들을 받아 내고 물러나는 길, 왼쪽은 다도산, 오른쪽은 큰 강과 갈대밭인 외길에 나가시마의 무리가 앞질러 나와 활과 철포를 쏘았다.'), G('hayashiS')('제가 뒤에 남겠습니다. 비가 와서 양쪽 다 총을 못 쓰게 되었습니다. 지금 내려가십시오.')],
    [3, [weaken(0.85, 'hayashiS')], K(null, '하야시 신지로가 몇 번이고 돌아서서 막았다. 가토 지로자에몬은 쏘는 살마다 헛되지 않았다. 두 사람 모두 이 길에서 전사했다.')],
    [6, [], K(null, '한낮부터 저물 때까지 비바람이 몰아쳐, 짐을 나르던 이들 가운데 얼어 죽은 사람까지 있었다. 노부나가는 밤에 오가키 성에 닿았다. 나가시마는 또 남았다.')],
  ],
});

// 1573년 11월. 와카에. 미요시 요시쓰구
export const wakae = fight('와카에의 마지막 미요시', 'daimyo', `
  .f....f....f.
  ..cccccccc...
  ..c......c.f.
  ..c......c...
  .............
  .............
  ..c......c...
  ..c......c.f.
  ..cccccccc...
  .f....f....f.`, {
  name: '미요시', bonus: 9,
  me: [['sakumaN', 12, 4]],
  foe: [['yoshitsugu', 4, 4, 5], ['spear', 9, 3, 0, 'guard'], ['spear', 9, 6, 0, 'guard'], ['infantry', 8, 4, 0, 'hold'], ['infantry', 8, 5, 0, 'hold'], ['archer', 7, 3, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['musket', 6, 4, 0, 'hold'], ['spear', 5, 5, 0, 'hold']],
  size: [5, 6], spots: [[12, 5], [11, 4], [11, 5], [12, 3], [12, 6]], choose: 'murai hanbei akechi hosokawa niwa araki hachiya gamo otaG',
  win: 'yoshitsugu',
  turns: [
    [1, [], K(null, '11월. 쫓겨난 장군을 맞아들였던 미요시 요시쓰구가 와카에 성에서 버텼다. 가로 셋이 등을 돌려 사쿠마 노부모리의 군사를 천수각 아래까지 들였다.'), G('sakumaN')('안에서 문을 열어 주기로 했습니다. 큰 싸움은 아니어도, 몰린 사람은 무섭게 싸우는 법이지요.')],
    [3, [come('infantry-1', 'infantry-2')], X('yoshitsugu', '…가로들이 문을 열었다고? 그렇다면 더 기다릴 것도 없구나.')],
    [5, [come('yoshitsugu', 'spear-3')], K(null, '요시쓰구는 아내와 아이들을 제 손으로 보내고 뛰쳐나와 여러 사람을 다치게 했다. 그러고는 배를 십자로 갈랐다. 비할 데 없는 솜씨이고 슬픈 모습이었다고 적혀 있다.')],
  ],
});
