import { COAST, D, G, K, M, R, RETURN, S, WEST, X, come, fight, startle, weaken } from './kit.js';

// 1004년 무렵~1007년. 왕세자 시절의 서쪽 바닷가와 서찰루키아 원정

const B = R('발무리 비문'), H = R('호투르 비문'), U = R('우라투르 비문');

// 해를 알 수 없음. 1012년의 발무리 비문이 돌아본 서쪽 바닷가의 싸움
export const tuluva = fight('바다를 낀 길', 'alupa', `
  ss...ff...mmm
  ss..f.....fmm
  sss........fm
  ss...ccc....m
  ss...c.c...fm
  sss.........f
  ss....f......
  ss..f.....f..
  sss..........
  ss.....f.....
  ss...........`, {
  me: [['rajendra', 7, 10], ['ramanRJ', 6, 9]],
  foe: [['tulunadRJ', 6, 2, 2], ['konkanaRJ', 9, 3, 1], ['harborRJ', 6, 4, 1, 'guard'], ['spear', 5, 5], ['spear', 8, 5], ['infantry', 4, 3], ['infantry', 8, 2], ['archer', 7, 3, 0, 'guard'], ['cavalry', 10, 5]],
  size: [4, 6], spots: [[5, 9], [8, 9], [5, 10], [8, 10], [9, 10], [4, 9]], choose: COAST,
  win: 'tulunadRJ konkanaRJ',
  turns: [
    [1, [], B(null, '벵기와 강가 두 고을의 으뜸 장군이 된 판차반 마하라야는 툴루바와 콩카나를 손에 넣었다.'), D(null, '판차반 마하라야를 왕세자 라젠드라로 보는 사람이 많다. 비문이 왕세자라고 바로 적지는 않는다.'), X('ramanRJ', '왼쪽은 바다, 오른쪽은 산입니다. 길은 하나뿐이라 헤맬 걱정은 없습니다.'), G('코끼리가 파도 소리에 귀를 접었구나. 벨란, 천천히 가자.')],
    [4, [come('spear-1', 'spear-2', 'cavalry-1')], X('harborRJ', '탄자부르 사람이 산을 넘었다! 배를 띄워라. 싣던 후추는 놔두고!')],
    [7, [weaken(0.86, 'tulunadRJ', 'konkanaRJ')], B(null, '그가 눈썹을 찌푸리면 어느 적이 앞에 설 수 있겠는가.'), X('tulunadRJ', '저 젊은이는 눈썹을 찌푸리지도 않는데 우리 줄이 왜 밀리느냐!')],
  ],
});

// 1004~1006년 무렵. 크리슈나강과 퉁가바드라강 사이의 땅, 이디투라이(에데도레)
export const iditurai = fight('두 강 사이의 땅', 'kalyani', `
  rrrrr..rrrrrr
  rr.........rr
  ...f.....f...
  .............
  .....f.......
  .............
  ..f.......f..
  .............
  rrrr...rrrrrr
  rrrr...rrrrrr
  .............
  .............`, {
  me: [['rajendra', 5, 10], ['manijaRJ', 4, 10]],
  foe: [['doabRJ', 6, 2, 2], ['fordRJ', 5, 7, 1, 'guard'], ['spear', 4, 7, 0, 'guard'], ['spear', 6, 7, 0, 'guard'], ['infantry', 4, 4], ['infantry', 8, 4], ['archer', 3, 6], ['archer', 8, 6], ['cavalry', 9, 3], ['cavalry', 3, 3]],
  size: [5, 7], spots: [[6, 10], [7, 10], [4, 11], [5, 11], [6, 11], [7, 11]], choose: WEST,
  win: 'doabRJ fordRJ',
  turns: [
    [1, [], M(null, '이디투라이나두를 얻었다.'), S(null, '북쪽에 크리슈나강, 남쪽에 퉁가바드라강이 흐르는 땅이다.'), X('manijaRJ', '저희 산골에서는 강이 하나면 이웃과 다투고, 둘이면 부자가 됩니다. 저쪽은 부자네요.'), G('건널 수 있는 데가 저기 하나다. 코끼리가 먼저 들어가 물을 막을 테니 그 아래로 건너라.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('fordRJ', '여울을 내주면 다음 강까지 막을 데가 없다. 한 발도 비키지 마라!')],
    [7, [weaken(0.85, 'doabRJ', 'fordRJ')], X('doabRJ', '강 두 개가 있으면 든든하다고 누가 그랬지? 둘 다 등 뒤에 있으면 어쩌라고!')],
  ],
});

// 1004~1006년 무렵. 숲이 울타리처럼 두른 바나바시
export const vanavasi = fight('숲이 울타리인 성', 'kalyani', `
  fffffffffffff
  ff.........ff
  f..ccc.ccc..f
  f..c.....c..f
  f..c.....c..f
  f..ccc.ccc..f
  ff.........ff
  fffff...fffff
  .fff.....fff.
  .............
  .............`, {
  me: [['rajendra', 6, 10], ['ramanRJ', 5, 9]],
  foe: [['kadambaRJ', 6, 3, 2, 'hold'], ['gateVanRJ', 6, 5, 1], ['hedgeRJ', 6, 7, 1], ['archer', 3, 7, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 5, 6], ['infantry', 7, 6], ['spear', 5, 4], ['spear', 7, 4], ['cavalry', 2, 6]],
  size: [5, 7], spots: [[4, 9], [6, 9], [7, 9], [8, 9], [5, 10], [7, 10]], choose: WEST,
  name: '바나바시', win: 'kadambaRJ hedgeRJ',
  turns: [
    [1, [], M(null, '끊이지 않는 숲이 울타리처럼 두른 바나바시.'), S(null, '바나바시는 다른 싸움터보다 서쪽으로 많이 떨어져 있다. 군대가 둘로 나뉘어 움직였을 수도 있다.'), X('ramanRJ', '성벽보다 숲이 먼저 있습니다. 문을 찾으려면 나무한테 물어야겠군요.')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('hedgeRJ', '나무 뒤에서 쏘아라. 코끼리는 크니까 소리 나는 쪽을 겨누면 된다!'), G('저 사람 말이 맞다. 벨란, 방울을 떼어라.')],
    [7, [weaken(0.85, 'kadambaRJ', 'hedgeRJ')], X('kadambaRJ', '숲을 넘어왔단 말이냐? 이 숲은 내 할아버지도 길을 잃던 데다!')],
  ],
});

// 1004~1006년 무렵. 술리 나무가 두른 성벽, 콜리파카이(쿨파크)
export const kollipakkai = fight('가시나무 성벽', 'kalyani', `
  .............
  ..fffffffff..
  ..fcccccccf..
  ..fc.....cf..
  ..fc.....cf..
  ..fccc.cccf..
  ..ffff.ffff..
  .............
  .f.........f.
  .............
  ....f...f....
  .............`, {
  me: [['rajendra', 6, 10], ['vandiyaRJ', 5, 9]],
  foe: [['kulpakRJ', 6, 3, 2, 'hold'], ['thornRJ', 6, 5, 1], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['spear', 6, 6], ['infantry', 5, 4], ['infantry', 7, 4], ['infantry', 3, 7], ['cavalry', 1, 6], ['cavalry', 11, 6]],
  size: [5, 7], spots: [[4, 9], [6, 9], [7, 9], [8, 9], [5, 11], [7, 11]], choose: WEST,
  name: '콜리파카이', win: 'kulpakRJ thornRJ',
  turns: [
    [1, [], M(null, '성벽을 술리 나무가 에워싼 콜리파카이.'), X('vandiyaRJ', '저희 어머니도 저렇게 꿀단지 둘레에 가시를 두르셨습니다. 아이들이 꿀을 훔쳐 먹어서요.'), G('자네도 손을 댔나?'), X('vandiyaRJ', '…가시가 얼마나 아픈지는 압니다. 그러니 문으로 가시지요.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('thornRJ', '가시에 걸린 놈부터 쏘아라! 안 걸린 놈은? …안 걸린 놈이 왜 이렇게 많아!')],
    [7, [weaken(0.85, 'kulpakRJ', 'thornRJ')], X('kulpakRJ', '왕께 사람을 보냈느냐? 보낸 사람이 돌아왔느냐? 그럼 왕은?')],
  ],
});

// 1004~1006년 무렵. 다가갈 수 없다는 요새 만나이카다캄(마니아케타)
export const mannai = fight('만나이의 요새', 'kalyani', `
  ..............
  ..cccccccccc..
  ..c........c..
  ..c........c..
  ..c........c..
  ..cccc..cccc..
  ..............
  .f..........f.
  ..............
  .....f..f.....
  ..............
  ..............`, {
  me: [['rajendra', 7, 10], ['chandranRJ', 6, 9]],
  foe: [['mannaiRJ', 7, 3, 2, 'hold'], ['tuskerRJ', 6, 7, 2], ['elephant', 9, 7], ['spear', 6, 5, 0, 'guard'], ['spear', 7, 5, 0, 'guard'], ['archer', 4, 4, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['infantry', 5, 6], ['infantry', 8, 6], ['cavalry', 2, 6], ['cavalry', 11, 6]],
  size: [6, 8], spots: [[5, 9], [7, 9], [8, 9], [5, 10], [6, 10], [8, 10], [6, 11], [7, 11]], choose: WEST,
  win: 'mannaiRJ tuskerRJ',
  turns: [
    [1, [], M(null, '아무도 다가갈 수 없다는 만나이카다캄.'), K(null, '아버지 라자라자는 마니아케타를 얻겠다고 맹세했다. 아들이 그 맹세를 이루었다.'), X('chandranRJ', '전하, 우라투르의 나칸 찬디란입니다. 저 큰 코끼리만 넘어지면 문까지 길이 열립니다.')],
    [3, [come('elephant-1', 'cavalry-1', 'cavalry-2')], U(null, '왕이 몸소 입을 열어 나칸 찬디란에게 적의 코끼리를 치라고 명했다.'), G('…가라. 등 뒤는 내가 본다.')],
    [7, [weaken(0.84, 'mannaiRJ', 'tuskerRJ')], X('tuskerRJ', '저 창잡이가 또 온다. 코끼리 앞에서 걷는 놈은 처음 본다!')],
  ],
});

// 1007년 무렵. 도누르까지 올라갔다가 사티아슈라야의 반격을 받고 돌아선 길
export const donur = fight('돌아가는 길', 'kalyani', `
  ..f.......f..
  .............
  .............
  .f..........f
  .............
  ....f....f...
  .............
  .............
  rrrr...rrrrrr
  rrrr...rrrrrr
  .............
  .............`, {
  me: [['rajendra', 6, 3], ['ramanRJ', 5, 3]],
  foe: [['satyashrayaRJ', 6, 0, 3], ['chaserRJ', 9, 2, 1], ['cavalry', 2, 2], ['cavalry', 11, 4], ['cavalry', 1, 5], ['infantry', 4, 7], ['infantry', 7, 7], ['spear', 5, 7, 0, 'guard'], ['spear', 6, 6, 0, 'guard'], ['archer', 9, 6], ['elephant', 4, 0]],
  size: [5, 7], spots: [[7, 3], [5, 4], [6, 4], [7, 4], [4, 3], [8, 3]], choose: RETURN,
  win: { reach: [[4, 11], [5, 11], [6, 11], [7, 11], [8, 11]], to: '강 남쪽의 우리 편 길' },
  turns: [
    [1, [], H(null, '촐라의 라젠드라가 구십만 군대로 도누르까지 와서 온 고을을 약탈했다.'), S(null, '구십만은 적이 적은 부풀린 숫자다. 그래도 깊이 들어온 일은 사실로 본다.'), X('ramanRJ', '전하, 수레가 너무 무겁습니다. 빼앗은 것이 걸음을 붙잡습니다.'), G('수레는 버려라. 사람부터 강을 건넌다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'infantry-1', 'infantry-2')], X('satyashrayaRJ', '올 때는 북을 치더니 갈 때는 조용하구나. 북은 내가 대신 쳐 주마!')],
    [6, [weaken(0.86, 'satyashrayaRJ', 'chaserRJ')], H(null, '타밀 사람을 물리친 사티아슈라야는 촐라를 돌려세우고 그 짐과 수레를 빼앗았다.'), X('chaserRJ', '수레를 뒤지느라 아무도 안 쫓는다! 야, 그 항아리 내려놔!')],
  ],
});
