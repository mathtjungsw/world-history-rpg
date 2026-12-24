import { G, M, N, T, X, come, fight, startle, weaken } from './kit.js';

// 1190년의 전쟁. 미선 비문은 비디야난다나가 군대를 이끌었다고 적고, 포나가르 비문은 자야바르만이 수도를 빼앗았다고 적는다.
// 임금이 직접 싸움터에 섰는지는 분명하지 않다. 여기서는 포나가르 비문을 따라 함께 나선 것으로 만들었다.

// 참파의 옹 바투브가 다시 쳐들어왔다. 싸운 곳은 전하지 않는다.
export const brokenBorder = fight('다시 넘어온 국경', 'cham', `
  ff...ff...mmm
  f..........mm
  ......f.....m
  .............
  ..f..........
  .........f...
  .............
  ......f.....m
  f..........mm
  ff...ff...mmm`, {
  me: [['jayavarman', 1, 4]],
  foe: [['vatuv', 11, 4, 4], ['chamMahout', 9, 4, 3], ['chamRider', 9, 2, 2], ['elephant', 8, 5], ['elephant', 8, 3], ['spear', 7, 4], ['infantry', 7, 6], ['horsearcher', 10, 7], ['archer', 10, 5], ['cavalry', 9, 7], ['archer', 10, 3]],
  size: [6, 8], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [3, 4], [2, 6], [3, 5]], choose: 'vidyanandana princeIn viraKumara jayakirti nripasimha dhanapati tangCaptain bhupendra indraLavo suryabhatta',
  win: 'vatuv',
  turns: [
    [1, [], T(null, '진랍의 임금은 반드시 원수를 갚겠다고 다짐하고, 열여덟 해 동안 참으며 속을 감추었다.'), G('코끼리가 앞에 셋이다. 활과 창을 가운데 모으고, 내 코끼리는 저들의 기병을 막겠다.')],
    [4, [come('chamMahout', 'elephant-1', 'elephant-2')], X('vatuv', '늙은 왕이 직접 나왔구나. 오늘 네 양산을 가져가겠다!')],
    [7, [startle('cham'), weaken(0.86, 'vatuv', 'chamMahout')], X('jayavarman', '열여덟 해를 기다렸다. 이제 우리가 그 길을 거슬러 간다.')],
  ],
});

// 참파의 수도 비자야. 지금의 베트남 빈딘에 있었다.
export const vijayaGate = fight('비자야의 성문', 'cham', `
  ff...rr..cccc
  f....rr.cc..c
  .....rr.cc..c
  ........cc...
  .........c...
  .........c...
  ........cc...
  .....rr.cc..c
  f....rr.cc..c
  ff...rr..cccc`, {
  me: [['jayavarman', 1, 5], ['vidyanandana', 2, 4]],
  foe: [['vatuv', 11, 4, 5, 'hold'], ['vijayaGuard', 9, 4, 3, 'hold'], ['chamPriest', 11, 6, 2, 'guard'], ['rashupati', 9, 6, 2], ['spear', 7, 4], ['infantry', 7, 5], ['elephant', 7, 3], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['horsearcher', 7, 6], ['infantry', 10, 5, 0, 'guard'], ['spear', 10, 3, 0, 'guard']],
  size: [7, 9], spots: [[2, 5], [1, 4], [1, 6], [2, 6], [3, 5], [3, 4], [1, 3], [2, 3]], choose: 'princeIn dhanapati viraKumara jayakirti nripasimha tangCaptain bhupendra indraLavo suryabhatta',
  win: 'vatuv',
  turns: [
    [1, [], M(null, '캄부자의 임금은 왕자 비디야난다나를 군대의 앞에 세워, 비자야를 빼앗고 자야 인드라바르만 옹 바투브를 물리치게 했다.'), G('강은 가운데 길로만 건넌다. 성벽 위의 활이 먼저다. 문이 열리면 왕은 산 채로 잡아라.')],
    [3, [come('elephant-1', 'horsearcher-1')], X('vatuv', '비디야난다나! 참 사람이 크메르의 깃발을 들고 오느냐?'), X('vidyanandana', '저 성에 내 자리는 없었다. 오늘 내 손으로 만들겠다.')],
    [8, [startle('cham'), weaken(0.84, 'vatuv', 'vijayaGuard')], N(null, '자야바르만은 참파의 수도를 빼앗고 모든 링가를 가져갔다.')],
  ],
});
