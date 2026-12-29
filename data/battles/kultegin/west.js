import { G, K, N, TIRED, WEST, X, come, fight, startle, weaken } from './kit.js';

// 711~715년 무렵. 흰 말 알프 샬츠를 탄 다섯 싸움

// 711년 무렵. 적은 사람으로 뒤쫓은 길.
export const karaturgesh = fight('캉가라스로 가는 길', 'turgesh', `
  mmm.......mmmm
  mm..........mm
  m............m
  ..............
  ....f....f....
  ..............
  ..............
  .f..........f.
  ..............
  ..............`, {
  us: '퀼 테긴의 적은 사람들', name: '검은 튀르기시', theme: 'sand',
  me: [['kultegin', 6, 8]],
  foe: [['karaKT', 6, 1, 2, 'guard'], ['kangarKT', 9, 2, 1], ['horsearcher', 4, 2], ['horsearcher', 8, 3], ['cavalry', 5, 3], ['cavalry', 10, 3], ['spear', 7, 2]],
  size: [4, 6], spots: [[5, 8], [7, 8], [4, 8], [6, 9], [7, 9], [8, 8]], choose: WEST,
  win: 'karaKT',
  turns: [
    [1, [], K(null, '튀르기시의 여느 백성들이 맞서 일어나 캉가라스 쪽으로 갔다. 우리 군대는 쉬는 곳에 말도 식량도 없었다. 그래서 퀼 테긴에게 적은 사람을 붙여 보냈다.'), X('karaKT', '배고픈 놈들이 쫓아온다! 물주머니를 버리지 마라. 저놈들이 주워 마신다!'), G('저쪽도 배고프고 우리도 배고프다. 알프 샬츠, 너만 배부르구나. 네가 앞장서!')],
    [3, [come('horsearcher-1', 'horsearcher-2', 'cavalry-1', 'cavalry-2')], K(null, '그들은 용감한 사람들이었다. 큰 싸움이 벌어졌다. 퀼 테긴은 흰 말 알프 샬츠를 타고 돌격했다.'), X('kangarKT', '우리 카간은 너희가 죽였다. 그래서 우리끼리 가는 길이다. 왜 여기까지 따라오느냐!')],
    [6, [startle('turgesh'), weaken(0.82, 'karaKT', 'kangarKT')], X('kultegin', '…나도 모르겠다. 가라고 해서 왔다. 돌아가면 밥은 준다더라.')],
  ],
});

// 711년 무렵. 코슈 투툭.
export const koshu = fight('코슈 투툭의 천막', 'turgesh', `
  ..............
  .c.........c..
  ..............
  ....c....c....
  ..............
  ..............
  ..f........f..
  ..............
  .....f..f.....
  ..............`, {
  us: '돌궐군', name: '코슈', theme: 'sand',
  me: [['kultegin', 6, 8]],
  foe: [['koshuKT', 6, 1, 2, 'guard'], ['spear', 5, 2], ['spear', 7, 2], ['infantry', 4, 4], ['infantry', 9, 4], ['archer', 6, 3], ['horsearcher', 10, 2], ['cavalry', 2, 3]],
  size: [5, 7], spots: [[7, 8], [4, 8], [9, 8], [5, 9], [6, 9], [7, 9], [8, 9]], choose: WEST,
  win: 'koshuKT',
  turns: [
    [1, [], K(null, '퀼 테긴이 코슈 투툭과 싸웠다. 돌의 이 자리는 군데군데 떨어져 나가 어디서 싸웠는지 읽을 수 없다.'), X('koshuKT', '검은 튀르기시를 쫓던 그 배고픈 군대라며? 여기 양고기는 많다. 창끝으로 집어 가 봐라!'), G('밥 이야기를 먼저 꺼내다니, 저 사람 나쁜 사람이네. 천막 사이로 들어가자!')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1', 'cavalry-1')], X(null, '둥근 천막과 천막 사이로 말이 겨우 한 마리씩 지나갔다. 솥이 엎어지고 양들이 흩어졌다.'), X('kultegin', '알프 샬츠, 솥은 뛰어넘어. 솥은! …아깝다.')],
    [6, [startle('turgesh'), weaken(0.84, 'koshuKT')], X('koshuKT', '저 흰 말은 천막 줄에도 안 걸리는군. 사람이 탄 거냐, 바람이 탄 거냐?')],
  ],
});

// 714년 무렵. 거룩한 샘.
export const karluk = fight('타마그, 거룩한 샘', 'karluk', `
  mmm..rrr...mmm
  mm...rrr....mm
  m....rrr.....m
  .....rrr......
  ..f..rrr...f..
  .....rrr......
  .....rrr......
  .....rrr......
  .f...rrr....f.
  .....rrr......`, {
  us: '돌궐군',
  me: [['kultegin', 3, 7], ['bilgeKT', 3, 8]],
  foe: [['karlukKT', 10, 2, 2, 'guard'], ['tamagKT', 9, 4, 1], ['horsearcher', 11, 3], ['horsearcher', 9, 6], ['cavalry', 11, 5], ['cavalry', 10, 7], ['spear', 8, 3], ['spear', 8, 5], ['archer', 10, 4]],
  size: [6, 8], spots: [[4, 7], [2, 7], [4, 6], [2, 8], [4, 8], [3, 6], [3, 9]], choose: TIRED,
  win: 'tamagKT karlukKT',
  turns: [
    [1, [], K(null, '카를룩 사람들은 그 무렵 자유롭고 매인 데가 없었는데, 우리와 싸우러 왔다. 타마그의 거룩한 샘에서 맞섰다.'), X('karlukKT', '우리는 당나라에도 안 매이고 너희한테도 안 매인다. 이 샘물은 우리 할아버지 때부터 여기 있었다!'), G('물이 얕다. 하지만 거룩한 샘이래. 침은 뱉지 말고 건너자!')],
    [3, [come('spear-1', 'spear-2', 'cavalry-1', 'cavalry-2')], K(null, '퀼 테긴은 흰 말 알프 샬츠를 타고 돌격해 두 사람을 잇달아 창으로 찔렀다.'), X('tamagKT', '흰 말이 물에 비쳐 두 마리로 보인다! 어느 쪽을 쏴야 하지?')],
    [6, [startle('karluk'), weaken(0.84, 'karlukKT', 'tamagKT')], N(null, '당나라 책은 이 무렵 카를룩의 많은 사람이 이미 당나라에 붙었다고 적었다. 그 뒤로도 카를룩은 여러 번 다시 일어났다.'), X('bilgeKT', '우리가 싸워서 이기면 저 사람들은 또 떠나고, 떠나면 또 싸우러 온다. 언제까지 할까, 퀼?')],
  ],
});

// 715년 무렵. 검은 호수.
export const az = fight('검은 호수의 아즈', 'azfolk', `
  ff...ssssssss
  f...sssssssss
  ....sssssssss
  .....sssssss.
  .......sss...
  ..f..........
  .............
  .........f...
  .f...........
  .............
  ....f...f....`, {
  us: '돌궐군', theme: 'fog',
  me: [['kultegin', 6, 9]],
  foe: [['azKT', 2, 2, 2, 'guard'], ['azBegKT', 3, 4, 1], ['horsearcher', 1, 3], ['archer', 2, 4], ['archer', 5, 4], ['cavalry', 4, 5], ['infantry', 1, 5], ['infantry', 6, 5]],
  size: [5, 7], spots: [[5, 9], [7, 9], [4, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: TIRED,
  win: 'azKT',
  turns: [
    [1, [], K(null, '아즈 사람들이 우리의 적이 되었다. 카라쾰, 곧 검은 호수에서 싸웠다. 퀼 테긴은 서른한 살이었다.'), X('azKT', '다섯 해 전 우리 길잡이가 너희를 산으로 데려갔다. 그 사람은 집에 오지 않았다.'), G('…그 말은 맞다. 그래도 오늘은 져 줄 수가 없어. 안개가 걷히기 전에 붙자.')],
    [3, [come('cavalry-1', 'infantry-1', 'infantry-2', 'azBegKT')], X(null, '호수에서 안개가 밀려왔다. 흰 말은 안개 속에서 보이지 않았고, 말발굽 소리만 여기저기서 났다.'), X('azBegKT', '소리는 왼쪽인데 창은 오른쪽에서 온다! 몇 마리냐? 한 마리라고?')],
    [6, [startle('azfolk'), weaken(0.84, 'azKT', 'azBegKT')], X('kultegin', '엘테베르! 창 내려놓고 말해요. 그 길잡이 이름이 뭐였어요?')],
  ],
});

// 715년 무렵. 떠나는 사람들과 이즈길.
export const izgil = fight('이즈길의 언덕', 'oguz', `
  ...............
  .....f...f.....
  ...............
  mm...........mm
  mmm.........mmm
  m.............m
  ...............
  ..f.........f..
  ...............
  ...............`, {
  us: '돌궐군', name: '이즈길',
  me: [['kultegin', 7, 8]],
  foe: [['izgilKT', 7, 1, 2, 'guard'], ['spear', 6, 3], ['spear', 8, 3], ['archer', 5, 2], ['archer', 9, 2], ['horsearcher', 11, 1], ['cavalry', 4, 2], ['cavalry', 10, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: TIRED,
  win: 'izgilKT',
  turns: [
    [1, [], K(null, '삼촌 카간의 나라가 흔들리고 백성들의 마음이 떠났을 때, 우리는 이즈길 사람들과 싸웠다.'), X('izgilKT', '늙은 카간에게 전해라. 우리는 미워하는 게 아니라 지친 거라고.'), G('알프 샬츠, 숨이 거칠구나. 이번만 하자. 이번만 하고 풀밭에서 여름을 나자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'spear-1', 'spear-2')], K(null, '퀼 테긴은 흰 말 알프 샬츠를 타고 돌격했다.'), X('izgilKT', '저 말이다! 사람 말고 저 흰 말을 노려라. 저 말이 달리면 저쪽이 다 같이 달린다!')],
    [6, [startle('oguz'), weaken(0.84, 'izgilKT')], X('kultegin', '조금만 더. 언덕만 넘으면 돼. 착하지, 조금만 더…')],
  ],
});
