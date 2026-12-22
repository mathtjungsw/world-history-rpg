import { L, R, W, X, come, fight, startle, weaken } from './kit.js';

// 1815년 6월. 리니와 워털루

// 리니
export const ligny = fight('리니의 불타는 마을', 'prussia', `
  ff...........ff
  f......f......f
  ........r..c...
  ..f..cc.r......
  .....c..r...f..
  ......c..c.....
  ......c.rc.....
  ........r...c..
  ..f..cc.r..f...
  .....c.........
  f......f......f
  ff...........ff`, {
  me: [['napoleon', 2, 5]],
  foe: [['blucher', 12, 5, 5, 'hold'], ['zieten', 9, 5, 4, 'guard'], ['pirch', 11, 3, 3], ['thielmann', 11, 9, 3, 'hold'], ['gneisenau', 13, 6, 3, 'hold'], ['infantry', 6, 4, 0, 'guard'], ['infantry', 6, 6, 0, 'guard'], ['musket', 6, 3], ['musket', 6, 8], ['cannon', 10, 4, 0, 'guard'], ['cannon', 10, 7, 0, 'guard'], ['cavalry', 12, 2], ['infantry', 9, 7]],
  size: [7, 8], spots: [[4, 5], [4, 4], [4, 7], [3, 5], [3, 7], [2, 4], [2, 7]], choose: 'gerard grouchy vandamme drouot friant mouton soult gourgaud cambronne',
  win: 'zieten pirch blucher',
  turns: [
    [1, [], X(null, '1815년 6월 16일, 블뤼허가 리니 개울의 마을들에 군대를 늘어놓고 기다렸다. 같은 시각 네는 카트르브라에서 영국군과 맞서고 있었다.')],
    [3, [weaken(0.9, 'infantry-1', 'infantry-2', 'musket-1', 'musket-2'), come('infantry-3')], X('zieten', '집 하나를 내주면 다음 집에서 싸워라. 총알이 떨어지면 개머리판이 있다!')],
    [6, [come('thielmann')], X(null, '데를롱의 군단이 두 싸움터 사이를 오가다 어느 쪽에서도 싸우지 못했다.')],
    [8, [weaken(0.88, 'blucher', 'zieten')], L(null, '기병을 이끌고 돌격하던 늙은 블뤼허의 말이 총에 맞아 쓰러졌다. 두 군대의 말이 그 위를 지나갔지만 아무도 그를 알아보지 못했다.')],
  ],
});

// 우구몽
export const hougoumont = fight('우구몽 농장', 'britain', `
  f....f......f.
  ..............
  ffff..cccccc..
  ffff..c....c..
  .fff..c.......
  ..f......cc...
  ......c.......
  .fff..c....c..
  ffff..cccccc..
  ffff..........
  .f...f......f.`, {
  names: { infantry: '영국 근위 보병', musket: '나사우 총병' },
  me: [['napoleon', 0, 6]],
  foe: [['macdonell', 9, 5, 5, 'guard'], ['hill', 13, 5, 4, 'hold'], ['musket', 4, 4], ['musket', 4, 6], ['infantry', 6, 5, 1, 'guard'], ['infantry', 7, 4, 1, 'guard'], ['infantry', 7, 6, 1, 'guard'], ['musket', 6, 3, 0, 'guard'], ['musket', 6, 7, 0, 'guard'], ['cannon', 8, 4, 0, 'hold'], ['cannon', 8, 6, 0, 'hold'], ['cavalry', 12, 1], ['cavalry', 12, 9]],
  size: [6, 7], spots: [[1, 5], [1, 6], [0, 5], [0, 4], [1, 7], [0, 7]], choose: 'reille friant kellermann gerard gourgaud cambronne mouton larrey erlon',
  win: 'macdonell',
  turns: [
    [1, [], L('napoleon', '드디어 저 영국군을 손에 넣었다!'), L(null, '6월 18일 한낮, 제롬의 군사가 우구몽의 숲에서 나사우 병사들을 몰아냈다. 그러나 농장과 정원에는 영국 근위병이 버티고 있었다.')],
    [3, [weaken(0.9, 'infantry-1', 'musket-3', 'musket-4'), come('hill')], X('macdonell', '문을 닫아라! 어깨로 밀어라! 들어온 자는 하나도 내보내지 마라!')],
    [6, [come('infantry-2', 'infantry-3')], W(null, '적의 눈을 돌리려던 공격이 너무 서투르고 무모해서, 오후 내내 많은 군사를 삼켜 버렸다.')],
    [10, [come('macdonell', 'infantry-1', 'musket-3', 'musket-4', 'cannon-1', 'cannon-2')]],
  ],
});

// 라에생트
export const lahaye = fight('라에생트와 큰 기병', 'britain', `
  ff....f.....ccf
  f..........c...
  ...........c...
  ....f....f.....
  .......ccc..c..
  .......c.......
  .......ccc..c..
  ....f....f.....
  ...........c...
  f..........c...
  ff....f.....ccf`, {
  names: { infantry: '하노버 보병', cavalry: '스코틀랜드 회색말 기병' },
  me: [['napoleon', 1, 5], ['ney', 3, 5]],
  foe: [['baring', 8, 5, 4, 'hold'], ['wellington', 14, 5, 5, 'hold'], ['picton', 11, 4, 4, 'hold'], ['uxbridge', 12, 7, 3], ['ponsonby', 11, 2, 3], ['cavalry', 10, 1], ['cavalry', 10, 9], ['musket', 7, 5, 1, 'guard'], ['infantry', 8, 3], ['infantry', 8, 7], ['cannon', 12, 3, 0, 'guard'], ['cannon', 12, 6, 0, 'guard']],
  size: [7, 8], spots: [[3, 4], [3, 6], [2, 5], [4, 5], [2, 3], [2, 7]], choose: 'erlon kellermann drouot friant gourgaud mouton cambronne reille larrey',
  win: 'baring picton uxbridge',
  turns: [
    [1, [], L(null, '데를롱의 군단이 언덕을 올랐지만, 앞에서는 보병이, 옆에서는 큰 말을 탄 영국 기병이 덮쳐 포로 이천과 독수리 깃발 둘을 잃었다.')],
    [3, [come('picton'), weaken(0.92, 'musket-1')], X('baring', '탄약을 보내 달라고 세 번이나 말했다! 한 사람에게 네 발밖에 남지 않았다!')],
    [5, [weaken(0.88, 'cavalry-1', 'cavalry-2', 'uxbridge')], L(null, '네가 이끄는 흉갑기병이 네모 진 사이로 몇 번이나 달려들었다. 네모 진은 열 걸음 앞까지 기다렸다가 쏘았다.')],
    [7, [], X('ney', '근위대를 달라! 저들은 이제 한 줄밖에 남지 않았다!')],
  ],
});

// 플랑스누아. 숲에서 나온 프로이센군
export const plancenoit = fight('플랑스누아의 검은 군복', 'prussia', `
  ff......f.....f
  f..........f...
  .....cc.....f..
  ....c..........
  ....c....f.....
  .....cc........
  .....cc........
  ....c....f.....
  ....c..........
  .....cc.....f..
  f..........f...
  ff......f.....f`, {
  me: [['napoleon', 2, 5], ['mouton', 5, 4]],
  foe: [['bulow', 12, 5, 5], ['zieten', 10, 0, 4], ['pirch', 13, 9, 4], ['blucher', 14, 6, 5, 'hold'], ['infantry', 8, 4], ['infantry', 8, 7], ['infantry', 9, 9], ['musket', 8, 2], ['musket', 9, 6], ['cannon', 11, 4], ['cannon', 11, 7], ['cavalry', 10, 10], ['gneisenau', 14, 4, 3, 'hold']],
  size: [7, 8], spots: [[5, 7], [4, 5], [4, 6], [6, 4], [6, 7], [3, 5]], choose: 'friant drouot cambronne gourgaud gerard larrey kellermann bertrand reille',
  win: { hold: 9 },
  turns: [
    [1, [], W(null, '오후 네 시, 나폴레옹은 네에게 앞을 맡기고 프로이센군을 막으러 갔다. 플랑스누아 마을을 잃으면 돌아갈 길이 끊긴다.')],
    [3, [come('blucher')], X('blucher', '웰링턴에게 약속했다. 너희는 내가 약속을 어기게 하지 않겠지, 얘들아!')],
    [5, [weaken(0.92, 'bulow', 'infantry-1')], X('mouton', '그루시의 대포 소리라고? 아닙니다. 저 검은 군복은 프로이센군입니다.')],
    [7, [], W(null, '젊은 근위대와 늙은 근위대 두 대대가 마을을 되찾았다. 뷜로가 한때 물러났다.')],
  ],
});

// 근위대의 마지막 언덕
export const guard = fight('근위대의 마지막 언덕', 'britain', `
  ff....f.....ccf
  f..........c...
  ...f.......c...
  ............c..
  .....f.........
  .......c.......
  .......c.......
  .....f.........
  ............c..
  ...f.......c...
  f..........c...
  ff....f.....ccf`, {
  names: { infantry: '영국 근위 보병', musket: '52연대 총병' },
  me: [['napoleon', 2, 5], ['ney', 4, 5], ['cambronne', 4, 6]],
  foe: [['wellington', 14, 5, 6, 'hold'], ['maitland', 11, 5, 4, 'hold'], ['colborne', 10, 8, 4], ['hill', 11, 3, 4, 'hold'], ['uxbridge', 13, 7, 4, 'hold'], ['infantry', 9, 4], ['infantry', 9, 7], ['musket', 10, 2], ['musket', 10, 9], ['cannon', 12, 4, 0, 'guard'], ['cannon', 12, 7, 0, 'guard'], ['zieten', 13, 0, 4, 'hold'], ['cavalry', 13, 10, 0, 'hold']],
  size: [7, 8], spots: [[4, 4], [4, 7], [3, 5], [3, 6], [3, 4]], choose: 'friant drouot kellermann reille gourgaud larrey erlon bertrand mouton',
  win: 'maitland colborne hill',
  turns: [
    [1, [], L(null, '저녁 일곱 시 가까이, 나폴레옹은 온종일 아껴 둔 근위대를 두 줄로 세워 네에게 맡겼다. 예비로 남은 것은 늙은 근위대 네 대대뿐이었다.')],
    [3, [come('hill')], X('ney', '근위대, 나를 따르라! 프랑스의 원수가 어떻게 죽는지 보여 주마!')],
    [5, [weaken(0.92, 'maitland', 'infantry-1', 'infantry-2')], W(null, '52연대가 옆으로 돌아 근위대의 옆구리에 총을 퍼부었다. 근위대를 무너뜨린 공은 마땅히 콜본에게도 돌아가야 한다.')],
    [7, [come('zieten', 'uxbridge', 'cavalry-1')], L(null, '나폴레옹은 망원경으로 언덕을 지켜보다가 갑자기 죽은 사람처럼 창백해졌다.'), X('cambronne', '근위대는 여기 서 있다. 네모 진을 풀지 마라.')],
  ],
});
