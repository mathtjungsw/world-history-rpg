import { D, G, K, L, W, X, come, fight, startle, weaken } from './kit.js';

// 1285년 5월. 더위와 비가 오자 원군이 물러나고, 흥도왕이 그 뒤를 쫓았다.

// 1285년 5월. 서울을 버린 원군의 뒤
export const nhiNgan = fight('강 북쪽 언덕의 이만 명', `
  ....f......f..
  ..f...........
  .........m....
  ....m.........
  ..............
  ..............
  .....f...m....
  ..............
  ..f.........f.
  rrrr...rrrrrrr`, {
  me: [['tranhungdao', 2, 4], ['quoctungT', 3, 6]],
  foe: [['liushiyingY', 11, 4, 5], ['spear', 7, 3], ['spear', 7, 5], ['infantry', 8, 4], ['infantry', 8, 6], ['cavalry', 10, 2], ['cavalry', 10, 7], ['archer', 12, 3, 0, 'hold'], ['archer', 12, 6, 0, 'hold'], ['horsearcher', 13, 4, 0, 'hold']],
  size: [6, 8], spots: [[2, 5], [3, 4], [1, 4], [2, 6], [1, 5], [3, 3]], choose: 'phamngulao quoctoanT nghienT tangT hienT dialo datuong thikien thienthanh yetkieu lanRung',
  win: 'liushiyingY', bonus: 11,
  turns: [
    [1, [], W(null, '원의 장수들이 모여 말했다. “저들은 여러 번 흩어졌어도 군사가 자꾸 늘어난다. 우리는 지쳤고 죽고 다친 이가 많다. 몽골 말도 여기서는 재주를 펴지 못한다.” 그들은 탕롱을 버리고 강을 건넜다.'), G('quoctungT')('아우님, 돌아가는 사람의 마음은 이미 집에 가 있는 법일세. 뒤를 지키는 유세영만 흔들면 되네.')],
    [4, [come('archer-1', 'archer-2')], W(null, '그날 유세영은 흥도왕과 흥녕왕의 군사 이만여 명을 만나 힘껏 싸웠다.')],
    [6, [come('horsearcher-1'), weaken(0.86, 'liushiyingY')], X('tranhungdao', '지난겨울 우리가 지나온 길이다. 이번에는 저들이 뒤를 돌아보며 걷는다.')],
    [9, [startle('yuan')], X('quoctungT', '비가 오는군. 강이 불겠어. 북쪽 사람들은 이 비를 싫어하지.')],
  ],
});

// 1285년 5월. 쩐티에우를 잃은 추격
export const namSach = fight('남사익강의 추격', `
  ..f....rr.....
  ......rr...f..
  .f....r.......
  ......r.......
  ..............
  ..............
  ......rr......
  .f.....r...f..
  .......rr.....
  ..f.....rr....`, {
  me: [['tranhungdao', 2, 4], ['tranthieuT', 4, 5]],
  foe: [['lihengY', 11, 4, 5], ['infantry', 8, 4], ['infantry', 8, 5], ['archer', 8, 2], ['archer', 9, 7], ['cavalry', 10, 3], ['cavalry', 10, 6], ['spear', 12, 5, 0, 'hold'], ['spear', 12, 3, 0, 'hold'], ['horsearcher', 13, 4, 0, 'hold']],
  size: [6, 8], spots: [[2, 5], [3, 4], [3, 5], [1, 4], [2, 3], [2, 6]], choose: 'phamngulao nghienT tangT hienT quoctoanT dialo yetkieu thikien thienthanh datuong lanRung',
  win: 'lihengY', bonus: 12,
  turns: [
    [1, [], L(null, '원군이 돌아가는 길에 안남 군사가 남사익강까지 쫓아왔다. 우승 이항이 뒤를 맡아 막았다.'), G('tranthieuT')('강을 건널 수 있는 곳은 가운데 얕은 데뿐입니다. 제가 먼저 건너 이항을 붙들겠습니다!')],
    [3, [come('spear-1', 'spear-2')], X('lihengY', '군사가 병들고 진영이 물에 잠겼다. 그래도 뒤를 보이며 뛰지는 마라. 줄을 맞추어 걸어라.')],
    [6, [come('horsearcher-1'), weaken(0.86, 'lihengY')], L(null, '이항이 쫓아온 군사를 물리치고, 흥도왕의 의로운 용사 쩐티에우를 베었다.')],
    [9, [], X('tranhungdao', '티에우가 붙든 만큼 저들이 늦었다. 그 늦은 만큼 우리가 먼저 반끼엡에 닿는다.')],
  ],
});

// 1285년 5월. 다리 앞의 복병
export const phucBinh = fight('반끼엡의 숲', `
  ff..f...rr..f.
  f..f.....rr...
  ..ff......r...
  .......f..r...
  ..............
  ..............
  ..f....f..r...
  f..f......rr..
  ff...f...rr...
  fff..f..rr..f.`, {
  me: [['tranhungdao', 2, 5], ['nghienT', 3, 7]],
  foe: [['lihengY', 9, 5, 5], ['tangudaiY', 8, 3, 4], ['toghanY', 13, 4, 6, 'guard'], ['cavalry', 6, 4], ['infantry', 6, 5], ['infantry', 7, 6], ['archer', 9, 2], ['archer', 8, 7], ['spear', 12, 5, 0, 'guard'], ['horsearcher', 12, 3, 0, 'hold'], ['horsearcher', 12, 6, 0, 'hold']],
  size: [6, 8], spots: [[2, 4], [1, 5], [2, 6], [1, 4], [3, 4], [2, 3]], choose: 'dialo phamngulao tangT hienT quoctungT quoctoanT datuong yetkieu thikien thienthanh lanRung',
  win: 'lihengY tangudaiY', bonus: 13,
  turns: [
    [1, [], K(null, '흥도왕은 미리 군사를 숨겨 놓고 기다렸다.'), W(null, '원군은 배를 이어 띄운 다리로 강을 건너고 있었다. 당고다이의 군사가 다 건너기 전에 숲에서 복병이 일어났다.'), G('nghienT')('다리가 하나뿐입니다! 건너지 못한 이항과 당고다이를 여기서 치십시오. 토곤은 벌써 건너편에 있습니다.')],
    [3, [come('horsearcher-1', 'horsearcher-2')], W(null, '많은 군사가 물에 빠져 죽었다.')],
    [5, [weaken(0.86, 'lihengY', 'tangudaiY')], W(null, '이항은 황자를 지키며 싸우다가 걷다가 했다. 독화살이 무릎을 꿰뚫었다. 군사 한 명이 그를 업고 뛰었다.')],
    [8, [startle('yuan')], D(null, '이항은 사명까지 가서 죽었다. 이관이 남은 군사로 토곤을 지키며 북으로 달아났다.')],
  ],
});
