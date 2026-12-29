import { B, G, M, P, X, come, fight, startle, weaken } from './kit.js';

// 539년 오시모부터 559년 켓토스까지

// 539년 여름. 언덕 위의 풀밭과 두 개의 나팔
export const twoTrumpets = fight('두 개의 나팔', 'goth', `
  .f........cccc
  ........f.c..c
  ...f......c...
  ........f.c...
  ..............
  .......f......
  ...f......c...
  ........f.c..c
  .f........cccc
  f....f........`, {
  me: [['belisarius', 1, 4], ['procopiusC', 2, 5]],
  foe: [['ambushG', 9, 4, 7], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 8, 1, 0, 'guard'], ['spear', 8, 7, 0, 'guard'], ['infantry', 8, 3, 0, 'guard'], ['infantry', 7, 5, 0, 'guard'], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 6, 0, 'guard'], ['cavalry', 9, 5]],
  size: [6, 8], spots: [[2, 4], [2, 3], [3, 4], [1, 3], [2, 6], [3, 5]], choose: 'leonB valerianB martinusB trajanB ildiger ennesI antoninaB theoctistus peranius',
  win: 'ambushG', bonus: 12,
  turns: [
    [1, [], P(null, '539년, 오시모. 성 앞의 풀밭에서 날마다 싸움이 벌어졌다. 고트군은 골짜기에 사람을 숨겨 두었고, 앞서 달려간 군사들은 멀리서 외치는 소리를 듣지 못했다.'), G('procopiusC')('옛 로마에는 나팔 소리가 둘이었습니다. 기병의 얇은 가죽 나팔은 나아가라, 보병의 두꺼운 청동 나팔은 돌아오라. 이렇게 정하시지요.')],
    [3, [come('infantry-1', 'infantry-2')], X('ambushG', '더 가까이… 더 오게 두어라. 무기를 두드려 저들의 나팔 소리를 덮어라.')],
    [5, [come('spear-1', 'spear-2', 'infantry-3', 'infantry-4')], P(null, '골짜기에서 매복이 일어났다. 이번에는 청동 나팔이 울렸다. 군사들이 제때 돌아서서 언덕 아래에서 다시 줄을 지었다.')],
    [8, [weaken(0.86, 'ambushG'), startle('goth')], P(null, '한 무어 병사는 투창에 두 다리가 꿰이고도 금장식을 단 적의 머리카락을 놓지 않고 끌고 왔다. 아무도 그에게 전리품을 놓으라고 말하지 못했다.')],
  ],
});

// 오시모의 샘. 이사우리아 석공 다섯 명
export const cistern = fight('부서지지 않는 저수조', 'goth', `
  ...f...ccccccc
  .......c.....c
  ..f...cc.....c
  ......c......c
  ......c......c
  .............c
  ......c......c
  ..f...cc.....c
  .......c.....c
  ...f...ccccccc`, {
  me: [['belisarius', 1, 5], ['ennesI', 3, 3]],
  foe: [['visandusA', 9, 4, 7, 'guard'], ['spear', 6, 5, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['infantry', 5, 3], ['infantry', 5, 6], ['archer', 7, 3, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['spear', 8, 4], ['spear', 8, 6]],
  size: [6, 8], spots: [[2, 4], [2, 5], [2, 6], [1, 4], [3, 5], [1, 6]], choose: 'leonB valerianB martinusB trajanB johnV ildiger antoninaB theoctistus procopiusC peranius',
  win: 'visandusA', bonus: 13,
  turns: [
    [1, [], P(null, '성벽 북쪽의 비탈에 작은 샘과 오래된 저수조가 있었다. 벨리사리우스는 온 군대로 성을 에워싸는 척하고, 돌을 다루는 이사우리아 사람 다섯을 방패로 가려 보냈다.'), G('ennesI')('저희 고향에서는 돌이 밥입니다. 다섯 사람이 저수조를 깨는 동안 문에서 나오는 자들을 막아 주십시오.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3', 'infantry-4')], P(null, '속은 것을 안 고트군이 작은 문을 열고 쏟아져 나왔다. 장군에게 날아온 화살을, 곁에 있던 창병 우니가스투스가 손을 내밀어 막았다. 그 손은 다시 쓰지 못했다.')],
    [6, [startle('goth')], P(null, '아르메니아 사람 일곱이 가파른 비탈을 평지처럼 뛰어다니며 적을 몰았다. 한낮에야 고트군이 성안으로 돌아갔다.')],
    [9, [weaken(0.84, 'visandusA', 'spear-1')], P(null, '그런데 저수조에서는 돌 하나 떨어지지 않았다. 옛 장인들이 너무 잘 지은 것이다. 성은 끝내 굶주림 때문에 문을 열었다.')],
  ],
});

// 541년. 박을 먹다가 습격당한 부대
export const nisibis = fight('니시비스 앞의 박밭', 'sasan', `
  .f........cccc
  ..........c..c
  ....f.....c...
  ..............
  ..............
  ....f.....c...
  ..........c..c
  .f........cccc
  ......f.......
  ff..........f.`, {
  me: [['belisarius', 1, 4], ['peterS', 5, 4]],
  foe: [['nabedes', 9, 4, 8, 'advance'], ['cavalry', 7, 3, 0, 'advance'], ['cavalry', 7, 5, 0, 'advance'], ['cavalry', 8, 2, 0, 'advance'], ['cavalry', 8, 6, 0, 'advance'], ['cavalry', 8, 4, 0, 'advance'], ['archer', 9, 3], ['archer', 9, 6], ['infantry', 10, 3], ['infantry', 10, 4]],
  size: [6, 8], spots: [[2, 4], [2, 3], [2, 5], [3, 4], [1, 3], [1, 5]], choose: 'leonB trajanB johnGlut arethas goths541 valerianB martinusB theoctistus procopiusC buzes',
  win: 'nabedes', bonus: 11,
  turns: [
    [1, [], P(null, '541년. 벨리사리우스는 니시비스에서 멀찍이 진을 치고, 적은 한낮에 나올 것이니 그때까지 갑옷을 벗지 말라고 했다. 페테르와 요한은 말을 듣지 않고 성 가까이에 천막을 쳤다.'), G('peterS')('저, 장군… 군사들이 더워서 갑옷을 벗고 밭의 박을 먹고 있었습니다. 그런데 문이 열렸습니다!')],
    [3, [], P(null, '나베데스가 이끄는 부대가 들판을 가로질러 달려왔다. 페테르의 깃발이 넘어가고 쉰 명이 쓰러졌다.')],
    [5, [startle('sasan'), weaken(0.87, 'nabedes', 'cavalry-1', 'cavalry-2')], P(null, '전령보다 먼저 먼지를 본 벨리사리우스가 달려왔다. 이탈리아에서 데려온 고트 기병이 긴 창을 나란히 내리자 페르시아군이 돌아섰다.')],
    [8, [weaken(0.86, 'nabedes')], X('nabedes', '고트 사람이 왜 여기에 있느냐? 문을 열어라, 성안으로!')],
  ],
});

// 541년 여름. 시사우라논 요새
export const sisauranon = fight('시사우라논', 'sasan', `
  f....cccccc...
  .....c....cc..
  ..f.cc.....c..
  ....c......c..
  ...........c..
  ....c......c..
  ..f.cc.....c..
  .....c....cc..
  f....cccccc...
  .f......f.....`, {
  names: { cavalry: '성안의 정예 기병' },
  me: [['belisarius', 1, 4], ['johnGlut', 2, 3]],
  foe: [['bleschames', 8, 4, 8, 'guard'], ['cavalry', 6, 4], ['cavalry', 7, 3], ['cavalry', 7, 5], ['spear', 4, 4, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 5, 6, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 8, 3], ['infantry', 8, 5]],
  size: [6, 8], spots: [[2, 4], [2, 5], [1, 3], [1, 5], [3, 3], [3, 5]], choose: 'leonB trajanB goths541 arethas peterS theoctistus procopiusC buzes valerianB martinusB',
  win: 'bleschames', bonus: 13,
  turns: [
    [1, [], P(null, '니시비스에서 하룻길 떨어진 요새 시사우라논. 블레스카메스가 골라 뽑은 기병 팔백 명과 지키고 있었다. 성벽 위에 수비병이 나타났다.'), G('johnGlut')('아레타스와 저는 티그리스강을 건너라 하셨지요? 그 전에 여기서 밥값은 하고 가겠습니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], P(null, '첫 공격에서 로마군은 많은 사람을 잃었다. 성안에는 먹을 것이 거의 없었다. 부하 게오르기우스가 벽 밑에서 항복하면 해치지 않겠다고 외쳤다.')],
    [7, [startle('sasan')], X('bleschames', '여기서 굶어 죽느니 말을 살려 주는 쪽을 고르겠다.')],
    [10, [weaken(0.84, 'bleschames')], P(null, '성은 문을 열었다. 뒷날 블레스카메스와 페르시아 군사들은 이탈리아로 보내져 고트군과 싸웠다. 벨리사리우스는 요새의 벽을 땅까지 허물었다.')],
  ],
});

// 546년. 배 위의 탑이 테베레강을 거슬러 오른다.
export const riverTower = fight('강을 오르는 탑', 'goth', `
  .f......rr...f
  ....rrrrrr....
  .rrrrrrrrr....
  rrrr....rr....
  .........c....
  ..............
  rrrr.....c....
  .rrrrrrrrr....
  ....rrrrrr....
  .f......rr..f.`, {
  names: { archer: '다리 탑의 고트 궁병' },
  me: [['belisarius', 1, 5], ['antoninaB', 0, 4]],
  foe: [['osdas', 9, 4, 8, 'guard'], ['ruderic', 7, 5, 7, 'guard'], ['archer', 9, 6, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 6, 4], ['infantry', 6, 5], ['spear', 7, 4], ['spear', 8, 4], ['cavalry', 11, 3], ['cavalry', 11, 6], ['infantry', 10, 5]],
  size: [6, 7], spots: [[1, 4], [2, 4], [2, 5], [3, 4], [3, 5]], choose: 'leonB cononI isaacA valerianB theoctistus diogenesB procopiusC martinusB',
  win: 'osdas', bonus: 13,
  turns: [
    [1, [], P(null, '546년, 굶주리는 로마. 토틸라가 테베레강에 다리와 탑을 세우고 쇠사슬을 쳤다. 벨리사리우스는 큰 배 두 척을 묶어 다리보다 높은 탑을 올리고, 곡식 실은 배 이백 척을 끌고 갔다.'), G('antoninaB')('포르투스는 제가 지키겠어요. 쇠사슬만 걷어 내면 로마까지 닿아요. 탑 꼭대기의 작은 배는 잊지 마세요.')],
    [3, [startle('goth')], P(null, '화살로 파수꾼을 쫓고 쇠사슬을 들어 올렸다. 배 위의 탑이 고트의 탑 곁에 바짝 다가갔다.')],
    [5, [weaken(0.84, 'osdas', 'archer-1', 'archer-2')], P(null, '역청과 유황을 가득 채운 작은 배에 불을 붙여 적의 탑 위로 던졌다. 탑과 함께 이백 명이 탔다. 가장 용맹하다던 오스다스도 그 안에 있었다.')],
    [9, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('ruderic', '강이 막히면 땅에서 싸운다. 저 배들을 로마까지 보내지 마라!')],
  ],
});

// 547년. 문이 없는 로마를 지킨다.
export const caltrops = fight('문이 없는 로마', 'goth', `
  .cc........f..
  ..c...........
  ..c....f......
  ..c...........
  ..............
  ..............
  ..c...........
  ..c....f......
  ..c...........
  .cc........f..`, {
  me: [['belisarius', 1, 4], ['cononI', 2, 5]],
  foe: [['totila', 12, 4, 8, 'advance'], ['stormG', 8, 5, 7, 'advance'], ['cavalry', 9, 3, 0, 'advance'], ['cavalry', 9, 6, 0, 'advance'], ['cavalry', 10, 4, 0, 'advance'], ['infantry', 7, 4, 0, 'advance'], ['infantry', 7, 5, 0, 'advance'], ['infantry', 8, 3, 0, 'advance'], ['spear', 8, 6, 0, 'advance'], ['archer', 10, 3, 0, 'advance'], ['archer', 10, 6, 0, 'advance']],
  size: [6, 7], spots: [[2, 4], [2, 3], [2, 6], [1, 5], [1, 3]], choose: 'leonB diogenesB antoninaB theoctistus valerianB procopiusC martinusB bessasB',
  win: { hold: 11 },
  turns: [
    [1, [], P(null, '547년 봄. 텅 빈 로마에 들어온 벨리사리우스는 스물닷새 만에 무너진 벽을 돌만 포개어 막았다. 문을 만들 목수가 없어 성문은 뚫린 채였다. 토틸라가 달려왔다.'), G('cononI')('문이 없으면 사람이 문이 되면 됩니다. 가장 센 군사를 뚫린 문에 세웠습니다. 나머지는 벽 위에서 쏘십시오.')],
    [4, [], P(null, '새벽에 시작한 싸움이 밤까지 이어졌다. 밤이 되자 뚫린 문 앞에 마름쇠를 뿌렸다. 어떻게 굴러도 뾰족한 끝 하나가 하늘을 보는 쇳조각이다.')],
    [7, [startle('goth')], X('totila', '문도 없는 도시다! 어찌하여 아무도 들어가지 못하느냐!')],
    [9, [weaken(0.86, 'stormG', 'infantry-1', 'infantry-2', 'cavalry-1')], P(null, '싸움이 멎자 양군은 각자 진영에서 밤을 났다. 뚫린 문으로는 밤새 아무도 들어오지 못했다.')],
  ],
});

// 여러 날 뒤의 세 번째 공격. 금팔찌를 찬 기수
export const goldBracelet = fight('금팔찌를 찬 기수', 'goth', `
  .c........f...
  .c............
  ..c....f......
  ..c...........
  ..............
  ..............
  ..c.....f.....
  ..c...........
  .c.........f..
  .c............`, {
  me: [['belisarius', 2, 4], ['diogenesB', 3, 5]],
  foe: [['bannerG', 9, 4, 8, 'advance'], ['totila', 11, 5, 8, 'guard'], ['cavalry', 8, 3], ['cavalry', 8, 5], ['cavalry', 9, 6], ['cavalry', 10, 3, 0, 'guard'], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 10, 4, 0, 'guard'], ['spear', 10, 6, 0, 'guard'], ['archer', 9, 2]],
  size: [6, 7], spots: [[2, 5], [3, 4], [3, 3], [3, 6], [1, 4]], choose: 'leonB cononI antoninaB theoctistus valerianB procopiusC martinusB bessasB',
  win: 'bannerG', bonus: 12,
  turns: [
    [1, [], P(null, '여러 날 뒤 고트군이 다시 왔다. 이번에는 로마군이 벽 밖으로 나가 맞았다.'), G('diogenesB')('토틸라의 깃발을 든 자가 앞에 나왔습니다. 저 깃발이 쓰러지면 모두가 봅니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('bannerG', '왕의 깃발은 로마의 벽 위에 꽂힐 것이다!')],
    [6, [startle('goth'), weaken(0.86, 'bannerG')], P(null, '기수가 깃발과 함께 떨어졌다. 고트 사람들은 깃발을 되찾고, 쓰러진 이의 왼손까지 가져갔다. 금팔찌를 적의 자랑거리로 남길 수 없었던 것이다.')],
    [9, [weaken(0.84, 'bannerG', 'spear-1', 'spear-2')], P(null, '고트군은 흩어져 티볼리로 물러났다. 얼마 전까지 토틸라를 신처럼 받들던 귀족들이, 로마를 허물지도 지키지도 않았다고 그를 꾸짖었다.')],
  ],
});

// 559년. 늙은 장군과 삼백 명
export const chettos = fight('켓토스, 삼백 명', 'steppe', `
  ffff.....ffff.
  fff...f...fff.
  .f.........f..
  ..............
  ..............
  ..............
  .f.........f..
  fff...f...fff.
  ffff.....ffff.
  fffff...fffff.`, {
  me: [['belisarius', 1, 4], ['leonB', 2, 4]],
  foe: [['zabergan', 11, 4, 9, 'advance'], ['kutrigurV', 8, 4, 8, 'advance'], ['horsearcher', 7, 3, 0, 'advance'], ['horsearcher', 7, 5, 0, 'advance'], ['horsearcher', 8, 6, 0, 'advance'], ['horsearcher', 9, 3, 0, 'advance'], ['horsearcher', 9, 5, 0, 'advance'], ['cavalry', 10, 4, 0, 'advance'], ['cavalry', 10, 5, 0, 'advance'], ['horsearcher', 12, 3], ['horsearcher', 12, 5]],
  size: [6, 7], spots: [[2, 5], [2, 3], [1, 5], [4, 1], [4, 7]], choose: 'athenodorus gubulgudu diogenesB theoctistus antoninaB trajanB procopiusC',
  win: 'zabergan', bonus: 13,
  turns: [
    [1, [], B(null, '559년 봄. 얼어붙은 도나우강을 건너온 코트리구르 기병이 수도 가까이까지 왔다. 황제는 십 년 넘게 칼을 놓았던 벨리사리우스를 불렀다. 이탈리아에서 함께 싸운 삼백 명과 농부들이 전부였다.'), G('leonB')('장군, 숲 양쪽에 이백 명을 숨겼습니다. 농부들은 뒤에서 나무를 두드리고 먼지를 일으킬 것입니다. 다들 머리가 희어져서도 숲에 숨는 솜씨는 그대로군요.')],
    [3, [startle('steppe')], M(null, '코트리구르 기병 이천 명이 좁은 길로 들어섰다. 신호가 울리자 양쪽 숲에서 투창과 화살이 쏟아졌다.')],
    [6, [weaken(0.86, 'kutrigurV', 'horsearcher-1', 'horsearcher-2', 'horsearcher-3')], M(null, '뒤에서는 농부들이 소리를 지르며 몽둥이를 맞부딪쳤다. 먼지가 온 들판을 덮어, 적은 큰 군대가 에워쌌다고 믿었다. 활을 쏠 자리도 없었다.')],
    [9, [weaken(0.84, 'zabergan')], X('zabergan', '늙은 사자 한 마리라고 했다! 저것은 군대다. 돌아서라!')],
  ],
});
