import { B, BOY, G, GASCON, H, MARSH, NIGHT, POITOU, R, SIEGE, X, come, fight, startle, weaken } from './kit.js';

// 1570~1588년. 열여섯 살의 첫 승리에서 마랑의 늪까지

// 1570년 6월 27일. 콜리니의 긴 후퇴 끝.
export const arnay = fight('아르네르뒤크의 개울', 'lily', `
  ..m.......m..
  .............
  ...f.....f...
  .............
  .............
  sssrr.sss.rrs
  .............
  ..f.......f..
  .............
  .............
  .............`, {
  us: '위그노', name: '코세의 국왕군',
  me: [['henriIV', 6, 9], ['nassauH4', 5, 8]],
  foe: [['cosseH4', 6, 1, 2], ['reiterH4', 9, 3, 1], ['spear', 5, 3], ['spear', 7, 3], ['musket', 3, 4], ['musket', 10, 4], ['cavalry', 2, 2], ['cavalry', 10, 2], ['infantry', 6, 4]],
  size: [4, 6], spots: [[4, 9], [7, 9], [8, 8], [3, 8], [9, 9]], choose: BOY,
  win: 'cosseH4 reiterH4', names: { spear: '스위스 창병', cavalry: '라이터 기병', infantry: '이탈리아 보병' },
  turns: [
    [1, [], B(null, '1570년 6월 27일, 아르네르뒤크. 몇 달을 걸어온 개신교군 앞을 코세 원수의 군대가 막았다. 스위스 병사만 4천, 네 배에 가까운 수였고 위그노에게는 대포가 없었다. 첫 줄의 이름뿐인 대장은 열여섯 살 나바라의 왕자였다.'), X('nassauH4', '전하, 개울을 넘어가지 말고 건너오는 사람부터 막으십시오. 물이 우리 편입니다.'), G('물이랑 편을 먹기는 처음이네. 좋아, 첫 줄은 나랑 가자!')],
    [3, [come('spear-1', 'spear-2', 'musket-1', 'infantry-1')], X('henriIV', '방금 내 열 걸음 옆에서 대포알에 사람이 쓰러졌다. …이름을 물어볼 걸 그랬어.')],
    [6, [startle('lily'), weaken(0.84, 'cosseH4', 'reiterH4')], X('cosseH4', '걸레 같은 옷을 입고 반년을 걸어온 놈들이 어째서 안 지치는 거냐!')],
  ],
});

// 1576년 12월 말(연도에 이설). 쇠창살이 떨어진 문.
export const eauze = fight('외즈의 떨어진 쇠창살', 'lily', `
  ccccccccccccc
  .............
  ..ff.....ff..
  ....f...f....
  .............
  .............
  ..f.......f..
  .............
  .............
  cccccc.cccccc
  .............`, {
  us: '사냥 나온 일행', name: '외즈의 반란자',
  me: [['henriIV', 6, 1], ['batzH4', 7, 1]],
  foe: [['bellmanH4', 6, 8, 1], ['redcapH4', 6, 5, 1], ['musket', 3, 5], ['musket', 9, 5], ['musket', 6, 7], ['spear', 4, 4], ['spear', 8, 4], ['infantry', 2, 7], ['infantry', 10, 7]],
  size: [4, 5], spots: [[5, 1], [8, 1], [4, 1]], choose: GASCON,
  win: 'redcapH4 bellmanH4', names: { musket: '총을 든 시민', spear: '창을 든 시민', infantry: '성난 시민' },
  turns: [
    [1, [], B(null, '사냥 옷 밑에 갑옷을 입고 외즈의 성문을 지나는 순간, 탑 위의 사람이 쇠창살을 떨어뜨렸다. “줄을 끊어라, 왕이 안에 있다!” 성안에 갇힌 것은 앙리와 네댓 사람뿐이었다.'), X('batzH4', '전하, 성벽을 등지면 뒤는 비지 않습니다. 앞만 바쁩니다.'), G('앞만 바쁘면 됐지! 문을 깰 때까지 서로 옆구리를 붙이자.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'infantry-2')], B('redcapH4', '“붉은 치마를 쏴라! 깃털을 쏴라!”'), X('henriIV', '깃털은 왜! 이거 하나밖에 없는데!')],
    [6, [startle('lily'), weaken(0.84, 'redcapH4', 'bellmanH4')], B(null, '밖에 남은 기사들이 다른 문을 열고 들어왔다.'), X('batzH4', '늦으셨습니다. 저는 벌써 낫질을 다 했습니다.')],
  ],
});

// 1577년 1월. 나쁜 대포 하나로 시작한 포위.
export const marmande = fight('마르망드, 포탄 백이십 발', 'lily', `
  sssssssssssss
  .cccccccccc..
  .c........c..
  .c........c..
  .cc.cccc.cc..
  .............
  ..f....f.....
  .............
  ...........f.
  .............
  .............`, {
  us: '나바라군', name: '마르망드 수비대',
  me: [['henriIV', 6, 9], ['lanoueH4', 5, 8]],
  foe: [['marmandeH4', 5, 2, 2, 'hold'], ['gateGuardH4', 3, 5, 1], ['musket', 3, 3, 0, 'guard'], ['musket', 8, 3, 0, 'guard'], ['musket', 5, 3, 0, 'guard'], ['spear', 6, 5], ['spear', 8, 5], ['infantry', 4, 2], ['cavalry', 11, 5]],
  size: [5, 6], spots: [[4, 9], [7, 9], [8, 8], [3, 9]], choose: SIEGE,
  win: 'gateGuardH4 marmandeH4',
  turns: [
    [1, [], B(null, '1577년 1월, 가론강 가의 마르망드. 라누가 바깥 보루에 먼저 달려들었다. 포위군의 대포는 상태가 나쁜 것 하나, 포탄은 백스무 발이 전부였다.'), X('lanoueH4', '제 왼팔은 쇠입니다. 사다리를 잡으면 안 놓습니다. 가끔 안 놓아져서 문제입니다만.'), G('포탄은 아끼자. 겨우 백스무 발이다. 세면서 쏴!')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], R(null, '로니가 구덩이에 갇히자 앙리는 갑옷도 걸치지 않고 뛰어나가 구해 냈다.'), X('lanoueH4', '전하, 갑옷은요!'), X('henriIV', '입을 시간이 어딨어! 넌 왜 거기 있어!')],
    [6, [weaken(0.82, 'marmandeH4', 'gateGuardH4')], X('marmandeH4', '백 발까지 셌다. 저쪽 포탄은 이제 스무 발이다. 버텨라, 산수로 이긴다!')],
  ],
});

// 1580년 5월 말. 나흘 동안의 골목.
export const cahors = fight('카오르, 나흘의 골목', 'lily', `
  c.ccccccccc.c
  c...........c
  c..cc.c.cc..c
  c..c.....c..c
  c..cc.c.cc..c
  c...........c
  c.f.......f.c
  cccccc.cccccc
  sssssr.rsssss
  ssssss.ssssss
  .............
  .............`, {
  us: '나바라군', name: '카오르 수비대',
  me: [['henriIV', 6, 10], ['roquelaureH4', 7, 10]],
  foe: [['vezinsH4', 6, 6, 1], ['schoolH4', 6, 3, 2, 'hold'], ['musket', 4, 6], ['musket', 8, 6], ['musket', 3, 5], ['musket', 9, 5], ['spear', 6, 5], ['spear', 2, 3], ['spear', 10, 3], ['infantry', 4, 1], ['cavalry', 8, 1]],
  size: [5, 7], spots: [[5, 10], [4, 11], [5, 11], [6, 11], [7, 11], [8, 11]], choose: NIGHT,
  win: 'vezinsH4 schoolH4', names: { infantry: '바리케이드 시민' },
  turns: [
    [1, [], B(null, '1580년 5월 말, 천둥이 치는 밤. 로트강이 도시를 거의 다 감싼 카오르의 새 다리에서 폭약 통이 문을 부쉈다. 천둥과 폭약 소리를 가려 듣는 사람은 없었다.'), X('roquelaureH4', '전하, 다들 이쯤에서 물러나자고 합니다.'), B('henriIV', '“내가 이 도시에서 나가는 날은 내 목숨이 몸에서 나가는 날이다.”')],
    [3, [come('spear-1', 'musket-1', 'musket-2', 'spear-2', 'spear-3')], B(null, '골목마다 바리케이드가 있었다. 싸움은 집에서 집으로 옮겨 갔고, 지붕에서 기와와 돌이 쏟아졌다. 나흘 밤을 아무도 갑옷을 벗지 못했다.'), X('roquelaureH4', '빵이랑 포도주가 왔습니다! 서서 드십시오! 앉으면 잠드십니다!')],
    [6, [startle('lily'), weaken(0.82, 'vezinsH4', 'schoolH4')], B('henriIV', '“무기를 내려놓는 사람은 모두 살려라!”'), X('schoolH4', '학교를 요새로 쓰게 될 줄은 몰랐다. 책상이 이렇게 단단할 줄도.')],
  ],
});

// 1583년 11월 20~21일 밤. 낫과 사다리.
export const montdemarsan = fight('몽드마르상, 여덟 시 전에', 'lily', `
  cccccc.cccccc
  c...........c
  c..f.....f..c
  c...........c
  cccc.ccc.cccc
  .f..f.f..f.f.
  f.f...f...f.f
  sssrrsssrrsss
  .............
  ..f.......f..
  .............`, {
  us: '나바라군', name: '몽드마르상 수비대',
  me: [['henriIV', 6, 9], ['batzH4', 5, 9]],
  foe: [['watchH4', 6, 2, 2], ['musket', 4, 5], ['musket', 8, 5], ['musket', 3, 3, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 2, 1], ['infantry', 10, 1]],
  size: [5, 6], spots: [[4, 9], [7, 9], [8, 9], [6, 10], [7, 10]], choose: NIGHT,
  win: 'watchH4', bonus: 14, names: { infantry: '잠에서 깬 시민' },
  turns: [
    [1, [], B(null, '1583년 11월 20일 밤. 도시 하나가 앙리의 것인데도 문을 열지 않았다. 작은 배로 강을 건너자 성벽 밑은 가시덤불이었다. 병사들은 낫으로 덤불을 베고 사다리를 댔다.'), X('batzH4', '제 별명이 낫꾼인 걸 이렇게 갚게 되는군요.'), G('조용히, 빨리. 가게 문 열 시간 전에 끝내자.')],
    [3, [come('musket-1', 'musket-2', 'spear-1', 'spear-2')], B(null, '누군가 실수로 권총을 한 발 쏘았다. 그 소리에 시민들이 뛰어나왔다.'), X('batzH4', '…누구야, 방금.')],
    [6, [startle('lily'), weaken(0.82, 'watchH4')], X('watchH4', '이 밤중에 자기 집에 월담을 하는 영주는 처음 봤다!')],
  ],
});

// 1587년 5월 말~6월 1일. 땅속에서 맺은 약속.
export const fontenay = fight('퐁트네, 땅 밑의 목소리', 'lily', `
  .ccccccccc...
  .c.......c...
  .c.......c...
  .cccc.cccc...
  .............
  .ccc.c.ccc...
  .c.......c.f.
  .cc.ccc.cc...
  .............
  .............
  .............`, {
  us: '나바라군', name: '퐁트네 수비대',
  me: [['henriIV', 6, 9], ['rosnyH4', 5, 9]],
  foe: [['roussiereH4', 5, 1, 2, 'hold'], ['suburbH4', 5, 6, 1], ['musket', 3, 6, 0, 'guard'], ['musket', 7, 6, 0, 'guard'], ['musket', 3, 2, 0, 'guard'], ['musket', 7, 2, 0, 'guard'], ['spear', 4, 4], ['spear', 6, 4], ['infantry', 9, 4]],
  size: [5, 7], spots: [[4, 9], [7, 9], [8, 8], [3, 8], [5, 10], [7, 10]], choose: POITOU,
  win: 'suburbH4 roussiereH4',
  turns: [
    [1, [], R(null, '1587년 봄, 푸아투에서 두 번째로 강한 퐁트네. 도시보다 큰 바깥 마을에도 해자와 바리케이드가 있었다. 어두운 밤, 창과 권총만 든 사람들이 바리케이드를 기어올랐다.'), X('rosnyH4', '저 큰 상자, 포도주 같습니다! 당기면 길이 열립니다!'), G('잠깐, 냄새가…')],
    [3, [come('spear-1', 'spear-2', 'infantry-1')], R(null, '상자에서 쏟아진 것은 거름 대여섯 통이었다.'), X('rosnyH4', '…아무 말씀 마십시오.'), X('henriIV', '오늘 저녁 자네 자리는 바람 아래쪽일세.')],
    [6, [startle('lily'), weaken(0.82, 'roussiereH4')], R(null, '앙리는 땅굴 끝에서 성벽 위 병사들의 말소리를 들었다. 그가 땅속에서 이름을 대자, 위쪽이 조용해졌다.'), X('roussiereH4', '왕이 땅 밑에서 나온다는 말은 교범에 없었다.')],
  ],
});

// 1587년 10월 20일. 두 강 사이의 들판.
export const coutras = fight('쿠트라, 두 강 사이', 'lily', `
  ff...........ff
  ...............
  s.............s
  s.............s
  ss............s
  s............ss
  s.............s
  s....m........s
  ss...........ss
  sss..f.....f.ss
  ssss........sss`, {
  us: '나바라군', name: '주아이외즈의 국왕군',
  me: [['henriIV', 7, 8], ['condeH4', 9, 8], ['soissonsH4', 5, 8]],
  foe: [['joyeuseH4', 7, 1, 3], ['lavardinH4', 11, 2, 2], ['montignyH4', 3, 2, 2], ['cavalry', 5, 2], ['cavalry', 6, 2], ['cavalry', 8, 2], ['cavalry', 9, 2], ['spear', 3, 4], ['musket', 2, 3], ['musket', 12, 4], ['infantry', 11, 4], ['cannon', 7, 3, 0, 'hold']],
  size: [7, 9], spots: [[4, 8], [6, 8], [8, 8], [10, 8], [6, 9], [7, 9], [8, 9], [9, 9]], choose: POITOU,
  win: 'joyeuseH4', names: { cavalry: '금빛 창기병', infantry: '픽시에르 보병' },
  turns: [
    [1, [], B(null, '1587년 10월 20일, 드론강과 일강 사이의 쿠트라. 저쪽은 금실과 깃털로 번쩍였고 이쪽은 덮개 없는 말에 해진 옷이었다. 앙리는 기병 사이사이에 총병을 다섯 줄로 끼워 두었다.'), X('soissonsH4', '저 사람들, 무릎을 꿇었군요. 우리 병사들이 기도를 하니까 저쪽에서 겁먹었다고 웃습니다.'), G('웃게 둬라. 스무 걸음까지 기다렸다가 쏴. 그다음에 우리가 웃자.')],
    [3, [come('joyeuseH4', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4', 'lavardinH4')], B(null, '주아이외즈의 창기병이 너무 멀리서부터 달렸다. 총병 앞에 닿을 때쯤 줄은 흩어지고 말은 숨이 찼다.'), B('henriIV', '“비켜라, 나를 가리지 마라. 나는 보이고 싶다!”')],
    [6, [startle('lily'), weaken(0.82, 'joyeuseH4', 'lavardinH4', 'montignyH4')], B('henriIV', '“항복해라, 블레셋 사람아!”'), X('joyeuseH4', '어제저녁 상을 차릴 때는 저쪽 사람 자리는 없다고 했는데… 하나 놓을 걸 그랬군.')],
  ],
});

// 1588년 2월 29일. 가장 맹렬하고 가장 결과 없는.
export const nerac = fight('네라크의 포도밭', 'lily', `
  .............
  ..f.......f..
  .............
  f.f.f.f.f.f.f
  .............
  .f.f.f.f.f.f.
  .............
  f.f.f...f.f.f
  .............
  .............
  cccccc.cccccc
  .............`, {
  us: '네라크 총병', name: '마티뇽의 국왕군',
  me: [['henriIV', 6, 9], ['roquelaureH4', 5, 9]],
  foe: [['matignonH4', 6, 0, 3], ['priorH4', 9, 2, 2], ['cavalry', 10, 1], ['cavalry', 11, 2], ['cavalry', 3, 2], ['musket', 3, 4], ['musket', 7, 4], ['musket', 10, 4], ['spear', 5, 2], ['infantry', 7, 2]],
  size: [5, 7], spots: [[4, 9], [7, 9], [8, 9], [3, 8], [9, 8], [6, 8]], choose: 'rosnyH4 vivansH4 mornayH4 janotH4 batzH4 aubigneH4 turenneH4',
  win: { hold: 9 },
  turns: [
    [1, [], B(null, '1588년 2월 29일. 원수 마티뇽과 대수도원장이 기병 오백과 보병 삼천으로 네라크 앞에 나타났다. 앙리는 총병 삼백을 데리고 성 밖 포도밭에 섰다.'), X('roquelaureH4', '삼천 대 삼백입니다. 덩굴이라도 세어 볼까요?'), G('포도나무 뒤마다 한 사람씩 서라. 멀리서 보면 삼천 그루가 우리 편이다.')],
    [3, [come('musket-1', 'musket-2', 'musket-3', 'infantry-1', 'spear-1')], X('roquelaureH4', '이 포도나무, 삼십 년 묵은 거랍니다. 제발 뿌리는 쏘지 맙시다!')],
    [6, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'priorH4')], B('henriIV', '“내가 본 가운데 가장 맹렬한 접전이었고, 가장 결과가 없는 접전이었다.”')],
  ],
});

// 1588년 6월 24~28일. 갈대와 다리와 시편.
export const marans = fight('마랑, 물 위의 다리', 'lily', `
  .............
  ..f...f...f..
  .............
  .............
  ..f.......f..
  ssrss...ssrss
  ssrss...ssrss
  ssrss...ssrss
  .............
  ..f.......f..
  .............
  .............`, {
  us: '나바라군', name: '마랑 수비대',
  me: [['henriIV', 6, 10], ['rosnyH4', 7, 9]],
  foe: [['cluseauH4', 6, 2, 2], ['tremblayeH4', 9, 3, 1], ['musket', 5, 4], ['musket', 7, 4], ['musket', 3, 4], ['cannon', 2, 2, 0, 'hold'], ['cavalry', 10, 1], ['spear', 6, 4], ['infantry', 3, 2]],
  size: [5, 7], spots: [[5, 9], [6, 9], [8, 9], [4, 9], [5, 10], [7, 10]], choose: MARSH,
  win: 'tremblayeH4 cluseauH4', names: { cannon: '요새의 대포' },
  turns: [
    [1, [], H(null, '1588년 6월 26일 일요일 새벽. 마랑섬으로 들어가는 물길은 넓고 깊었고, 건너편에는 요새 둘과 새로 쌓은 보루가 있었다. 어제저녁 물러난 척했던 위그노가 세 시에 돌아와 조용히 다리를 놓았다.'), X('rosnyH4', '열한 시입니다. 모두 시편을 불렀습니다. 이제 건너도 됩니다.'), G('갈대 소리가 나면 엎드려. 새소리가 나면… 그건 그냥 새다.')],
    [3, [come('spear-1', 'musket-1', 'musket-2', 'cavalry-1')], H(null, '앙리는 투구도 갑옷도 없이 앞장섰다. 건너편 병사들이 무릎 꿇은 총병들을 보고 수군거렸다. “기도한다! 쿠트라 때처럼 우리를 이길 거다!”'), X('cluseauH4', '기도는 우리도 한다! 다들 입 다물고 쏴라!')],
    [6, [startle('lily'), weaken(0.82, 'cluseauH4', 'tremblayeH4')], X('tremblayeH4', '말은 늪을 싫어한다. 나도 싫다. 물러설 핑계는 아니지만!')],
  ],
});
