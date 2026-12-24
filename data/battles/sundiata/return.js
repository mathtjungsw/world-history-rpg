import { E, G, X, come, fight, startle, weaken } from './kit.js';

// 메마에서 싸움을 배우고, 군대를 얻어 고향으로 돌아오는 길. 니안이 적은 그리오 마마두 쿠야테의 이야기를 따랐다.

// 망명지 메마. 왕을 따라 산 사람들과 싸운 첫 출전
export const memaHills = fight('메마의 첫 출전', 'hillfolk', `
  ff....mm..mm
  f......m..mm
  ...........m
  ....f.......
  ............
  ...f.....f..
  ...........m
  f......m..mm
  ff....mm..mm`, {
  theme: 'sand', us: '메마',
  me: [['sundiata', 2, 4]],
  foe: [['hillChief', 10, 4, 3, 'hold'], ['spear', 7, 3], ['infantry', 7, 5], ['archer', 9, 3, 0, 'guard'], ['infantry', 8, 4], ['archer', 9, 6, 0, 'guard']],
  size: [3, 4], spots: [[1, 3], [1, 5], [3, 3], [3, 5]], choose: 'moussaTounkara memaRider mandingBory kolonkan memaBowman',
  win: 'hillChief',
  turns: [
    [1, [], E(null, '강 건너 산에 사는 사람들이 메마를 자주 괴롭혔다. 왕 무사 툰카라는 열다섯 살의 순디아타를 첫 싸움에 데리고 나갔다.'), G('활은 두 칸까지 닿는다. 한 걸음 물러서서 쏘고, 창을 든 적은 가까이 붙기 전에 줄이자.')],
    [3, [come('archer-1')], X('hillChief', '저 앞에서 달려드는 아이는 누구냐? 제 키보다 큰 활을 당기는구나!')],
    [6, [startle('hillfolk'), weaken(0.88, 'hillChief')], E(null, '순디아타가 너무 세차게 달려들어 왕이 그의 목숨을 걱정할 지경이었다. 산 사람들은 흩어져 달아났다.')],
  ],
});

// 타본으로 들어가는 골짜기. 수마오로의 아들이 길을 막았다.
export const tabonValley = fight('타본의 골짜기', 'sosso', `
  mmmmffmmmmmmm
  mmmf...mmmmmm
  mff......mmfm
  .............
  .......f.....
  .............
  ..f..........
  .........f...
  mff......mmfm
  mmmf...mmmmmm
  mmmmffmmmmmmm`, {
  me: [['sundiata', 2, 5]],
  foe: [['sossoBalla', 11, 5, 4, 'hold'], ['sofaChief', 9, 4, 2], ['infantry', 6, 3], ['infantry', 6, 5], ['infantry', 6, 7], ['spear', 8, 4], ['spear', 8, 6], ['archer', 9, 6, 0, 'guard'], ['archer', 10, 4, 0, 'guard']],
  size: [5, 6], spots: [[1, 4], [1, 6], [3, 4], [3, 6], [1, 5], [3, 3]], choose: 'memaRider wagadouRider mandingBory singbinMara kolonkan manjanBerete memaBowman kountounManian',
  win: 'sossoBalla', bonus: 11,
  turns: [
    [1, [], E(null, '타본으로 들어가는 골짜기에 이르니, 수마오로의 아들 소소 발라가 이미 길을 막고 있었다. 장수들은 하룻밤 쉬고 싸우자고 했다.'), E('sundiata', '저 정도 사람들이라면 오래 걸리지 않는다. 타본에서 벗이 기다린다. 지금 친다!')],
    [3, [startle('sosso')], E(null, '소소의 군사들은 그날 싸움이 벌어질 줄 몰랐다. 순디아타의 기병이 순식간에 한가운데로 뛰어들었다.')],
    [5, [come('sofaChief', 'archer-1')], X('sossoBalla', '물러서지 마라! 기병이라고 해야 한 줌이다. 창을 땅에 박고 버텨라!')],
    [8, [weaken(0.87, 'sossoBalla')], E(null, '순디아타의 칼이 소소 발라에게 떨어지려는 때, 군사 하나가 끼어들어 대신 맞았다. 소소 발라는 말을 돌렸다.')],
  ],
});

// 금이 나는 부레의 네게보리아. 수마오로가 직접 왔다.
export const negueboria = fight('언덕 위의 검은 옷', 'sosso', `
  ff..f....mmmm
  f........mmmm
  ..........mm.
  ......f......
  ...........m.
  ..........m..
  ...........m.
  ......f......
  ..........mm.
  f........mmmm
  ff..f....mmmm`, {
  me: [['sundiata', 1, 5], ['franKamara', 3, 5]],
  foe: [['soumaoro', 12, 5, 5, 'hold'], ['sossoBalla', 9, 4, 3], ['smithChief', 9, 6, 2], ['infantry', 7, 4], ['infantry', 7, 6], ['spear', 8, 5], ['spear', 7, 2], ['infantry', 7, 8], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['cavalry', 9, 2]],
  size: [6, 7], spots: [[2, 4], [2, 6], [2, 3], [2, 7], [1, 4], [1, 6]], choose: 'mandingBory memaRider kolonkan wagadouRider singbinMara manjanBerete memaBowman kountounManian',
  win: 'sossoBalla smithChief', bonus: 11,
  turns: [
    [1, [], E(null, '수마오로가 직접 네게보리아로 왔다. 검은 옷을 입고 언덕 위에 서서 싸움을 내려다보았다. 순디아타는 기병을 앞에 세우고 빽빽한 네모꼴로 섰다.'), G('수마오로에게는 우리 창이 통하지 않는다고 한다. 언덕은 내버려 두고, 벌판에 내려온 소소 발라와 대장장이들을 먼저 치자.')],
    [3, [come('spear-1', 'cavalry-1')], E(null, '네모꼴이 갑자기 옆으로 길게 펼쳐져, 골짜기에 갇힌 소소의 군대를 양쪽에서 눌렀다. 소소 사람들은 처음 보는 싸움법이었다.')],
    [6, [weaken(0.86, 'smithChief', 'sossoBalla')], E(null, '순디아타가 던진 창은 수마오로의 가슴에서 바위에 맞은 듯 튕겨 나갔다. 활을 겨누자 그 자리에 아무도 없었다.')],
    [9, [come('archer-1', 'archer-2')], E(null, '수마오로는 어느새 다시 언덕 위에 서 있었다. 조금 전까지 순디아타의 눈앞에 있던 사람이었다.')],
  ],
});

// 캉키녜의 밤. 대장장이들의 창이 진영을 구했다.
export const kankigne = fight('캉키녜의 밤', 'sosso', `
  ff.....f....ff
  f............f
  ..............
  ....f....f....
  .f............
  ......cc......
  ......cc...f..
  ..............
  ....f....f....
  f............f
  ff....f.....ff`, {
  theme: 'night',
  me: [['sundiata', 6, 5]],
  foe: [['sossoBalla', 12, 4, 4], ['sofaChief', 1, 6, 3], ['infantry', 11, 3], ['infantry', 11, 7], ['spear', 10, 5], ['infantry', 2, 3], ['infantry', 2, 7], ['spear', 7, 1], ['archer', 12, 6], ['cavalry', 5, 9], ['cavalry', 8, 9]],
  size: [6, 7], spots: [[7, 5], [6, 6], [7, 6], [5, 5], [8, 6], [6, 4], [7, 7]], choose: 'franKamara mandingBory kolonkan singbinMara wagadouRider memaRider manjanBerete memaBowman kountounManian',
  win: { hold: 8 },
  turns: [
    [1, [], E(null, '네게보리아 뒤로 수마오로는 큰 싸움을 피했다. 그 대신 캉키녜의 들판에서 밤을 틈타 진영을 덮쳤다.'), G('어둡고 사방이 적이다. 흩어지지 말고 천막 둘레에 붙어 서로 등을 맡겨라. 해가 뜰 때까지만 버티면 된다.')],
    [3, [come('cavalry-1', 'cavalry-2')], X(null, '말 울음소리가 들렸다. 남쪽 어둠 속에서 기병이 튀어나왔다.')],
    [5, [startle('sosso')], E(null, '타본의 대장장이들이 긴 창을 들고 맨 먼저 일어나 줄을 세웠다. 군대가 정신을 차릴 틈을 벌어 주었다.')],
    [7, [weaken(0.86, 'sossoBalla', 'sofaChief')], E(null, '날이 밝자 소소의 군대는 물러갔다. 밤싸움은 겁을 주려던 것이었지만, 오히려 남은 사람들의 마음을 굳혔다.')],
  ],
});
