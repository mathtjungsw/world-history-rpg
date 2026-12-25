import { G, J, M, WALL, X, come, fight, startle, weaken } from './kit.js';

// 1568년, 계주에 오자마자 청산구로 적이 들어왔다.
export const qingshanMouth = fight('청산구의 첫 손님', 'mongol', `
  mmmm....mmmm
  mmm......mmm
  mm........mm
  mm........mm
  cccc.cc.cccc
  ............
  ..f......f..
  ............
  ............
  mm........mm`, {
  us: '계주군', me: [['qijiguang', 5, 8], ['wuweizhong', 8, 7]],
  foe: [['qingshanChief', 6, 2, 1], ['cavalry', 4, 3], ['cavalry', 7, 3], ['horsearcher', 3, 2], ['horsearcher', 8, 2], ['cavalry', 5, 3], ['infantry', 4, 5], ['infantry', 7, 5], ['horsearcher', 6, 1]],
  size: [6, 8], spots: [[4, 7], [6, 7], [3, 7], [7, 7], [4, 8], [6, 8], [5, 7]], choose: WALL,
  win: 'qingshanChief', bonus: 10,
  turns: [
    [1, [], M(null, '적이 청산구로 들어오자 막아 물리쳤다.'), G('바다의 적은 걸어서 왔다. 이쪽은 말로 온다. 달려오는 힘을 먼저 꺾어야 한다. 거마를 앞에 세워라.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('qingshanChief', '못 보던 대나무를 든 군대로군. 저것도 무기인가?')],
    [7, [startle('mongol'), weaken(0.86, 'qingshanChief')], X('wuweizhong', '장군, 낭선은 말한테도 통합니다. 말이 눈을 찔릴까 봐 안 들어옵니다!')],
  ],
});

// 1573년 봄, 희봉구. 상을 달라며 사냥을 하던 동호리를 덮쳤다.
export const foxHunt = fight('희봉구의 여우 사냥', 'mongol', `
  mmm......mmmm
  mm........mmm
  m...f......mm
  ............m
  ......f......
  ..........f..
  m............
  mm...........
  cccc.cc.ccccc
  .............`, {
  name: '타안', us: '계주군', me: [['qijiguang', 5, 7]],
  foe: [['donghuli', 7, 2, 1], ['changang', 9, 4, 1], ['cavalry', 5, 3], ['cavalry', 8, 3], ['horsearcher', 4, 1], ['horsearcher', 9, 2], ['horsearcher', 10, 6], ['cavalry', 7, 5], ['cavalry', 3, 4]],
  size: [7, 8], spots: [[4, 7], [6, 7], [3, 7], [7, 7], [5, 6], [4, 9], [6, 9]], choose: WALL,
  win: 'donghuli changang', bonus: 11,
  turns: [
    [1, [], M(null, '두 추장이 희봉구로 달려와 상을 달라고 했다. 받지 못하자 마구 죽이고 빼앗고, 성벽 곁에서 사냥을 하며 관군을 꾀었다. 척계광이 덮쳐 동호리를 거의 잡을 뻔했다.'), G('꾀어내는 줄 알고 나간다. 저쪽이 생각한 것보다 빨리 나가면 덫이 아니다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('donghuli', '하! 성벽 뒤에만 있던 놈들이 나왔다! …그런데 왜 이렇게 많으냐?')],
    [7, [startle('mongol'), weaken(0.86, 'donghuli', 'changang')], J(null, '청산에서 에워쌌으나 동호리는 몸만 빠져나갔다.')],
  ],
});

// 여름, 도림구.
export const peachPass = fight('도림구의 빈손', 'mongol', `
  mmmmm...mmmmm
  mmm.......mmm
  mm.........mm
  m....f......m
  .............
  ccc.ccc.ccccc
  .............
  ...f.....f...
  .............
  mm.........mm`, {
  name: '타안', us: '계주군', me: [['qijiguang', 6, 7], ['tanlun', 6, 8]],
  foe: [['donghuli', 6, 1, 1], ['cavalry', 5, 2], ['cavalry', 7, 2], ['cavalry', 3, 4], ['horsearcher', 4, 3], ['horsearcher', 8, 3], ['horsearcher', 10, 4], ['cavalry', 9, 3], ['infantry', 6, 4], ['infantry', 7, 4]],
  size: [7, 8], spots: [[5, 6], [7, 6], [4, 6], [8, 6], [5, 7], [7, 7], [3, 6]], choose: WALL,
  win: { hold: 9 },
  turns: [
    [1, [], M(null, '그해 여름 다시 도림을 쳤으나 뜻을 이루지 못하고 갔다.'), G('오늘은 쫓지 않는다. 여기에는 아무것도 없다는 것만 가르쳐서 보낸다.')],
    [4, [come('horsearcher-1', 'horsearcher-2', 'cavalry-3')], X('donghuli', '봄에도 헛걸음, 여름에도 헛걸음! 겨울은 무엇으로 나란 말이냐!')],
    [7, [weaken(0.88, 'donghuli')], X('tanlun', '돌아가면 겨울이 굶주릴 것이오. 굶주리면 또 오고. 시장을 열 길을 함께 찾아야 하오.')],
  ],
});

// 1575년 봄, 동가구. 장앙이 말에서 떨어지고 장독이 붙잡혔다.
export const changtuCatch = fight('동가구의 포로', 'mongol', `
  mmm.....mmmm
  mm.......mmm
  m.........mm
  ....f.....mm
  ...........m
  .......f....
  ............
  .f..........
  m..........m
  mmm.....mmmm`, {
  theme: 'snow', name: '타안', us: '계주군', me: [['qijiguang', 1, 6]],
  foe: [['changtu', 7, 4, 1], ['changang', 8, 2, 1, 'guard'], ['cavalry', 5, 3], ['cavalry', 6, 6], ['horsearcher', 8, 4], ['horsearcher', 7, 7], ['cavalry', 9, 5], ['horsearcher', 5, 1], ['cavalry', 9, 7], ['horsearcher', 10, 6]],
  size: [7, 8], spots: [[1, 5], [2, 6], [2, 5], [2, 7], [1, 4], [3, 6], [0, 6]], choose: WALL,
  win: 'changtu changang', bonus: 11,
  turns: [
    [1, [], M(null, '이듬해 봄 장앙이 다시 여러 길목을 엿보다가 들어오지 못하자, 동호리와 함께 장독을 다그쳐 쳐들어오게 했다.'), G('장독은 등을 떠밀려 온 사람이다. 살려서 잡아라. 조카들이 그 때문에 올 것이다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('changtu', '나는 싸우고 싶지 않다고 했다! 조카놈들은 뒤에 서 있고, 왜 늙은 내가 앞이냐!')],
    [7, [startle('mongol'), weaken(0.86, 'changtu', 'changang')], J(null, '장앙은 쫓기다 말에서 떨어져 거의 잡힐 뻔했으나 뛰어 달아났다. 그 숙부 장독을 산 채로 묶었다.')],
  ],
});

// 토만이 요동을 치자 급히 달려가 요동군과 함께 물리쳤다.
export const liaodongRescue = fight('요동으로 가는 수레', 'mongol', `
  .............
  .f........f..
  .............
  .....f.......
  .............
  .............
  .......f.....
  .............
  ..f.......f..
  .............`, {
  name: '토만', theme: 'snow', us: '계주군', me: [['qijiguang', 2, 5], ['lichengliangM', 2, 3]],
  foe: [['tumanKhan', 11, 5, 1, 'guard'], ['subahai', 9, 3, 1], ['cavalry', 8, 4], ['cavalry', 8, 5], ['cavalry', 8, 6], ['horsearcher', 9, 2], ['horsearcher', 9, 7], ['horsearcher', 10, 4], ['cavalry', 7, 3], ['horsearcher', 10, 6], ['cavalry', 7, 7], ['infantry', 10, 5]],
  size: [7, 8], spots: [[1, 5], [3, 5], [2, 6], [3, 4], [1, 4], [3, 6], [1, 6]], choose: WALL,
  win: 'tumanKhan subahai',
  turns: [
    [1, [], M(null, '토만이 요동을 치자 척계광이 급히 달려가 요동군과 함께 물리쳤다.'), M(null, '적이 오면 화기를 먼저 쏘고, 조금 다가오면 보병이 거마를 들고 늘어서 긴 창과 낭선을 섞는다. 적이 달아나면 기병이 쫓는다.')],
    [4, [come('horsearcher-1', 'horsearcher-2')], X('lichengliangM', '수레를 끌고 싸우러 오셨소? 이쪽은 말이 먼저요. 늦으면 공은 내가 다 가져가겠소!')],
    [7, [startle('mongol'), weaken(0.86, 'tumanKhan', 'subahai')], X('tumanKhan', '바퀴 달린 성이구나. 돌아가자. 부술 수는 있어도 뜯어 먹을 것이 없다.')],
  ],
});
