import { EAST, G, J, X, YOUNG, Z, come, fight, startle, weaken } from './kit.js';
// 338~346년. 극성의 새벽에서 부여의 들판까지
// 338년 음력 5월. 극성.
export const jicheng = fight('극성의 새벽', 'houzhao', `
  ..............
  .f..........f.
  ..............
  ..............
  .....f...f....
  ..............
  ..............
  ..............
  ccccc.cc.ccccc
  ..............
  ..............`, {
  name: '석호군',
  me: [['murongke', 7, 7]],
  foe: [['rearMK', 7, 1, 1, 'guard'], ['ladderMK', 4, 3], ['spear', 5, 4], ['infantry', 8, 4], ['infantry', 10, 3], ['archer', 6, 2], ['spear', 9, 2]],
  size: [4, 6], spots: [[6, 7], [8, 7], [5, 7], [9, 7], [5, 9], [8, 9], [6, 9]], choose: YOUNG,
  win: 'ladderMK rearMK',
  turns: [
    [1, [], Z(null, '조나라 군대가 사방에서 개미처럼 성벽에 붙었다. 모여근 들이 열흘 넘게 밤낮으로 막아 내자 물러나기 시작했다. 모용황은 아들 각에게 기병 이천을 주어 뒤쫓게 했다.'), X('ladderMK', '사다리는 두고 가자고? 이거 내가 멘 채로 한 달을 걸어온 거다!'), G('저 사람들은 열흘 동안 못 잤어. 우리도 못 잤고. 그럼 집이 가까운 쪽이 이겨. 가자.')],
    [3, [come('spear-1', 'infantry-1', 'ladderMK')], X('rearMK', '애송이 하나 때문에 돌아서지 마라! 뒤에 오는 군대도 없는 놈이다!'), X('murongke', '맞아요. 이게 다예요. 그런데 아저씨들도 아직 다 못 일어났죠?')],
    [5, [startle('houzhao'), weaken(0.82, 'rearMK', 'ladderMK')], Z(null, '조나라의 여러 군대가 갑옷을 버리고 달아났다. 유격장군 석민의 한 부대만 온전했다.'), X('murongke', '저 부대는 왜 안 뛰지? 다들 뛰는데 혼자 걸어가고 있어.')],
  ],
});
// 338년 음력 12월. 삼장구.
export const sanzang = fight('삼장구의 눈길', 'houzhao', `
  mmm.........mmm
  mm...........mm
  m...f.....f...m
  m.............m
  ...............
  ...............
  m.............m
  m..f.......f..m
  mm...........mm
  mmm.........mmm`, {
  name: '마추군', theme: 'snow',
  me: [['murongke', 7, 8]],
  foe: [['maqiuMK', 7, 1, 1, 'guard'], ['yangyuMK', 5, 2], ['xianyuliangMK', 9, 3], ['spear', 6, 4], ['infantry', 8, 4], ['archer', 7, 3], ['cavalry', 4, 3]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 7], [8, 7], [7, 9]], choose: YOUNG,
  win: 'maqiuMK xianyuliangMK',
  turns: [
    [1, [], Z(null, '단료가 조나라와 연나라 양쪽에 맞으러 오라고 했다. 석호는 마추에게 삼만을 주며 일렀다. 항복을 받는 것은 적을 맞는 것과 같으니 가벼이 하지 마라.'), X('maqiuMK', '항복하러 온 손님 맞는데 갑옷은 무슨. 말 등에 술이나 실어라.'), G('쉿. 술 냄새가 여기까지 오네. 앞이 다 지나갈 때까지 기다려. 재채기 나오는 사람은 눈을 먹어.')],
    [3, [come('cavalry-1', 'spear-1', 'xianyuliangMK')], Z(null, '각이 정예 기병 칠천을 밀운산에 숨겨 두었다가 삼장구에서 마추를 크게 깨뜨렸다.'), X('yangyuMK', '장군, 폐하께서 뭐라고 하셨습니까. 제가 세 번 말씀드렸지요!')],
    [6, [startle('houzhao'), weaken(0.84, 'maqiuMK', 'xianyuliangMK')], Z(null, '마추는 말을 버리고 걸어서 달아났다. 장군 선우량은 말을 잃고 산을 오르지 못하자 그 자리에 앉았다.'), X('xianyuliangMK', '…무릎이 말을 안 듣는군. 좋다. 여기를 내 자리로 하겠다.')],
  ],
});
// 339년 겨울. 우문부의 별부.
export const biebu = fight('열세 살과 함께 간 길', 'yuwen', `
  ...............
  ..f.........f..
  ...............
  .....c...c.....
  ...............
  .......f.......
  ...............
  ...............
  .f...........f.
  ...............
  ...............`, {
  name: '우문별부', build: 'yurt', theme: 'snow',
  me: [['murongke', 7, 8], ['murongchuiMK', 9, 8]],
  foe: [['bieChiefMK', 7, 1, 1, 'guard'], ['bieRiderMK', 11, 2], ['horsearcher', 5, 2], ['horsearcher', 9, 2], ['cavalry', 3, 4], ['cavalry', 11, 4], ['spear', 7, 3], ['archer', 7, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [6, 9], [8, 9], [7, 9]], choose: EAST,
  win: 'bieRiderMK bieChiefMK',
  turns: [
    [1, [], Z(null, '모용황이 아들 각과 패에게 우문부의 별부를 치게 했다. 패는 열세 살이었고 용맹이 온 군대에서 으뜸이었다.'), X('murongchuiMK', '형, 내가 앞에 갈게. 형은 뒤에서 세고 있어. 형 그거 좋아하잖아.'), G('…사람 수 세는 거? 응. 나갈 때 센 만큼 들어와야 하니까. 너도 하나야. 잊지 마.')],
    [3, [come('horsearcher-1', 'cavalry-2', 'bieRiderMK')], X('bieRiderMK', '모용부가 이제 젖먹이도 말에 태우나?'), X('murongchuiMK', '젖은 뗐어! 이는 아직 다 안 났지만!')],
    [6, [startle('yuwen'), weaken(0.84, 'bieChiefMK', 'bieRiderMK')], X('bieChiefMK', '저 앞의 꼬마를 막으면 뒤의 놈이 옆으로 나온다. 뒤의 놈을 보면 꼬마가 코앞이다. 이게 형제라는 건가.')],
  ],
});
// 341년 이후. 평곽의 국경.
export const pingguo = fight('평곽의 국경', 'goguryeo', `
  mm...........mm
  m......f......m
  ...............
  ...............
  sssrrsssssrrsss
  sssrrsssssrrsss
  ...............
  ....f.....f....
  ...............
  m.............m
  mm...........mm`, {
  me: [['murongke', 7, 8]],
  foe: [['sinseongMK', 7, 1, 1, 'guard'], ['borderMK', 10, 2], ['spear', 4, 3], ['spear', 10, 3], ['infantry', 7, 3], ['archer', 5, 2], ['archer', 9, 2], ['cavalry', 12, 3]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9]], choose: EAST,
  win: 'borderMK sinseongMK',
  turns: [
    [1, [], Z(null, '모용각이 도료장군이 되어 평곽을 지켰다. 옛사람을 어루만지고 새로 온 사람을 품으며, 여러 번 고구려 군대를 이겼다.'), X('borderMK', '이 강은 우리 할아버지가 물고기를 잡던 곳이다. 너희 할아버지는 어디서 잡았느냐?'), G('우리 할아버지는 물고기를 안 드셨어. …건너지 마. 여울 이쪽에서 기다리자. 건너오는 쪽이 발이 젖어.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'borderMK')], X('sinseongMK', '저 젊은 장수는 쫓아오지 않는다. 이겨도 돌아가고 져도 돌아간다. 그게 더 성가시구나.')],
    [6, [startle('goguryeo'), weaken(0.84, 'sinseongMK', 'borderMK')], J(null, '요동을 지키며 위엄과 은혜가 있었다. 고구려가 꺼려 감히 쳐들어오지 않았다.'), X('sinseongMK', '물이 분다. 오늘은 돌아간다. 저 젊은이가 떠날 때까지 우리도 기다리면 된다.')],
  ],
});
// 344년. 우문일두귀.
export const yuwen = fight('세 갈래 길 끝의 도성', 'yuwen', `
  ...............
  ....c.....c....
  .......c.......
  ...............
  .f...........f.
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............`, {
  build: 'yurt', theme: 'sand',
  me: [['murongke', 7, 9]],
  foe: [['yidouguiMK', 7, 1, 2, 'guard'], ['sheyeganMK', 7, 5, 1], ['cavalry', 5, 4], ['cavalry', 9, 4], ['horsearcher', 3, 3], ['horsearcher', 11, 3], ['spear', 6, 3], ['spear', 8, 3], ['archer', 7, 3]],
  size: [6, 8], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [4, 9], [10, 9], [7, 10], [6, 10]], choose: 'muronghanMK murongchuiMK murongjunMK muyugenMK liupeiMK horseDocMK scoutMK smithMK xianyuliangMK',
  win: 'sheyeganMK yidouguiMK',
  turns: [
    [1, [], Z(null, '모용황이 직접 우문일두귀를 쳤다. 모용한이 앞장서고 모용군과 각, 패, 모여근이 군사를 나누어 세 길로 나아갔다.'), X('sheyeganMK', '내 이름을 들으면 피하라고 너희 왕이 전갈을 보냈다지? 다 들었다. 왜 안 피하느냐!'), G('큰아버지는 저 사람을 오래 봤어. 이름만 크대. 우리는 옆길로 가서, 이름 뒤에 뭐가 있는지 보자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'sheyeganMK')], Z(null, '모용한이 말했다. 일두귀는 온 나라의 정예를 섭야간에게 맡겼다. 지금 그를 이기면 그 나라는 치지 않아도 무너진다.')],
    [6, [startle('yuwen'), weaken(0.84, 'yidouguiMK', 'sheyeganMK')], Z(null, '섭야간이 죽는 것을 보고 우문부의 군사들은 싸우지 않고 무너졌다.'), X('yidouguiMK', '천막은 두고 가라. 말만 데려가자. 북쪽에는 아직 풀이 있다.')],
  ],
});
// 345년 음력 10월. 남소.
export const nansu = fight('남소성', 'goguryeo', `
  mm...........mm
  m.............m
  ...............
  ccccc.ccc.ccccc
  ...............
  ....f.....f....
  ...............
  ...............
  m.............m
  mm...........mm
  mm...........mm`, {
  me: [['murongke', 7, 8]],
  foe: [['nansuMK', 7, 1, 2, 'guard'], ['nansuBowMK', 5, 2, 1], ['archer', 9, 2], ['archer', 7, 2], ['spear', 5, 4], ['spear', 9, 4], ['infantry', 7, 5], ['cavalry', 11, 5]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [4, 8], [10, 8], [6, 9], [8, 9]], choose: EAST,
  win: 'nansuBowMK nansuMK',
  turns: [
    [1, [], Z(null, '모용황이 모용각에게 고구려를 치게 했다. 각은 남소를 빼앗고 수비병을 두고 돌아왔다.'), X('nansuMK', '세 해 전에 너희가 왕의 어머니를 데려갔다. 아직 돌려보내지 않았다. 그런데 또 왔구나.'), G('…사다리는 뒤에 둬. 먼저 문 쪽으로 불러내 보자. 성벽에 사람을 붙이면 돌아올 때 숫자가 안 맞아.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1', 'cavalry-1')], X('nansuBowMK', '화살이 떨어지면 기와를 던져라. 기와가 떨어지면 솥이라도 던져라!')],
    [6, [startle('goguryeo'), weaken(0.84, 'nansuMK', 'nansuBowMK')], X('murongke', '성주님, 백성들은 이불을 들고 나가게 해 주세요. 길은 비워 두겠습니다.'), X('nansuMK', '너는 네 나라 장수치고는 이상한 말을 하는구나.')],
  ],
});
// 346년 음력 정월. 부여.
export const buyeo = fight('부여의 들판', 'buyeo', `
  ...............
  ..f.........f..
  ...............
  ...............
  ......fff......
  ...............
  ...............
  ...............
  .f...........f.
  ...............
  ...............`, {
  theme: 'snow',
  me: [['murongke', 7, 8]],
  foe: [['buyeoKingMK', 7, 1, 2, 'guard'], ['daegaMK', 9, 2, 1], ['spear', 5, 3], ['spear', 9, 3], ['infantry', 7, 3], ['archer', 6, 2], ['archer', 8, 2], ['cavalry', 3, 3], ['cavalry', 11, 3]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: 'murongjunMK muyugenMK xianyuliangMK horseDocMK scoutMK smithMK yangwuMK huangfuzhenMK fengyiMK',
  win: 'daegaMK buyeoKingMK',
  turns: [
    [1, [], Z(null, '부여는 백제에 밀려 부락이 흩어지고, 서쪽으로 옮겨 연나라 가까이 살면서도 방비를 하지 않았다고 한다. 세자 준이 모용군과 각, 모여근과 함께 만칠천 기병으로 쳤다.'), X('buyeoKingMK', '우리는 싸우러 이리 온 것이 아니다. 살던 곳에서 밀려 여기까지 왔다. 그런데 여기도 아니란 말이냐.'), G('형님은 가운데서 가리키기만 하신대. 나머지는 다 내 몫이야. …방비도 안 한 마을이네.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1', 'cavalry-2')], J(null, '준은 가운데에서 지휘만 하고, 각은 몸소 화살과 돌을 맞으며 앞장섰다. 가는 곳마다 무너졌다.'), X('daegaMK', '아이들을 숲으로! 소는 버리고 씨앗 자루만 챙겨라!')],
    [6, [startle('buyeo'), weaken(0.84, 'buyeoKingMK', 'daegaMK')], X('buyeoKingMK', '활을 내려라. 내가 가겠다. 대신 사람들을 줄로 묶지는 마라.')],
  ],
});
