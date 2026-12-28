import { C, FOG, G, GATE, J, PASS, PLAIN, T, V, X, YAN, come, fight, startle, weaken } from './kit.js';

// 908~913년. 안개 낀 삼수강에서 유주의 성벽까지

// 908년 5월 초하루. 안개 속의 겹성
export const sanchui = fight('스무 해 뒤의 언덕', 'houliang', `
  .f.........f.
  .............
  .............
  cccccc.cccccc
  .............
  .............
  .............
  cccccc.cccccc
  .............
  ..f.......f..
  .............
  .............`, {
  me: [['licunxu', 6, 10], ['zhoudeweiLX', 7, 10]],
  foe: [['fudaozhaoLX', 6, 5, 2], ['kanghuaiyingLX', 6, 2, 2, 'guard'], ['spear', 6, 7, 0, 'guard'], ['spear', 6, 3, 0, 'guard'], ['infantry', 4, 5], ['infantry', 8, 5], ['archer', 3, 4, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['infantry', 5, 1], ['cavalry', 8, 1], ['cavalry', 4, 1]],
  size: [6, 7], spots: [[5, 10], [8, 10], [4, 10], [9, 10], [6, 11], [7, 11]], choose: FOG,
  name: '양나라', win: 'fudaozhaoLX', theme: 'fog',
  turns: [
    [1, [], J(null, '새벽안개가 짙었다. 진왕은 삼수강 아래에 군사를 숨겨 두었다가 날이 밝자 겹성으로 바로 나아갔다. 양나라 군대는 파수꾼도 세워 두지 않았다.'), X('zhoudeweiLX', '코앞에 가도록 개 한 마리 안 짖습니다.'), G('다들 자는군. 북은 성벽에 닿은 다음에 쳐라.')],
    [3, [startle('houliang'), come('infantry-1', 'infantry-2')], J(null, '세 길로 나누어 북을 치며 한꺼번에 들이쳤다. 이존장은 일꾼들을 데리고 울타리를 태우고 겹성을 깎아 길을 냈다.'), X('fudaozhaoLX', '무슨 소리냐? 저쪽은 초상집이라며!')],
    [5, [weaken(0.84, 'fudaozhaoLX', 'spear-1')], J(null, '이사원이 겹성의 동북쪽 모퉁이를 무너뜨리고 먼저 뛰어들었다. 양나라 군대가 남쪽으로 달아나며 버린 창과 갑옷이 길을 메웠다.'), X('kanghuaiyingLX', '말을 가져와라! 갑옷은 됐다, 말부터!')],
  ],
});

// 911년 1월. 야하의 다리와 백향의 들판
export const baixiang = fight('금빛 갑옷의 들판', 'houliang', `
  ..f........f..
  ..............
  ..............
  ddddrdddddrddd
  ddddrdddddrddd
  ..............
  ..............
  ....f....f....
  ..............
  ..............
  ..............
  ..f........f..`, {
  me: [['licunxu', 6, 1], ['jianjiLX', 5, 2]],
  foe: [['wangjingrenLX', 7, 10, 2, 'guard'], ['hanqingLX', 5, 6, 2], ['lisianLX', 9, 6, 2], ['infantry', 4, 5], ['infantry', 10, 5], ['spear', 3, 6], ['spear', 11, 6], ['archer', 6, 7], ['archer', 8, 7], ['cavalry', 2, 8], ['cavalry', 12, 8], ['spear', 7, 9]],
  size: [7, 8], spots: [[4, 2], [9, 2], [10, 2], [5, 1], [7, 1], [8, 1], [6, 2], [7, 2]], choose: PLAIN,
  name: '양나라', names: { infantry: '용양군 보병', spear: '신위군 창병', cavalry: '공신군 기병', archer: '위박의 활잡이' }, win: 'hanqingLX wangjingrenLX',
  turns: [
    [1, [], J(null, '양나라 군대는 육칠 리에 걸쳐 늘어섰다. 갑옷마다 수놓은 천과 금은을 둘러 사람들이 보기만 해도 겁을 먹었다. 오백 명이 먼저 다리를 빼앗으러 왔다.'), T('licunxu', '적이 다리를 건너면 다시 막기 어렵다.'), X('jianjiLX', '이백 명만 주십시오. 다리가 좁으니 이백도 많습니다.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1', 'spear-2')], T(null, '왕이 몸소 앞장서려 하자 주덕위가 말고삐를 잡았다. 저들은 먼 길을 왔고 싸 온 밥을 먹을 틈도 없으니, 지칠 때를 기다리자는 것이었다.'), G('…그래, 저 갑옷은 무거워 보인다. 입고 있게 두자.')],
    [6, [startle('houliang'), weaken(0.86, 'hanqingLX', 'lisianLX', 'wangjingrenLX')], J(null, '해가 기울자 양나라 군대가 물러설 뜻을 보였고 먼지가 하늘을 덮었다. “저들이 달아난다!” 온 군대가 소리치며 나아갔다.'), X('hanqingLX', '달아나는 게 아니다! 밥을 먹으러 가는… 줄을 지켜라!')],
  ],
});

// 911년 2월. 위주의 관음문
export const weizhou = fight('적공 사당의 서쪽', 'houliang', `
  .............
  ..f.ccccccc..
  ....c.....c..
  ....c.....c..
  ....c.....c..
  ....ccc.ccc..
  .............
  .............
  .f.........f.
  .............
  .............`, {
  me: [['licunxu', 5, 9], ['siyuanLX', 6, 9]],
  foe: [['luozhouhanLX', 7, 3, 2, 'guard'], ['gatekeeperLX', 7, 6, 2], ['spear', 7, 5, 0, 'guard'], ['infantry', 5, 6], ['infantry', 9, 6], ['spear', 6, 7], ['spear', 8, 7], ['archer', 5, 4, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['cavalry', 3, 6], ['cavalry', 11, 6]],
  size: [6, 7], spots: [[4, 9], [7, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: GATE,
  name: '위박', men: 'houliang', names: { infantry: '위박의 보병', spear: '위박의 창병', archer: '위박의 궁병', cavalry: '위박의 기병' }, win: 'gatekeeperLX',
  turns: [
    [1, [], J(null, '위박의 나주한이 군사 오천을 내보냈다가 관음문 안으로 쫓겨 들어갔다. 진왕은 적공의 사당 서쪽에 머물며 성을 쳤다.'), X('siyuanLX', '문이 덜 닫혔습니다. 저 대장이 마지막까지 밖에 있군요.'), G('문지기가 부지런하면 집주인이 편하지. 저 사람부터다.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], X('luozhouhanLX', '활을 더 쏘게 해라! 내 나이를 저자들이 모르게 하고!')],
    [5, [weaken(0.86, 'gatekeeperLX', 'spear-1')], J(null, '성은 거의 떨어질 뻔했다.'), X('gatekeeperLX', '성문을 닫아라. 나는 밖에서 잠그겠다!')],
  ],
});

// 912년 10월. 해현에서 백경령까지
export const pingyang = fight('백경령의 횃불', 'houliang', `
  mmm.....mmmmm
  mmm.....mmmmm
  mm..f.....mmm
  mm........mmm
  m...........m
  m..f......f.m
  m...........m
  mm.........mm
  mm.........mm
  m...........m
  .............`, {
  me: [['licunxu', 6, 9], ['cunshenLX', 5, 9]],
  foe: [['kanghuaiyingLX', 5, 1, 2, 'guard'], ['cavalry', 4, 6], ['cavalry', 8, 6], ['infantry', 5, 5], ['infantry', 7, 5], ['spear', 6, 4], ['spear', 4, 3], ['archer', 7, 3, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['infantry', 3, 7], ['spear', 6, 2, 0, 'guard']],
  size: [5, 6], spots: [[4, 9], [7, 9], [6, 10], [5, 10], [7, 10]], choose: PASS,
  name: '양나라', win: 'kanghuaiyingLX', theme: 'night',
  turns: [
    [1, [], J(null, '하중의 주우겸이 양나라에 등을 돌리고 도움을 청했다. 진왕은 택주 길로 달려가다 강회영과 마주쳤다.'), X('cunshenLX', '겹성에서 말만 타고 달아난 그 장수입니다.'), G('이번에는 갑옷을 입었나 보자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-3')], X('kanghuaiyingLX', '불을 끄지 마라. 어두우면 또 안개 낀 날이 생각난다!')],
    [5, [weaken(0.85, 'kanghuaiyingLX', 'spear-3')], J(null, '천여 명을 베고 백경령까지 뒤쫓았다. 하중을 에워쌌던 양나라 군대가 포위를 풀고 돌아갔다.'), X('cunshenLX', '고갯길이 좁습니다. 앞사람 등만 보고 따라오십시오.')],
  ],
});

// 913년 11월. 대연 황제의 성
export const youzhou = fight('기다리던 손님', 'dayan', `
  ccccccccccccc
  c...........c
  c...........c
  c...........c
  ccccccc.ccccc
  .............
  .............
  .............
  ..ff.....ff..
  .............
  .............
  .............`, {
  me: [['licunxu', 7, 10], ['zhoudeweiLX', 6, 10]],
  foe: [['liushouguangLX', 6, 2, 3, 'guard'], ['lixiaoxiLX', 7, 5, 2], ['spear', 7, 4, 0, 'guard'], ['infantry', 5, 5], ['infantry', 9, 5], ['spear', 6, 6], ['spear', 8, 6], ['archer', 4, 3, 0, 'hold'], ['archer', 9, 3, 0, 'hold'], ['cavalry', 3, 6], ['cavalry', 11, 6], ['infantry', 7, 2]],
  size: [6, 7], spots: [[5, 10], [8, 10], [4, 10], [9, 10], [6, 11], [7, 11]], choose: YAN,
  name: '연나라', win: 'lixiaoxiLX liushouguangLX',
  turns: [
    [1, [], J(null, '유수광은 진왕이 오면 흙을 물고 항복하겠다고 했다. 왕이 혼자 말을 타고 성 아래로 가 만나자고 하자 그는 다른 날로 미루었다.'), X('liushouguangLX', '날이 좋지 않다! 내일… 아니, 모레!'), G('두 해를 기다렸다. 모레는 내가 정한다.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-2', 'spear-3')], X('lixiaoxiLX', '폐하는 안 나가십니다. 제가 못 나가시게 하고 있으니까요.')],
    [6, [startle('dayan'), weaken(0.86, 'liushouguangLX')], J(null, '이튿날 사다리와 공성 수레가 한꺼번에 나아가고 군사들이 모두 성벽에 올랐다. 왕은 연나라 태자 단의 무덤에 올라 그것을 바라보았다.'), X('zhoudeweiLX', '활잡이들이 활을 내려놓습니다. 저들도 두 해를 기다렸겠지요.')],
  ],
});
