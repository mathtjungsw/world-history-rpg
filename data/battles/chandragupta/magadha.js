import { D, G, H, M, Q, X, come, fight, startle, weaken } from './kit.js';

import { commentary } from '../../stories/lines.js';

const rearSource = ['마하밤사 주석 · 변경의 수비대', 'https://kathakhyana.wordpress.com/2012/07/19/the-legend-of-chanakya-and-chandragupta-buddhist-version/'];

// 기원전 320년대 무렵. 순서가 다른 전승을 엮은 네 국면이다. 『마하밤사』 주석과 헤마찬드라의 전설, 『무드라락샤사』의 회상을 따랐다.

// 일곱 어머니 여신이 지키는 성. 물러나는 척했다가 돌아온다
export const sevenMothers = fight('일곱 어머니의 성', 'nanda', `
  mmff.....ffmm
  mf.........fm
  ....ccccc....
  ....ccccc....
  ....ccccc....
  ....ccccc....
  .............
  ..f.......f..
  f...........f
  ff....f....ff`, {
  build: 'indic',
  me: [['chandragupta', 5, 8], ['chanakya', 6, 9], ['parvataka', 7, 8]],
  foe: [['townLord', 6, 3, 3, 'hold'], ['govishanaka', 7, 5, 2, 'guard'], ['spear', 5, 5, 1, 'guard'], ['infantry', 4, 4, 1, 'guard'], ['infantry', 8, 4, 1, 'guard'], ['archer', 6, 5, 0, 'hold'], ['archer', 5, 3, 0, 'hold'], ['cavalry', 10, 3], ['cavalry', 2, 3]],
  size: [5, 7], spots: [[4, 7], [8, 7], [4, 8], [8, 8]], choose: 'simhabala hunterC purushadatta vairodhaka jivasiddhi dingarata malayaketu balagupta',
  win: 'townLord',
  turns: [
    [1, [], H(null, '어느 도시는 아무리 에워싸도 무너지지 않았다. 떠돌이 수도승으로 꾸미고 들어간 차나키야는 일곱 어머니 여신의 상을 보았다.'), H('chanakya', '저 여신들이 여기 서 계시는 한, 어떻게 포위가 풀리겠소?'), G('시민들이 여신상을 치우고 포위가 풀렸다고 기뻐하고 있다. 지금 되돌아가 들이쳐라.')],
    [2, [startle('nanda')], H(null, '물러나는 척하던 군대는 밀물처럼 되돌아왔고, 마음 놓고 있던 도시로 쏟아져 들어갔다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('parvataka', '저 수도승이 우리 편이라 다행이오. 우리 산에도 여신상이 있는데, 하나도 건드리지 마시오.')],
    [8, [weaken(0.88, 'townLord', 'govishanaka')], X('townLord', '여신을 치운 것은 우리 손이었다. 누구를 원망하겠느냐…….')],
  ],
});

// 얻은 고을마다 군사를 남겨 뒤를 지킨다
export const guardedRear = fight('등 뒤에 남겨 둔 군대', 'nanda', `
  ff....f.....ff
  f.............
  ...f......f...
  ..............
  .cc...........
  .cc.....f.....
  ..............
  ...f.......f..
  f.............
  ff...f......ff`, {
  build: 'indic',
  me: [['chandragupta', 4, 4], ['parvataka', 4, 6]],
  foe: [['pandugati', 11, 4, 3, 'guard'], ['bhutapala', 11, 6, 3, 'guard'], ['govishanaka', 9, 3, 1], ['chariot', 9, 1], ['chariot', 9, 8], ['infantry', 9, 5], ['spear', 10, 2], ['archer', 11, 3, 0, 'guard'], ['cavalry', 12, 8]],
  size: [6, 8], spots: [[3, 3], [3, 5], [5, 5], [3, 7], [5, 3], [2, 6]], choose: 'chanakya simhabala bhadrabhata purushadatta hunterC vairodhaka jivasiddhi dingarata malayaketu rohitaksha balagupta',
  win: 'pandugati bhutapala',
  moments: { 2: {
    title: '고을마다 남긴 수비대',
    source: rearSource,
    detail: '적 창병이 혼란에 빠져 한 차례 쉬어요. 틈을 타서 두 왕자를 제압하세요.',
  } },
  turns: [
    [1, [], M(null, '불교 전승도 두 번째 진격을 전한다. 이번에는 변방의 고을을 하나씩 차지하며 마가다로 들어갔다.'), X('pandugati', '지난번에 도망친 그 염소 떼냐? 이번에도 뒤에서 마을 사람들이 일어날 것이다!'), G('이번에는 등 뒤가 든든하다. 적의 전차를 창병으로 막고, 두 왕자를 물리쳐라.')],
    [2, [{ type: 'confuse', units: ['spear-1'] }],
      commentary(rearSource[0], null, '마하밤사 주석에 따르면 찬드라굽타는 처음에 뒤를 비운 채 나아갔다가 포위됐다. 이번에는 얻은 고을마다 수비대를 남겼다.'),
      X('parvataka', '뒤를 치러 나갔던 적 창병들이 발을 멈췄소. 빈 마을만 있을 줄 알았나 봅니다.'),
      X('chandragupta', '우리에게 아직 남은 길이 있다는 걸 저들도 알았군요.')],
    [3, [], X('parvataka', '뒤를 돌아보시오. 떡을 가장자리부터 먹으라던 그 할머니에게 땅이라도 한 뙈기 드려야겠소.')],
    [5, [come('pandugati', 'bhutapala')], X('bhutapala', '왜 아무도 일어나지 않지? 이 고을은 우리 고을이 아니냐!')],
    [8, [weaken(0.88, 'pandugati', 'bhutapala')], X('chandragupta', '마을은 왕자의 것이 아니오. 세금만 걷어 가고 가뭄에는 오지 않던 사람을, 누가 기억하겠소.')],
  ],
});

// 난다의 대장 바다살라와의 큰 싸움
export const bhaddasalaHost = fight('대장 바다살라', 'nanda', `
  ff.....f.....ff
  f.............f
  ...............
  .....f...f.....
  ...............
  ...............
  .....f...f.....
  ...............
  f.............f
  ff.....f.....ff`, {
  me: [['chandragupta', 2, 4], ['parvataka', 2, 6]],
  foe: [['bhaddasala', 12, 4, 3, 'hold'], ['nandaMahout', 11, 6, 2], ['vakranasa', 13, 5, 1, 'hold'], ['elephant', 10, 3], ['elephant', 10, 7], ['chariot', 11, 1], ['chariot', 11, 8], ['infantry', 9, 4], ['infantry', 9, 5], ['archer', 12, 2, 0, 'guard']],
  size: [6, 8], spots: [[3, 3], [3, 5], [1, 3], [3, 7], [1, 5], [1, 7]], choose: 'chanakya hunterC simhabala bhadrabhata purushadatta rajasena jivasiddhi vairodhaka dingarata malayaketu rohitaksha vijayavarman balagupta',
  win: 'bhaddasala',
  turns: [
    [1, [], Q(null, '밀린다왕문경에는 난다 집안을 섬긴 바다살라와 찬다굿타라는 왕이 싸웠다는 짧은 이야기가 있다.'), X('bhaddasala', '왕이 미움받는 것은 나도 안다. 그래도 나는 왕의 밥을 먹은 사람이다.'), G('적의 코끼리가 많다. 궁병을 앞세워 멀리서 줄이고, 전차는 창병 앞으로 끌어들여라.')],
    [3, [come('chariot-1', 'chariot-2')], Q(null, '밀린다왕문경은 선과 악의 힘을 논하는 대목에서 이 전쟁을 예로 들며, 코끼리만 만 마리가 쓰러질 만큼 끔찍한 광경을 그렸다.')],
    [6, [come('bhaddasala', 'archer-1')], X('chandragupta', '바다살라! 그 충성을 받을 만한 왕이었다면, 나는 여기 오지 않았소!')],
    [9, [weaken(0.88, 'bhaddasala', 'nandaMahout')], X('bhaddasala', '…알고 있다. 그래서 더 괴로운 것이다.')],
  ],
});

// 꽃의 도시 쿠수마푸라, 곧 파탈리푸트라. 나무 성벽과 궁병, 문마다 세운 코끼리
export const flowerCity = fight('꽃의 도시를 에워싸다', 'nanda', `
  .....ccccccccc
  .....ccccccccc
  ..f..ccccccccc
  .....ccccccccc
  ......cccccccc
  .....ccccccccc
  ..f..ccccccccc
  .....ccccccccc
  f....ccccccccc
  ff...ccccccccc`, {
  build: 'indic',
  me: [['chandragupta', 2, 4], ['chanakya', 1, 5], ['parvataka', 2, 6]],
  foe: [['dhanananda', 11, 4, 3, 'hold'], ['rakshasa', 7, 4, 3, 'guard'], ['wallArcher', 6, 6, 2, 'guard'], ['vakranasa', 12, 5, 1, 'hold'], ['elephant', 5, 4, 1, 'guard'], ['archer', 6, 2, 0, 'hold'], ['archer', 6, 7, 0, 'hold'], ['spear', 8, 5, 0, 'guard'], ['cavalry', 7, 1, 0, 'guard'], ['infantry', 9, 4, 0, 'guard']],
  size: [6, 8], spots: [[3, 3], [3, 5], [3, 7], [1, 3], [3, 1]], choose: 'hunterC simhabala bhadrabhata rajasena vairodhaka jivasiddhi purushadatta dingarata vijayavarman malayaketu balagupta rohitaksha',
  win: 'dhanananda',
  turns: [
    [1, [], D('rakshasa', '내가 숨 쉬는 동안 누가 이 도시를 친단 말이냐! 성벽에 궁병을 세워라! 문마다 코끼리를 세워라!'), H(null, '셀 수 없이 많은 군대가 파탈리푸트라를 사방에서 에워쌌다고 자이나교 전승은 말한다.'), G('문은 좁고 성벽 위에는 활이 있다. 우리 궁병으로 먼저 문 앞의 코끼리를 쓰러뜨려라.')],
    [4, [], X('dhanananda', '금을 풀어라! 땅속의 금을…… 아니, 아니다. 조금만 풀어라.')],
    [6, [come('rakshasa', 'spear-1', 'infantry-1')], D('rakshasa', '난다께서 말씀하셨다. 라크샤사여, 저 먹구름 같은 코끼리 떼를 흩어라! 저 물결 같은 기병을 막아라!')],
    [9, [weaken(0.88, 'dhanananda', 'rakshasa')], H(null, '난다가 쌓은 착한 일의 곳간이 바닥나자, 금도 군사도 꾀도 용기도 함께 바닥났다.')],
  ],
});
