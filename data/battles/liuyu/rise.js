import { G, RISE, S, T, X, come, fight, startle, weaken } from './kit.js';

// 404년 2월 28일 새벽, 경구. 하무기가 조서를 든 사자의 옷을 입고 앞장섰다.
export const jingkouGate = fight('새벽의 경구성', 'huanchu', `
  mmmcccccccmm
  mm.c.....c.m
  mm.c.....c.m
  ...c.....c..
  ...ccc.ccc..
  ............
  ..f......f..
  ............
  ......f.....
  mm.......mmm`, {
  theme: 'night', me: [['liuyu', 6, 8], ['hewuji', 6, 6], ['tanpingzhi', 5, 7]],
  foe: [['huanxiu', 6, 1, 1, 'hold'], ['spear', 6, 3, 0, 'guard'], ['infantry', 5, 2, 0, 'guard'], ['infantry', 7, 2, 0, 'guard'], ['archer', 4, 4, 0, 'hold'], ['archer', 8, 4, 0, 'hold'], ['infantry', 2, 5], ['diaohong', 10, 5, 1]],
  size: [6, 7], spots: [[4, 7], [7, 7], [5, 8], [7, 8], [4, 8], [8, 8], [3, 7]], choose: RISE,
  win: 'huanxiu', bonus: 9,
  turns: [
    [1, [], S(null, '유유는 사냥을 핑계로 뜻을 같이한 스물일곱 명과 따르려는 백여 명을 모았다. 새벽에 성문이 열리자 하무기가 조서를 전하는 사람의 옷을 입고 앞에 섰다.'), X('hewuji', '조서요! 길을 비키시오! …목소리가 떨리지 않았습니까?')],
    [4, [weaken(0.88, 'infantry-1', 'infantry-2', 'spear-1')], S(null, '의로운 무리가 달려 들어가 한목소리로 크게 외치니, 관리와 군사들이 놀라 흩어지고 감히 움직이지 못했다.')],
    [6, [startle('huanchu'), weaken(0.86, 'huanxiu', 'diaohong')], S('liuyu', '강주의 곽 자사가 이미 천자를 다시 모셨고, 우리는 비밀 조서를 받았소. 역적 환현의 머리는 벌써 다리에 걸렸소. 여러분은 진나라의 신하가 아니오?'), S(null, '조홍 등은 이 말을 믿고 군사를 거두어 물러났다. 모두 지어낸 말이었다.')],
  ],
});

// 3월 1일, 강승. 환현의 날랜 장수 오보지를 만났다.
export const jiangcheng = fight('강승의 오보지', 'huanchu', `
  ..f.....mmmm
  .........mmm
  ....f.....mm
  ............
  ..rr........
  ..rrr....f..
  ...rr.......
  ............
  .f.....f....
  mm........mm`, {
  me: [['liuyu', 10, 7], ['tanpingzhi', 11, 6]],
  foe: [['wufuzhi', 4, 2, 1], ['cavalry', 5, 3], ['cavalry', 3, 3], ['spear', 5, 1], ['infantry', 6, 2], ['archer', 3, 1], ['infantry', 6, 4], ['archer', 7, 1]],
  size: [6, 7], spots: [[10, 6], [9, 7], [10, 8], [9, 8], [11, 7], [9, 6], [11, 5]], choose: RISE,
  win: 'wufuzhi',
  turns: [
    [1, [], S(null, '오보지는 환현의 날랜 장수이고 그 군사도 매우 매서웠다. 유유가 몸소 긴 칼을 쥐고 크게 외치며 뛰어드니 모두 흩어졌다.'), T('zhulingshi', '저희 집안은 대대로 환씨의 두터운 은혜를 입었습니다. 칼을 맞대고 싶지 않으니 뒤에 서게 해 주십시오.')],
    [3, [], T(null, '유유는 그 뜻을 의롭게 여겨 허락했다.'), G('뒤에 서라. 대신 우리가 지거든 도망가지 말고 묻어 다오.')],
    [6, [startle('huanchu'), weaken(0.86, 'wufuzhi')], X('wufuzhi', '천칠백으로 서울을 치러 온다고? 미친 것이 아니면 하늘이 시킨 일이겠지. 둘 다 싫다!')],
  ],
});

// 같은 날, 나락교. 단빙지가 죽고 유유는 큰 나무에 기대어 싸웠다.
export const luoluoBridge = fight('나락교의 큰 나무', 'huanchu', `
  mmmm....f...
  mmm.........
  mm....f.....
  rrrr........
  rrrrr..rrrrr
  rrrrr..rrrrr
  ....f.......
  .........f..
  ............
  mm......mmmm`, {
  me: [['liuyu', 6, 6], ['tanpingzhi', 9, 8]],
  foe: [['huangfufu', 6, 3, 1], ['spear', 5, 3], ['spear', 7, 3], ['infantry', 6, 2], ['cavalry', 8, 3], ['infantry', 9, 7], ['cavalry', 10, 7], ['archer', 5, 2], ['archer', 8, 2], ['infantry', 4, 7]],
  size: [6, 7], spots: [[5, 6], [7, 6], [5, 7], [7, 7], [6, 7], [6, 8], [8, 7]], choose: RISE,
  win: 'huangfufu',
  turns: [
    [1, [], S(null, '황보부가 수천 명을 거느리고 맞아 싸웠다. 단빙지와 유유가 저마다 한 부대를 맡았다. 단빙지가 져서 죽고 그 무리는 흩어졌다.'), G('빙지가 쓰러졌다. …물러서지 마라. 저 나무를 등지고 서겠다.')],
    [4, [come('infantry-2', 'cavalry-2')], T('huangfufu', '네놈은 어떻게 죽고 싶으냐?'), T(null, '창을 뽑아 찌르려 하자 유유가 눈을 부릅뜨고 꾸짖으니 황보부가 뒤로 물러섰다.')],
    [7, [startle('huanchu'), weaken(0.84, 'huangfufu')], T(null, '화살이 황보부의 이마에 맞아 넘어졌다. 유유가 칼을 들고 곧장 다가갔다.'), T('huangfufu', '그대에게는 하늘의 명이 있소. 내 자손을 부탁하오.')],
  ],
});

// 3월 2일, 복주산. 남은 밥을 버리고 나아가 불을 놓았다.
export const fuzhouFire = fight('복주산의 동북풍', 'huanchu', `
  mmm..mmmm...
  mm....mm....
  m......f..f.
  ..f.........
  ......f.....
  ............
  ...f....f...
  ............
  ssss...f....
  sssss......m`, {
  me: [['liuyu', 10, 4], ['hewuji', 11, 3]],
  foe: [['huanqian', 2, 4, 1, 'guard'], ['bianfanzhi', 3, 1, 1, 'guard'], ['yuyizhi', 5, 5, 1], ['spear', 5, 4], ['spear', 4, 6], ['infantry', 6, 5], ['infantry', 4, 3], ['archer', 3, 5, 0, 'hold'], ['archer', 3, 3], ['cavalry', 5, 7], ['infantry', 6, 7]],
  size: [7, 8], spots: [[10, 3], [10, 5], [11, 4], [11, 5], [9, 4], [10, 6], [9, 3], [9, 5]], choose: RISE + ' zhulingshi',
  win: 'huanqian bianfanzhi',
  turns: [
    [1, [], S(null, '아침 일찍 밥을 먹고 남은 식량을 버린 채 복주산 동쪽으로 나아갔다. 비렁뱅이들에게 산 위에 깃발을 벌여 세우게 해 적을 속였다.'), G('돌아가 먹을 밥은 없다. 저녁은 성안에서 먹는다.')],
    [4, [weaken(0.86, 'spear-1', 'infantry-1', 'yuyizhi')], S(null, '유유가 앞장서 달리니 모두 죽기로 싸워 하나가 백을 당했다. 마침 동북풍이 세게 불어 불을 놓으니, 연기와 불꽃이 하늘을 덮고 북소리가 서울을 흔들었다.')],
    [7, [startle('huanchu'), weaken(0.86, 'huanqian', 'bianfanzhi')], X('huanqian', '산 위가 온통 깃발이다! 천칠백이라더니 만은 되겠다!'), X('liuyu', '저 깃발은 밥 한 그릇씩 받고 서 있는 분들이다. 이따 한 그릇 더 드려라.')],
  ],
});
