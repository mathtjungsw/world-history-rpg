import { F, G, H, MIDDLE, X, YOUNG, come, fight, startle, weaken } from './kit.js';
// 1464~1471년 무렵. 코비의 첫 싸움에서 모시 왕의 궁성과 말리까지
// 1464~1465년. 코비.
export const kobi = fight('코비의 먼지', 'mossi', `
  ...............
  ..f.........f..
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............
  ..f.........f..
  ...............
  ...............`, {
  me: [['sonniali', 7, 9], ['askiaSN', 9, 9]],
  foe: [['komdaoSN', 7, 1, 1, 'guard'], ['drumMossiSN', 5, 2], ['cavalry', 3, 3], ['cavalry', 11, 3], ['cavalry', 9, 3], ['spear', 7, 3], ['archer', 8, 2]],
  size: [3, 5], spots: [[6, 9], [8, 9], [5, 9], [10, 9], [6, 10], [8, 10]], choose: `naddiSN ${YOUNG}`,
  win: 'drumMossiSN komdaoSN',
  turns: [
    [1, [], F(null, '왕위에 오른 지 얼마 되지 않아 그는 디라로 나갔다가, 모시의 왕 콤다오가 가까이 왔다는 소식을 들었다. 둘은 코비에서 만났다.'), X('komdaoSN', '저게 가오의 새 왕이냐? 말은 좋은데 허리에 바가지를 찼구나. 밥 얻으러 왔나?'), G('강 재는 바가지다. …먼지가 저쪽으로 분다. 우리가 먼저 달리면 저 사람들 눈이 매울 거야.')],
    [3, [come('cavalry-1', 'cavalry-2', 'drumMossiSN')], X('drumMossiSN', '둥, 둥! 왕께서 앞으로 가신다! …전하, 앞이 어느 쪽이었지요? 안 보입니다!')],
    [5, [startle('mossi'), weaken(0.84, 'komdaoSN', 'drumMossiSN')], X('komdaoSN', '북을 멈추지 마라! 북이 멈추면 우리가 지는 줄 안다!')],
  ],
});
// 1465년 무렵. 비스마.
export const bisma = fight('비스마의 골짜기', 'hillfolk', `
  mm...........mm
  m.............m
  ....f.....f....
  ...............
  ...............
  mm...........mm
  ...............
  ...............
  m.............m
  mm...........mm`, {
  me: [['sonniali', 7, 8]],
  foe: [['bismaSN', 7, 1, 1, 'guard'], ['bismaBowSN', 9, 2], ['archer', 5, 2], ['spear', 6, 3], ['spear', 8, 3], ['infantry', 4, 4], ['infantry', 10, 4]],
  size: [4, 6], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 7], [8, 7], [7, 7]], choose: YOUNG,
  win: 'bismaBowSN bismaSN',
  turns: [
    [1, [], F(null, '그는 쿠나를 나와 비스마로 갔고, 비스마의 왕이 그 싸움에서 죽었다.'), X('bismaSN', '이 골짜기에는 왕이 나 하나다. 소가 나보다 많고 염소가 소보다 많다. 그래도 왕은 왕이다.'), G('셋 다 세어 봤나 보네. 좋은 왕이군. …비켜 달라고 하면 안 비키겠지?')],
    [3, [come('spear-1', 'spear-2', 'bismaBowSN')], X('bismaBowSN', '염소부터 산 위로 올려라! 사람은 그다음이다! 아니, 같이 올려라!')],
    [6, [startle('hillfolk'), weaken(0.84, 'bismaSN', 'bismaBowSN')], X('bismaSN', '산을 넘으라고? 이 골짜기 밖에서는 내가 누구란 말이냐.')],
  ],
});
// 1466년 무렵. 다가.
export const dagha = fight('다가로 가는 발자국', 'diaghan', `
  ...............
  .f...........f.
  ...............
  ....s.....s....
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  ...............
  ...............`, {
  theme: 'sand',
  me: [['sonniali', 7, 9]],
  foe: [['baydanSN', 7, 1, 1, 'guard'], ['modiboSN', 10, 2, 1], ['horsearcher', 3, 3], ['horsearcher', 11, 3], ['cavalry', 5, 4], ['cavalry', 9, 4], ['spear', 7, 3], ['archer', 5, 2]],
  size: [4, 6], spots: [[6, 9], [8, 9], [5, 9], [9, 9], [6, 10], [8, 10], [7, 10]], choose: YOUNG,
  win: 'modiboSN baydanSN',
  turns: [
    [1, [], F(null, '그는 바이단의 자취를 따라 다가까지 갔고, 그곳에서 모디보 와르를 죽였다. 바이단은 놓쳤다.'), X('baydanSN', '저 사람은 잠도 안 자나? 사흘 전 불 피운 자리에서 또 우리 낙타 똥을 뒤적이고 있다더라.'), G('아직 따뜻하면 반나절, 식었으면 하루. 할머니가 가르쳐 준 것 중에 제일 쓸모 있어.')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1')], X('modiboSN', '글 읽는 사람을 앞에 세우다니, 바이단! 내 책은 방패가 아니오!')],
    [6, [startle('diaghan'), weaken(0.84, 'baydanSN', 'modiboSN')], X('baydanSN', '흩어져라! 발자국은 하나씩밖에 못 따라온다!')],
  ],
});
// 1467년 무렵. 툰디.
export const tondi = fight('툰디의 바위 마을', 'dogon', `
  mmmm.......mmmm
  mm...........mm
  m...m.....m...m
  ...............
  mmm...mmm...mmm
  ...............
  ....f.....f....
  ...............
  m.............m
  mm...........mm`, {
  me: [['sonniali', 7, 8]],
  foe: [['tondiSN', 7, 1, 2, 'guard'], ['tondiSlingSN', 9, 2, 1], ['archer', 5, 2], ['archer', 7, 3], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 4, 5], ['infantry', 10, 5]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 7], [8, 7], [7, 7], [4, 8]], choose: YOUNG,
  win: 'tondiSlingSN tondiSN',
  turns: [
    [1, [], F(null, '그는 툰디, 곧 바위산의 사람들과 싸우고 강가로 돌아왔다.'), X('tondiSN', '할아버지의 할아버지가 말 탄 사람들을 피해 이 바위로 올라왔다. 말은 아직도 바위를 못 오르더구나.'), G('그럼 내려서 걷지. 신발은 벗어. 바위는 발바닥으로 읽는 거야.')],
    [3, [come('spear-1', 'spear-2', 'infantry-1')], X('tondiSlingSN', '돌은 우리 산에 많다! 하나씩 나눠 줄 테니 줄을 서라!')],
    [6, [startle('dogon'), weaken(0.84, 'tondiSN', 'tondiSlingSN')], X('tondiSN', '아래 밭은 가져가라. 위의 무덤은 두고 가라. 거기는 아직 우리 식구가 산다.')],
  ],
});
// 1469년 무렵. 아자와드.
export const azawad = fight('아자와드의 모래', 'tuareg', `
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  ...............
  ....f.....f....
  ...............
  ...............
  ...............
  ...............`, {
  theme: 'sand', build: 'yurt',
  me: [['sonniali', 7, 9], ['baghnaSN', 5, 9]],
  foe: [['azawadSN', 7, 1, 2, 'guard'], ['azawadRiderSN', 4, 2, 1], ['cavalry', 2, 3], ['cavalry', 12, 3], ['horsearcher', 6, 3], ['horsearcher', 9, 3], ['spear', 7, 3], ['archer', 10, 2]],
  size: [5, 7], spots: [[6, 9], [8, 9], [9, 9], [4, 9], [6, 10], [8, 10], [7, 10], [10, 9]], choose: MIDDLE,
  win: 'azawadRiderSN azawadSN',
  turns: [
    [1, [], F(null, '쿠키야에서 축제를 지낸 그는 가오로 돌아왔다가, 다시 군대를 이끌고 아자와드로 나갔다.'), X('azawadSN', '강가 사람은 물을 등에 지고 온다. 우리는 물이 있는 곳으로 간다. 그래서 우리가 늘 가볍지.'), G('바가지에 금이 한 칸 남았다. 이 금이 마르기 전에 끝내고 돌아간다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'azawadRiderSN')], X('baghnaSN', '제가 저 언덕을 돌겠습니다. 전하는 물 있는 쪽에 계십시오. 금방 옵니다.'), X('azawadRiderSN', '돌아간다고? 여기서는 언덕도 돌아다닌다!')],
    [6, [startle('tuareg'), weaken(0.86, 'azawadSN', 'azawadRiderSN')], X('azawadSN', '천막을 걷어라. 모래는 누구 것도 아니다. 이긴 사람 것도 아니야.')],
  ],
});
// 1470~1471년. 바르카나.
export const barkana = fight('모시 왕의 집', 'mossi', `
  ...............
  ..f.........f..
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  ...f.......f...
  ...............
  ...............
  ...............`, {
  me: [['sonniali', 7, 8], ['askiaSN', 9, 8]],
  foe: [['barkanaSN', 7, 1, 2, 'guard'], ['barkanaGateSN', 5, 2, 1], ['archer', 9, 2], ['archer', 7, 2], ['spear', 4, 4], ['spear', 10, 4], ['infantry', 7, 4], ['cavalry', 2, 5], ['cavalry', 12, 5]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [10, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: MIDDLE,
  win: 'barkanaGateSN barkanaSN',
  turns: [
    [1, [], F(null, '그는 바르카나로 갔다. 모시 왕의 궁전이 있는 고을이었다.'), X('barkanaSN', '아버지는 말을 타고 나가셨다. 늦으실 거다. 손님은 문밖에서 기다리는 것이 예의다.'), G('예의는 나중에 배우지. 코비에서 저 집 북소리를 들었는데, 오늘은 안 들리네.')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1')], X('barkanaGateSN', '이 문은 해 뜰 때 열고 해 질 때 닫는다! 지금은… 지금이 언제냐? 연기 때문에 해가 안 보인다!')],
    [6, [startle('mossi'), weaken(0.86, 'barkanaSN', 'barkanaGateSN')], F(null, '그는 그 고을을 무너뜨리고 사람들을 사로잡고, 많은 이를 죽였다.'), X('barkanaSN', '아버지가 돌아오시면… 집이 없어서 놀라실 텐데.')],
  ],
});
// 1470년대 초. 말리.
export const mali = fight('말리의 두 번째 해', 'mali', `
  ...............
  .f...........f.
  ...............
  ...............
  ssrrsssssssrrss
  ssrrsssssssrrss
  ...............
  ...............
  ..f.........f..
  ...............
  ...............`, {
  me: [['sonniali', 7, 8]],
  foe: [['mansaGenSN', 7, 1, 2, 'guard'], ['maliBowSN', 10, 2, 1], ['cavalry', 3, 3], ['cavalry', 11, 3], ['archer', 5, 2], ['archer', 8, 2], ['spear', 6, 3], ['infantry', 9, 3], ['infantry', 2, 3]],
  size: [6, 8], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: MIDDLE,
  win: 'maliBowSN mansaGenSN',
  turns: [
    [1, [], F(null, '처음 말리로 나갔을 때 그들은 달아났고, 그는 따라잡지 못했다. 뒤에 그는 말리 사람들과 두 번 싸웠다.'), X('mansaGenSN', '너희 할아버지는 우리 궁에서 말고삐를 잡았다. 우리가 세금을 걷던 땅에서 이제 세금을 걷으러 왔느냐.'), G('할아버지가 도망쳐 나오면서 그러셨대. 말고삐는 놓을 때 손이 가장 시원하다고.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1')], X('maliBowSN', '사자의 나라다! 늙었어도 사자다! …이가 좀 빠졌을 뿐이다!')],
    [6, [startle('mali'), weaken(0.86, 'mansaGenSN', 'maliBowSN')], H(null, '한때 가오를 다스리던 말리는 이 무렵 서쪽으로 밀려나고 있었다.'), X('mansaGenSN', '만사께 전해라. 강의 굽이는 이제 우리 이름으로 불리지 않는다고.')],
  ],
});
