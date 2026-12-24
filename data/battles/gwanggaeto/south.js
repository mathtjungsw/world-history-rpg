import { fight as open, come, sail as launch, startle, weaken } from '../liubei/kit.js';
import { adapted as X, guideBy as G, record } from '../lines.js';

// 392년 석현성부터 396년 아리수까지. 싸운 해와 곳, 군사의 수는 광개토대왕릉비와 『삼국사기』 고구려본기, 백제본기를 따른다.
// 맵과 배치, 병력, 턴, 함께 싸운 장수의 구성은 모두 게임용 각색이다. 레벨은 순서표(scenario-gwanggaeto.js)에서 정한다.
export const STELE = (by, text) => record('광개토대왕릉비', by, text);
export const GO = (by, text) => record('삼국사기 고구려본기', by, text);
export const BAEK = (by, text) => record('삼국사기 백제본기', by, text);
export const fight = (title, side, map, data) => open(title, side, map, { mine: 'goguryeo', ...data });
export const sail = (title, side, map, data) => launch(title, side, map, { mine: 'goguryeo', ...data });

// 왕이 된 뒤의 첫 싸움. 백제 왕은 담덕이 군사를 잘 부린다는 말을 듣고 나와 막지 못했다. 성주는 이름이 전하지 않는다.
export const seokhyeon = fight('석현의 열 성', 'baekje', `
  mm....f..mmm
  m.........mm
  ........ccc.
  ..f.....c.c.
  ........c.c.
  ........ccc.
  ..f.........
  ......f.....
  m.........mm
  mm...f...mmm`, {
  me: [['gwanggaeto', 2, 4], ['yeommo', 3, 5]],
  foe: [['seokhyeonLord', 9, 4, 3, 'hold'], ['infantry', 6, 3], ['infantry', 6, 5], ['spear', 7, 4], ['archer', 8, 2, 0, 'hold'], ['cavalry', 7, 7]],
  size: [5, 6], spots: [[1, 4], [2, 5], [2, 3], [1, 5]], choose: 'modulu galno maenggwang jinjasa goik silseong',
  win: 'seokhyeonLord', bonus: 10,
  turns: [
    [1, [startle('baekje')], BAEK(null, '가을 7월, 고구려 왕 담덕이 군사 사만을 거느리고 북쪽 변경을 쳐 석현 등 열 남짓한 성을 빼앗았다.'), G('yeommo')('폐하, 적은 놀라 한 차례를 쉽니다. 그 틈에 나아가십시오. 부대를 누르고 갈 칸이나 붉게 보이는 적을 누르면 됩니다.'), G('yeommo')('폐하는 말을 달리며 두 칸 밖을 쏘십니다. 지더라도 겪은 만큼 강해지니, ‘자동 전투’보다 직접 움직여 보십시오.')],
    [3, [come('infantry-1', 'infantry-2', 'spear-1', 'cavalry-1')], X('seokhyeonLord', '열여덟에 왕이 된 애송이라 들었다. 도성에 알려라! 우리가 막고 있겠다!')],
    [6, [weaken(0.9, 'seokhyeonLord')], BAEK(null, '백제 왕은 담덕이 군사를 잘 부린다는 말을 듣고 나가 막지 못했다. 한수 북쪽의 여러 마을이 많이 떨어졌다.')],
  ],
});

// 바닷물이 두른 벼랑 위의 성. 일곱 길로 나누어 스무 날을 쳤다. 성을 지킨 사람은 기록에 없어 진가모와 성주로 각색했다.
export const gwanmi = fight('일곱 갈래 길', 'baekje', `
  rrrrr..rrrrrr
  rmm......mmrr
  rm..f....f.mr
  r....ccc....r
  ....mc.cm...r
  .....c.c....r
  ....mc.cm...r
  r....c.c....r
  rm..f....f.mr
  rmm......mmrr
  rrrrr..rrrrrr`, {
  me: [['gwanggaeto', 1, 5]],
  foe: [['gwanmiLord', 6, 4, 4, 'hold'], ['jingamo', 6, 6, 3], ['spear', 5, 3, 0, 'hold'], ['infantry', 5, 7], ['archer', 7, 4, 0, 'hold'], ['archer', 7, 6, 0, 'hold'], ['infantry', 9, 3], ['cavalry', 9, 7], ['cavalry', 10, 5]],
  size: [6, 7], spots: [[5, 1], [6, 1], [2, 5], [2, 6], [5, 9], [6, 9]], choose: 'modulu yeommo galno maenggwang jinjasa goik silseong',
  win: 'gwanmiLord', bonus: 12,
  turns: [
    [1, [], GO(null, '성은 네 면이 깎아지른 벼랑이고 바닷물이 둘러 있었다. 왕은 군사를 일곱 길로 나누었다.'), X('gwanggaeto', '한 길로 오르면 한 번 막히면 끝이다. 북쪽과 남쪽 나루에도 내려라. 저들이 어느 벼랑을 볼지 모르게 하라.')],
    [4, [come('jingamo', 'cavalry-1', 'cavalry-2')], X('jingamo', '사흘이면 물러갈 줄 알았거늘. 왕께서는 아직 사냥터에 계시느냐?')],
    [8, [weaken(0.88, 'gwanmiLord')], GO(null, '스무 날을 쳐서 마침내 성을 빼앗았다.')],
  ],
});

// 백제군을 정예 기병 오천으로 맞받아친 싸움. 상대 장수는 기록에 없어 이 무렵 군사를 맡은 진무로 각색했다.
export const sugok = fight('수곡성 아래의 오천 기', 'baekje', `
  ccc..f......f
  c.c..........
  ccc....f.....
  .............
  .f.......f...
  .............
  .............
  ...f......f..
  .............
  f.....f.....f`, {
  theme: 'night', me: [['gwanggaeto', 3, 3], ['galno', 3, 5]],
  foe: [['jinmu', 11, 5, 4], ['cavalry', 8, 3], ['cavalry', 8, 7], ['infantry', 8, 5], ['spear', 9, 4], ['spear', 9, 6], ['archer', 10, 3], ['archer', 10, 7]],
  size: [5, 6], spots: [[2, 3], [2, 4], [2, 5], [1, 4]], choose: 'modulu maenggwang yeommo jinjasa goik silseong',
  win: 'jinmu', bonus: 9,
  turns: [
    [1, [], GO(null, '가을 7월, 백제가 쳐들어왔다. 왕은 정예 기병 오천을 거느리고 맞받아쳤다.'), X('gwanggaeto', '성벽에 기대지 마라. 저들이 진을 다 펴기 전에 들판에서 친다.')],
    [3, [come('jinmu', 'archer-1', 'archer-2')], X('jinmu', '성을 두고 나왔다고? 저 깃발은… 왕이 직접 왔구나!')],
    [6, [weaken(0.88, 'jinmu')], GO(null, '백제군이 크게 졌고 남은 적은 밤에 달아났다.')],
  ],
});

// 패수 위의 싸움. 왕이 칠천을 이끌고 물가에 진을 쳤다.
export const paesu = fight('패수 위의 칠천', 'baekje', `
  ..f....rr....f
  .......rr.....
  ..............
  .f.....rr..f..
  .......rr.....
  ......rr......
  ......rr...f..
  .f............
  ......rr......
  ..f...rr.....f`, {
  me: [['gwanggaeto', 3, 4]],
  foe: [['jinmu', 12, 5, 4], ['sadu', 10, 2, 3], ['cavalry', 9, 1], ['cavalry', 9, 8], ['infantry', 9, 4], ['infantry', 9, 6], ['spear', 10, 5], ['archer', 11, 3], ['archer', 11, 7]],
  size: [6, 7], spots: [[4, 3], [4, 5], [3, 3], [3, 5], [2, 4], [4, 7]], choose: 'modulu galno maenggwang yeommo jinjasa goik silseong',
  win: 'jinmu', bonus: 10,
  turns: [
    [1, [], BAEK(null, '왕이 좌장 진무 등에게 명하여 고구려를 치게 했다. 고구려 왕 담덕이 몸소 군사 칠천을 거느리고 패수 위에 진을 치고 막아 싸웠다.'), X('gwanggaeto', '여울은 두 곳뿐이다. 물에 들어선 적부터 쏘아라.')],
    [3, [come('jinmu', 'sadu')], X('jinmu', '관미성도 수곡성도 저자에게 잃었다. 오늘은 물을 건너서라도 갚는다!')],
    [7, [weaken(0.88, 'jinmu')], BAEK(null, '우리 군사가 크게 져서 죽은 사람이 팔천이었다.')],
  ],
});

// 396년, 왕이 몸소 수군을 거느렸다. 바다에서 싸웠다는 기록은 없고, 백제 수군과의 싸움은 각색이다.
export const westSea = sail('바다로 내려간 왕', 'baekje', `
  sssssssss....
  sssssssss....
  ssssssssss...
  sssssssssss..
  ssssswwssss..
  ssssswwssss..
  sssssssssss..
  ssssssssss...
  sssssssss....
  sssssssss....`, {
  me: [['gwanggaeto', 1, 4]],
  foe: [['baekjeAdmiral', 9, 5, 4], ['nuseon', 7, 3], ['nuseon', 7, 6], ['nuseon', 8, 4], ['kwaeseon', 6, 1], ['kwaeseon', 6, 8], ['kwaeseon', 8, 7]],
  size: [5, 6], spots: [[1, 3], [1, 5], [2, 4], [0, 4], [2, 6]], choose: 'maenggwang modulu damsi galno yeommo jinjasa goik silseong',
  win: 'baekjeAdmiral', bonus: 10,
  turns: [
    [1, [], STELE(null, '6년 병신년, 왕이 몸소 수군을 거느리고 백잔을 쳤다.'), X('gwanggaeto', '산길마다 성이 있으니 산으로 가지 않는다. 바다에는 성을 쌓지 못했겠지.')],
    [3, [come('baekjeAdmiral')], X('baekjeAdmiral', '고구려가 배를? 말 타는 자들이 물 위에서 무엇을 하겠느냐!')],
    [6, [weaken(0.88, 'baekjeAdmiral')], X(null, '배들이 갯벌에 닿았다. 비문에는 이때 빼앗은 성의 이름이 쉰 개 넘게 이어진다. 각미성, 미추성, 아단성….')],
  ],
});

// 비문에 빼앗은 성으로 이름이 나오는 아단성. 싸움의 모습과 성주는 각색이다.
export const adan = fight('강이 보이는 아단성', 'baekje', `
  mmm.......rrr
  mm...f....rrr
  m....ccc...rr
  .....c.cc..rr
  ..f..c..c..rr
  .....c..c..rr
  .....c.cc..rr
  ..f..ccc...rr
  m.........rrr
  mm...f....rrr
  mmm.......rrr`, {
  me: [['gwanggaeto', 1, 4]],
  foe: [['adanLord', 7, 5, 4, 'hold'], ['spear', 5, 3, 0, 'hold'], ['spear', 5, 6, 0, 'hold'], ['archer', 6, 2, 0, 'hold'], ['archer', 6, 7, 0, 'hold'], ['infantry', 4, 5], ['cavalry', 9, 2], ['cavalry', 9, 8], ['infantry', 8, 3]],
  size: [6, 7], spots: [[2, 3], [2, 5], [1, 3], [1, 5], [2, 6], [1, 6]], choose: 'maenggwang modulu damsi yeommo galno jinjasa goik silseong',
  win: 'adanLord', bonus: 11,
  turns: [
    [1, [], STELE(null, '일팔성, 구모로성, 각모로성… 아단성, 고리성… 을 쳐서 빼앗고, 그 나라의 성에 다가갔다.'), X('gwanggaeto', '저 언덕에 서면 강 건너 백제의 도성이 보인다. 저들도 그것을 안다.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('adanLord', '이 언덕을 잃으면 도성은 맨살이다. 한 사람도 물러서지 마라!')],
    [8, [weaken(0.88, 'adanLord')], X(null, '성 위에 붉은 깃발이 오르자 강 건너에서 북소리가 급해졌다.')],
  ],
});

// 아리수를 건너 도성을 에워쌌다. 비문은 “적이 의에 복종하지 않고 감히 나와 싸웠다”고 적었다.
export const arisu = fight('아리수를 건너다', 'baekje', `
  ..f...rr.....f
  ......rr......
  .............f
  .....rr..cccc.
  .....rr..c..c.
  .....rr.....c.
  .....rr..c..c.
  .....rr..cccc.
  .............f
  ......rr......
  ..f...rr.....f`, {
  me: [['gwanggaeto', 2, 5]],
  foe: [['asin', 11, 5, 5, 'hold'], ['jinmu', 9, 5, 3], ['wangjeHong', 8, 2, 2], ['infantry', 8, 4], ['infantry', 8, 6], ['spear', 7, 8], ['archer', 9, 3, 0, 'hold'], ['archer', 9, 7, 0, 'hold'], ['cavalry', 8, 9]],
  size: [6, 7], spots: [[3, 4], [3, 6], [2, 4], [2, 6], [1, 5], [3, 8]], choose: 'maenggwang modulu damsi yeommo galno jinjasa goik silseong',
  win: 'asin', bonus: 12,
  turns: [
    [1, [], STELE(null, '적이 의에 복종하지 않고 감히 나와 싸우니, 왕이 크게 노하여 아리수를 건넜다.'), X('gwanggaeto', '할아버지의 원수를 갚는 싸움이라 말하는 이가 많다. 그러나 나는 이 강을 오래 건너다니고 싶지 않다. 오늘 끝낸다.')],
    [4, [come('jinmu', 'wangjeHong')], X('jinmu', '물러설 성이 없다! 왕께서 등 뒤에 계신다!')],
    [8, [weaken(0.86, 'asin')], X('asin', '왜에 보낸 사람은 아직 소식이 없는가….'), STELE(null, '왕은 군사를 보내 성을 압박했다. 백잔의 군사는 제 소굴로 돌아갔고, 왕은 곧 성을 에워쌌다.')],
  ],
});
