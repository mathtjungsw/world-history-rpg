import { G, K, X, come, fight, startle, weaken } from './kit.js';

// 1568년부터 1570년까지. 교토로 올라간 뒤 사방이 적이 되기까지. 『신장공기』 권1~권3을 따른다.
const ARMY = 'murai shibata sakumaN niwa hashiba takigawa moriY maeda sassa ikeda';
const HOST = 'murai hanbei shibata sakumaN niwa hashiba takigawa moriY sassa ikeda';

// 1568년 9월 12일. 미쓰쿠리 성
export const mitsukuri = fight('미쓰쿠리 성의 하룻밤', 'daimyo', `
  mmmmcccccmmmm
  mmmmc...cmmmm
  mmmfc...cfmmm
  mmf.cc.cc.fmm
  mm.........mm
  mf...f.f...fm
  m...........m
  ...f.....f...
  .............
  ff....f....ff`, {
  theme: 'night', name: '롯카쿠', bonus: 10,
  me: [['nobunaga', 6, 8], ['niwa', 5, 7]],
  foe: [['mitsukuriChief', 6, 1, 3, 'hold'], ['spear', 6, 5], ['infantry', 4, 4], ['infantry', 8, 4], ['archer', 4, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['cavalry', 10, 6], ['spear', 6, 3, 0, 'hold'], ['infantry', 5, 2, 0, 'hold'], ['archer', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[7, 7], [4, 8], [8, 8], [6, 7], [5, 8]], choose: 'hashiba sakumaN murai shibata takigawa moriY maeda sassa ikeda otaG',
  win: 'mitsukuriChief',
  turns: [
    [1, [], K(null, '1568년 9월. 노부나가가 아시카가 요시아키를 모시고 교토로 나섰다. 길을 막은 롯카쿠의 여러 성은 그냥 지나쳐, 곧바로 큰 성 곁의 미쓰쿠리로 갔다. 12일 신시부터 싸움이 시작되었다.'), G('niwa')('밤싸움입니다. 가운데 문 하나로 몰리면 활에 당하니, 좌우의 보병부터 치워 활잡이 곁으로 붙으십시오.')],
    [4, [come('spear-2')], X('mitsukuriChief', '새로 얻은 미노 사람들을 앞세울 줄 알았더니, 제 곁의 군사로 치러 오는구나!')],
    [7, [], K(null, '밤이 되어 성이 떨어졌다. 앞장설 줄 알고 있던 미노의 세 사람은 뜻밖이라며 놀랐다. 이튿날 본성의 롯카쿠 부자는 싸우지 않고 달아났다.')],
  ],
});

// 1568년 9월 28일. 쇼류지. 이와나리
export const shoryuji = fight('가쓰라강을 건너 쇼류지로', 'daimyo', `
  ...rr.....f...
  .f.rr...cccccc
  ...rr...c....c
  ........c....c
  ...rr........c
  ...rr........c
  ........c....c
  ...rr...c....c
  .f.rr...cccccc
  ...rr.....f...`, {
  name: '미요시', bonus: 9,
  me: [['shibata', 1, 4], ['moriY', 1, 5]],
  foe: [['iwanari', 11, 4, 3, 'hold'], ['infantry', 6, 3], ['infantry', 6, 6], ['spear', 7, 5], ['musket', 7, 4], ['cavalry', 7, 1], ['archer', 9, 3, 0, 'hold'], ['spear', 9, 5, 0, 'hold'], ['archer', 10, 6, 0, 'hold']],
  size: [5, 6], spots: [[2, 3], [2, 6], [1, 3], [1, 6]], choose: 'hachiya sakaiU murai niwa takigawa maeda sassa ikeda otaG',
  win: 'iwanari',
  turns: [
    [1, [], K(null, '9월 28일. 노부나가가 도후쿠지에 이르렀다. 시바타, 하치야, 모리, 사카이 네 사람이 앞장서 곧바로 가쓰라강을 건넜다. 건너편 쇼류지에는 이와나리 지카라가 있었다.'), G('shibata')('여울은 위쪽 한 곳, 아래쪽 한 곳. 건너면 말로 곧장 부딪칠 것이오. 창을 든 놈부터 걷어 내시오.')],
    [4, [], K(null, '네 사람이 틈을 보고 말을 몰아 뛰어들어 쉰 명 남짓을 베었다. 그 머리는 도후쿠지의 노부나가에게 보냈다.')],
    [6, [come('spear-2')], K(null, '이튿날 노부나가가 직접 말을 대자 이와나리가 항복했다. 야마자키와 아쿠타가와의 적도 밤사이 물러났다.')],
  ],
});

// 1568년 10월 2일. 이케다 성
export const ikedaCastle = fight('이케다 성의 바깥 성벽', 'daimyo', `
  .f....f.......
  ...cccccccc...
  ...c......c...
  f..c......c..f
  ...c......c...
  ...c......c...
  ...ccc..ccc...
  ..............
  .f..........f.
  .....f..f.....
  f............f`, {
  name: '이케다', bonus: 10,
  me: [['nobunaga', 6, 10]],
  foe: [['ikedaKatsu', 7, 3, 3, 'hold'], ['spear', 6, 8], ['infantry', 4, 8], ['infantry', 9, 8], ['spear', 6, 6, 0, 'guard'], ['spear', 7, 6, 0, 'guard'], ['archer', 5, 6, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['cavalry', 12, 5], ['musket', 6, 4, 0, 'hold'], ['infantry', 8, 3, 0, 'hold']],
  size: [6, 7], spots: [[5, 10], [7, 10], [4, 10], [8, 10], [5, 9], [7, 9]], choose: ARMY,
  win: 'ikedaKatsu',
  turns: [
    [1, [], K(null, '10월 2일. 노부나가가 북쪽 산에 올라 이케다 성을 내려다보았다. 미즈노의 부하 가지카와와 말 곁을 지키던 우오즈미, 야마다가 앞다투어 바깥 성벽을 넘었다.'), G('nobunaga')('문을 막은 창잡이는 화살과 총알에 약하다. 내가 먼저 쏠 터이니 뚫린 자리로 들어가라.')],
    [4, [come('spear-1')], K(null, '밀고 밀리는 싸움 끝에 가지카와가 허리를 찔려 죽고 우오즈미도 다쳤다. 서로 죽은 이가 많았다.')],
    [7, [weaken(0.9, 'ikedaKatsu')], K(null, '마을에 불이 오르자 성주가 인질을 내고 항복했다. 열흘 남짓에 교토 둘레가 가라앉고, 요시아키는 그달 22일 장군이 되었다.')],
  ],
});

// 1569년 1월 4일. 로쿠조 혼코쿠지
export const honkokuji = fight('혼코쿠지를 지킨 사람들', 'daimyo', `
  ...f......f...
  ..cccccccccc..
  ..c........c..
  ..c........c..
  .............f
  f.............
  ..c........c..
  ..c........c..
  ..cccc..cccc..
  ..............
  ....f....f....`, {
  theme: 'snow', name: '미요시',
  me: [['akechi', 6, 4]],
  foe: [['yakushiji', 7, 10, 2], ['infantry', 5, 9], ['infantry', 8, 9], ['spear', 6, 10], ['cavalry', 0, 6], ['infantry', 0, 5], ['spear', 13, 5], ['cavalry', 13, 6], ['archer', 0, 3], ['archer', 9, 10], ['musket', 4, 10]],
  size: [5, 6], spots: [[7, 4], [6, 6], [7, 6], [4, 5], [9, 5]], choose: 'hosokawa murai niwa sakumaN takigawa maeda ikeda hachiya otaG',
  win: { hold: 8 },
  turns: [
    [1, [], K(null, '1569년 정월 4일. 쫓겨났던 미요시와 사이토 다쓰오키가 교토로 돌아와, 요시아키가 머물던 로쿠조의 절을 에워쌌다. 안에 있던 이들 가운데 아케치 미쓰히데도 있었다.'), G('akechi')('눈이 깊어 구원은 더딜 것입니다. 문은 셋, 우리는 적습니다. 문마다 창 하나와 활이나 총 하나를 짝지어 세우십시오.')],
    [4, [come('cavalry-2')], K(null, '와카사 사람 야마가타 겐나이와 우노 야시치가 적장의 깃발 앞까지 베고 들어가 많은 이를 다치게 하고 전사했다.')],
    [7, [weaken(0.9, 'yakushiji')], K(null, '호소카와와 미요시 요시쓰구, 이케다의 군사가 가쓰라강 가로 달려와 뒤를 쳤다. 야쿠시지는 물러났다. 기후의 노부나가는 큰 눈 속을 사흘 길을 이틀에 달려왔다. 곁에는 말 탄 이 열뿐이었다.')],
  ],
});

// 1569년 8월 26일. 아자카
export const azaka = fight('아자카의 성벽', 'daimyo', `
  mmmmccccccmmm
  mmmmc....cmmm
  mmmfc....cfmm
  mmf.cc..cc.mm
  mm..........m
  mf..f....f.fm
  m............
  ....f...f....
  .............
  f.....f.....f`, {
  name: '기타바타케', bonus: 10,
  me: [['hashiba', 6, 8], ['takigawa', 5, 8]],
  foe: [['azakaChief', 7, 1, 3, 'hold'], ['spear', 6, 5], ['infantry', 4, 4], ['infantry', 9, 4], ['archer', 5, 3, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['spear', 7, 3, 0, 'hold'], ['archer', 6, 2, 0, 'hold'], ['cavalry', 11, 6]],
  size: [5, 6], spots: [[7, 8], [4, 7], [8, 7], [6, 7]], choose: 'murai niwa sakumaN shibata sassa ikeda otaG inaba hachiya',
  win: 'azakaChief',
  turns: [
    [1, [], K(null, '8월 26일, 이세. 농부처럼 낮은 데서 올라온 기노시타 도키치로가 앞장섰다. 뒷날 하시바 히데요시라 불리는 사람이다.'), G('hashiba')('제가 먼저 담에 붙겠습니다! 여러분은 제 뒤만 봐 주십시오. 아, 활 쏘는 놈들도 좀 봐 주시고요.')],
    [4, [weaken(0.92, 'hashiba')], K(null, '도키치로는 담 곁까지 바짝 붙었다가 가볍게 다치고 물러났다.'), X('hashiba', '아야. 스친 겁니다, 스친 거예요!')],
    [7, [], K(null, '거세게 몰아치자 성은 견디지 못하고 항복했다. 다키가와의 군사가 들어가 지켰다.')],
  ],
});

// 1569년 9월 8일. 오카와치의 밤비
export const okawachi = fight('오카와치의 밤비', 'daimyo', `
  mmmccccccccmm
  mmmc......cmm
  mmfc......cfm
  mf.c......c.m
  f..ccc..ccc..
  .............
  ..f..rr...f..
  .....rr......
  .f.......f...
  .............
  f...f...f...f`, {
  theme: 'night', name: '기타바타케', bonus: 11,
  me: [['nobunaga', 6, 10], ['ikeda', 5, 9]],
  foe: [['tomonori', 7, 1, 4, 'hold'], ['infantry', 4, 5], ['infantry', 9, 5], ['spear', 7, 6], ['spear', 6, 4, 0, 'guard'], ['spear', 7, 4, 0, 'guard'], ['archer', 5, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['archer', 6, 2, 0, 'hold'], ['spear', 8, 2, 0, 'hold'], ['infantry', 5, 1, 0, 'hold']],
  size: [6, 7], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [7, 10]], choose: 'inaba niwa murai shibata sakumaN hashiba takigawa moriY sassa otaG',
  win: 'tomonori',
  turns: [
    [1, [], K(null, '이세의 국사 기타바타케가 오카와치 성에서 버텼다. 울타리를 두세 겹 두르고 에워싼 지 열흘, 9월 8일 밤에 이나바와 이케다, 니와가 서쪽을 치라는 명을 받았다.'), G('ikeda')('비가 와서 화승이 젖습니다. 총은 믿지 말고 창칼로 붙으셔야 합니다.')],
    [2, [weaken(0.92, 'nobunaga')], K(null, '밤비에 철포가 쓸모없게 되었다. 이 밤 스무 명이 넘는 이름난 무사가 전사했다.')],
    [7, [come('infantry-3')], K(null, '노부나가는 치는 것을 그만두고 둘레의 곡식을 베어 굶기기로 했다. 10월 4일, 둘째 아들 자센(뒷날의 노부카쓰)이 기타바타케의 집안을 잇는 조건으로 성문이 열렸다.')],
  ],
});

// 1570년 4월 25일. 데즈쓰야마
export const tezutsu = fight('데즈쓰야마의 하루', 'asakura', `
  mmmmcccccmmmm
  mmmmc...cmmmm
  mmmfc...cfmmm
  mmf.c...c.fmm
  mm..cc.cc..mm
  mf....m....fm
  m...mm.mm...m
  ..f.......f..
  .............
  ..f...f...f..
  .............`, {
  bonus: 10,
  me: [['nobunaga', 6, 10]],
  foe: [['tezutsuChief', 6, 1, 4, 'hold'], ['spear', 3, 5], ['spear', 9, 5], ['infantry', 6, 7], ['archer', 5, 5], ['archer', 7, 5], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['spear', 6, 4, 0, 'hold'], ['infantry', 5, 2, 0, 'hold'], ['musket', 7, 2, 0, 'hold']],
  size: [6, 7], spots: [[5, 10], [7, 10], [4, 9], [8, 9], [5, 9], [7, 9]], choose: HOST.replace('hanbei', 'akechi'),
  win: 'tezutsuChief',
  turns: [
    [1, [], K(null, '1570년 4월 25일. 노부나가가 에치젠의 쓰루가로 들어가 데즈쓰야마를 쳤다. 높은 산성이라 동쪽과 남쪽이 깎아지른 벼랑이었다.'), G('nobunaga')('험한 길이지만 오래 끌 일이 아니다. 왼쪽 오른쪽 두 길로 나누어 올라라.')],
    [4, [come('spear-3')], K('nobunaga', '들어가라! 치고 들어가라!')],
    [7, [], K(null, '목숨을 가볍게 여기고 싸워 곧 성을 빼앗았다. 벤 머리가 1370이었다. 이튿날 가네가사키도 항복했다. 고개를 넘어 에치젠으로 들어갈 참에, 뜻밖의 소식이 왔다.')],
  ],
});

// 1570년 4월 말. 가네가사키의 후군
export const kanegasaki = fight('가네가사키에 남은 사람', 'asakura', `
  ss....f....ff
  sss.........f
  sscccc...f...
  ssc..c.......
  ssc..........
  sscccc.......
  sss.....f....
  ss..f........
  mm.......f...
  mmm........ff
  mmmm..f..mmmm
  mmmm.....mmmm`, {
  me: [['hashiba', 6, 4]],
  foe: [['kagetsune', 12, 2, 3], ['cavalry', 11, 4], ['cavalry', 11, 6], ['infantry', 9, 1], ['infantry', 10, 3], ['spear', 10, 7], ['archer', 9, 0], ['cavalry', 12, 8], ['infantry', 7, 0], ['spear', 11, 1]],
  size: [5, 6], spots: [[6, 3], [6, 5], [5, 4], [7, 5], [7, 4]], choose: 'akechi ikeda murai hanbei niwa takigawa sassa maeda otaG',
  win: { reach: [[4, 11], [5, 11], [6, 11], [7, 11], [8, 11]], to: '남쪽 고갯길' },
  turns: [
    [1, [], K(null, '누이의 남편 아자이 나가마사가 등을 돌렸다는 소식이 잇달아 왔다. 노부나가는 헛소문이라 여겼으나 곳곳에서 같은 말이 왔다. “어쩔 수 없다.” 가네가사키 성에 기노시타 도키치로를 남기고 군사를 돌렸다.'), G('hashiba')('제가 남겠습니다. 남쪽 고갯길까지만 가면 됩니다. 싸우다 걷고, 걷다가 싸우고. 등을 보이며 뛰면 죽습니다.')],
    [3, [come('spear-1', 'cavalry-3')], X(null, '성에 남은 이들은 뒤를 밟는 아사쿠라의 군사와 몇 번이나 돌아서서 싸웠다.')],
    [6, [], K(null, '노부나가는 4월 30일 구쓰키를 넘어 교토에 닿았다. 남았던 이들도 돌아왔다. 이 물러남이 도키치로의 이름을 높였다.')],
  ],
});

// 1570년 6월 4일. 오치쿠보. 롯카쿠 부자
export const ochikubo = fight('야스강과 오치쿠보', 'daimyo', `
  .f....f......f
  ..............
  ....f....f....
  ..............
  .f..........f.
  ......ff......
  rrr.rrrrrr.rrr
  ..............
  ..f...f....f..
  ..............`, {
  name: '롯카쿠', bonus: 10,
  me: [['shibata', 6, 2], ['sakumaN', 7, 2]],
  foe: [['rokkaku', 7, 9, 3, 'guard'], ['spear', 4, 7], ['spear', 9, 7], ['infantry', 5, 5], ['infantry', 8, 5], ['archer', 5, 8], ['archer', 9, 8], ['cavalry', 1, 7], ['cavalry', 12, 7], ['musket', 7, 7]],
  size: [6, 7], spots: [[5, 2], [8, 2], [6, 1], [7, 1], [5, 1]], choose: 'murai hanbei niwa takigawa moriY hachiya sassa ikeda otaG gamo',
  win: 'rokkaku',
  turns: [
    [1, [], K(null, '6월 4일. 달아났던 롯카쿠 부자가 고을마다 봉기를 일으켜 야스강으로 나왔다. 시바타 가쓰이에와 사쿠마 노부모리가 맞섰다.'), G('shibata')('강 이쪽으로 끌어들여 치겠소. 건너오느라 물에 젖은 놈은 힘을 못 쓰니까.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('rokkaku', '간논지를 잃은 지 두 해다. 오늘 되찾는다!')],
    [7, [come('rokkaku')], K(null, '이가와 고가의 이름난 무사 780명을 베었다. 오미의 남쪽은 거의 가라앉았다.')],
  ],
});

// 1570년 6월 22일. 오다니 앞에서 물러난 철포 500정
export const hachiso = fight('오다니 앞의 뒷막이', 'azai', `
  mmmmff...f..mm
  mmmf.........m
  mmf....f......
  mm........f...
  m..f..........
  ........f.....
  rrrrr..rrrrrrr
  ..............
  ...f......f...
  .f.....f....f.`, {
  me: [['sassa', 6, 4]],
  foe: [['cavalry', 4, 1], ['cavalry', 9, 1], ['infantry', 6, 1], ['infantry', 7, 1], ['spear', 5, 2], ['spear', 10, 2], ['archer', 7, 0], ['cavalry', 12, 3], ['archer', 9, 0], ['infantry', 3, 3]],
  size: [5, 6], spots: [[5, 4], [7, 4], [7, 5], [6, 5], [8, 4]], choose: 'otaG yanada murai hanbei niwa takigawa moriY maeda ikeda',
  win: { reach: [[4, 9], [5, 9], [6, 9], [7, 9], [8, 9], [9, 9]], to: '강 건너 진' },
  turns: [
    [1, [], K(null, '6월 22일. 오다니 성 앞까지 갔다가 물러날 때, 철포 500정과 활 서른이 뒤에 남았다. 야나다와 삿사, 나카조 세 사람이 이끌었다.'), G('sassa')('적이 바짝 따라붙으면 돌아서 쏘고, 물러나면 걷습니다. 다리는 가운데 하나뿐이니 먼저 닿는 분이 지켜 주십시오.')],
    [3, [come('cavalry-3')], K(null, '두 번째로 삿사 나리마사가 하치소산 사당 뒤에서 맞서 공을 세우고 물러났다.')],
    [6, [], K(null, '세 번째 나카조의 부하 나카조 마타베에는 다리 위에서 적과 맞붙다 함께 떨어져, 도랑 바닥에서 머리를 베었다. 활잡이들이 받쳐 주어 모두 탈 없이 물러났다.')],
  ],
});

// 1570년 6월 28일. 아네가와
export const anegawa = fight('아네가와의 새벽', 'azai', `
  .f....f.....f..
  ...............
  ....f.....f....
  ...............
  ..f.........f..
  rrr.rrrr.rrr.rr
  rrr.rrrr.rrr.rr
  ...............
  .f....f....f...
  ...............
  ....f......f...`, {
  name: '아자이·아사쿠라', bonus: 11,
  me: [['nobunaga', 10, 8], ['ieyasu', 4, 8]],
  foe: [['azai', 10, 1, 4, 'guard'], ['kagetake', 4, 1, 4, 'guard'], ['magara', 4, 4, 2], ['endo', 9, 4, 2], ['spear', 11, 4], ['infantry', 8, 3], ['cavalry', 13, 2], ['spear', 3, 4], ['infantry', 5, 3], ['cavalry', 1, 2], ['archer', 10, 2, 0, 'guard'], ['archer', 5, 1, 0, 'guard']],
  size: [7, 8], spots: [[9, 8], [11, 9], [9, 9], [12, 8], [5, 8], [10, 9]], choose: 'kyusaku tadatsugu sakaiU murai hanbei shibata inaba hashiba niwa ikeda',
  win: 'azai kagetake',
  turns: [
    [1, [], K(null, '6월 28일 묘시(아침 여섯 시쯤). 강 건너 서쪽에는 아사쿠라 8천, 동쪽에는 아자이 5천. 서쪽은 도쿠가와 이에야스가, 동쪽은 노부나가가 맡았다.'), G('ieyasu')('서쪽은 저희에게 맡기십시오. 강에는 여울이 셋입니다. 여울목을 먼저 차지하는 쪽이 이깁니다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('magara', '석 자가 넘는 이 칼을 받아 볼 사람 있느냐!'), K(null, '밀고 밀리며 검은 연기 속에 뒤섞여 싸웠다. 마가라 주로자에몬은 아오키가 베었다.')],
    [7, [come('azai', 'kagetake')], K(null, '엔도 기에몬은 다케나카 규사쿠가 베었다. 규사쿠는 싸우기 전부터 “내가 꼭 그 머리를 얻겠다”고 큰소리를 쳤었다. 벤 머리가 1100이 넘고, 요코야마 성은 항복했다. 그 성은 도키치로가 맡았다.')],
  ],
});

// 1570년 9월. 노다와 후쿠시마
export const noda = fight('노다와 후쿠시마', 'daimyo', `
  rrrrrrrrrrrrrr
  r...cccccccc.r
  r...c......c.r
  r...c......c.r
  r..........c.r
  r..........c.r
  r...c......c.r
  r...cccccccc.r
  rr..........rr
  rr..........rr
  ..f....f....f.
  ..............`, {
  name: '미요시', bonus: 11,
  me: [['nobunaga', 5, 11]],
  foe: [['miyoshiH', 9, 4, 4, 'hold'], ['spear', 4, 8], ['infantry', 7, 9], ['infantry', 10, 8], ['musket', 3, 5], ['musket', 4, 6, 0, 'guard'], ['musket', 4, 3, 0, 'guard'], ['spear', 5, 4, 0, 'hold'], ['spear', 5, 5, 0, 'hold'], ['archer', 7, 4, 0, 'hold'], ['infantry', 8, 5, 0, 'hold']],
  size: [6, 7], spots: [[4, 11], [6, 11], [3, 10], [6, 10], [4, 10], [8, 11]], choose: HOST,
  win: 'miyoshiH',
  turns: [
    [1, [], K(null, '8월. 미요시와 떠돌이 무사 8천이 바다와 강에 둘러싸인 노다와 후쿠시마에 들어앉았다. 노부나가는 풀을 날라 도랑을 메우고, 높은 망루를 세워 큰 철포를 쏘았다.'), G('nobunaga')('사이가와 네고로의 철포 3천 정이 우리 편으로 와 있다. 총소리에 천지가 울려도 겁먹지 마라. 문은 서쪽에 있다.')],
    [5, [come('spear-1')], K(null, '적이 여러 번 화친을 청했으나 노부나가는 “얼마 못 갈 것이니 쳐서 없애라” 하고 받아 주지 않았다.')],
    [8, [], K(null, '9월 12일 밤. 이곳이 떨어지면 다음은 자기네라 여긴 오사카의 혼간지에서 갑자기 철포가 날아왔다. 열한 해를 끌 싸움의 시작이었다.')],
  ],
});

// 1570년 9월 14일. 가스가이 둑
export const kasugai = fight('가스가이 둑의 창', 'ikko', `
  rrrrrrrrrrrrrr
  rrrrrrrrrrrrrr
  ..f....f...f..
  ..............
  ...f......f...
  ..............
  rrrrr..rrrrrrr
  rrrrr..rrrrrrr
  .f...f....f...`, {
  bonus: 9,
  me: [['sassa', 1, 3], ['maeda', 2, 4]],
  foe: [['nagasue', 11, 4, 3], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 8, 4], ['musket', 9, 2], ['musket', 9, 5], ['infantry', 10, 3], ['infantry', 5, 8], ['archer', 6, 8]],
  size: [5, 6], spots: [[2, 3], [2, 5], [1, 5], [1, 4]], choose: 'otaG hirateN murai hanbei niwa takigawa ikeda kawajiri hachiya',
  win: 'nagasue',
  turns: [
    [1, [], K(null, '9월 14일. 오사카에서 나온 군사가 덴마 숲으로 왔다. 강을 건너 쫓아가 가스가이 둑에서 맞붙었다. 삿사 나리마사가 첫 번째로 나갔다.'), G('sassa')('둑길이 좁아 넷이 나란히 서기도 어렵습니다. 앞사람이 다치면 뒷사람이 바로 메우십시오.')],
    [3, [weaken(0.88, 'sassa')], K(null, '삿사가 다쳐 물러나자, 두 번째로 마에다 도시이에가 둑 한가운데로 나섰다.')],
    [6, [], K(null, '모리 가와치와 가네마쓰 마타시로가 함께 나가스에를 쓰러뜨렸다. “머리를 가지시오.” “나는 거들었을 뿐이니 그쪽이 가지시오.” 서로 미루다가 아까운 머리를 두고 그냥 왔다.')],
  ],
});

// 1570년 9월 19일. 우사야마. 모리 요시나리와 오다 노부하루의 죽음
export const usayama = fight('우사야마 언덕의 세 사람', 'asakura', `
  mmmff....ssss
  mmf.......sss
  mf...f....sss
  m..........ss
  ....f.....sss
  ..........sss
  m...f......ss
  mf........sss
  mmf..f....sss
  mmmff....ssss`, {
  name: '아사쿠라·아자이',
  me: [['moriY', 5, 5], ['nobuharu', 6, 5]],
  foe: [['kagetake', 7, 0, 3], ['azai', 8, 1, 3], ['cavalry', 6, 1], ['infantry', 5, 0], ['spear', 4, 1], ['cavalry', 9, 2], ['infantry', 3, 2], ['spear', 9, 8], ['infantry', 7, 9], ['archer', 6, 0], ['archer', 5, 9]],
  size: [5, 6], spots: [[5, 4], [6, 4], [5, 6], [6, 6]], choose: 'murai niwa ikeda otaG kawajiri hachiya takigawa inaba kyusaku',
  win: { hold: 8 },
  turns: [
    [1, [], K(null, '노부나가가 오사카에 묶인 사이, 아사쿠라와 아자이의 3만 군사가 비와호 서쪽 길로 교토를 노렸다. 9월 19일, 우사야마 성의 모리 요시나리가 1천도 안 되는 군사로 언덕을 내려와 사카모토에서 막아섰다.'), G('moriY')('마을이 짓밟히는 것을 보고만 있을 수는 없소. 산과 호수 사이가 가장 좁은 이 자리에서 버팁시다.')],
    [4, [come('spear-2', 'infantry-3')], X('nobuharu', '형님이 돌아오실 때까지만. 여드레면 됩니다, 아니 하루면 됩니다.')],
    [6, [weaken(0.82, 'moriY', 'nobuharu')], K(null, '대군이 두 길로 밀려왔다. 힘을 다해 싸웠으나, 모리 요시나리와 오다 노부하루, 아오치 스루가가 창 아래에서 전사했다.')],
    [8, [], K(null, '노부나가에게 “천하제일의 용사”라는 글을 받았던 도케 형제도 그 깃발을 꽂고 나란히 쓰러졌다. 그러나 성은 남은 두 사람이 지켜 냈고, 교토로 가는 길은 늦춰졌다.')],
  ],
});

// 1570년 11월 25일. 가타타. 사카이 마사히사의 죽음
export const katata = fight('가타타, 눈 속의 하룻밤', 'asakura', `
  mmff......ssss
  mf....cccccsss
  m.....c...csss
  f.....c...csss
  ..........csss
  ..........csss
  f.....c...csss
  m.....c...csss
  mf....cccccsss
  mmff......ssss`, {
  theme: 'snow',
  me: [['sakaiU', 8, 4]],
  foe: [['maenami', 2, 5, 3], ['cavalry', 1, 4], ['infantry', 3, 4], ['infantry', 3, 6], ['spear', 4, 2], ['spear', 4, 8], ['archer', 3, 2], ['archer', 3, 7], ['infantry', 6, 0], ['infantry', 6, 9], ['cavalry', 0, 5]],
  size: [5, 6], spots: [[7, 4], [7, 5], [8, 5], [8, 3], [8, 6]], choose: 'murai niwa ikeda otaG kawajiri hachiya takigawa hashiba kyusaku',
  win: { hold: 8 },
  turns: [
    [1, [], K(null, '노부나가는 히에이산에 오른 적을 석 달째 에워싸고 있었다. 11월 25일, 가타타의 세 사람이 편이 되겠다고 하자 사카이 마사히사가 1천 명으로 밤에 들어갔다.'), G('sakaiU')('이 포구를 쥐면 적의 군량길이 끊기오. 그러니 저들도 죽기로 올 것이오. 문 두 칸을 창으로 메우시오.')],
    [4, [come('infantry-3', 'infantry-4')], K(null, '아사쿠라가 큰 군사를 보내 사방에서 쳐들어왔다. 이쪽도 마에나미 도에몬과 요시카게의 서기까지 베었다.')],
    [7, [weaken(0.82, 'sakaiU')], K(null, '다치고 죽어 사람이 줄자 마침내 무너졌다. 사카이 마사히사는 한 사람이 천을 당하듯 싸우다 죽었다. 눈이 깊어지고, 12월 13일 장군의 중재로 모두 군사를 거두었다.')],
  ],
});
