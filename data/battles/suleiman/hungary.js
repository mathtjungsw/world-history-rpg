import { C, G, M, S, X, come, fight, startle, weaken } from './kit.js';

// 1526년 모하치부터 1532년 쾨세그까지. 헝가리의 들판과 빈의 성벽

// 1526년 8월 29일. 기사들의 첫 돌격을 받아 낸다.
export const mohacsCharge = fight('모하치, 쇠의 돌격', 'hungary', `
  rr...........f
  rrr.........ff
  .rr..........f
  ..rr......f...
  ...r..........
  ..rr......f...
  .rr...........
  .rr..........f
  rrr.........ff
  rr..........ff`, {
  me: [['suleiman', 11, 4], ['ibrahimP', 9, 2], ['ilyasY', 10, 4]],
  foe: [['perenyi', 6, 3, 6, 'advance'], ['batthyany', 6, 6, 6, 'advance'], ['cavalry', 7, 3, 0, 'advance'], ['cavalry', 7, 4, 0, 'advance'], ['cavalry', 7, 6, 0, 'advance'], ['cavalry', 6, 5, 0, 'advance'], ['infantry', 5, 2], ['infantry', 5, 7], ['musket', 5, 4], ['tomori', 4, 1, 5]],
  size: [8, 9], spots: [[10, 3], [10, 6], [9, 4], [9, 6], [11, 3], [11, 5]], choose: 'sinanM baliBey behramP hamonM husrevB skenderC ayasP kasimP mihaloglu',
  win: { hold: 9 },
  turns: [
    [1, [], M(null, '1526년 8월 29일 오후. 비탈 아래에 헝가리군 이만여 명이 줄을 섰다. 오스만군이 천막을 치기 시작하자, 해가 기우는 것을 본 토모리가 돌격을 명했다.'), G('ibrahimP')('일부러 물러나 끌어들일 것입니다. 적을 다 물리치지 않으셔도 됩니다. 대포 앞까지 올 동안 버티십시오.')],
    [3, [come('tomori', 'infantry-1', 'infantry-2')], C(null, '쇠로 몸을 감싼 기사들이 첫째 줄을 꿰뚫었다. 이브라힘이 이끄는 루멜리아 군사들이 갈라지며 길을 내주었다.')],
    [5, [], C(null, '젊은 기사 서른 명이 술탄을 죽이거나 함께 죽기로 맹세하고 곧장 달려들었다. 창과 화살이 술탄의 갑옷에 부딪쳐 부러졌다.'), X('ilyasY', '파디샤를 에워싸라! 말의 다리를 쳐라!')],
    [7, [weaken(0.85, 'perenyi', 'batthyany', 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4'), startle('hungary')], M(null, '바퀴를 쇠사슬로 이은 대포들 앞에서 돌격이 멎었다. 한꺼번에 뿜은 불길에 줄이 통째로 쓰러졌다.')],
  ],
});

// 같은 날 저녁. 왕의 기사대가 무너진다.
export const mohacsKing = fight('모하치, 비 내리는 저녁', 'hungary', `
  rrr..........f
  rrrr..f.....ff
  .rrr.........f
  ..rr......f...
  ...r..........
  ..rr.......f..
  .rrr..f.......
  .rrr.........f
  rrrr........ff
  rrr.........ff`, {
  me: [['suleiman', 11, 4], ['ibrahimP', 10, 2], ['baliBey', 9, 7]],
  foe: [['lajos2', 5, 5, 6, 'guard'], ['tomori', 7, 4, 6], ['cavalry', 7, 2], ['cavalry', 7, 6], ['cavalry', 6, 5, 0, 'guard'], ['cavalry', 6, 4, 0, 'guard'], ['infantry', 6, 3], ['infantry', 6, 7], ['spear', 5, 4, 0, 'guard'], ['musket', 5, 7], ['cannon', 5, 3, 0, 'hold']],
  size: [8, 9], spots: [[10, 4], [10, 5], [9, 3], [9, 5], [10, 6], [11, 6]], choose: 'ilyasY sinanM behramP hamonM husrevB skenderC ayasP kasimP mihaloglu',
  win: 'lajos2 tomori', bonus: 13,
  turns: [
    [1, [startle('hungary')], M(null, '대포 앞에서 멈춘 기사들의 옆과 뒤를 발리 베이의 기병이 감쌌다. 토모리 대주교는 달아나는 군사들을 돌려세우려다 쓰러졌다.'), G('baliBey')('제가 뒤를 막겠습니다. 늪으로 난 길만 남겨 두면 저들은 그리로 갈 것입니다.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('lajos2', '달아나라고? 스무 살에 왕이면 스무 살에 싸워야지.')],
    [8, [weaken(0.85, 'lajos2', 'cavalry-3', 'cavalry-4', 'spear-1')], M(null, '두 시간이 채 걸리지 않았다. 비가 쏟아졌고, 헝가리군은 주교 일곱과 귀족 오백 명 남짓을 잃었다.')],
    [10, [], M(null, '라요시 왕은 불어난 개울을 건너려다 말에서 떨어져 깔렸다. 무거운 갑옷 때문에 일어나지 못했다.')],
  ],
});

// 1529년 9월. 나더슈디가 지키는 부다를 되찾는다.
export const buda1529 = fight('부다를 되찾다', 'habsburg', `
  .f...rr.cccc.
  ....rrrcc..cc
  ..f..rrc....c
  .....rr.....c
  .............
  .....rr.....c
  ..f..rrc....c
  ....rrrcc..cc
  .f...rr.cccc.
  ...f..rr...f.`, {
  names: { infantry: '독일 용병 보병', spear: '독일 장창병', musket: '성벽의 총병' },
  me: [['suleiman', 1, 4], ['ibrahimP', 3, 5]],
  foe: [['nadasdy', 10, 4, 6, 'guard'], ['spear', 7, 4], ['infantry', 7, 3], ['infantry', 7, 5], ['musket', 8, 2], ['musket', 8, 6], ['infantry', 9, 3], ['infantry', 9, 5], ['cannon', 11, 3, 0, 'hold'], ['cannon', 11, 5, 0, 'hold']],
  size: [7, 8], spots: [[3, 4], [3, 3], [2, 3], [2, 5], [3, 6], [1, 6]], choose: 'ilyasY baliBey sinanM hamonM behramP skenderC ayasP kasimP mihaloglu',
  win: 'nadasdy', bonus: 13,
  turns: [
    [1, [], M(null, '모하치 뒤로 헝가리에는 왕이 둘이었다. 술탄의 도움을 받는 자폴라와, 합스부르크의 페르디난트. 1529년 9월 초, 술레이만이 자폴라의 도시 부다를 되찾으러 왔다.'), G('ibrahimP')('내를 건너는 길은 가운데뿐입니다. 성안의 군사는 천 명 남짓입니다.')],
    [4, [come('spear-1', 'infantry-1', 'infantry-2')], X('nadasdy', '항복하자는 말은 듣지 않은 것으로 하겠소. 문을 닫으시오.')],
    [7, [startle('habsburg')], S(null, '용병 장교들이 끝까지 싸우자는 나더슈디를 가두고 문을 열었다.')],
    [10, [weaken(0.85, 'nadasdy')], S(null, '성을 나오던 용병들은 예니체리의 놀림에 대들다가 거의 다 죽었다. 술탄은 가두어진 나더슈디를 칭찬하고 풀어 주었다.')],
  ],
});

// 1529년 10월 6일 새벽. 빈의 수비군이 뛰쳐나온다.
export const viennaSortie = fight('빈, 새벽의 출격', 'habsburg', `
  ccc...f......f
  ..cc.........f
  ...c..f...f...
  ...cc.........
  ....c.....f...
  ....c.........
  ...cc.........
  ...c..f...f...
  ..cc.........f
  ccc...f......f`, {
  names: { spear: '란츠크네히트 장창병', infantry: '에스파냐 보병', musket: '화승총병' }, theme: 'fog',
  me: [['suleiman', 12, 5], ['ibrahimP', 10, 5], ['ilyasY', 9, 4]],
  foe: [['eckR', 6, 5, 6], ['hagenW', 7, 3, 6, 'advance'], ['spear', 7, 4, 0, 'advance'], ['spear', 7, 6, 0, 'advance'], ['infantry', 6, 3, 0, 'advance'], ['infantry', 6, 7], ['musket', 5, 4], ['musket', 5, 6], ['cavalry', 6, 2], ['cavalry', 6, 8], ['avalosL', 4, 5, 5, 'guard']],
  size: [8, 9], spots: [[10, 4], [10, 6], [11, 4], [11, 5], [11, 6], [9, 6]], choose: 'sinanM baliBey behramP hamonM husrevB skenderC ayasP kasimP mihaloglu',
  win: 'eckR hagenW', bonus: 13,
  turns: [
    [1, [], S(null, '10월 6일 새벽, 팔천 명이 소금 문으로 쏟아져 나왔다. 땅굴과 대포를 부수려는 것이었다. 그러나 너무 오래 걸려 해가 떠 버렸다.'), G('ibrahimP')('참호 앞에서 받아 내고 양쪽에서 조이십시오. 저들이 성문에서 멀어진 지금이 때입니다.')],
    [4, [come('eckR', 'infantry-2', 'cavalry-1', 'cavalry-2')], X('hagenW', '흙구덩이에서 나와라! 땅속으로만 기어 다닐 셈이냐!')],
    [6, [startle('habsburg')], S(null, '뒤가 끊긴다는 외침에 줄이 흩어졌다. 좁은 다리에 사람이 몰렸고, 볼프 하겐은 몇 사람과 끝까지 버티다 쓰러졌다.')],
    [9, [weaken(0.85, 'eckR', 'hagenW')], S(null, '터키군은 오백 개의 머리와 대장 한 사람을 얻었다고 전하지만, 성문까지 따라 들어가지는 못했다.')],
  ],
});

// 10월 14일. 케른트너 문의 벌어진 틈
export const viennaGate = fight('빈, 케른트너 문', 'habsburg', `
  .f...cc.....f.
  .....cc..cc...
  ..f..c...cc...
  .....cc.......
  ........cc..c.
  .....cc.......
  ..f..c...cc...
  .....cc..cc...
  .f...cc.....f.
  ...f.cc.......`, {
  names: { spear: '란츠크네히트 장창병', infantry: '빈의 수비병', musket: '화승총병' },
  me: [['suleiman', 1, 4], ['ibrahimP', 3, 4], ['ilyasY', 3, 5]],
  foe: [['salm', 9, 4, 6, 'guard'], ['katzianer', 7, 4, 6, 'guard'], ['spear', 7, 3], ['spear', 7, 5], ['musket', 6, 1], ['musket', 6, 7], ['infantry', 8, 3], ['infantry', 8, 6], ['avalosL', 10, 6, 5], ['cannon', 11, 3, 0, 'hold'], ['cannon', 11, 5, 0, 'hold']],
  size: [8, 9], spots: [[3, 3], [3, 6], [2, 3], [2, 5], [4, 2], [4, 6]], choose: 'sinanM baliBey behramP hamonM husrevB skenderC ayasP kasimP mihaloglu',
  win: 'salm katzianer', bonus: 14,
  turns: [
    [1, [], S(null, '10월 14일. 이번에도 빼앗지 못하면 돌아가기로 했다. 가장 먼저 성벽에 오르는 사람에게는 큰 상이 걸렸다. 장교들은 몽둥이와 칼등으로 군사들을 앞으로 몰았다.'), G('ibrahimP')('벌어진 틈은 가운데 한 곳입니다. 그 뒤의 늙은 잘름이 저 도시의 기둥입니다.')],
    [4, [weaken(0.9, 'katzianer', 'spear-1', 'spear-2')], S(null, '케른트너 문 옆에서 지뢰 둘이 터져 벽이 마흔 걸음 넘게 벌어졌다. 무너진 돌이 바깥으로 쏟아져 올라서기가 어려웠다.')],
    [7, [come('katzianer', 'infantry-1', 'infantry-2')], X('salm', '일흔 해를 살았소. 벽이 무너진 날 자리를 비우기에는 너무 늙었지.')],
    [10, [weaken(0.85, 'salm', 'katzianer')], S(null, '튕겨 나온 돌에 허벅지를 다친 잘름은 이듬해 봄 그 상처로 숨졌다. 해가 기울 무렵 마지막 돌격도 멎었다. 빈은 끝내 무너지지 않았다.')],
  ],
});

// 1532년 8월. 작은 성 쾨세그
export const koszeg = fight('쾨세그, 여덟 개의 깃발', 'habsburg', `
  f....f...cccc.
  ........cc..cc
  .f......c....c
  .......rc....c
  ..f....r.....c
  .......rc....c
  .f......c....c
  ........cc..cc
  f....f...cccc.
  ...f.......f..`, {
  names: { infantry: '쾨세그의 농부들', musket: '벽 위의 총병', archer: '벽 위의 활잡이' }, name: '쾨세그 수비대',
  me: [['suleiman', 1, 4], ['ibrahimP', 3, 4]],
  foe: [['jurisics', 11, 4, 7, 'guard'], ['infantry', 9, 3], ['infantry', 9, 4], ['infantry', 9, 5], ['infantry', 10, 2], ['infantry', 10, 6], ['musket', 9, 2, 0, 'guard'], ['musket', 9, 6, 0, 'guard'], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 5, 0, 'guard']],
  size: [8, 9], spots: [[3, 3], [3, 5], [4, 4], [2, 3], [2, 5], [4, 6], [4, 2]], choose: 'ilyasY nasuhM sinanM baliBey behramP hamonM husrevB skenderC ayasP kasimP',
  win: 'jurisics', bonus: 14,
  turns: [
    [1, [], M(null, '1532년 8월. 카를 5세와 맞붙으러 가던 대군이 국경의 작은 성 앞에서 멈추었다. 유리시치에게는 군사 칠백 명과 농부들이 있을 뿐, 큰 대포는 하나도 없었다.'), G('ibrahimP')('이런 성에 며칠을 쓸 줄은 몰랐습니다. 해자를 건너 유리시치만 꺾으면 문이 열립니다.')],
    [4, [come('infantry-1', 'infantry-2', 'infantry-3')], X('jurisics', '이 성은 황제의 것이오. 나는 열쇠를 맡은 사람일 뿐이니 내줄 수가 없소.')],
    [7, [startle('habsburg')], M(null, '열두 번째 돌격에서 깃발 여덟 개가 벽 위에 섰다. 그때 성안의 여자와 아이들이 한꺼번에 비명을 질렀다. 예니체리는 새 군대가 온 줄 알고 벽에서 뛰어내렸다.')],
    [10, [weaken(0.85, 'jurisics', 'infantry-1', 'infantry-2')], M(null, '유리시치는 이름뿐인 항복에 고개를 끄덕였다. 예니체리 몇 사람이 벽에 깃발을 세우고 내려왔고, 성은 유리시치가 그대로 지켰다.')],
  ],
});
