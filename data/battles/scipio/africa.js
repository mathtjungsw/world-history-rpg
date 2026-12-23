import { A, AFRICA, G, L, NUMID, P, SICILY, X, come, fight, startle, weaken } from './kit.js';

// 기원전 205년부터 203년까지. 시칠리아에서 아프리카로. 리비우스 28권부터 30권까지, 폴리비오스 14권, 아피아노스를 따른다.

// 기원전 205년. 라일리우스의 아프리카 정찰.
export const hippoRaid = fight('밤에 닿은 히포의 바닷가', 'carthage', `
  sss.....f....
  ssss......ccc
  sss..f...cc.c
  ssss.....c..c
  sss.........c
  ssss.....c..c
  sss..f...cc.c
  ssss......ccc
  sss.....f....`, {
  me: [['laelius', 4, 4], ['digitius', 4, 5]],
  foe: [['hippoCaptain', 9, 4, 5, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['cavalry', 8, 2], ['archer', 9, 3, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['spear', 10, 4, 0, 'hold']],
  names: { infantry: '놀란 시민군', cavalry: '바닷가 순찰 기병' },
  size: [5, 6], spots: [[4, 3], [3, 4], [5, 4], [4, 6]], choose: SICILY,
  win: 'hippoCaptain', bonus: 9,
  turns: [
    [1, [], L(29)(null, '스키피오는 배를 고치자마자 라일리우스를 아프리카로 먼저 보냈다. 함대는 밤에 히포에 닿았고, 날이 밝자 군사와 뱃사람이 함께 들판으로 나갔다.'),
      G('laelius')('카르타고 사람들은 스키피오가 온 줄 알고 있어. 오늘은 그렇게 믿게 두자.')],
    [5, [startle('carthage'), come('spear-1')], X('hippoCaptain', '스키피오다! 스키피오가 왔다! ……아니라고? 그럼 저 배들은 다 뭐냐!')],
  ],
});

// 로크리의 밤. 성채 안의 일꾼들이 사다리를 내려 주었다.
export const locriLadder = fight('성채에서 내려온 사다리', 'carthage', `
  ..f...cccccc..
  ......c....c..
  .f....c....c.f
  ...........c..
  ......c....c..
  ...........c..
  .f....c....c..
  ......cccccc..
  ...f......f...`, {
  me: [['sergiusM', 4, 4], ['matienus', 4, 3]],
  foe: [['hamilcarLocri', 10, 4, 5, 'hold'], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 8, 2], ['infantry', 8, 6], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 5, 0, 'hold']],
  names: { spear: '잠에서 깬 보초', infantry: '성채 수비대' },
  theme: 'night',
  size: [5, 6], spots: [[4, 5], [3, 4], [3, 3], [3, 5]], choose: 'laelius trebellius digitius catoQ archagathos scipioLucius',
  win: 'hamilcarLocri',
  turns: [
    [1, [], L(29)(null, '레기움에 잡혀 온 로크리 사람 가운데 성채에서 일하던 일꾼들이 있었다. 그들은 몸값을 치르고 돌아가, 한밤에 신호를 보내고 사다리를 내려 주었다.'),
      G('sergiusM')('보초들이 자고 있습니다. 소리를 내지 말고, 올라간 사람은 뒷사람의 손을 잡아 주시오.')],
    [3, [come('archer-1', 'archer-2')], L(29)(null, '모두가 외치기 시작했다. “성채 안에 적이 있다!” 로마군은 수가 훨씬 적었으나, 밖에서 들려온 함성이 어둠 속에서 적을 겁먹게 했다.')],
    [6, [startle('carthage')], L(29)(null, '카르타고 사람들은 성채를 버리고 가까운 또 다른 성채로 옮겨 갔다. 도시 하나를 사이에 두고 두 성채가 날마다 싸웠다.')],
  ],
});

// 로크리에서 다시 만난 한니발.
export const locriHannibal = fight('로크리 성문의 한니발', 'carthage', `
  f....f..cccc.
  ........c...c
  ..f.....c...c
  ............c
  .f......c...c
  ............c
  ..f.....c...c
  ........cccc.
  f...f......ss
  ......sssssss`, {
  me: [['scipio', 10, 4], ['sergiusM', 9, 5]],
  foe: [['hannibal', 2, 4, 6, 'hold'], ['maharbal', 4, 2, 4], ['infantry', 5, 4], ['infantry', 5, 5], ['spear', 4, 6], ['horsearcher', 5, 2], ['horsearcher', 5, 7], ['cavalry', 1, 3, 0, 'hold']],
  size: [5, 6], spots: [[10, 3], [9, 3], [10, 5], [10, 6]], choose: 'matienus laelius trebellius digitius catoQ archagathos',
  win: { hold: 9 },
  turns: [
    [1, [], L(29)(null, '한니발이 온다는 소식에 스키피오는 물살이 바뀌자마자 메사나에서 배를 띄워, 해가 지기 전에 군사를 모두 도시 안에 숨겼다.'),
      G('scipio')('한니발은 내가 여기 있는 줄 모른다. 그가 사다리를 세울 때 성문을 연다.')],
    [3, [startle('carthage')], L(29)(null, '한니발이 성벽으로 다가올 때 갑자기 성문이 열리고 로마군이 뛰쳐나왔다. 이백 명쯤이 쓰러졌다.')],
    [6, [come('cavalry-1')], L(29)(null, '집정관이 와 있음을 안 한니발은 남은 군사를 거두어, 밤에 진영을 떠났다.')],
  ],
});

// 마시니사의 이야기. 기원전 206년에서 204년 사이의 누미디아.
export const thapsusRoad = fight('돌아온 왕자', 'numidia', `
  .f......f....
  ....f......cc
  ..........c.c
  .f..........c
  ............c
  ......f...c.c
  ...........cc
  ..f....f.....
  .......f....f`, {
  me: [['masinissa', 2, 4], ['massiva', 2, 3]],
  foe: [['lacumaces', 10, 4, 4, 'hold'], ['horsearcher', 7, 3], ['horsearcher', 7, 5], ['cavalry', 6, 2], ['cavalry', 6, 6], ['infantry', 10, 2, 0, 'hold'], ['infantry', 10, 6, 0, 'hold']],
  us: '마시니사', name: '라쿠마제스', names: { horsearcher: '소년 왕의 기병', cavalry: '소년 왕의 기병' },
  size: [3, 4], spots: [[2, 5], [1, 4], [1, 3]], choose: NUMID,
  win: 'lacumaces', bonus: 9,
  turns: [
    [1, [], L(29)(null, '에스파냐에 있는 동안 아버지 갈라 왕이 죽고, 왕위는 삼촌을 거쳐 사촌에게 갔다. 그 사촌도 전사하자 마시니사는 아프리카로 건너왔다. 국경에서 그를 맞은 사람은 오백 명이었다.'),
      G('masinissa')('오백이면 많다. 소년 왕이 시팍스에게 가는 길이라지? 탑수스에서 만나자.')],
    [3, [come('infantry-1')]],
    [5, [startle('numidia')], L(29)(null, '작은 승리였지만 소문은 빨랐다. 갈라 왕을 섬기던 늙은 군사들이 들과 마을에서 모여들었다.')],
  ],
});

export const mezetulusField = fight('갈라의 노병들', 'numidia', `
  ....f.....f...
  .f............
  .......f....f.
  ..............
  ..............
  ...f......f...
  ..............
  ..............
  .f.....f....f.
  ...f......f...`, {
  me: [['masinissa', 2, 4], ['galaVeteran', 2, 5]],
  foe: [['mezetulus', 13, 4, 5, 'hold'], ['lacumaces', 13, 8, 3, 'hold'], ['cavalry', 6, 1], ['cavalry', 6, 8], ['horsearcher', 7, 4], ['infantry', 12, 5, 0, 'hold'], ['infantry', 12, 2, 0, 'hold'], ['horsearcher', 13, 6, 0, 'hold']],
  us: '마시니사', name: '메제툴루스',
  size: [3, 4], spots: [[2, 3], [2, 6], [1, 4]], choose: NUMID,
  win: 'mezetulus',
  turns: [
    [1, [], L(29)(null, '메제툴루스에게는 보병 만 오천과 기병 만이 있었다. 마시니사의 군대는 그보다 훨씬 적었다.'),
      G('galaVeteran')('왕자님, 저희는 갈라 폐하와 함께 늙은 사람들입니다. 수를 세는 법은 진작 잊었습니다.')],
    [3, [come('infantry-1')]],
    [5, [come('horsearcher-2', 'infantry-2')]],
    [7, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'infantry-1')], L(29)(null, '늙은 군사들의 용기와, 로마와 카르타고의 전쟁에서 갈고닦은 장군의 솜씨가 이겼다. 마시니사는 아버지의 나라를 되찾았고, 달아난 두 사람에게 돌아오라고 사람을 보냈다.')],
  ],
});

export const balbusValley = fight('발부스산의 좁은 골짜기', 'numidia', `
  mmmmmmmmmmmmm
  mm..mmmm..mmm
  m.........mmm
  ...f.........
  .............
  m....f.....mm
  mm........mmm
  mmmm...mmmmmm
  mmmmm.mmmmmmm`, {
  me: [['masinissa', 6, 4], ['balbusHerder', 6, 5]],
  foe: [['bocchar', 1, 4, 5, 'hold'], ['cavalry', 3, 2], ['cavalry', 2, 5], ['horsearcher', 3, 4], ['infantry', 10, 3], ['infantry', 10, 4], ['cavalry', 12, 3, 0, 'hold'], ['horsearcher', 12, 4, 0, 'hold']],
  us: '마시니사', name: '보카르',
  size: [3, 4], spots: [[7, 4], [5, 5], [6, 3]], choose: NUMID,
  win: { hold: 8 },
  turns: [
    [1, [], L(29)(null, '시팍스에게 진 마시니사는 발부스산으로 들어가 소를 치며 살아남은 사람들과 지냈다. 시팍스의 장군 보카르가 산을 덮치고, 골짜기의 두 어귀를 모두 막았다.'),
      G('balbusHerder')('남쪽 비탈에 염소가 다니는 길이 있습니다. 사람들이 빠져나갈 때까지만 두 어귀를 막아 주십시오.')],
    [3, [come('cavalry-3', 'horsearcher-2')]],
    [6, [], L(29)(null, '많은 사람이 쓰러졌다. 마시니사는 쉰 명도 안 되는 기병과 함께, 뒤쫓는 이들이 모르는 가파른 길로 골짜기를 벗어났다.')],
  ],
});

export const clupeaRiver = fight('넷이 남은 강가', 'numidia', `
  ..........rr.
  .f.......rrr.
  .........rr..
  .....f..rrr..
  ........rrr..
  .........rrr.
  ..f......rrr.
  ..........rr.
  .....f...rrr.`, {
  me: [['masinissa', 6, 4], ['massiva', 6, 3]],
  foe: [['bocchar', 0, 4, 5], ['cavalry', 1, 2], ['cavalry', 1, 6], ['horsearcher', 0, 3], ['horsearcher', 0, 5], ['cavalry', 6, 1], ['cavalry', 6, 7]],
  us: '마시니사', name: '보카르',
  size: [3, 4], spots: [[5, 4], [6, 5]], choose: NUMID,
  win: { hold: 7 },
  turns: [
    [1, [], L(29)(null, '클루페아 가까운 들판에서 보카르가 따라붙었다. 곁에는 네 사람만 남았고, 마시니사 자신도 다쳤다.'),
      G('masinissa')('앞에는 창이 있고 뒤에는 물이 있다. 물이 덜 무섭다. 강가까지 싸우며 물러난다!')],
    [4, [], L(29)(null, '넓은 강이 나타나자 그들은 망설이지 않고 뛰어들었다. 둘은 적이 보는 앞에서 소용돌이에 잠겼고, 마시니사도 죽은 것으로 알려졌다.')],
  ],
});

export const threeSquadrons = fight('세 갈래로 흩어져라', 'numidia', `
  mm...f......mm
  m............m
  ....mmmm......
  ...mm..mm....f
  ...m..........
  ........m.....
  ...mm..mm.....
  f....mm.......
  m......f.....m
  mm..........mm`, {
  me: [['masinissa', 6, 4], ['galaVeteran', 5, 4]],
  foe: [['syphax', 11, 4, 6, 'hold'], ['vermina', 1, 5, 5], ['cavalry', 10, 3], ['cavalry', 10, 5], ['infantry', 12, 6, 0, 'hold'], ['infantry', 12, 2, 0, 'hold'], ['horsearcher', 2, 3], ['horsearcher', 2, 7]],
  us: '마시니사', name: '시팍스',
  size: [3, 4], spots: [[6, 5], [5, 5], [6, 3]], choose: NUMID,
  win: { hold: 8 },
  turns: [
    [1, [], L(29)(null, '동굴에서 상처를 고친 마시니사가 다시 나타나자 며칠 만에 만 명이 모였다. 이번에는 시팍스가 몸소 앞에서 왔고, 아들 베르미나는 밤길로 돌아 뒤로 왔다.'),
      G('masinissa')('뚫을 틈이 보일 때까지 버틴다. 그다음에는 셋으로 나뉘어, 저 길 끝에서 다시 만난다.')],
    [3, [come('infantry-1')]],
    [4, [], L(29)(null, '한 무리는 겁에 질려 항복했고, 한 무리는 끝까지 맞서다 쓰러졌다. 마시니사는 적의 창 사이를 뚫고 나갔다.')],
    [5, [come('infantry-2')]],
    [6, [], L(29)(null, '베르미나가 발자국을 밟을 듯이 뒤쫓았으나 길을 자꾸 바꾸어 따돌렸다. 바닷가 작은 시르티스에 닿았을 때 남은 기병은 예순 명이었다.')],
  ],
});

// 기원전 204년. 아름다운 곶에 내린 이튿날.
export const fairCape = fight('아름다운 곶의 젊은 한노', 'carthage', `
  ssss....f....
  sssss......f.
  ssss....m....
  sss....mm....
  ssss....m....
  sss..........
  ssss..f......
  sssss.....f..
  ssss.......f.`, {
  me: [['scipio', 5, 4], ['laelius', 5, 3]],
  foe: [['hannoYoung', 11, 4, 5, 'hold'], ['cavalry', 9, 2], ['cavalry', 9, 5], ['cavalry', 9, 7], ['horsearcher', 10, 3], ['horsearcher', 10, 6], ['cavalry', 12, 5, 0, 'hold']],
  names: { cavalry: '정찰 기병' },
  size: [5, 6], spots: [[5, 5], [4, 4], [6, 4], [4, 5]], choose: 'catoQ baebius thermusQ digitius trebellius sergiusM matienus archagathos',
  win: 'hannoYoung', bonus: 9,
  turns: [
    [1, [], L(29)(null, '안내인이 저 앞의 땅 이름이 아름다운 곶이라고 하자 스키피오는 말했다. “좋은 이름이다. 배를 거기에 대라.” 이튿날 카르타고가 보낸 기병 오백이 정찰대와 마주쳤다.'),
      G('laelius')('아프리카에서 처음 만나는 기병이네. 이쪽 말들도 빠르다고 들었어.')],
    [4, [come('cavalry-4'), weaken(0.88, 'hannoYoung')], L(29)(null, '몇은 싸우다가, 더 많은 이가 달아나다가 쓰러졌다. 그 가운데 이름난 젊은이 한노가 있었다.')],
  ],
});

// 로카. 명령을 어긴 군사들.
export const locha = fight('로카의 멈추지 않은 사다리', 'carthage', `
  f.....mmmmmm
  .....mccccc.
  ..f..mc...c.
  .....mc...c.
  .......c..c.
  .....mc...c.
  .f...mc...c.
  .....mccccc.
  f.....mmmmmm`, {
  me: [['scipio', 1, 4], ['trebellius', 2, 3]],
  foe: [['lochaCaptain', 8, 4, 5, 'hold'], ['infantry', 5, 4], ['spear', 6, 4, 0, 'hold'], ['archer', 6, 3, 0, 'guard'], ['archer', 6, 5, 0, 'guard'], ['infantry', 4, 2], ['infantry', 4, 6], ['spear', 8, 2, 0, 'hold']],
  theme: 'sand',
  size: [5, 6], spots: [[2, 5], [1, 3], [1, 5], [2, 4]], choose: 'laelius masinissa catoQ baebius thermusQ digitius sergiusM matienus archagathos',
  win: 'lochaCaptain',
  turns: [
    [1, [], A(null, '스키피오는 로카라는 큰 도시를 에워싸다 큰 어려움을 겪었다. 사다리를 세우는 순간, 성안에서 떠나게 해 준다면 도시를 비우겠다는 말이 나왔다.'),
      G('trebellius')('물러나라는 나팔이라고요? 하지만 벌써 위에 올라간 녀석들이 말을 안 듣습니다!')],
    [5, [weaken(0.86, 'archer-1', 'archer-2', 'spear-1')], A(null, '화가 난 군사들은 물러나라는 나팔을 듣지 않고 성벽을 넘어, 싸우지 않는 사람들까지 해쳤다. 스키피오는 살아남은 사람들을 풀어 주고 군사들의 전리품을 빼앗았으며, 명령을 어긴 장교들을 벌했다.')],
  ],
});

// 살라이카(리비우스는 살레라라고 적었다). 마시니사가 끌어낸 기병 사천.
export const salaeca = fight('도시에서 여름을 나는 기병', 'carthage', `
  .mm......f....
  mmm......ccc..
  .mm.....c...c.
  ...........c.c
  ..f..........c
  ...........c.c
  .mm.....c...c.
  mmm......ccc..
  .mm..f.......f`, {
  me: [['scipio', 1, 4], ['masinissa', 4, 4]],
  foe: [['hannoSalaeca', 12, 4, 6, 'hold'], ['horsearcher', 8, 2], ['horsearcher', 8, 6], ['cavalry', 11, 4, 0, 'hold'], ['cavalry', 10, 3, 0, 'hold'], ['cavalry', 10, 5, 0, 'hold'], ['horsearcher', 11, 2, 0, 'hold'], ['horsearcher', 11, 6, 0, 'hold']],
  theme: 'sand',
  size: [5, 7], spots: [[0, 3], [0, 5], [3, 3], [3, 5], [2, 4]], choose: 'laelius catoQ baebius thermusQ digitius trebellius archagathos philus dacamas',
  win: 'hannoSalaeca',
  turns: [
    [1, [], L(29)('scipio', '뭐라고? 이 여름에 기병이 집 안에서 지낸다고? 그런 대장이 이끄는 기병이라면 더 많아도 좋다.'),
      G('masinissa')('제가 성문 앞까지 가서 놀리다가 천천히 물러나겠습니다. 언덕 뒤에서 기다려 주십시오.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3', 'horsearcher-3', 'horsearcher-4')], L(29)(null, '한노는 잠과 술에 취한 이들을 억지로 말에 태우랴, 멋대로 달려 나가는 이들을 말리랴 정신이 없었다.')],
    [5, [come('hannoSalaeca'), startle('carthage')], L(29)(null, '마시니사는 허둥지둥 달아나지 않고 천천히 물러나, 적을 언덕까지 데려왔다. 숨었던 로마 기병이 쉬고 있던 말을 몰아 둘러쌌다.')],
  ],
});

// 아가토클레스의 탑. 아피아노스가 전하는 매복.
export const agathoclesTower = fight('아가토클레스의 탑', 'carthage', `
  ff....f....ff
  f...........f
  .....mm......
  ....mccm.....
  ....mccm.....
  .....mm......
  f...........f
  ..f......f...
  ff..........f`, {
  me: [['laelius', 1, 2], ['thermusQ', 1, 6]],
  foe: [['magoHorse', 9, 4, 5], ['cavalry', 8, 2], ['cavalry', 8, 6], ['horsearcher', 10, 3], ['horsearcher', 10, 5], ['cavalry', 7, 1], ['cavalry', 7, 7], ['infantry', 11, 4, 0, 'hold']],
  names: { cavalry: '카르타고의 고른 기병' },
  theme: 'sand',
  size: [5, 7], spots: [[1, 3], [1, 5], [2, 1], [2, 7], [0, 4]], choose: 'masinissa scipio catoQ baebius digitius trebellius archagathos dacamas philus',
  win: 'rout', bonus: 11,
  turns: [
    [1, [], A(null, '밤에 몰래 찾아온 마시니사가 일러 주었다. 우티카에서 서른 마장쯤 떨어진, 시라쿠사의 아가토클레스가 세운 탑 옆에 군사를 숨겨 두라고. 그는 아직 하스드루발의 편인 척하고 있었다.'),
      G('thermusQ')('몇 명만 먼저 모습을 보입니다. 적은 줄 알고 달려들면, 그때 모두 일어섭니다.')],
    [4, [startle('carthage'), come('infantry-1')], A(null, '숨었던 군사가 모두 나타나 에워쌌고, 뒤따라오던 마시니사가 로마군과 함께 사방에서 쳤다. 그는 사로잡은 한노를 하스드루발에게 잡혀 있던 어머니와 바꾸었다.')],
  ],
});

// 앞뒤로 에워싸여 등을 맞댄 싸움.
export const backToBack = fight('등을 맞댄 두 줄', 'carthage', `
  .f....mm....f.
  ......mm......
  ..............
  .f..........f.
  ..............
  ..............
  .f..........f.
  ..............
  ......mm......
  .f....mm....f.`, {
  me: [['scipio', 6, 4], ['masinissa', 7, 5]],
  foe: [['hasdrubalGisgo', 13, 5, 5, 'hold'], ['magoHorse', 1, 4, 5], ['cavalry', 1, 2], ['cavalry', 1, 7], ['horsearcher', 2, 5], ['infantry', 11, 4], ['infantry', 11, 6], ['spear', 11, 3], ['infantry', 12, 7, 0, 'hold']],
  theme: 'sand',
  size: [5, 7], spots: [[6, 5], [7, 4], [6, 3], [7, 6], [6, 6]], choose: 'laelius catoQ baebius thermusQ digitius trebellius archagathos dacamas octaviusG',
  win: 'magoHorse hasdrubalGisgo',
  turns: [
    [1, [], A(null, '하스드루발은 기병대장 마고에게 앞을 치게 하고 자기는 뒤를 덮쳤다. 에워싸인 스키피오와 마시니사는 군사를 둘로 나누어 서로 등을 돌리고 섰다.'),
      G('masinissa')('제 등은 장군께 맡깁니다. 장군의 등은 제가 맡지요.')],
    [4, [come('hasdrubalGisgo', 'infantry-3')]],
    [7, [weaken(0.86, 'magoHorse', 'hasdrubalGisgo')], A(null, '오천 명을 쓰러뜨리고 천팔백 명을 사로잡았으며, 나머지는 벼랑으로 밀려났다.')],
  ],
});

// 우티카. 마흔 날의 포위.
export const uticaTower = fight('배 두 척에 세운 탑', 'carthage', `
  sssssss.......
  ssssss.cccccc.
  sssss..c....c.
  ssssss......c.
  sssss..c....c.
  ssss........c.
  ...f...c....c.
  .......cccccc.
  .f....f.......
  ....f.....f...`, {
  me: [['scipio', 3, 7], ['octaviusG', 5, 6]],
  foe: [['uticaCaptain', 10, 4, 6, 'hold'], ['archer', 7, 4, 0, 'guard'], ['archer', 7, 6, 0, 'guard'], ['infantry', 6, 8], ['infantry', 8, 8], ['spear', 8, 5, 0, 'hold'], ['spear', 8, 3, 0, 'hold'], ['infantry', 9, 6, 0, 'hold']],
  names: { infantry: '횃불을 든 시민', archer: '갈고리를 자르는 투창병' },
  size: [5, 7], spots: [[3, 8], [4, 7], [2, 7], [5, 7], [4, 8]], choose: AFRICA,
  win: { hold: 10 },
  turns: [
    [1, [], A(null, '스키피오는 갤리선 두 척을 묶어 그 위에 탑을 세우고, 세 완척짜리 쇠뇌살과 큰 돌을 쏘았다. 뭍에서는 흙산을 쌓고 부수는 수레로 벽을 쳤다.'),
      G('octaviusG')('저쪽도 만만치 않습니다. 갈고리는 올가미로 걷어 내고, 바람만 불면 불을 들고 나옵니다.')],
    [3, [come('infantry-3')]],
    [6, [come('spear-1', 'spear-2')], L(29)(null, '스키피오는 마흔 날 동안 온갖 방법을 다 써 보았으나 도시를 얻지 못했다.')],
    [8, [], X('scipio', '시팍스와 하스드루발이 온다. 겨울이 되기 전에 바다로 뻗은 저 곶으로 옮기자. 진 것이 아니라, 다음을 준비하는 것이다.')],
  ],
});

// 기원전 203년 봄. 갈대와 짚으로 지은 두 진영.
export const syphaxCamp = fight('갈대 막사의 불', 'numidia', `
  .f.....f......
  ......cccc.cc.
  .....c.......c
  ..f..c.f...f.c
  .............c
  .............c
  ..f..c...f...c
  .....c.......c
  ......cccc.cc.
  .f.....f......`, {
  me: [['laelius', 1, 4], ['masinissa', 1, 5]],
  foe: [['syphax', 11, 5, 6, 'hold'], ['vermina', 10, 7, 4, 'hold'], ['infantry', 7, 3, 0, 'hold'], ['infantry', 7, 6, 0, 'hold'], ['horsearcher', 8, 4, 0, 'hold'], ['horsearcher', 8, 7, 0, 'hold'], ['infantry', 6, 5], ['cavalry', 10, 3, 0, 'hold']],
  names: { infantry: '물통을 든 보병' },
  theme: 'night',
  size: [5, 7], spots: [[2, 4], [2, 5], [1, 3], [1, 6], [2, 6]], choose: 'baebius thermusQ digitius trebellius archagathos dacamas catoQ sergiusM',
  win: 'syphax', bonus: 9,
  turns: [
    [1, [], P(14)(null, '화친을 이야기하는 겨울 동안, 스키피오는 사절의 하인으로 꾸민 백인대장들을 보내 진영의 문과 길을 모두 익히게 했다. 누미디아 사람들은 갈대로 막사를 지었고, 더러는 울타리 밖에서 잤다.'),
      G('laelius')('바람이 부는 쪽부터. 마시니사, 나오는 길은 네가 알지?')],
    [2, [startle('numidia'), weaken(0.84, 'infantry-1', 'infantry-2', 'horsearcher-1', 'horsearcher-2')], L(30)(null, '불은 막사에서 막사로 번졌다. 사람들은 저절로 난 불인 줄 알고 무기도 없이 끄러 나오다가, 길목마다 선 마시니사의 군사와 마주쳤다.')],
    [4, [come('infantry-1', 'infantry-2', 'horsearcher-1', 'horsearcher-2', 'vermina', 'cavalry-1')]],
  ],
});

export const hasdrubalCamp = fight('두 번째 불', 'carthage', `
  f......f.....f
  ......cccccc..
  .....c......c.
  ..f..c......c.
  .....c......c.
  ............c.
  ..f..c......c.
  .....c......c.
  ......cccccc..
  f....f.......f`, {
  me: [['scipio', 1, 5], ['trebellius', 2, 4]],
  foe: [['hasdrubalGisgo', 10, 5, 6, 'hold'], ['infantry', 6, 4], ['infantry', 6, 6], ['spear', 8, 3, 0, 'hold'], ['spear', 8, 7, 0, 'hold'], ['elephant', 9, 4, 0, 'hold'], ['elephant', 9, 6, 0, 'hold'], ['cavalry', 10, 7, 0, 'hold']],
  names: { infantry: '구경 나온 보병' },
  theme: 'night',
  size: [5, 7], spots: [[1, 4], [1, 6], [2, 5], [2, 6], [1, 3]], choose: 'baebius thermusQ digitius catoQ archagathos octaviusG sergiusM matienus',
  win: 'hasdrubalGisgo', bonus: 9,
  turns: [
    [1, [], P(14)(null, '옆 진영의 불을 본 카르타고 사람들은 무기도 없이 몰려나와 도우려 하거나 그저 놀라 바라보았다. 스키피오는 그들이 나오기를 기다리고 있었다.'),
      G('scipio')('라일리우스의 불이 올랐다. 문이 열려 있는 지금이다.')],
    [3, [startle('carthage'), weaken(0.86, 'spear-1', 'spear-2', 'elephant-1', 'elephant-2')], P(14)(null, '불은 두 진영을 모두 삼켰다. 폴리비오스는 스키피오가 한 많은 일 가운데 이것이 가장 뛰어나고 가장 대담했다고 적으면서도, 그 밤의 모습은 어떤 말로도 옮길 수 없을 만큼 끔찍했다고 했다.')],
    [5, [come('spear-1', 'spear-2', 'elephant-1', 'elephant-2', 'cavalry-1')]],
  ],
});

// 대평원. 끝까지 선 켈티베리아 사람들.
export const greatPlains = fight('대평원의 켈티베리아 사람들', 'carthage', `
  ..f.......f....
  ...............
  .f..........f..
  ...............
  ......f........
  ...............
  ...............
  .f.........f...
  ...............
  ....f.......f..`, {
  me: [['scipio', 2, 4], ['laelius', 2, 7], ['masinissa', 2, 2]],
  foe: [['celtiberChief', 8, 4, 6], ['spear', 8, 5, 1, undefined, '켈티베리아 창병'], ['spear', 8, 3, 1, undefined, '켈티베리아 창병'], ['syphax', 11, 7, 5], ['hasdrubalGisgo', 11, 2, 5], ['cavalry', 9, 1], ['horsearcher', 9, 8], ['infantry', 10, 3], ['horsearcher', 10, 6]],
  theme: 'sand',
  size: [6, 7], spots: [[2, 5], [1, 4], [1, 7], [1, 2]], choose: 'catoQ baebius thermusQ digitius trebellius archagathos dacamas sergiusM matienus',
  win: 'celtiberChief syphax hasdrubalGisgo',
  turns: [
    [1, [], P(14)(null, '서른 날도 안 되어 카르타고와 시팍스는 삼만 명을 다시 모았다. 가운데에는 에스파냐에서 막 건너온 켈티베리아 용병 사천 명이 있었다.'),
      G('masinissa')('양 날개는 엊그제 불에서 나온 사람들입니다. 저희가 한 번에 걷어 내겠습니다.')],
    [3, [weaken(0.84, 'cavalry-1', 'horsearcher-1', 'horsearcher-2', 'infantry-1')], P(14)(null, '첫 돌격에 양 날개가 무너졌다. 그러나 켈티베리아 사람들은 물러서지 않았다. 땅을 몰라 달아날 수도, 스키피오에게 은혜를 입고도 맞서 왔으니 용서를 바랄 수도 없었다.')],
    [7, [weaken(0.86, 'celtiberChief', 'spear-1', 'spear-2')], P(14)(null, '그들은 사방이 막힌 채 거의 모두 쓰러질 때까지 싸웠다. 그동안 하스드루발과 시팍스는 달아날 시간을 벌었다.')],
  ],
});

// 수송선으로 쌓은 벽.
export const transportWall = fight('짐배로 쌓은 바다의 벽', 'carthage', `
  ....sssssssss
  ...ssssssssss
  ..wwsssssssss
  ..wwsssssssss
  ..wwsssssssss
  ..wwsssssssss
  ..wwsssssssss
  ...ssssssssss
  ....sssssssss`, {
  me: [['scipio', 3, 4], ['octaviusG', 3, 5]],
  foe: [['hasdrubalFleet', 10, 4, 5], ['trireme', 8, 2], ['trireme', 8, 3], ['trireme', 8, 5], ['trireme', 8, 6], ['quinquereme', 10, 2], ['quinquereme', 10, 6], ['trireme', 11, 4, 0, 'hold']],
  sea: true, ship: 'quinquereme',
  size: [4, 5], spots: [[3, 3], [3, 6], [2, 4]], choose: 'digitius trebellius baebius thermusQ catoQ archagathos',
  win: { hold: 9 },
  turns: [
    [1, [], L(30)(null, '카르타고 함대가 오는데 로마의 싸움배에는 공성 기구가 가득 실려 있었다. 스키피오는 짐배를 네 줄로 세우고 돛대와 활대를 걸쳐 밧줄로 묶은 뒤, 그 위에 널빤지를 깔았다.'),
      G('octaviusG')('배가 아니라 성벽이라고 생각하시랍니다. 우리는 움직이지 않습니다. 오는 배만 막으십시오.')],
    [4, [], L(30)(null, '바다 싸움이 아니라 배가 성벽을 치는 것 같았다. 짐배가 높아 위에서 던지는 창이 훨씬 무거웠다.')],
    [7, [come('trireme-5')], L(30)(null, '카르타고 사람들은 끝에 갈고리가 달린 장대를 던져 사슬로 배를 끌어냈다. 짐배 몇 척을 빼앗겼지만 함대는 살았다.')],
  ],
});

// 시팍스를 사로잡다.
export const syphaxTaken = fight('말에서 떨어진 왕', 'numidia', `
  ....f.....f...
  .f............
  ..........f...
  .....f........
  ..............
  ..............
  .........f....
  ..f...........
  ............f.
  ....f....f....`, {
  me: [['laelius', 2, 5], ['masinissa', 2, 4]],
  foe: [['syphax', 11, 4, 6, 'hold'], ['cavalry', 7, 2], ['cavalry', 7, 4], ['cavalry', 7, 6], ['horsearcher', 8, 3], ['horsearcher', 8, 7], ['cavalry', 9, 5], ['infantry', 11, 6, 0, 'hold'], ['infantry', 11, 2, 0, 'hold']],
  theme: 'sand',
  size: [5, 7], spots: [[2, 6], [2, 3], [1, 4], [1, 5], [1, 6]], choose: 'dacamas massiva galaVeteran balbusHerder baebius thermusQ digitius trebellius archagathos',
  win: 'syphax',
  turns: [
    [1, [], L(30)(null, '라일리우스와 마시니사는 보름을 걸어 누미디아에 이르렀다. 마시니사의 백성들은 왕을 기쁘게 맞았다. 시팍스는 말을 탈 수 있는 사람을 모두 모아 다시 나왔다.'),
      G('masinissa')('처음에는 기병이 물결처럼 쏟아질 거요. 로마 보병이 가운데로 들어와 줄 때까지만 버팁시다.')],
    [4, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3', 'cavalry-4')], L(30)(null, '기병 사이로 로마 보병이 들어와 서자, 거세게 달려오던 적이 먼저 느려지고 다음에는 멈추어 섰다.')],
    [6, [come('syphax', 'infantry-1', 'infantry-2')], L(30)(null, '시팍스는 달아나는 군사를 부끄럽게 하려고 몸소 앞으로 나섰다가, 말이 크게 다치는 바람에 떨어져 사로잡혔다. 마시니사에게는 무엇보다 기쁜 광경이었다.')],
  ],
});

// 같은 여름 이탈리아. 인수브리아의 마고.
export const insubria = fight('마고의 마지막 전투', 'carthage', `
  f....f......ff
  .............f
  ...f......f...
  ..............
  ..............
  .f............
  ..............
  .......f....f.
  f.............
  ff...f.....f..`, {
  me: [['varusP', 2, 4], ['cethegus', 2, 5]],
  foe: [['mago', 11, 4, 6, 'hold'], ['infantry', 7, 3], ['infantry', 7, 5], ['spear', 8, 4], ['elephant', 9, 3, 0, 'hold'], ['elephant', 9, 5, 0, 'hold'], ['elephant', 9, 7, 0, 'hold'], ['infantry', 10, 6, 0, undefined, '갈리아 전사'], ['horsearcher', 8, 7]],
  size: [5, 7], spots: [[2, 3], [2, 6], [1, 4], [1, 5], [1, 6]], choose: 'varusM serviusC fonteius fabiusYoung philus lentulusL acidinus marciusL archagathos',
  win: 'mago',
  turns: [
    [1, [], L(30)(null, '스키피오가 아프리카에 있던 여름, 이탈리아 북쪽 인수브리아에서는 법무관 바루스와 전직 집정관 코르넬리우스가 마고와 맞섰다.'),
      G('varusP')('저들이 생각보다 오래 버팁니다. 겁이 무뎌지면 용기가 됩니다. 기병으로 폭풍을 일으켜야겠소.')],
    [4, [come('elephant-1', 'elephant-2', 'elephant-3')], L(30)(null, '마고가 숨겨 둔 코끼리를 내보내자, 말들이 울음소리와 냄새에 놀라 기병이 흩어졌다.')],
    [7, [weaken(0.84, 'elephant-1', 'elephant-2', 'elephant-3', 'mago')], L(30)(null, '창병들이 둥글게 뭉쳐 코끼리를 도로 몰아냈다. 앞에 서 있던 마고가 넓적다리에 창을 맞고 실려 나가자 모두 돌아섰다. 고향으로 돌아가던 마고는 사르데냐를 지나자마자 배에서 숨을 거두었다.')],
  ],
});
