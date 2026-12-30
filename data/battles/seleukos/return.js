import { D, EAST, G, J, KING, RETURN, S, X, Y, but, come, fight, startle, weaken } from './kit.js';

// 기원전 312~305년. 천 명으로 돌아온 바빌론에서 인더스강까지

// 기원전 312년. 쇠말뚝과 코끼리.
export const gaza = fight('가자의 쇠말뚝', 'macedon', `
  ..............f
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  ...............
  f..............
  ...............
  .....f.........`, {
  us: '프톨레마이오스군', name: '데메트리오스군', theme: 'sand',
  me: [['seleukos', 9, 8], ['ptolemaios', 7, 8]],
  foe: [['demetriosSL', 10, 2, 3], ['peithonI', 8, 2, 2], ['boiotosSL', 12, 2, 1], ['andronikosSL', 2, 3, 1, 'guard'], ['elephant', 9, 4], ['elephant', 11, 4], ['cavalry', 13, 3], ['spear', 6, 3], ['spear', 4, 3], ['archer', 10, 3]],
  size: [6, 9], spots: [[8, 8], [10, 8], [6, 8], [11, 8], [5, 8], [8, 9], [9, 9], [10, 9]], choose: 'menonSL menelaosSL zoilosSL belesSL kallipposSL patroklesI polykleitosSL myrmidonSL',
  win: 'peithonI demetriosSL',
  turns: [
    [1, [], D(null, '기원전 312년, 가자. 스물두 살쯤의 데메트리오스가 갑옷을 입고 나타나자 진영이 조용해졌다. 다들 이 젊은이가 떨고 있지는 않은지 보았다.'), D(null, '프톨레마이오스와 셀레우코스는 강한 기병을 오른쪽으로 옮기고, 쇠를 박아 사슬로 이은 말뚝을 앞에 늘어놓게 했다. 코끼리의 부드러운 발바닥을 노린 것이었다.'), G('코끼리는 평평한 땅을 좋아한다. 오늘은 안 평평할 거다. 말뚝 뒤에서 기다려라!')],
    [3, [come('elephant-1', 'elephant-2', 'cavalry-1', 'boiotosSL', 'demetriosSL')], D(null, '창이 부러지자 칼로 싸웠다. 이름난 장군들이 병사들과 같은 자리에서 소리를 지르며 싸웠다.'), X('peithonI', '셀레우코스, 바빌론은 잘 있네. 자네 정원의 오리도. 미안하네, 명령이라서.')],
    [6, [startle('macedon'), weaken(0.8, 'demetriosSL', 'peithonI')], D(null, '코끼리가 말뚝을 밟고 비명을 질렀다. 몰이꾼들이 화살에 쓰러지자 짐승들은 돌아서지도 나아가지도 못했다.'), X('demetriosSL', '돌아서지 마라! 내가 여기 있다! …아무도 없나?')],
  ],
});

// 기원전 311년. 친구들이 갇힌 성채.
export const babylon = fight('바빌론의 성채', 'macedon', `
  sscccccccccss
  ssc.......css
  ssc..c.c..css
  ssc.......css
  sscccc.ccccss
  ss.........ss
  ss.f.....f.ss
  ss.........ss
  ss.........ss
  ss..f...f..ss
  ss.........ss`, {
  us: '셀레우코스군', name: '바빌론 수비대', theme: 'sand',
  me: [['seleukos', 6, 8], ['polyarchosSL', 7, 8]],
  foe: [['diphilosSL', 6, 1, 2, 'hold'], ['gaolerSL', 6, 3, 1, 'guard'], ['archer', 4, 3, 0, 'hold'], ['archer', 8, 3, 0, 'hold'], ['spear', 5, 5], ['spear', 7, 5], ['infantry', 4, 5], ['infantry', 8, 5]],
  size: [5, 7], spots: [[5, 8], [4, 8], [8, 8], [5, 9], [6, 9], [7, 9], [5, 7]], choose: RETURN,
  win: 'gaolerSL diphilosSL',
  turns: [
    [1, [], D(null, '기원전 311년, 셀레우코스가 바빌론에 들어서자 사람들이 떼 지어 나와 맞았다. 네 해 동안 그가 어떻게 다스렸는지를 기억한 것이다. 폴리아르코스는 무장한 병사 천여 명을 데리고 왔다.'), X('polyarchosSL', '천 명입니다! 나오면서 문은 안 잠갔습니다. 혹시 몰라서요.'), G('성채 안에 내 친구들과 시동 아이들이 갇혀 있다. 불은 쓰지 마라. 문으로 들어간다!')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], X('diphilosSL', '안티고노스께서 천 명을 보고 도망갔다는 소리를 들을 수는 없다!')],
    [6, [startle('macedon'), weaken(0.82, 'diphilosSL', 'gaolerSL')], X('gaolerSL', '대장님, 갇힌 아이들이 안에서 노래를 부릅니다. 밖에서 따라 부르고 있고요. 이거 어떡합니까?')],
  ],
});

// 기원전 311년. 갈대밭의 하룻밤.
export const reeds = fight('갈대밭의 삼천 명', 'macedon', `
  ..............
  ..f........f..
  ..............
  ..............
  ....f....f....
  ..............
  ff..........ff
  fff........fff
  fffff.rr.fffff
  ssss..rr..ssss
  ssss......ssss`, {
  us: '셀레우코스군', name: '니카노르군', theme: 'sand', build: 'classic',
  me: [['seleukos', 6, 8]],
  foe: [['nikanorSL', 7, 1, 3, 'guard'], ['euagrosSL', 5, 3, 2], ['infantry', 4, 4], ['infantry', 9, 4], ['cavalry', 11, 3], ['cavalry', 2, 3], ['spear', 6, 2], ['spear', 8, 2], ['archer', 7, 3]],
  size: [6, 8], spots: [[5, 8], [8, 8], [5, 9], [8, 9], [4, 9], [9, 9], [5, 10]], choose: RETURN,
  win: 'euagrosSL nikanorSL', names: { infantry: '페르시아 보병' },
  turns: [
    [1, [], D(null, '메디아의 총독 니카노르가 보병 만 명과 기병 칠천 명을 이끌고 왔다. 셀레우코스에게는 보병 삼천 명 남짓과 기병 사백 명이 전부였다. 그는 티그리스강을 건너 강가의 갈대밭에 숨었다.'), D(null, '강가에 온 니카노르는 적이 보이지 않자 왕의 역참 옆에 진을 쳤다. 파수도 제대로 세우지 않았다.'), G('재채기하는 사람은 내일 설거지다. 불이 꺼지면 대장의 천막으로 곧장 간다!')],
    [3, [come('infantry-1', 'infantry-2', 'euagrosSL')], X('euagrosSL', '갈대가 걸어온다! 아니, 사람이다! 일어나라, 신발은 나중에 신어라!')],
    [6, [startle('macedon'), weaken(0.78, 'nikanorSL', 'euagrosSL')], D(null, '페르시아 병사들을 이끌던 에우아그로스와 다른 장수들이 쓰러지자 어둠 속의 진영은 길을 잃었다.'), X('nikanorSL', '몇 명이냐! 삼만이냐, 오만이냐! …삼천? 그럴 리가 있느냐!')],
  ],
});

// 기원전 311년 무렵. 메디아의 고개.
export const media = fight('메디아의 니카노르', 'macedon', `
  mmmf......fmmm
  mm..........mm
  m....m..m....m
  m............m
  ...f......f...
  ..............
  m............m
  mm..f....f..mm
  m............m
  ..............
  mm..........mm`, {
  us: '셀레우코스군', name: '니카노르군',
  me: [['seleukos', 6, 8], ['patroklesI', 7, 8]],
  foe: [['nikanorSL', 6, 1, 3], ['ekbatanaSL', 9, 2, 1, 'guard'], ['cavalry', 4, 3], ['cavalry', 10, 3], ['cavalry', 7, 3], ['horsearcher', 3, 1], ['spear', 6, 3], ['infantry', 5, 1], ['archer', 8, 1]],
  size: [6, 8], spots: [[5, 8], [8, 8], [4, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9]], choose: EAST,
  win: 'ekbatanaSL nikanorSL',
  turns: [
    [1, [], D(null, '갈대밭의 밤 뒤로 니카노르의 병사들은 거의 다 셀레우코스에게 넘어왔다. 그는 사람들에게 너그러웠고, 메디아와 수사와 그 이웃 땅이 쉽게 그의 것이 되었다.'), S(null, '아피아노스는 셀레우코스가 이 땅을 얻을 때 총독 니카노르를 싸움터에서 제 손으로 쓰러뜨렸다고 적었다.'), G('니카노르에게 말이 아직 많다. 고개 사이로 끌어들여 하나씩 상대하자!')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-1')], X('nikanorSL', '갈대가 없는 데서 다시 붙자! 여기는 풀 한 포기까지 내가 세어 봤다!')],
    [6, [startle('macedon'), weaken(0.82, 'nikanorSL', 'ekbatanaSL')], X('seleukos', '니카노르! 항복해라. 자네 병사들이 저녁에 뭘 먹는지 내가 다 안다. 우리 밥을 먹거든!')],
  ],
});

// 기원전 309년. 갑옷을 입고 잔 밤.
export const dawn = fight('갑옷을 입고 잔 밤', 'macedon', `
  ..f.........f..
  ...............
  ....f.....f....
  ...............
  ...............
  ...............
  ...............
  ...............
  f.............f
  ...............
  ...f.......f...`, {
  us: '셀레우코스군', name: '안티고노스군', theme: 'sand',
  me: [['seleukos', 7, 8], ['patroklesI', 6, 8]],
  foe: [['antigonosSL', 7, 1, 3, 'guard'], ['archelaosSL', 5, 3, 2], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 3, 3], ['infantry', 11, 3], ['cavalry', 12, 2], ['cavalry', 2, 2], ['archer', 7, 2], ['elephant', 10, 2]],
  size: [6, 9], spots: [[8, 8], [5, 8], [9, 8], [4, 8], [6, 9], [7, 9], [8, 9], [10, 8]], choose: EAST,
  win: 'archelaosSL antigonosSL',
  turns: [
    [1, [], Y(null, '안티고노스와 온종일 싸웠지만 승부가 나지 않았다. 해가 지자 두 군대는 저마다 진영으로 돌아갔다. 안티고노스의 병사들은 갑옷을 벗고 쉬었다.'), Y(null, '셀레우코스는 병사들에게 무기를 든 채 밥을 먹고, 싸움 줄을 선 그대로 누워 자게 했다. 먼동이 틀 때 그들은 일어나기만 하면 되었다.'), G('단추 하나 잠글 필요 없다. 저쪽은 신발 끈부터 찾아야 한다. 지금이다!')],
    [3, [come('spear-1', 'spear-2', 'archelaosSL', 'infantry-1', 'infantry-2')], X('antigonosSL', '셀레우코스냐! 바빌론에서 말 타고 달아난 그 젊은이가? 내 갑옷 가져와라! 아니, 그건 데메트리오스 거다!')],
    [6, [startle('macedon'), weaken(0.78, 'antigonosSL', 'archelaosSL')], Y(null, '무기도 줄도 갖추지 못한 군대는 갖춘 군대를 막지 못했다.'), X('antigonosSL', '예순이 넘으면 새벽에 잘 깨는데. 하필 오늘 푹 잤군.')],
  ],
});

// 기원전 308~305년 무렵. 천 개의 도시가 있다는 땅.
export const baktria = fight('박트리아의 바위 도시', 'steppe', `
  mmmccccccccmmm
  mm.c......c.mm
  mm.c......c.mm
  m..ccc.cccc..m
  m............m
  ...f......f...
  ..............
  ..............
  .f..........f.
  ..............
  mm..........mm`, {
  us: '셀레우코스군', name: '박트리아',
  me: [['seleukos', 6, 9], ['demodamasSL', 7, 9]],
  foe: [['rockSL', 6, 1, 2, 'hold'], ['bactraHorseSL', 9, 5, 2], ['horsearcher', 4, 5], ['horsearcher', 11, 5], ['cavalry', 2, 6], ['cavalry', 12, 7], ['archer', 5, 2, 0, 'hold'], ['spear', 6, 4], ['spear', 7, 4]],
  size: [6, 8], spots: [[5, 9], [8, 9], [4, 9], [9, 9], [5, 10], [6, 10], [7, 10], [8, 10]], choose: EAST,
  win: 'bactraHorseSL rockSL',
  turns: [
    [1, [], J(null, '바빌론을 얻어 힘이 커진 셀레우코스는 박트리아를 굴복시켰다. 유스티누스가 남긴 말은 이 한 줄뿐이다. 어느 도시에서 어떻게 싸웠는지는 전하지 않는다.'), X('seleukos', '아내의 고향이다. 아파메가 그랬지. 멜론은 꼭 먹고, 장인어른 이야기는 하지 말라고.'), G('말 탄 활잡이를 쫓아다니지 마라. 창으로 길을 막고 활로 받아쳐라!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'bactraHorseSL', 'cavalry-1')], X('bactraHorseSL', '알렉산드로스도 여기서 두 해를 보냈다. 너는 몇 해를 가져왔느냐?')],
    [6, [startle('steppe'), weaken(0.82, 'rockSL', 'bactraHorseSL')], X('rockSL', '저 사람, 우리말로 욕을 하는데? 억양이 아파메 아가씨랑 똑같아!')],
  ],
});

// 기원전 305년 무렵. 다시 만난 코끼리의 땅.
export const indus = fight('인더스강 너머', 'india', `
  ..f........f..
  ..............
  ..............
  ....f....f....
  ..............
  ..............
  f............f
  ..............
  ..............
  sss.rrrr.sssss
  ..............`, {
  us: '셀레우코스군', name: '찬드라굽타군',
  me: [['seleukos', 6, 8], ['antiochosP', 8, 8]],
  foe: [['chandragupta', 7, 1, 3, 'guard'], ['bhadrabhata', 5, 2, 2], ['simhabala', 9, 3, 1], ['elephant', 6, 3], ['elephant', 8, 3], ['elephant', 3, 2], ['chariot', 11, 2], ['archer', 7, 2], ['infantry', 4, 4], ['infantry', 10, 4]],
  size: [6, 9], spots: [[5, 8], [7, 8], [4, 8], [9, 8], [5, 7], [6, 7], [7, 7], [8, 7]], choose: but(KING, 'hastiSL'),
  win: 'bhadrabhata chandragupta',
  turns: [
    [1, [], S(null, '셀레우코스는 인더스강을 건너 인도의 왕 안드로코토스와 싸웠다. 그리스 사람들이 산드로코토스라고도 적은 찬드라굽타였다. 아피아노스는 싸움의 경과와 승패를 적지 않았다.'), X('antiochosP', '전하, 히다스페스에서 코끼리와 싸우셨다고 들었습니다. 맨 앞줄에 선 사람은 어디로 피했습니까?'), G('그때도 다시는 안 하겠다고 했다. 옆에서 찔러라, 앞은 안 된다!')],
    [3, [come('elephant-1', 'elephant-2', 'bhadrabhata', 'infantry-1', 'infantry-2')], X('bhadrabhata', '코끼리가 저 사람을 알아봅니다! 뿔 달린 투구를 보고 화를 내요!')],
    [6, [startle('india'), weaken(0.82, 'chandragupta', 'bhadrabhata')], X('chandragupta', '내가 어릴 적 알렉산드로스의 진영을 구경한 적이 있소. 그때 황소만 한 장수가 있던데, 혹시 그대요?')],
  ],
});
