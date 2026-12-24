import { F, G, H, L, S, T, X, come, fight, startle, weaken } from './kit.js';

// 1584년부터 1590년까지. 고마키에서 오다와라까지. 오다와라가 히데요시가 몸소 군사를 이끈 마지막 싸움이다.

// 1584년 4월~5월. 류센지로 가는 길. 혼다 다다카쓰의 오백
export const ryusenji = fight('류센지로 가는 길, 사슴뿔 오백 기', 'tokugawa', `
  ff....f...f...
  f.............
  ......ff......
  rrr.rrrrrr.rrr
  ..............
  ....f....f....
  ..f.........f.
  ......f.......
  f....f....f...
  ff..........ff`, {
  ours: '하시바',
  me: [['hashiba', 1, 7]],
  foe: [['honda', 9, 5, 6], ['cavalry', 8, 4], ['cavalry', 8, 6], ['cavalry', 10, 7], ['musket', 10, 4], ['musket', 11, 6], ['spear', 11, 5], ['spear', 9, 7], ['infantry', 12, 4], ['infantry', 12, 7], ['archer', 12, 5]],
  size: [6, 8], spots: [[2, 6], [2, 8], [3, 7], [3, 6], [2, 7], [1, 6], [3, 8]], choose: 'hidenaga hori fukushimaM kiyomasaK katoyoshiaki hidetsuguT otaniY ishidaM tadaoki gamo horioY',
  win: { reach: [[13, 4], [13, 5], [13, 6], [13, 7]], to: '류센지 길목' },
  turns: [
    [1, [], T(null, '1584년. 미카와로 몰래 들어가던 이케다 쓰네오키와 모리 나가요시가 나가쿠테에서 이에야스에게 져 죽었다. 히데요시는 이만 군사로 달려 나갔다. 그 곁을 겨우 오백쯤 되는 말들이 강 하나를 사이에 두고 따라왔다.'), G('hashiba')('저 사슴뿔 투구가 혼다 다다카쓰입니다. 저 사람을 이기는 것이 아니라 지나가는 것이 일입니다. 동쪽 길목까지 저를 데려가 주십시오.')],
    [3, [come('honda')], T('honda', '한 걸음이라도 늦추면 주군이 성으로 드신다. 오백이 다 죽어도 싸게 먹히는 셈이다!')],
    [6, [], T('hashiba', '…저 수로 이 군사 앞에서 말에게 물을 먹이다니. 쏘지 마라. 저런 사람은 언젠가 내 사람으로 만들고 싶다.')],
    [8, [], X(null, '그 사이 이에야스는 작은 성에서 고마키산으로 돌아가 버렸다. 다다카쓰와 마주친 날이 다른 날이었다고 보는 연구도 있다.')],
  ],
});

// 1584년 5월. 가가노이
export const kaganoi = fight('가가노이 성을 에워싸고', 'oda', `
  ...rrrrrrrr...
  .f.r......r.f.
  ...r.cccc.r...
  ...r.c..c.r...
  .....c..c.....
  .....c........
  ...r.c..c.r...
  ...r.cccc.r...
  .f.r......r...
  ...rrr..rrr.f.
  ..............`, {
  ours: '하시바',
  me: [['hashiba', 1, 5]],
  foe: [['kagaiS', 7, 4, 5, 'guard'], ['infantry', 4, 4], ['infantry', 4, 5], ['spear', 6, 5], ['spear', 7, 8], ['spear', 6, 8], ['musket', 5, 3, 0, 'guard'], ['musket', 5, 6, 0, 'guard'], ['archer', 6, 2, 0, 'guard'], ['archer', 6, 7, 0, 'guard'], ['infantry', 9, 5], ['cavalry', 9, 4]],
  size: [6, 8], spots: [[2, 4], [2, 5], [1, 4], [2, 6], [1, 6], [0, 5], [2, 3]], choose: 'tadaoki gamo hidenaga hori fukushimaM kiyomasaK hidetsuguT katagiriK otaniY ishidaM asanoN',
  win: 'kagaiS', bonus: 13,
  turns: [
    [1, [], X(null, '1584년 5월 4일. 이에야스가 고마키산에서 나오지 않자, 히데요시는 방향을 바꾸어 노부카쓰의 성을 하나씩 에워쌌다. 첫째가 기소강 가의 가가노이였다.'), G('hashiba')('큰 싸움에서 못 이기면 작은 성을 떼어 오면 됩니다. 서쪽 다리로 들어가 물가를 돌아 남쪽 문을 함께 치십시오.')],
    [4, [weaken(0.86, 'musket-1', 'musket-2')], X('kagaiS', '노부카쓰 공도 도쿠가와 공도 오지 않는구나. 그래도 이 문은 내가 연다. 저들이 여는 것이 아니다.')],
    [7, [startle('oda')], X(null, '가가노이가 떨어지고, 이어 다케가하나는 둑을 쌓아 물에 잠갔다. 돕는 군사는 끝내 오지 않았다.')],
  ],
});

// 1585년 3월 21일. 센고쿠보리
export const sengokubori = fight('센고쿠보리의 불꽃', 'ikko', `
  mmf..ccccc..fm
  mf...c...c...m
  f...cc...cc...
  ....c.....c...
  ....c.....c..f
  ....c.....c...
  ....cc...cc...
  f....cc.cc...f
  ..............
  ..f....f....f.`, {
  me: [['hashiba', 3, 8], ['hidetsuguT', 6, 8]],
  foe: [['oyaS', 7, 1, 5, 'guard'], ['musket', 5, 2, 0, 'guard'], ['musket', 9, 2, 0, 'guard'], ['musket', 4, 4, 0, 'guard'], ['musket', 10, 4, 0, 'guard'], ['infantry', 6, 5], ['infantry', 8, 5], ['spear', 7, 6], ['spear', 7, 5], ['archer', 6, 3], ['archer', 8, 3], ['infantry', 7, 3, 0, 'guard']],
  ours: '하시바',
  size: [6, 8], spots: [[5, 8], [7, 8], [8, 8], [4, 8], [6, 9], [8, 9]], choose: 'hori tadaoki gamo hidenaga nakamuraK sengokuH fukushimaM kiyomasaK takayama hachiya otaniY ishidaM',
  win: 'oyaS', bonus: 13,
  turns: [
    [1, [], X(null, '1585년 3월 21일. 히데요시가 십만이라는 군사를 거느리고 기시와다에 들어갔다. 첫 싸움터는 네고로의 총이 지키는 센고쿠보리. 앞장은 조카 히데쓰구가 섰다.'), G('hidetsuguT')('나가쿠테에서 저는 말까지 잃고 달아났습니다. 숙부님, 이번에는 앞에 세워 주십시오. 옆쪽 담이 새로 쌓은 것이라 무릅니다.')],
    [4, [come('infantry-1', 'spear-1')], F(null, '총알이 비처럼 쏟아졌다. 짧은 사이에 천 명이 넘게 쓰러졌다고 한다.')],
    [6, [weaken(0.8, 'musket-1', 'musket-2', 'oyaS'), startle('ikko')], X(null, '불화살 하나가 화약을 쌓아 둔 창고에 닿았다. 성 가운데가 솟구쳐 올랐다.')],
    [9, [], X(null, '성안에는 싸우지 않는 사람도 사오천이나 들어가 있었다. 히데요시의 명은 사람도 짐승도 살려 두지 말라는 것이었다고 전한다.')],
  ],
});

// 1585년 3월~4월. 오타 성. 물에 잠기기 전, 기노강을 건너다
export const otaCastle = fight('오타 성, 기노강의 매복', 'ikko', `
  ..f....f......
  ..............
  rrr..rrrr..rrr
  rrr..rrrr..rrr
  ..............
  .f..cccccc..f.
  ....c....c....
  ....c....c....
  .f..c....c..f.
  ....cc..cc....
  ..............`, {
  name: '오타', ours: '하시바',
  me: [['hashiba', 7, 0], ['hori', 4, 1]],
  foe: [['otaSakon', 6, 7, 5, 'guard'], ['musket', 2, 4], ['musket', 12, 4], ['archer', 6, 4], ['archer', 7, 4], ['infantry', 3, 5], ['infantry', 10, 5], ['spear', 5, 4], ['spear', 9, 4], ['musket', 5, 5, 0, 'guard'], ['musket', 8, 5, 0, 'guard'], ['infantry', 7, 7, 0, 'guard']],
  size: [6, 8], spots: [[3, 1], [5, 1], [9, 1], [10, 1], [3, 0], [11, 1]], choose: 'hidenaga hachisuka maenoN konishi ukitaH fukushimaM kiyomasaK gamo tadaoki nakamuraK otaniY ishidaM',
  win: 'otaSakon', bonus: 14,
  turns: [
    [1, [], X(null, '1585년 3월. 네고로가 불탄 뒤 기이의 사람들은 오타의 네모난 성에 모였다. 호리 히데마사와 하세가와의 육천이 먼저 기노강을 건넜다.'), G('hori')('여울은 두 곳입니다. 건너편 갈대가 조용한 것이 마음에 걸립니다. 한꺼번에 건너지 말고 한쪽부터 자리를 잡읍시다.')],
    [3, [come('archer-1', 'archer-2')], X(null, '갈대에서 화살과 총알이 쏟아졌다. 앞서 건넌 쉰몇 명이 쓰러졌다.')],
    [6, [weaken(0.86, 'otaSakon')], X('otaSakon', '여기는 임금도 장군도 두지 않고 우리끼리 살아온 땅이다. 관백이 될 사람이라고 문을 열 까닭이 없다.')],
    [9, [], X(null, '실제로는 힘으로 떨어뜨리지 못해, 엿새 만에 둑을 쌓고 성을 물에 잠갔다. 헤엄치는 이들이 배 밑에 구멍을 뚫으며 한 달을 버텼다. 쉰세 사람이 목숨을 내놓고 문이 열렸다.')],
  ],
});

// 1587년 4월 1일. 간자쿠
export const ganjaku = fight('간자쿠 성의 하루', 'shimazu', `
  mmmmcccccmmmmm
  mmmmc...ccmmmm
  mmmcc....cmmmm
  mmfc.....ccfmm
  mf.cc...cc..fm
  m...cc.cc....m
  mf...f..f...fm
  m............m
  .f....f....f..
  ..............`, {
  me: [['hashiba', 7, 9], ['gamo', 6, 7]],
  foe: [['kumaiE', 6, 1, 5, 'guard'], ['akutaA', 7, 4, 4], ['infantry', 3, 5], ['infantry', 10, 5], ['spear', 6, 5], ['spear', 6, 4], ['musket', 4, 3, 0, 'guard'], ['musket', 8, 2, 0, 'guard'], ['archer', 5, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['spear', 5, 3], ['infantry', 7, 3]],
  size: [6, 8], spots: [[5, 7], [7, 7], [8, 7], [4, 7], [6, 8], [8, 8], [5, 9]], choose: 'maedaT hidetsuguT tadaoki ukitaH fukushimaM kurodaN kobayakawaT otaniY ishidaM kanbei',
  win: 'kumaiE akutaA', bonus: 13,
  turns: [
    [1, [], X(null, '1587년 4월 1일. 규슈로 건너간 히데요시 앞에 부젠에서 가장 굳세다는 간자쿠 성이 있었다. 히데요시는 에워싸 두고 지나가려 했다.'), G('gamo')('대문은 제게 맡겨 주십시오. 하루면 됩니다. 뒷문은 마에다의 아들이 맡겠다고 합니다. 관백께서는 이 언덕에서 보고만 계십시오.')],
    [4, [weaken(0.86, 'musket-1', 'archer-1')], X(null, '대문과 뒷문을 함께 두드렸다. 삼천 가운데 사백이 쓰러졌다.')],
    [7, [startle('shimazu')], X('hashiba', '저 산 위의 아키즈키가 보고 있다. 오늘 밤 저 언덕에 흰 종이를 발라 두어라. 아침에 보면 성이 하나 선 줄 알 게다.')],
    [9, [], X(null, '이틀 뒤 아키즈키 다네자네는 머리를 깎고, 이름난 차 단지를 들고 내려왔다. 규슈의 여러 성이 잇달아 문을 열었다.')],
  ],
});

// 1590년 3월 29일. 야마나카
export const yamanaka = fight('하코네의 문, 야마나카 성', 'hojo', `
  mmmcccccccmmmm
  mmcc.....ccmmm
  mmc..ccc..cmmm
  mfc..c.c..cfmm
  mf.......r..fm
  m.cc.rrr.rcc.m
  m..........c.m
  f....f....cc.m
  .......f....f.
  ..f........f..`, {
  me: [['hashiba', 6, 9], ['hidetsuguT', 6, 7]],
  foe: [['matsudaY', 6, 1, 6, 'guard'], ['mamiyaY', 9, 6, 5], ['infantry', 4, 4], ['infantry', 6, 4], ['spear', 3, 4], ['spear', 8, 4], ['musket', 2, 5, 0, 'guard'], ['musket', 10, 5, 0, 'guard'], ['musket', 5, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['cavalry', 8, 1], ['infantry', 4, 1], ['spear', 8, 6]],
  size: [6, 8], spots: [[5, 7], [4, 7], [7, 7], [5, 8], [4, 8], [8, 9], [5, 9]], choose: 'watanabeK hitotsuN nakamuraK yamauchiK horioY ieyasu iiN tadaoki ikedaT ukitaH otaniY asanoN',
  win: 'matsudaY mamiyaY', bonus: 13,
  turns: [
    [1, [], X(null, '1590년 3월 29일 아침. 하코네 고개를 지키는 야마나카 성에 거의 칠만 군사가 다가갔다. 안에는 사천. 앞장은 히데쓰구가 이끌었고 히데요시가 뒤에서 온 군사를 다스렸다.'), G('hidetsuguT')('해자 바닥을 칸칸이 파 놓았습니다. 빠지면 옆으로 못 갑니다. 물길 사이의 마른 길로 올라가야 합니다.')],
    [4, [weaken(0.86, 'mamiyaY')], H(null, '바깥 성을 지키던 늙은 마미야 야스토시는 흰 머리로 앞에 나서기 부끄럽다며 먹으로 물들이고 싸웠다고 한다.')],
    [6, [come('cavalry-1')], X(null, '히토쓰야나기 나오스에가 총에 맞아 죽었다. 그 소식에 히데요시는 사흘 동안 입을 열지 않았다고 전한다.')],
    [8, [startle('hojo')], X(null, '반나절 만에 성이 떨어졌다. 하코네의 문이 열렸다.')],
  ],
});

// 1590년 5월~6월. 오다와라. 마지막 싸움
export const odawara = fight('오다와라를 에워싼 이십만', 'hojo', `
  ..f.....rcccccc
  ........rc....c
  .f......rc..ccc
  ...........c..c
  ....f......c..c
  ...........c..c
  .f......rc..ccc
  ........rc....c
  ..f.....rcccccc
  ......f..ssssss
  sssssssssssssss`, {
  me: [['hashiba', 1, 5]],
  foe: [['otaU', 9, 4, 6], ['hirosawaS', 7, 3, 4], ['infantry', 6, 2], ['infantry', 6, 6], ['spear', 7, 5], ['spear', 8, 4], ['cavalry', 9, 3], ['cavalry', 9, 5], ['musket', 9, 2, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['archer', 10, 2], ['archer', 10, 6], ['infantry', 10, 4], ['spear', 6, 4]],
  size: [7, 9], spots: [[3, 5], [3, 3], [2, 4], [2, 6], [3, 7], [1, 3], [1, 7], [2, 2]], choose: 'gamo iiN ieyasu tadaoki ukitaH hidetsuguT kobayakawaT ikedaT ishidaM otaniY kuki',
  win: 'otaU hirosawaS', bonus: 14,
  turns: [
    [1, [], X(null, '1590년 여름. 이십만이 넘는 군사가 오다와라를 바다까지 빈틈없이 에워쌌다. 큰 싸움은 드물었고 성안의 회의만 길었다. 밤에 나온 습격과 이이 나오마사의 야습을 한자리에 모은 각색이다.'), G('hashiba')('저쪽은 겐신도 신겐도 돌려보낸 성이라고 믿고 있습니다. 나오면 막고, 들어가면 내버려 두십시오. 급한 쪽은 우리가 아닙니다.')],
    [3, [come('cavalry-1', 'cavalry-2')], H(null, '오타 우지후사의 군사가 밤을 타 가모의 진을 덮쳤다. 가모 우지사토가 몸소 창을 들었다.')],
    [6, [weaken(0.86, 'otaU')], X(null, '비가 쏟아지던 밤, 이이 나오마사가 담 하나를 무너뜨리고 들어갔다. 이 성에서 안쪽까지 들어간 것은 이날뿐이었다.')],
    [9, [], X('hashiba', '스무 해 넘게 달렸구나. 저 문만 열리면 이 나라에 나와 싸울 사람이 없다. …이상하군. 왜 이리 허전하지.')],
  ],
});
