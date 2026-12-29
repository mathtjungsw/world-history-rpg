import { B, G, H, R, TOWNS, W, X, but, come, fight, startle, weaken } from './kit.js';

// 1591~1593년. 파리로 가는 빵길과 파르마의 두 번째 원정

// 1591년 2~4월. 빵의 도시.
export const chartres = fight('샤르트르의 새 다리', 'ligue', `
  .............
  .ccccccccccc.
  .c.........c.
  .c...f.f...c.
  .c.........c.
  .cc.ccccc.cc.
  sssr.sss.rsss
  .............
  ..f.......f..
  .............
  .............`, {
  us: '앙리 4세군', name: '샤르트르 수비대',
  me: [['henriIV', 6, 9], ['chatillonH4', 5, 8]],
  foe: [['bourdaisH4', 6, 2, 2, 'hold'], ['pilgrimH4', 6, 4, 1], ['musket', 3, 4, 0, 'guard'], ['musket', 9, 4, 0, 'guard'], ['musket', 5, 4, 0, 'guard'], ['spear', 3, 7], ['spear', 9, 7], ['cannon', 4, 2, 0, 'hold'], ['cannon', 8, 2, 0, 'hold'], ['infantry', 7, 4]],
  size: [6, 8], spots: [[4, 9], [5, 9], [7, 9], [8, 9], [7, 8], [6, 10], [5, 10]], choose: but(TOWNS, 'crillonH4') + ' lanoueH4',
  win: 'pilgrimH4 bourdaisH4', names: { infantry: '성모 옷을 입은 시민' },
  turns: [
    [1, [], H(null, '1591년 봄, 파리의 곡식 창고 샤르트르. 성모상 위에 올려 두었던 속옷을 입으면 포탄도 비켜 간다고 시민들은 믿었다. 파리의 설교자는 자기 영혼을 걸고 이 도시는 함락되지 않는다고 장담했다.'), X('henriIV', '그 속옷 한 벌만 얻어 올 수 없을까? 나도 포탄은 싫은데.'), G('구멍 난 옷은 벽에 안 걸어 둔다더라. 샤티용, 그 다리는 다 됐나?')],
    [3, [come('spear-1', 'spear-2')], R(null, '샤티용은 처음 보는 솜씨로 만든 접는 다리를 해자 위로 밀어냈다.'), X('chatillonH4', '밀면 펴지고 당기면 접힙니다. 접히기 전에 뛰십시오!')],
    [6, [startle('ligue'), weaken(0.8, 'bourdaisH4', 'pilgrimH4')], X('pilgrimH4', '안 맞았다! 봤지, 안 맞았어! …아, 이건 좀 아프네.')],
  ],
});

// 1591년 8월. 다섯 번 실패한 구원군.
export const noyon = fight('누아용으로 가는 길', 'ligue', `
  .f.........f.
  .............
  ..f.......f..
  .............
  .............
  .f....f....f.
  .............
  .............
  .............
  ccccc.c.ccccc
  .............`, {
  us: '앙리 4세군', name: '동맹군 구원 부대',
  me: [['henriIV', 6, 8], ['baronH4', 8, 7]],
  foe: [['aumaleH4', 6, 1, 2], ['tavannesH4', 3, 2, 2], ['rieuxH4', 6, 10, 1, 'hold'], ['cavalry', 9, 2], ['cavalry', 10, 1], ['cavalry', 5, 2], ['musket', 2, 3], ['musket', 4, 3], ['musket', 8, 3], ['spear', 7, 2]],
  size: [6, 8], spots: [[4, 7], [5, 7], [6, 7], [7, 7], [5, 8], [7, 8], [3, 7]], choose: but(TOWNS, 'baronH4'),
  win: 'tavannesH4 aumaleH4', names: { musket: '한 자루씩 든 총병' },
  turns: [
    [1, [], R(null, '1591년 8월, 누아용 포위. 동맹군은 성안에 사람을 들여보내려고 몇 번이나 시도했다. 타반이 총병 사백을 이끌고 밤길을 왔을 때, 이쪽은 기병 오륙십 명뿐이었다.'), X('baronH4', '“누구냐!” 하고 물었더니 대답을 안 합니다. 우리 편이면 욕이라도 했을 텐데요.'), G('그럼 저쪽 편이지. 사람 수는 소리로 채워. 크게 외쳐라!')],
    [3, [come('cavalry-1', 'cavalry-2', 'aumaleH4', 'musket-1', 'musket-2')], R(null, '이번에는 오말 공이 자는 줄 알고 경기병 숙소를 쳤다. 그런데 모두 말 위에 있었다. 왕을 마중하러 나가던 참이었다.'), X('aumaleH4', '왜 다들 이 시간에 말을 타고 있는 거냐!')],
    [6, [startle('ligue'), weaken(0.82, 'aumaleH4', 'tavannesH4')], X('rieuxH4', '엿새 안에 안 오면 항복한다고 했소. 오늘이 닷새째요. 자, 힘들 내시오!')],
  ],
});

// 1591년 11월~1592년 4월. 얼어붙은 참호.
export const rouen = fight('루앙, 언 땅의 참호', 'ligue', `
  .ccccccc.cccc
  .c..........c
  .c..........c
  .cc.cccc.cc.c
  .............
  mm.........mm
  m..f.....f..m
  .............
  .............
  mm.........mm
  .............`, {
  us: '앙리 4세군', name: '빌라르의 루앙 수비대',
  me: [['henriIV', 6, 8], ['crillonH4', 5, 7]],
  foe: [['villarsH4', 6, 4, 3], ['fortCatH4', 7, 2, 2, 'hold'], ['cavalry', 4, 4], ['cavalry', 8, 4], ['cavalry', 9, 5], ['musket', 3, 2, 0, 'guard'], ['musket', 9, 2, 0, 'guard'], ['spear', 5, 5], ['spear', 7, 5], ['cannon', 5, 2, 0, 'hold']],
  size: [6, 8], spots: [[4, 8], [5, 8], [7, 8], [8, 8], [7, 7], [4, 7], [6, 10]], choose: but(TOWNS, 'crillonH4'),
  win: 'villarsH4', names: { cavalry: '빌라르의 기사' },
  turns: [
    [1, [], W(null, '1591년 11월부터 포위한 루앙. 겨울 땅은 곡괭이가 튕길 만큼 얼었고 영국군 오천 가운데 육백이 겨우 남았다. 수비장 빌라르가 기병 백을 이끌고 성문을 나와 참호를 덮쳤다.'), X('crillonH4', '폐하는 흉갑만 입고 어딜 가십니까!'), G('다리는 네가 입었잖아! 그러니까 둘이 합쳐 한 벌이야!')],
    [3, [come('villarsH4', 'cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], R(null, '앙리가 가슴 갑옷만 걸치고 달려와 앞을 막았다. 크리용은 총에 맞아 팔이 부러졌다.'), X('crillonH4', '팔은 두 개입니다! 하나 남았습니다!')],
    [6, [startle('ligue'), weaken(0.82, 'villarsH4')], X('villarsH4', '나는 비싼 사람이오. 이 도시도 비싸고. 오늘은 값을 올리러 나왔소!')],
  ],
});

// 1592년 2월 5일. 다리까지 가는 길.
export const aumale = fight('오말, 다리는 멀리 있다', 'tercio', `
  .............
  .............
  .............
  ..f.......f..
  ....f...f....
  .............
  ..f.......f..
  .............
  sssss...sssss
  .............
  .............
  ..f.......f..`, {
  us: '앙리의 기병 백 명', name: '파르마의 에스파냐군',
  me: [['henriIV', 6, 3], ['rosnyH4', 7, 4]],
  foe: [['bastaH4', 6, 0, 3], ['parmaH4', 7, 0, 4, 'hold'], ['cavalry', 4, 1], ['cavalry', 8, 1], ['cavalry', 2, 1], ['cavalry', 10, 1], ['cavalry', 1, 5], ['musket', 11, 5], ['musket', 4, 0], ['musket', 9, 0]],
  size: [5, 7], spots: [[5, 4], [6, 4], [5, 5], [6, 5], [7, 5], [6, 6]], choose: 'baronH4 givryH4 arambureH4 cureeH4 janotH4 chicotH4 aubigneH4 galatiH4 mornayH4',
  win: { reach: [[5, 10], [6, 10], [7, 10], [4, 10], [8, 10], [5, 11], [6, 11], [7, 11]], to: '다리 건너' }, bonus: 11, names: { cavalry: '기병 추격대', musket: '말 탄 총병' },
  turns: [
    [1, [], R(null, '1592년 2월 5일, 오말. 앙리는 기병 백 명만 데리고 이만 사천 명의 행군을 눈앞에서 구경했다. 로니가 모두를 대신해 물러나자고 하자 임금이 말했다. “겁이 나서 하는 말인가? 자네한테 들을 줄은 몰랐는데.”'), X('rosnyH4', '폐하 걱정입니다. 저희 걱정도 조금 하고요.'), G('…미안하네. 그럼 돌아가지. 맨 뒤는 내가 선다.')],
    [3, [come('bastaH4', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4', 'cavalry-5')], R(null, '파르마는 함정이라고 여겨 한참을 망설였다. 숨은 군대가 없다는 것을 알자 사방에서 기병을 보냈다. 백 명은 마흔 명이 되었다.'), X('rosnyH4', '다리가 저렇게 멀었습니까? 올 때는 가까웠는데!')],
    [6, [], R(null, '앙리는 한 사람 한 사람을 먼저 다리로 보내고 맨 마지막에 건넜다. 그때 허리에 총알이 박혔다.'), X('parmaH4', '한 나라의 임금과 싸우는 줄 알았더니, 경기병 대장이었군.')],
  ],
});

// 1592년 2월 17일 밤. 어릿광대의 포로.
export const bures = fight('뷔르의 밤, 초록 깃발', 'ligue', `
  .f.........f.
  ...cc.c.cc...
  .............
  ..f..f.f..f..
  .............
  ...cc.c.cc...
  .............
  .f....f....f.
  .............
  .............
  .............`, {
  us: '앙리 4세군', name: '기즈의 선봉대',
  me: [['henriIV', 6, 9], ['chicotH4', 7, 9]],
  foe: [['guiseH4', 6, 2, 2], ['chalignyH4', 6, 4, 2], ['cavalry', 4, 3], ['cavalry', 8, 3], ['cavalry', 9, 2], ['infantry', 3, 4], ['infantry', 9, 4], ['musket', 4, 6], ['musket', 8, 6], ['spear', 5, 0]],
  size: [5, 8], spots: [[5, 9], [4, 9], [8, 9], [6, 10], [5, 10], [7, 10], [3, 9]], choose: but(TOWNS, 'chicotH4', 'crillonH4'),
  win: 'chalignyH4 guiseH4', bonus: 13, names: { infantry: '자다 깬 보병' },
  turns: [
    [1, [], W(null, '1592년 2월 17일 밤. 다친 지 열이틀 만에 말에 오른 앙리가 파르마의 선봉, 젊은 기즈 공의 숙소를 덮쳤다.'), X('chicotH4', '앙리오, 오늘은 저도 대장 하나 잡아 보겠습니다. 광대라고 못 잡을 것도 없지요.'), G('좋아. 단, 웃기지는 마라. 조용히 가야 하니까.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'infantry-1', 'infantry-2')], R(null, '초록 깃발이 넘어지고 짐수레가 뒤집혔다. 뒤를 막기로 한 느베르 공은 마차를 타고, 털토시에 코를 묻고, 아주 천천히 가는 중이었다.'), X('chicotH4', '느베르 공은 아직이랍니다. 길을 고르고 계신대요.')],
    [6, [startle('ligue'), weaken(0.82, 'guiseH4', 'chalignyH4')], X('chalignyH4', '누구에게 항복하면 되나? …잠깐, 자네 그 방울은 뭔가?')],
  ],
});

// 1592년 4월 28일~5월 10일. 좁아진 진영.
export const yvetot = fight('이브토, 빵이 떨어진 진영', 'tercio', `
  sssssssssssss
  .............
  ..cc.ccc.cc..
  ..c.......c..
  ..cc.c.c.cc..
  .............
  ffff.....ffff
  fff.......fff
  ff...f.f...ff
  .............
  .............
  .............`, {
  us: '앙리 4세군', name: '파르마와 동맹군',
  me: [['henriIV', 6, 10], ['baronH4', 4, 9], ['bironH4', 7, 10]],
  foe: [['parmaH4', 6, 3, 4, 'hold'], ['guiseH4', 6, 6, 2], ['woodH4', 2, 6, 2], ['musket', 3, 7], ['musket', 9, 7], ['musket', 10, 6], ['spear', 5, 5], ['spear', 7, 5], ['cavalry', 9, 5], ['cavalry', 3, 5], ['cannon', 4, 3, 0, 'hold']],
  size: [7, 9], spots: [[5, 10], [8, 10], [5, 9], [7, 9], [8, 9], [6, 11], [5, 11]], choose: but(TOWNS, 'baronH4', 'chicotH4'),
  win: 'woodH4 guiseH4', names: { musket: '숲속 총병', spear: '에스파냐 노병', cavalry: '동맹군 기병' },
  turns: [
    [1, [], W(null, '1592년 봄. 앙리가 다시 모은 보병 이만과 기병 팔천이 파르마를 센강 어귀에 몰아넣었다. 뒤는 바다처럼 넓은 강이고, 강 위에는 네덜란드 배가 떠 있었다.'), X('baronH4', '저쪽 굴뚝에 연기가 안 납니다. 이틀째요. 빵이 없는 겁니다.'), G('배고픈 사람은 두 가지지. 약하거나, 아주 사납거나. 숲부터 치자.')],
    [3, [come('guiseH4', 'cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], R(null, '젊은 비롱이 영국, 네덜란드, 독일 병사 팔천으로 세 시간 동안 숲을 쳤다. 서로 지지 않으려는 마음까지 계산한 편성이었다.'), X('baronH4', '아버지, 기병 팔백만 주시면 끝내겠습니다!')],
    [6, [startle('tercio'), weaken(0.82, 'guiseH4', 'woodH4')], W('bironH4', '“끝내 버리면 우리는 집에 가서 배추나 심으란 말이냐!”'), X('henriIV', '비롱, 다 들리네. 나는 배추를 아주 좋아하네.')],
  ],
});

// 1592년 7~8월. 노장의 마지막 포위.
export const epernay = fight('에페르네 앞의 벌판', 'ligue', `
  sssssssssssss
  .ccccccc.....
  .c.....c..f..
  .c.....c.....
  .ccc.ccc.....
  .............
  ...f.....f...
  .............
  .............
  ..f.......f..
  .............`, {
  us: '앙리 4세군', name: '에페르네 수비대와 구원군',
  me: [['henriIV', 6, 9], ['baronH4', 7, 8]],
  foe: [['epernayH4', 4, 2, 2, 'hold'], ['reliefH4', 11, 3, 2], ['musket', 3, 3, 0, 'guard'], ['musket', 5, 3, 0, 'guard'], ['cavalry', 10, 4], ['cavalry', 12, 5], ['infantry', 10, 2], ['infantry', 12, 2], ['spear', 4, 5], ['cannon', 5, 2, 0, 'hold']],
  size: [5, 8], spots: [[5, 9], [4, 9], [8, 9], [5, 8], [6, 8], [6, 10], [7, 10]], choose: but(TOWNS, 'baronH4', 'bironH4', 'chicotH4'),
  win: 'reliefH4 epernayH4', names: { cavalry: '왈론 구원 기병', infantry: '왈론 구원 보병' },
  turns: [
    [1, [], R(null, '1592년 여름, 마른강 가의 에페르네. 늙은 비롱 원수가 성벽을 살피다 대포알에 목숨을 잃었다. 일곱 싸움을 지휘했고, 그때마다 몸에 흉터를 하나씩 얻은 사람이었다.'), X('baronH4', '…아버지는 늘 저더러 앞에 너무 나간다고 하셨습니다.'), G('나한테도 그러셨네. 오늘은 둘 다 한 걸음만 뒤에 서자. 한 걸음만.')],
    [3, [come('reliefH4', 'cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], R(null, '성안으로 들어가려는 강한 구원군이 나타나자 앙리가 몸소 나가 막았다.'), X('reliefH4', '성문까지 삼백 걸음이다! 뛰어!')],
    [6, [startle('ligue'), weaken(0.82, 'reliefH4', 'epernayH4')], X('baronH4', '삼백 걸음 가운데 이백아흔 걸음에서 잡았습니다!')],
  ],
});

// 1593년 6~7월. 회색 탑.
export const dreux = fight('드뢰의 회색 탑', 'ligue', `
  .mmm.........
  mccccccc.....
  mc.....c.....
  mcc.c.cc..f..
  .............
  .ccc.ccc.ccc.
  .c.........c.
  .cc.ccc.ccc..
  .............
  ...f.....f...
  .............
  .............`, {
  us: '앙리 4세군', name: '드뢰 수비대',
  me: [['henriIV', 6, 10], ['rosnyH4', 5, 9]],
  foe: [['greyTowerH4', 4, 2, 3, 'hold'], ['dreuxH4', 6, 6, 1], ['musket', 3, 6, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['musket', 3, 2, 0, 'guard'], ['musket', 5, 2, 0, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['infantry', 10, 4], ['cannon', 6, 2, 0, 'hold']],
  size: [6, 8], spots: [[4, 10], [5, 10], [7, 10], [8, 10], [7, 9], [6, 11], [4, 9]], choose: but(TOWNS, 'rosnyH4', 'bironH4', 'chicotH4', 'mornayH4') + ' latremH4',
  win: 'dreuxH4 greyTowerH4', names: { infantry: '돌 던지는 시민' },
  turns: [
    [1, [], R(null, '1593년 여름, 드뢰. 도시는 쉽게 무너졌지만 회색 탑 하나가 대포를 비웃었다. 로니는 영국과 스코틀랜드 광부 넷을 데리고 탑 밑을 파기 시작했다.'), X('rosnyH4', '두꺼운 나무로 지붕을 댔습니다. 위에서 돌을 던져도 머리는 괜찮습니다. 귀는 책임 못 집니다.'), G('첫날에 다섯 자를 팠다고? 두더지한테 월급을 줘야겠군.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1')], R(null, '궁정 사람들은 로니의 땅굴이 헛수고라고 웃었다. 서른 명이 네 사람씩 돌아가며 팠다.'), X('greyTowerH4', '밑에서 간지럽히지 마라! 이 탑은 삼백 년을 서 있었다!')],
    [6, [startle('ligue'), weaken(0.78, 'greyTowerH4', 'dreuxH4')], R(null, '화약에 불이 붙었다. 처음에는 연기만 났다. 그러다가 탑이 위에서 아래로 두 쪽이 났다.'), X('rosnyH4', '웃으신 분들, 지금 어디 계십니까?')],
  ],
});
