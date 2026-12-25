import { CROWNED, D, G, I, X, come, fight, paddle, startle, weaken } from './kit.js';

// 1433~1439년. 세 도시가 함께 나라를 다스리던 때의 싸움

// 뒤란은 왕이 젊은이들만으로 군대를 꾸려 보냈다고 한다. 왕이 호수 위에서 지켜보며 지휘한다는 것은 게임용 각색이다.
export const boysCanoes = paddle('소년들의 배', 'cuitlahuaca', `
  .fsssssssssf.
  fsssssssssssf
  sssssssssssss
  ssssss.ssssss
  sssss.f.sssss
  ssssss.ssssss
  sssssssssssss
  sssssssssssss
  sssssssssssss
  fsssssssssssf`, {
  me: [['itzcoatl', 5, 8], ['tlacaelelIz', 7, 8]],
  foe: [['xochitlOlinIz', 6, 1, 5], ['boatCuiIz', 9, 2, 3], ['snakeCuiIz', 4, 1, 2], ['kwaeseon', 3, 3], ['kwaeseon', 9, 4], ['kwaeseon', 5, 2], ['kwaeseon', 7, 2], ['kwaeseon', 2, 4], ['kwaeseon', 10, 5], ['kwaeseon', 6, 2]],
  size: [6, 8], spots: [[4, 8], [6, 8], [8, 8], [5, 9], [6, 9], [7, 9], [3, 8]], choose: 'telpochIz totopillaIz schoolIz moctezumaIz cuitlahuacIz epcoatlIz tlatolzacaIz tlacahuepanIz godBearerIz herbIz nezahualIz',
  win: 'xochitlOlinIz',
  turns: [
    [1, [], D(null, '왕은 쿠이틀라우악쯤은 싸움을 아직 모르는 젊은이들만으로 넉넉하다고 했다. 배 천 척이 테쿠이틀라텡코로 나아갔다.'), G('오늘 앞에 서는 것은 너희다. 나는 뒤에서 보겠다. 화살은 피하지 말고 방패로 쳐 내라. 배 위에는 피할 데가 없다.')],
    [3, [come('kwaeseon-1', 'kwaeseon-2')], D(null, '젊은이들은 날아오는 화살을 방패로 쳐 내는 재주를 보였다.')],
    [5, [], X('snakeCuiIz', '물뱀이여, 개구리여, 새우여, 거머리여! 저 배들을 뒤집어 다오!')],
    [7, [startle('cuitlahuaca'), weaken(0.86, 'xochitlOlinIz')], D(null, '물의 신은 쿠이틀라우악 사람들에게 이길 수 없으니 빌고 항복하라고 대답했다.')],
  ],
});

// 1439년. 세 왕이 함께 넘은 산 너머의 따뜻한 땅
export const warmValley = fight('골짜기 너머의 도시', 'tlalhuica', `
  mf..ccccc..fm
  f...c...c...f
  .............
  rrr..rrr..rrr
  rrr..rrr..rrr
  mm.........mm
  mf..f...f..fm
  f...........f
  .............
  ..f.......f..
  mm.........mm`, {
  me: [['itzcoatl', 6, 8], ['nezahualIz', 5, 8], ['totoquihuaIz', 7, 8]],
  foe: [['cuauhnaIz', 6, 1, 6, 'hold'], ['ravineTlaIz', 4, 2, 4], ['cottonTlaIz', 8, 2, 4, 'guard'], ['spear', 3, 3], ['spear', 8, 3], ['spear', 9, 3], ['archer', 5, 2, 0, 'guard'], ['archer', 7, 2, 0, 'guard'], ['infantry', 4, 5], ['infantry', 8, 5], ['archer', 6, 2], ['infantry', 6, 5]],
  size: [7, 9], spots: [[4, 8], [8, 8], [3, 8], [9, 8], [5, 9], [6, 9], [7, 9], [4, 9]], choose: CROWNED,
  win: 'cuauhnaIz ravineTlaIz',
  turns: [
    [1, [], I(null, '이츠코아틀과 네사우알코요틀과 틀라코판의 왕 토토키우아친이 군대를 합쳐 틀랄우이카의 땅으로 갔다.'), G('셋이 함께 산을 넘기는 처음이군. 골짜기에 다리목이 둘이다. 누가 먼저 건너나 내기하지 말고 같이 건너자.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('cuauhnaIz', '왕이 하나도 아니고 셋이나 오다니. 우리 목화가 그렇게 좋더냐?')],
    [6, [], X('totoquihuaIz', '저는 셋 가운데 몫이 가장 작습니다. 그래도 다리는 똑같이 흔들리는군요!')],
    [8, [startle('tlalhuica'), weaken(0.84, 'cuauhnaIz', 'ravineTlaIz')], X('nezahualIz', '삼촌, 이 골짜기의 꽃 이름을 다 적어 가려면 한 달은 걸리겠습니다. 빨리 이깁시다!')],
  ],
});
