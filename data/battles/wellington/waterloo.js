import { hougoumont } from '../napoleon/waterloo.js';
import { G, H, M, S, X, come, fight, mirror, startle, weaken } from './kit.js';
import { commentary } from '../../stories/lines.js';

// 1815년 6월. 카트르브라에서 페론까지. 사이본의 『워털루 전역 1815』을 따른다. 우구몽의 맵은 나폴레옹 편의 것을 뒤집어 썼다.
const ALLIES = { ours: '연합군' };

// 1815년 6월 16일. 카트르브라. 낮
export const quatreBrasDay = fight('카트르브라의 갈림길', 'france', `
  ff....f....ff
  ff.........ff
  fff...cc....f
  fff...cc.....
  .f.........f.
  ......r......
  .............
  ......r..cc..
  .f...rr..cc..
  .............
  ff....f....ff`, {
  ...ALLIES,
  me: [['orange', 4, 4], ['wellington', 1, 6], ['picton', 4, 5]],
  foe: [['ney', 12, 5, 6, 'hold'], ['foy', 9, 4, 5], ['bachelu', 9, 9, 5], ['infantry', 7, 4], ['infantry', 8, 6], ['infantry', 8, 9], ['cavalry', 10, 6], ['pire', 10, 3, 5], ['cannon', 11, 4, 0, 'hold'], ['cannon', 11, 7, 0, 'hold']],
  size: [7, 8], spots: [[2, 5], [2, 6], [3, 4], [2, 7], [3, 7]], choose: 'perponcher brunswick pack kempt cameronJ macara fitzroy delancey humeJ',
  win: 'bachelu foy',
  turns: [
    [1, [], S(null, '1815년 6월 16일 오후 두 시. 네가 카트르브라의 갈림길을 치러 왔다. 오라녜 공에게는 칠천 명뿐이었고 웰링턴은 블뤼허를 만나고 막 돌아오는 길이었다.')],
    [3, [weaken(0.88, 'infantry-3', 'bachelu')], S(null, '픽턴의 사단이 옥수수보다 높은 호밀밭 사이로 나타났다. 바슐뤼의 종대는 한 번의 사격과 돌격에 언덕 아래로 밀려났다.'), G('picton')('키가 넘는 호밀이다. 보이지 않으면 소리를 들어라. 들리면 쏘아라!')],
    [6, [come('pire', 'cavalry-1')], S(null, '브라운슈바이크 공이 제 군사를 다시 세우다 총에 맞았다. 아버지도 아홉 해 전 프랑스군과 싸우다 입은 상처로 숨졌다.')],
    [8, [weaken(0.86, 'pire', 'foy')], M(null, '쫓기던 웰링턴이 92연대가 엎드린 도랑 앞에 이르렀다. “엎드려라!” 그는 총검 위로 말을 뛰어 넘겼다.')],
  ],
});

// 같은 날 저녁. 흉갑기병과 보쉬 숲
export const quatreBrasEvening = fight('호밀밭의 흉갑기병', 'france', `
  fff.......ff
  ffff..c....f
  ffff..c.....
  .ff.......c.
  ..........c.
  ............
  ............
  .f........c.
  .....cc...c.
  ff...cc....f
  ff.........f`, {
  ...ALLIES,
  me: [['wellington', 1, 5], ['picton', 4, 5]],
  foe: [['ney', 11, 6, 6, 'hold'], ['kellermann', 8, 5, 6], ['cavalry', 7, 4], ['cavalry', 7, 6], ['cavalry', 8, 3], ['cavalry', 8, 7], ['jeromeB', 6, 0, 5], ['infantry', 5, 1], ['foy', 9, 8, 4], ['cannon', 10, 5, 0, 'hold']],
  names: { cavalry: '흉갑기병' },
  size: [7, 8], spots: [[4, 4], [4, 6], [3, 5], [2, 5], [2, 4], [2, 6]], choose: 'halkettC maitland altenC pack kempt cameronJ perponcher saltoun humeJ fitzroy barnes',
  win: 'kellermann jeromeB',
  turns: [
    [1, [], S(null, '켈레르만의 흉갑기병이 갈림길까지 달려들었다. 줄로 서 있던 69연대가 무너지고 연대 깃발 하나를 빼앗겼다.'), G('picton')('방진은 벽이다. 밖에 서 있던 자는 안으로, 안에 있는 자는 밖을 보라. 28연대, 이집트를 기억하라!')],
    [4, [weaken(0.84, 'cavalry-1', 'cavalry-2', 'kellermann')], S(null, '말이 총에 맞은 켈레르만은 두 흉갑기병의 말 재갈을 붙잡고 매달려 빠져나갔다.')],
    [6, [come('jeromeB', 'infantry-1')], S(null, '저녁 여섯 시 반, 스물다섯 킬로미터를 걸어온 근위대가 쉬지도 않고 보쉬 숲으로 들어갔다.')],
    [9, [startle('france')], S(null, '밤이 되자 두 군대는 아침에 서 있던 자리에 도로 서 있었다. 데를롱의 이만 명은 두 싸움터 사이를 오가다 어디에서도 싸우지 못했다.')],
  ],
});

// 1815년 6월 17일. 주나프
export const genappe = fight('소나기 속의 주나프', 'france', `
  ff....rr...f
  f.....r....f
  ....cc.cc...
  ....c...c...
  ............
  ............
  ....c...c...
  ....cc.cc...
  f.....r....f
  ff....rr...f`, {
  ...ALLIES,
  me: [['uxbridge', 1, 5]],
  foe: [['marbot', 6, 4, 6], ['cavalry', 5, 4], ['cavalry', 5, 5], ['cavalry', 7, 5], ['cavalry', 8, 4], ['cavalry', 8, 5], ['cannon', 10, 4, 0, 'hold'], ['pire', 10, 5, 4, 'hold']],
  names: { cavalry: '창기병' },
  size: [5, 6], spots: [[1, 4], [2, 5], [2, 4], [0, 5], [2, 6]], choose: 'somersetE ponsonby vivian mercerC wellington vandeleur grantC humeJ delancey',
  win: 'marbot', bonus: 7,
  turns: [
    [1, [], S(null, '1815년 6월 17일. 블뤼허가 리니에서 졌으니 여기에 머물 수 없었다. 군대가 워털루로 물러나는 동안 억스브리지의 기병이 뒤를 맡았다. 천둥과 함께 소나기가 쏟아졌다.')],
    [3, [], S(null, '주나프의 좁은 거리로 들어선 창기병이 창을 나란히 겨누었다. 7후사르가 덤볐지만 옆도 뒤도 막힌 긴 창의 벽을 뚫을 수 없었다.'), G('uxbridge')('거리 안에서 싸우니 지는 것이다. 언덕 위로 끌어내라. 근위기병이 내려간다!')],
    [5, [weaken(0.82, 'marbot', 'cavalry-1', 'cavalry-2')], S(null, '1근위기병연대가 덩치 큰 말로 언덕을 내려 덮쳤다. 창기병은 거리 끝까지 밀려나며 짓밟혔다.')],
  ],
});

// 1815년 6월 18일. 우구몽
export const hougoumontGate = fight('우구몽의 북문', 'france', mirror(hougoumont), {
  ...ALLIES,
  names: { infantry: '프랑스 전열보병', musket: '프랑스 경보병', cannon: '프랑스 곡사포대' },
  me: [['macdonell', 5, 5]],
  foe: [['jeromeB', 13, 5, 6, 'hold'], ['foy', 13, 3, 5], ['legros', 9, 1, 5], ['infantry', 9, 5], ['infantry', 10, 6], ['infantry', 9, 9], ['infantry', 11, 5], ['musket', 10, 4], ['musket', 9, 0], ['cannon', 12, 1, 0, 'hold']],
  size: [5, 6], spots: [[6, 4], [6, 5], [6, 3], [6, 7], [6, 6], [5, 4]], choose: 'saltoun byng maitland grahamJ halkettH altenC perponcher humeJ mercerC',
  win: { hold: 9 },
  turns: [
    [1, [], S(null, '1815년 6월 18일 열한 시 반이 지나 첫 대포가 울렸다. 제롬의 사단이 우구몽의 숲으로 들어왔다. 담 안에는 근위대의 경보병 중대들이 있었다.'), G('macdonell')('탁자와 통나무를 문 뒤에 쌓아라. 담 밑에는 디딤대를 놓고 돌을 빼 총구멍을 내라.')],
    [3, [come('legros', 'infantry-1')], S(null, '도끼를 든 큰 장교가 북문의 빗장을 부수고 백여 명과 함께 들이닥쳤다. 맥도넬과 네 사람이 온 힘으로 어깨를 대고 문을 밀어 닫았다.')],
    [6, [weaken(0.84, 'legros', 'infantry-1', 'infantry-2')], S(null, '낮부터 곡사포탄이 떨어져 헛간과 본채가 탔다. 불은 예배당 안, 나무 십자가의 발치에서 멈추었다.')],
    [9, [], S(null, '연합군 이천이 만 명이 넘는 프랑스군을 하루 종일 붙들었다. 문은 다시 열리지 않았다.')],
  ],
});

// 같은 날. 라에생트
export const laHaye = fight('라에생트의 마지막 총알', 'france', `
  ff...f.....f
  f...cccc....
  ....c..c..f.
  ....c.......
  ...........f
  ............
  ....c..c....
  ....cccc..f.
  f..........f
  ff...f....ff`, {
  ...ALLIES,
  me: [['baring', 5, 4]],
  names: { infantry: '프랑스 전열보병', musket: '프랑스 경보병', cavalry: '흉갑기병' },
  foe: [['ney', 11, 5, 6, 'hold'], ['donzelot', 10, 4, 5], ['infantry', 8, 3], ['infantry', 8, 5], ['infantry', 9, 6], ['infantry', 9, 2], ['musket', 8, 7], ['cavalry', 10, 8], ['cannon', 11, 3, 0, 'hold']],
  size: [4, 5], spots: [[5, 5], [6, 4], [5, 3], [6, 6], [4, 5]], choose: 'graeme ompteda kempt altenC barnard kincaid humeJ halkettC',
  win: { hold: 9 },
  turns: [
    [1, [], commentary('영국 국립육군박물관 · 라에생트의 수비대', null, '큰길 옆 농장 라에생트에는 영국군 소속인 국왕 독일군단의 소총병 400여 명이 버티고 있었다.'), X('baring', '헛간 문짝을 어젯밤 땔감으로 썼다고? 그럼 우리가 문이다. 총구를 저쪽으로 돌려!')],
    [4, [come('donzelot')], commentary('워털루 협회 · 라에생트 공방전', null, '베어링은 탄약을 청했지만 지원 병력만 도착했다. 일반 보병의 머스킷 총알은 너무 굵어 수비대의 베이커 소총에는 들어가지 않았다.')],
    [8, [], S(null, '한 사람에 서너 발이 남았을 때 군사들은 말했다. “아무도 떠나지 않습니다. 함께 싸우고 함께 죽겠습니다.” 돌아온 사람은 마흔두 명이었다.')],
  ],
});

// 같은 날. 데를롱의 공격
export const erlonAttack = fight('픽턴의 마지막 외침', 'france', `
  ff....f.....ff
  f...m........f
  ....m.....f...
  ...mm.........
  ...m....cc....
  ........cc....
  ..............
  ...m..........
  ....m.....f...
  f...m........f
  ff....f.....ff`, {
  ...ALLIES,
  me: [['wellington', 1, 5], ['picton', 2, 6], ['uxbridge', 1, 7]],
  names: { infantry: '프랑스 전열보병', cavalry: '프랑스 창기병', cannon: '프랑스 야포대' },
  foe: [['erlon', 12, 5, 6, 'hold'], ['donzelot', 7, 6, 5], ['marcognet', 8, 7, 5], ['infantry', 6, 5], ['infantry', 6, 6], ['infantry', 6, 7], ['infantry', 8, 3], ['cavalry', 10, 2], ['cannon', 11, 4, 0, 'hold'], ['cannon', 11, 6, 0, 'hold'], ['durutte', 11, 9, 4]],
  size: [8, 9], spots: [[2, 5], [2, 7], [1, 4], [1, 6], [2, 8], [2, 3], [3, 5]], choose: 'ponsonby kempt pack somersetE ewart perponcher barnard kincaid lambertJ mercerC humeJ fitzroy',
  win: 'donzelot marcognet',
  turns: [
    [1, [], X(null, '포성이 잠시 잦아들자 연기 사이로 네 줄기의 푸른 군복이 드러났다. 데를롱의 보병 종대가 비탈을 오르고 있었다.'), X('uxbridge', '능선을 넘기 전에는 놈들이 우리 말을 볼 수 없소. 보병이 적의 발을 묶을 때까지 기다립시다.')],
    [3, [weaken(0.86, 'donzelot', 'infantry-1', 'infantry-2')], S('picton', '돌격! 돌격! 만세!'), S(null, '그 외침이 끝나자마자 총알이 픽턴의 오른쪽 관자놀이를 뚫었다. 모자에 구멍을 내고 싸우던 그 사람은 전날의 상처를 아무에게도 말하지 않았었다.')],
    [5, [weaken(0.84, 'marcognet', 'infantry-3'), startle('france')], S(null, '폰손비의 기병이 보병 사이를 지나 덮쳤다. “스코틀랜드여 영원하라!” 고지 사람들이 기병의 등자를 붙잡고 함께 달렸다. 유어트 하사가 45연대의 독수리를 빼앗았다.')],
    [8, [], S(null, '그러나 기병은 멈추지 못하고 적의 대포까지 달려갔다. 지친 말이 진창에 빠졌을 때 창기병이 덮쳤고, 폰손비는 돌아오지 못했다.')],
  ],
});

// 같은 날. 보병 방진과 흉갑기병
export const greatSquares = fight('언덕 위의 방진들', 'france', `
  ff...m....f..f
  f...mm........
  ....m.......f.
  ..............
  ....m...f.....
  ...mm.........
  ....m...f.....
  ..............
  ....m.......f.
  f...mm........
  ff...m....f..f`, {
  ...ALLIES,
  me: [['wellington', 1, 5], ['mercerC', 3, 3]],
  foe: [['ney', 12, 5, 7], ['milhaud', 8, 5, 6], ['lefebvreD', 10, 7, 5], ['cavalry', 7, 3], ['cavalry', 7, 5], ['cavalry', 7, 7], ['cavalry', 9, 2], ['cavalry', 9, 8], ['kellermann', 12, 3, 5, 'hold'], ['cannon', 13, 5, 0, 'hold']],
  names: { cavalry: '흉갑기병' },
  size: [7, 8], spots: [[2, 5], [2, 4], [2, 3], [2, 6], [2, 7], [3, 7]], choose: 'halkettC maitland altenC somersetE uxbridge adam barnes rossH humeJ fitzroy grantC colborne',
  win: { hold: 10 },
  turns: [
    [1, [], commentary('워털루 협회 · 프랑스 기병의 공격', null, '미요의 흉갑기병이 비탈을 오르자 보병들이 네모난 방진을 짰다. 앞줄은 무릎을 꿇고 총검을 밖으로 내밀었다. 뒷줄은 선 채로 총을 겨눴다.'), X('wellington', '포병은 마지막 한 발을 쏘고 방진 안으로 피하라!'), X('mercerC', '잠깐, 우리 뒤의 방진을 봐라. 저 친구들이 우리를 보고 있다. 산탄 장전!')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3')], commentary('워털루 협회 · 프랑스 기병의 공격', null, '머서의 기마포병대는 대포를 지켰다. 머서는 포병이 달아나는 모습을 보면 뒤에 선 젊은 병사들까지 흔들릴까 걱정했다.')],
    [7, [come('kellermann')], H('wellington', '제군, 참 지독한 매질이다. 누가 더 오래 때리는지 보자.')],
    [10, [], X('wellington', '밤이 오든지, 프로이센군이 오든지 해야 한다.')],
  ],
});

// 같은 날 저녁. 근위대
export const lastGuard = fight('일어서라, 근위대', 'france', `
  ff...m....f.ff
  f....m.......f
  ....mm........
  ....m.........
  ..........f...
  ..............
  ..............
  ....m.....f...
  ....mm..ccc...
  f....m..c.c...
  ff...m..c.c.ff`, {
  ...ALLIES,
  me: [['wellington', 1, 5], ['maitland', 3, 5], ['colborne', 3, 3]],
  foe: [['napoleon', 13, 6, 7, 'hold'], ['ney', 10, 6, 6], ['friant', 8, 5, 6], ['michel', 8, 6, 6], ['infantry', 7, 4, 1], ['infantry', 7, 6, 1], ['infantry', 9, 3, 1], ['infantry', 9, 7, 1], ['cambronne', 12, 4, 5, 'guard'], ['cannon', 11, 5, 0, 'hold'], ['cavalry', 11, 8]],
  names: { infantry: '황제 근위보병' },
  size: [8, 9], spots: [[3, 4], [2, 5], [2, 4], [3, 6], [2, 6], [2, 3]], choose: 'adam halkettC vivian vandeleur hill chasse byng saltoun halkettH humeJ fitzroy kincaid lambertJ',
  win: 'friant michel ney',
  turns: [
    [1, [], commentary('영국 국립육군박물관 · 워털루 전투', null, '저녁 무렵, 라에생트를 잃은 연합군의 중앙으로 황제 근위대가 다가왔다. 우구몽과 라에생트 사이의 비탈 위에는 영국 근위병과 경보병이 기다리고 있었다.')],
    [4, [weaken(0.84, 'friant', 'michel', 'infantry-1', 'infantry-2')], S('wellington', '일어서라, 근위대! 준비!'), S(null, '땅에서 솟은 듯 네 줄의 붉은 군복이 일어나 쉰 걸음 앞에서 쏘았다. 종대의 머리가 떨렸다.')],
    [6, [weaken(0.86, 'infantry-3', 'infantry-4', 'ney'), startle('france')], S(null, '콜본이 명령을 기다리지 않고 52연대를 돌려세워 둘째 종대의 옆구리를 쳤다.'), G('colborne')('저 종대가 우리 총소리를 듣게 하겠다. 줄을 왼쪽으로 돌려라!')],
    [9, [weaken(0.86, 'cambronne', 'friant', 'michel')], S(null, '“근위대가 물러난다!” 그 외침이 온 줄을 따라 번졌다. 웰링턴이 모자를 높이 들어 흔들자, 하루 종일 맞고만 있던 군대가 언덕을 내려갔다.')],
  ],
});

// 1815년 6월 24일. 캉브레
export const cambrai = fight('캉브레의 문', 'france', `
  ff....ccccc
  f....rc...c
  .....r.c..c
  ..f..r....c
  .......cc..
  ........c..
  ..f..r....c
  .....r.c..c
  f....rc...c
  ff....ccccc`, {
  ...ALLIES,
  me: [['colville', 1, 4]],
  foe: [['roosGov', 9, 4, 6, 'hold'], ['infantry', 6, 4, 1, 'guard'], ['infantry', 6, 5, 1, 'guard'], ['musket', 6, 2, 0, 'hold'], ['musket', 6, 7, 0, 'hold'], ['infantry', 8, 3], ['cannon', 9, 6, 0, 'hold']],
  size: [4, 5], spots: [[1, 5], [2, 4], [2, 5], [1, 3], [1, 6]], choose: 'grantC wellington dickson halkettH burgoyneJF humeJ fitzroy',
  win: 'roosGov', bonus: 9,
  turns: [
    [1, [], S(null, '1815년 6월 24일. 황제가 물러난 뒤에도 문을 열지 않는 성이 있었다. 콜빌의 사단이 저녁 여덟 시에 세 갈래로 나누어 캉브레의 벽에 사다리를 걸었다.')],
    [4, [weaken(0.84, 'infantry-1', 'infantry-2', 'musket-1')], S(null, '성문 셋이 차례로 열렸다. 안쪽 성채도 다음 날 저녁 루이 18세의 이름 앞에 항복했다.')],
  ],
});

// 1815년 6월 26일. 페론
export const peronne = fight('처녀 요새 페론', 'france', `
  ff...rccccc
  f...rrc...c
  ...cc..c..c
  ...cc.....c
  .....r..c..
  .....r.....
  ...cc...c.c
  ...cc..c..c
  f...rrc...c
  ff...rccccc`, {
  ...ALLIES,
  me: [['wellington', 0, 4], ['maitland', 1, 5]],
  foe: [['peronneGov', 9, 5, 7, 'hold'], ['infantry', 5, 3, 1, 'guard'], ['infantry', 5, 6, 1, 'guard'], ['musket', 4, 2, 0, 'hold'], ['musket', 4, 7, 0, 'hold'], ['infantry', 8, 3], ['infantry', 8, 6], ['cannon', 7, 4, 0, 'hold'], ['cannon', 8, 5, 0, 'hold']],
  size: [6, 7], spots: [[1, 4], [2, 4], [2, 5], [0, 5], [1, 6], [1, 3]], choose: 'saltoun byng halkettH chasse perponcher burgoyneJF dickson humeJ fitzroy colville',
  win: 'peronneGov',
  turns: [
    [1, [], S(null, '1815년 6월 26일. 한 번도 빼앗긴 적이 없어 “처녀 페론”이라 불리던 요새. 웰링턴이 손수 살펴본 뒤 솜강 건너의 뿔 모양 보루를 치라고 했다.'), G('maitland')('경보병 중대가 나뭇단을 해자에 던지고, 그 위로 달린다.')],
    [5, [weaken(0.84, 'peronneGov', 'infantry-1', 'infantry-2')], S(null, '보루가 떨어지고 대포를 옮겨 놓자, 도시 사람들이 나서서 수비대에게 항복을 권했다. 스물한 해 만에 웰링턴의 마지막 싸움이 끝났다.')],
  ],
});
