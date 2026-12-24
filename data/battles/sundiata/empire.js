import { E, G, X, come, fight, startle, weaken } from './kit.js';

// 키리나 뒤에도 고개를 숙이지 않은 두 왕. 이야기책마다 차례와 이름이 조금씩 다르다.

// 기병으로 이름난 디아간. 밤에 들이쳤다.
export const diaghanNight = fight('디아간의 기병', 'diaghan', `
  f...........ff
  .....f....cccc
  ..........cccc
  ..............
  ...f......cccc
  ..........cccc
  .....f......c.
  ..............
  .........f....
  f....f......ff`, {
  theme: 'night',
  me: [['sundiata', 1, 4]],
  foe: [['diaghanKing', 12, 4, 5, 'hold'], ['diaghanRider', 8, 4, 3], ['cavalry', 7, 2], ['cavalry', 7, 6], ['cavalry', 8, 7], ['spear', 9, 3], ['spear', 9, 6], ['archer', 10, 2, 0, 'guard'], ['archer', 10, 4, 0, 'guard'], ['cavalry', 11, 7, 1]],
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 4], [3, 5]], choose: 'fakoli franKamara siaraKonate tiramakan kolonkan mandingBory kamandjan ballaFasseke wagadouRider memaRider',
  win: 'diaghanKing',
  turns: [
    [1, [], E(null, '디아간의 왕은 수마오로와 손잡았던 사람으로, 자기 기병을 믿고 머리를 숙이지 않았다. 순디아타는 한밤중에 디아간을 덮쳤다.'), G('기병은 창과 보병으로 받아라. 파콜리와 타본의 창이 앞에 서면 저 말들은 멈춘다.')],
    [3, [startle('diaghan')], X('diaghanKing', '횃불을 켜라! 말에 안장을 얹어라! 어느 쪽에서 온 것이냐?')],
    [6, [come('cavalry-4'), weaken(0.86, 'diaghanKing', 'diaghanRider')], E(null, '이름난 기병은 말에 오르기도 전에 흩어졌다. 왕도 붙들렸다고 한다.')],
  ],
});

// 신령이 산다는 키타의 산. 새벽에 올랐다.
export const kitaMountain = fight('키타의 산', 'kita', `
  ff....mmmmmmm
  f......mmmcmm
  ........mccmm
  ..f......ccc.
  .........ccc.
  ..f......ccc.
  ........mccmm
  f......mmmcmm
  ff....mmmmmmm`, {
  me: [['sundiata', 1, 4]],
  foe: [['kitaMansa', 11, 4, 5, 'hold'], ['kitaKeeper', 9, 4, 4, 'guard'], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['archer', 6, 1, 0, 'hold'], ['archer', 6, 7, 0, 'hold'], ['spear', 8, 4, 1, 'guard'], ['spear', 8, 3, 0, 'guard'], ['infantry', 6, 2], ['infantry', 6, 6], ['infantry', 10, 5, 0, 'guard']],
  size: [6, 7], spots: [[2, 4], [1, 3], [1, 5], [2, 2], [2, 6], [3, 4]], choose: 'fakoli tiramakan franKamara kolonkan kamandjan mandingBory siaraKonate ballaFasseke faonyConde nanaTriban memaRider',
  win: 'kitaMansa', bonus: 12,
  turns: [
    [1, [], E(null, '키타의 왕은 산의 신령들이 지켜 준다고 믿었다. 순디아타는 먼저 산에 제물을 바치고, 신령에게 길을 물었다고 한다.'), G('산비탈의 궁병이 길을 겨누고 있다. 서두르지 말고 한 겹씩 걷어 내며 오르자.')],
    [4, [come('archer-1', 'archer-2')], X('kitaMansa', '산이 나를 지키는데 누가 오른단 말이냐. 돌을 굴려라!')],
    [7, [startle('kita'), weaken(0.86, 'kitaMansa', 'kitaKeeper')], E(null, '해가 뜰 무렵 산에 올랐던 군대가, 저녁이 되기 전에 도시를 얻었다. 키타의 왕은 싸우다 죽었다.')],
  ],
});
