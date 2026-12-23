import { sahwajin as sahwajinMap } from '../wanggeon/early.js';
import { FOUND, G, S, T, X, YOUTH, Z, come, fight, mirror, sail, startle, weaken } from './kit.js';

// 서남해의 군사였던 때부터 907년까지. 『삼국사기』 견훤전과 신라본기, 『고려사』를 따른다.
// 해적의 우두머리와 신라 성주들의 이름은 전하지 않아 직책으로 적었다. 견훤의 네 아우가 처음부터 함께 다닌 것은 각색이다.
const guard = '신라 수비군';
const band = '견훤군';

// 서남해를 지키던 때. 싸움의 모습은 기록에 없어 각색했다.
export const beachWatch = fight('창을 베고 자는 군사', 'bandit', `
  sss..f....m
  ss......f.m
  sss..f.....
  ss.........
  ss....f....
  sss......f.
  ss...f.....
  sss........
  ssss..f...m`, {
  us: guard, bonus: 9,
  me: [['gyeonhwon', 8, 4], ['neungae', 8, 5]],
  foe: [['seohaePirate', 2, 4, 3, 'hold'], ['infantry', 4, 3], ['infantry', 4, 6], ['archer', 3, 2], ['infantry', 3, 7, 0, 'hold']],
  size: [3, 4], spots: [[8, 3], [7, 4], [9, 4]], choose: 'yonggae hungyeom bogae sogae gimchong sangdal choipil',
  win: 'seohaePirate',
  turns: [
    [1, [], S(null, '견훤은 군사가 되어 서울에 들어갔다가 서남쪽 바닷가를 지키러 갔다. 창을 베고 자며 적을 기다렸고, 그 기운이 늘 다른 군사들보다 앞섰다.'),
      G('neungae')('형님, 부대를 누르고 파란 칸으로 옮긴 다음 붉게 보이는 적을 누르면 공격이오. 져도 겪은 만큼 강해지니 겁내지 마시오.')],
    [3, [come('infantry-1', 'infantry-2')], X('seohaePirate', '이 바닷가 군사들은 해만 지면 곯아떨어진다더니, 저놈은 왜 깨어 있어!')],
    [6, [], S(null, '이렇게 세운 공으로 견훤은 비장이 되었다.')],
  ],
});

// 바다로 나가 도적을 쫓는다. 각색.
export const pirateIsle = sail('섬 뒤에 숨은 배', 'bandit', `
  sssssssmmss
  sssmssssmss
  ssmfmssssss
  sssmsssssss
  sssssssssss
  ssssssmssss
  sssssmfmsss
  smsssssmsss
  sssssssssss`, {
  us: guard, bonus: 10,
  me: [['gyeonhwon', 1, 4]],
  foe: [['seohaePirate', 9, 4, 3, 'hold'], ['kwaeseon', 6, 3], ['kwaeseon', 5, 4], ['kwaeseon', 7, 1], ['kwaeseon', 8, 7], ['kwaeseon', 9, 5, 0, 'hold']],
  size: [3, 4], spots: [[1, 3], [1, 5], [2, 4]], choose: 'neungae hungyeom yonggae bogae sogae gimchong sangdal choipil',
  win: 'seohaePirate',
  turns: [
    [1, [], X('gyeonhwon', '놈들이 배를 타고 섬 뒤에 숨었다. 뭍에서 기다리기만 해서는 끝이 없지. 우리도 배를 내자.'),
      G('gyeonhwon')('바다에서는 저마다 배를 탄다. 누선은 두 칸까지 활을 쏘고, 쾌선은 빠르게 붙는다. 한 척씩 끌어내서 치자.')],
    [4, [come('kwaeseon-5')], X('seohaePirate', '저 배 좀 봐라. 앞머리에 서 있는 놈, 잠도 안 자나?')],
    [7, [], X('gyeonhwon', '바다를 쥔 사람이 서쪽 땅을 쥔다. 이건 잊지 말아야겠다.')],
  ],
});

// 889년 무렵. 무리를 모아 서울 서남쪽 고을들을 쳤다.
export const southwestTowns = fight('서남쪽 고을들', 'silla', `
  f...f.......f
  ......f......
  .f.......ccc.
  .........c.c.
  ...f.......c.
  .........c.c.
  .f...f...ccc.
  .............
  f....f....f..`, {
  us: band, bonus: 9,
  me: [['gyeonhwon', 1, 4], ['neungae', 1, 5]],
  foe: [['townCaptain', 10, 4, 3, 'hold'], ['infantry', 6, 3], ['spear', 6, 5], ['archer', 8, 3], ['archer', 8, 5], ['cavalry', 7, 1]],
  size: [4, 5], spots: [[1, 3], [2, 4], [2, 5], [1, 6]], choose: YOUTH,
  win: 'townCaptain',
  turns: [
    [1, [], S(null, '흉년이 들고 백성이 떠돌고 도적이 벌 떼처럼 일어났다. 견훤이 남몰래 딴마음을 품고 무리를 불러 모아 서울 서남쪽 고을들을 치니, 이르는 곳마다 메아리처럼 호응했다.'),
      G('neungae')('성에 든 군사는 덜 다치고 턴마다 조금씩 회복하오. 밖에 나온 군사부터 하나씩 떼어 치시오.')],
    [4, [come('cavalry-1')], X('townCaptain', '며칠 전까지 나라의 녹을 먹던 비장 아니냐! 창끝이 왜 이쪽을 보느냐!')],
    [6, [], X('gyeonhwon', '곳간을 열어라. 우리 몫은 나중이다. 줄 선 사람들부터 먹여라.')],
  ],
});

// 892년. 무진주를 습격했다. 군사가 한 달 사이에 5천이 되었다.
export const mujinju = fight('무진주의 밤', 'silla', `
  mm...f...f...m
  m.....ccccccc.
  ...f..c.....c.
  ......c.....c.
  ..f.........c.
  ............c.
  ......c.....c.
  ...f..c.....c.
  m.....ccccccc.
  mm..f....f...m`, {
  us: band, bonus: 10,
  me: [['gyeonhwon', 1, 4], ['neungae', 1, 5]],
  foe: [['mujinGovernor', 11, 4, 3, 'hold'], ['spear', 6, 4, 0, 'hold'], ['spear', 6, 5, 0, 'hold'], ['infantry', 8, 3], ['archer', 7, 2, 0, 'guard'], ['archer', 7, 7, 0, 'guard'], ['infantry', 8, 6], ['cavalry', 10, 5, 0, 'hold']],
  size: [4, 5], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: YOUTH,
  win: 'mujinGovernor',
  turns: [
    [1, [startle('silla')], S(null, '열흘에서 한 달 사이에 무리가 5천이 되었다. 견훤이 마침내 무진주를 들이쳤다.'),
      G('gyeonhwon')('밤이라 성안이 아직 우리를 모른다. 첫 턴에는 저들이 움직이지 못하니 문 앞까지 단숨에 붙어라.')],
    [4, [come('infantry-1', 'infantry-2')], X('mujinGovernor', '서울에 알려라! 아니, 문부터 닫아라! 문이…… 왜 열려 있느냐!')],
    [7, [come('cavalry-1')], S(null, '견훤은 스스로 왕 노릇을 했으나, 아직 드러내 놓고 왕이라 하지는 못했다.')],
  ],
});

// 892년. 무주 동남쪽 군현이 항복하여 붙었다.
export const southeastTowns = fight('무주 동남쪽 고을', 'silla', `
  mmm...f...mmm
  mm.........mm
  mf..ccccc..fm
  ....c...c....
  .f..c...c..f.
  ....c........
  ....ccc.c....
  mf.........fm
  mm...rrr...mm
  m...rrrrr...m
  ....rrrrr....`, {
  us: band, bonus: 9,
  me: [['gyeonhwon', 0, 4], ['gimchong', 0, 5]],
  foe: [['seungpyeongLord', 6, 3, 3, 'hold'], ['spear', 8, 5, 0, 'guard'], ['spear', 7, 7], ['infantry', 9, 4], ['infantry', 4, 1], ['archer', 5, 5, 0, 'hold'], ['cavalry', 10, 3], ['archer', 7, 4, 0, 'hold']],
  size: [4, 5], spots: [[1, 3], [1, 5], [1, 6], [0, 3]], choose: YOUTH,
  win: 'seungpyeongLord',
  turns: [
    [1, [], S(null, '진성왕 6년. 견훤이 고을을 차지하고 후백제라 일컬으니, 무주 동남쪽의 군과 현이 항복하여 붙었다.'),
      G('gimchong')('저는 이 바닷가 사람입니다. 저 성은 문이 남쪽으로 났습니다. 강가로 돌아가면 됩니다.')],
    [4, [come('cavalry-1')], X('seungpyeongLord', '서라벌에서는 아무 말이 없다. 세금 내라는 말만 빼고는.')],
    [7, [], X('seungpyeongLord', '……그만하자. 문을 열어라. 내가 지키던 것은 성이 아니라 여기 사람들이다.')],
  ],
});

// 901년. 대야성을 쳤으나 함락하지 못했다.
export const daeya901 = fight('넘지 못한 대야성', 'silla', `
  mmmm..f..mmmmm
  mmm.......cccc
  mm..f.....c..c
  m.........c..c
  ....rr....c..c
  ...rrr.......c
  ....rr....c..c
  m.........c..c
  mm..f.....c..c
  mmm.......cccc
  mmmm..f..mmmmm`, {
  me: [['gyeonhwon', 1, 5], ['chuheojo', 1, 4]],
  foe: [['daeyaLord', 12, 5, 5, 'hold'], ['spear', 7, 3], ['spear', 7, 7], ['infantry', 8, 5], ['cavalry', 6, 1], ['cavalry', 6, 9], ['archer', 10, 3, 0, 'hold'], ['archer', 10, 7, 0, 'hold'], ['infantry', 11, 4, 0, 'hold'], ['spear', 11, 6, 0, 'hold']],
  size: [5, 6], spots: [[1, 6], [2, 4], [2, 5], [2, 6]], choose: FOUND,
  win: { hold: 9 },
  turns: [
    [1, [], S(null, '천복 원년 8월. 완산에 도읍한 이듬해, 견훤이 대야성을 쳤다. 서라벌로 가는 서쪽 문이다.'),
      G('chuheojo')('벼랑 위의 성이라 한 번에 넘기는 어렵습니다. 성에서 나오는 군사와 싸우며 아홉 턴만 살펴보시지요. 다음에 쓸 길이 보일 겁니다.')],
    [4, [come('infantry-1')], X('daeyaLord', '이 문이 열리면 서라벌이 열린다. 한 사람도 물러서지 마라!')],
    [7, [], S(null, '대야성은 함락되지 않았다. 견훤은 군사를 옮겨 금성 남쪽으로 갔다.')],
  ],
});

// 901년. 금성 남쪽으로 군사를 옮겨 바닷가 마을들을 치고 돌아갔다.
export const geumseongSouth = fight('금성 남쪽 바닷가', 'warlord', `
  mm..f....f..
  m........ss.
  ...f....sss.
  .......sssss
  ....f...ssss
  .........sss
  ..f.....cc.s
  ........c..s
  m...f...c.cs
  mm......cccs
  mmm..f....ss`, {
  name: '바닷가 고을', bonus: 9,
  me: [['gyeonhwon', 1, 4], ['gimchong', 1, 5]],
  foe: [['coastChief', 9, 7, 4, 'hold'], ['infantry', 6, 5], ['infantry', 6, 8], ['archer', 7, 7, 0, 'guard'], ['spear', 6, 7], ['archer', 7, 2], ['spear', 6, 2], ['infantry', 9, 8, 0, 'hold']],
  size: [4, 5], spots: [[1, 3], [2, 5], [1, 6], [2, 4]], choose: FOUND,
  win: 'coastChief',
  turns: [
    [1, [], S(null, '견훤은 군사를 금성 남쪽으로 옮겨 바닷가 마을들을 빼앗고 돌아갔다.'),
      G('gimchong')('배로 먹고사는 사람들입니다. 활을 잘 쏘니 멀리서 맞지 말고 얼른 붙으십시오.')],
    [4, [come('spear-1')], X('coastChief', '한때는 이 바다를 지켜 주던 사람이 이제는 털러 오는가!')],
    [7, [], X('gyeonhwon', '……그 말은 아프군. 하지만 바다를 비워 두면 누가 와도 온다.')],
  ],
});

// 903년. 왕건의 수군이 무주 경계까지 왔다. 성주 지훤은 견훤의 사위였고 굳게 지켜 항복하지 않았다.
export const mujuHold = fight('지훤이 지킨 무주', 'goryeo', `
  mmm..f...f..mm
  mm.ccccccccc.m
  m..c.......c..
  ...c.......c..
  .f...........f
  .............f
  ...c.......c..
  ...c.......c..
  m..cccc.cccc..
  mm...........m
  mmm..f...f..mm`, {
  name: '궁예군',
  me: [['jihwon', 6, 5], ['gimchong', 7, 7]],
  foe: [['wanggeon', 0, 6, 4, 'hold'], ['jonghui', 1, 5, 2], ['spear', 1, 4], ['infantry', 6, 9], ['infantry', 8, 9], ['cavalry', 13, 4], ['cavalry', 13, 6], ['archer', 7, 10], ['archer', 5, 10], ['spear', 0, 5, 0, 'hold']],
  size: [4, 5], spots: [[4, 4], [4, 5], [10, 4], [10, 5], [7, 6]], choose: 'hungyeom chuheojo choipil sangdal yonggae bogae sogae neungae jonghun',
  win: { hold: 9 },
  turns: [
    [1, [], Z(null, '궁예가 태조를 정기대감으로 삼아 수군을 이끌고 무주 경계를 빼앗게 했다. 성주 지훤은 견훤의 사위라 굳게 지키고 항복하지 않았다.'),
      G('jihwon')('문은 서쪽과 동쪽, 남쪽에 있소. 장인어른께서 오실 때까지 아홉 턴만 막읍시다.')],
    [4, [come('spear-2')], X('wanggeon', '성주는 마음이 굳은 사람이구나. 오래 끌면 우리가 손해다.')],
    [7, [come('wanggeon')], X('jihwon', '금성은 빼앗겼어도 무주는 안 되오. 여기가 장인어른이 처음 일어선 곳이오!')],
  ],
});

// 906년. 상주 사화진. 왕건 편의 맵을 뒤집었다. 여러 번 싸워 모두 밀렸다.
export const sahwajinFirst = fight('사화진, 왕건을 만나다', 'goryeo', mirror(sahwajinMap), {
  name: '궁예군', bonus: 10,
  me: [['gyeonhwon', 2, 5], ['sangdal', 3, 4]],
  foe: [['wanggeon', 12, 5, 4, 'hold'], ['geomsik', 8, 5, 2], ['infantry', 7, 3], ['infantry', 7, 7], ['cavalry', 9, 2], ['cavalry', 9, 8], ['archer', 9, 4], ['archer', 9, 6], ['spear', 12, 4, 0, 'hold']],
  size: [5, 6], spots: [[3, 5], [2, 4], [2, 6], [3, 6]], choose: FOUND,
  win: 'geomsik',
  turns: [
    [1, [], T(null, '천우 3년. 궁예가 왕건에게 정기장군 검식 들과 군사 3천을 주어 상주 사화진을 치게 했다. 견훤과 여러 번 싸웠다.'),
      G('sangdal')('상주는 폐하의 고향 땅 아닙니까. 저 앞에 선 검식부터 밀어냅시다.')],
    [4, [come('archer-1', 'archer-2')], X('gyeonhwon', '저 뒤에 말없이 선 젊은 장수가 왕건인가. 바다로 돌아와 금성을 훔쳐 간 자가.')],
    [7, [], X('wanggeon', '한 번 밀렸다고 진 것이 아니다. 줄을 맞추어 다시 나아가라.')],
  ],
});

// 906년. 이긴 것은 왕건이었다. 물러나는 싸움으로 각색했다.
export const sahwajinRetreat = fight('사화진에서 돌아가는 길', 'goryeo', `
  mmmm..f..f..mm
  mm...........m
  m...f....f....
  .......mm.....
  ......mmm.....
  .......m......
  ..............
  m...f.....f...
  mm............
  mmmm..f...f.mm`, {
  name: '궁예군',
  me: [['gyeonhwon', 11, 4], ['choipil', 11, 5]],
  foe: [['wanggeon', 13, 3, 4, 'guard'], ['geomsik', 12, 7, 3], ['cavalry', 9, 1], ['cavalry', 9, 8], ['infantry', 5, 4], ['spear', 5, 6], ['infantry', 4, 5], ['archer', 3, 3, 0, 'guard'], ['archer', 3, 7, 0, 'guard'], ['spear', 13, 6]],
  size: [5, 6], spots: [[10, 5], [10, 3], [10, 6], [12, 4]], choose: FOUND,
  win: { reach: [[0, 3], [0, 4], [0, 5], [0, 6]], to: '서쪽 길' },
  turns: [
    [1, [], T(null, '왕건은 견훤과 거듭 싸워 이겼다. 땅이 넓어지고 군사와 말이 강해지자 궁예는 신라를 삼킬 마음을 품었다.'),
      G('choipil')('뒤는 저희가 막겠습니다. 서쪽 길만 뚫으십시오. 길목의 군사를 다 이길 필요는 없습니다.')],
    [4, [come('archer-1', 'archer-2')], X('wanggeon', '저 사람은 물러설 때도 줄이 흐트러지지 않는구나.')],
    [6, [], X('gyeonhwon', '한 번 보았으면 됐다. 다음에는 저 얼굴이 웃지 못하게 해 주지.')],
  ],
});

// 907년. 일선군 남쪽의 열 남짓한 성을 모두 견훤이 차지했다.
export const ilseon = fight('일선군', 'silla', `
  f....rr...f..
  .....rr......
  ..f..rr.ccccc
  ........c...c
  ............c
  .....rr.....c
  ..f..rr.c...c
  .....rr.ccccc
  .....rr......
  f....rr...f..`, {
  bonus: 10,
  me: [['gyeonhwon', 1, 4], ['neungae', 1, 5]],
  foe: [['ilseonLord', 11, 4, 4, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 7, 3], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['cavalry', 9, 1], ['cavalry', 9, 8], ['infantry', 10, 5, 0, 'hold']],
  size: [5, 6], spots: [[2, 4], [2, 5], [1, 3], [1, 6]], choose: FOUND,
  win: 'ilseonLord',
  turns: [
    [1, [], S(null, '효공왕 11년. 봄부터 여름까지 비가 오지 않았다. 일선군 남쪽의 열 남짓한 성을 모두 견훤이 차지했다.'),
      G('neungae')('여울을 건너는 길은 가운데뿐이오. 먼저 건너는 사람이 많이 맞으니 튼튼한 장수를 앞에 세우시오.')],
    [4, [come('infantry-1')], X('ilseonLord', '우물이 말라 군사들이 서 있기도 힘든데, 하필 이때……!')],
    [7, [], X('gyeonhwon', '물을 나누어 주어라. 항복한 군사에게도. 목마른 놈하고는 싸울 맛이 안 난다.')],
  ],
});

export const tenForts = fight('강가의 열 성', 'silla', `
  mm..f...rr...m
  m.......rr..mm
  ..cc....rr.f..
  .......rr.....
  ...f...rr..cc.
  ..............
  .......rr...f.
  ..f....rr.....
  .......rr..cc.
  m.cc..rr......
  mm....rr..f..m`, {
  bonus: 10,
  me: [['gyeonhwon', 1, 5], ['yonggae', 1, 6]],
  foe: [['riverLord', 12, 5, 4, 'guard'], ['infantry', 3, 2, 0, 'hold'], ['spear', 9, 5], ['spear', 7, 5], ['infantry', 5, 8], ['archer', 11, 4, 0, 'guard'], ['archer', 11, 8, 0, 'guard'], ['cavalry', 10, 2], ['cavalry', 10, 7], ['infantry', 12, 4, 0, 'guard']],
  size: [5, 6], spots: [[2, 5], [2, 4], [1, 4], [2, 6]], choose: FOUND,
  win: 'riverLord',
  turns: [
    [1, [], S(null, '일선군 남쪽의 성이 하나씩 견훤에게 넘어갔다.'),
      G('yonggae')('작은 성마다 군사가 조금씩 들어 있소. 하나씩 들르다가는 해가 지오. 우두머리가 있는 강 건너만 치면 나머지는 따라올 거요.')],
    [4, [come('cavalry-1', 'cavalry-2')], X('riverLord', '이웃 성은 벌써 깃발을 바꾸어 달았구나. 하룻밤도 못 버티고!')],
    [7, [weaken(0.9, 'riverLord')], X('gyeonhwon', '열 성을 얻었다. 그런데 이 땅이 다 내 아버지가 장군 노릇 하는 상주 밑이로구나.')],
  ],
});
