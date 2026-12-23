import { gergovia } from '../caesar/revolt.js';
import { B, D, G, HILL, X, come, fight, same, startle, weaken } from './kit.js';

// 기원전 52년 봄과 여름의 게르고비아. 『갈리아 원정기』 7권 36~51장을 따른다.

// 산 아래의 기병. 날마다 궁병을 섞은 기병을 내보내 저마다의 용기를 시험했다. (36장)
export const dailyRiders = fight('날마다 내려가는 기병', `
  mmm..cccc..mmm
  mm....cc....mm
  m..f......f..m
  ..............
  ....f....f....
  ..............
  .f..........f.
  ......ff......
  ..............
  f....cccc....f
  ff..cccccc..ff`, {
  bonus: 9,
  me: [['vercingetorix', 6, 3], ['teutomatus', 7, 3]],
  foe: [['germanCaptain', 7, 8, 3, 'hold'], ['cavalry', 4, 7], ['cavalry', 9, 7], ['cavalry', 3, 8], ['cavalry', 10, 8], ['infantry', 5, 9, 0, 'hold'], ['infantry', 8, 9, 0, 'hold'], ['archer', 6, 9, 0, 'guard'], ['archer', 7, 9, 0, 'guard'], ['cavalry', 6, 6]],
  size: [5, 6], spots: [[5, 3], [8, 3], [5, 2], [8, 2]], choose: HILL,
  win: 'germanCaptain',
  turns: [
    [1, [], B(null, '그는 하루도 거르지 않고 기병을 내보내 싸우게 했다. 사이사이에 궁병을 섞어, 저마다 얼마나 용감한지 시험했다.'),
      G('teutomatus')('저 게르만 녀석들이 늘 마지막에 튀어나옵니다. 이번엔 먼저 끌어내서 활로 맞읍시다.')],
    [3, [come('germanCaptain')], X('germanCaptain', '드디어 내려왔나! 말에서 내려 싸워도 우리가 이긴다!')],
    [6, [weaken(0.9, 'germanCaptain')], D(null, '높은 곳에 있는 이들은 로마군 진영을 내려다보며 알맞은 때마다 달려 내려왔다.')],
  ],
});

// 성 맞은편의 언덕. 지키는 사람이 적은 것을 보고 카이사르가 한밤에 빼앗아 두 군단을 두었다. (36장) 구하러 달려온 베르킨게토릭스의 싸움은 각색
export const whiteHill = fight('한밤에 빼앗긴 언덕', `
  mm..cccc..mm
  m....cc....m
  ............
  ..f......f..
  ....mmmm....
  ...m....m...
  ...........f
  ..f......f..
  ............
  ....cccc....
  f..cccccc..f`, {
  theme: 'night',
  me: [['vercingetorix', 5, 2], ['gaulArcher', 6, 2]],
  foe: [['sextius', 5, 8, 2], ['infantry', 4, 7], ['infantry', 7, 7], ['infantry', 3, 6], ['infantry', 8, 6], ['archer', 4, 9], ['archer', 7, 9], ['cavalry', 1, 7], ['cavalry', 10, 7], ['spear', 6, 8], ['fabiusGaius', 6, 10, 2, 'hold']],
  size: [5, 6], spots: [[4, 2], [7, 2], [3, 3], [8, 3]], choose: HILL,
  win: { hold: 7 },
  turns: [
    [1, [], B(null, '카이사르는 한밤의 고요 속에 진영을 나서, 성에서 도우러 오기 전에 언덕을 지키던 이들을 몰아냈다.'),
      G('gaulArcher')('언덕은 이미 늦었습니다. 여기 바위 뒤에서 산길만은 막아야 합니다.')],
    [4, [come('fabiusGaius')], B(null, '언덕에 두 군단을 두고, 큰 진영과 작은 진영 사이에 너비 열두 자의 도랑을 두 줄 팠다. 한 사람씩도 마음 놓고 오갈 수 있었다.')],
    [6, [weaken(0.88, 'infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], X('vercingetorix', '물이 있는 쪽 언덕이었다. 지키는 사람을 적게 둔 것은 내 잘못이다.')],
  ],
});

// 카이사르가 네 군단을 이끌고 리타비쿠스를 막으러 간 사이, 파비우스의 두 군단이 지키는 큰 진영을 쳤다. (40~41장) 백인대장은 이름이 전하지 않는다.
export const fabiusCamp = fight('두 군단만 남은 진영', `
  ..f......f...
  .............
  f...........f
  ....c...c....
  ..ccc...ccc..
  ..c.......c..
  ..c.......c..
  ..c.......c..
  ..ccccccccc..
  f...........f
  ff....f....ff`, {
  bonus: 10,
  me: [['vercingetorix', 6, 1], ['teutomatus', 5, 1]],
  foe: [['campCenturion', 6, 5, 3, 'hold'], ['fabiusGaius', 6, 7, 3, 'hold'], ['infantry', 5, 3], ['infantry', 7, 3], ['spear', 6, 4, 0, 'hold'], ['archer', 4, 4, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['infantry', 4, 6, 0, 'hold'], ['infantry', 8, 6, 0, 'hold'], ['archer', 5, 6, 0, 'hold']],
  names: { archer: '쇠뇌를 잡은 군사' },
  size: [6, 7], spots: [[7, 1], [4, 1], [8, 1], [5, 0], [7, 0]], choose: HILL,
  win: 'campCenturion',
  turns: [
    [1, [], B(null, '진영은 크고 지키는 사람은 적었다. 갈리아군은 지친 사람을 자꾸 새 사람으로 바꾸어 가며 쳤고, 로마 군사는 벽 위를 떠날 수 없었다.'),
      G('teutomatus')('문 앞의 창 든 놈들부터 끌어내야 합니다. 한꺼번에 문으로 몰리면 쇠뇌밥이 됩니다.')],
    [4, [come('spear-1')], B(null, '화살과 온갖 던지는 무기에 많은 이가 다쳤다. 쇠뇌와 투석기가 그들을 견디게 해 주었다.')],
    [7, [weaken(0.9, 'campCenturion', 'infantry-3', 'infantry-4')], B(null, '파비우스는 문 둘만 남기고 모두 막은 뒤, 벽에 가리개를 더하며 다음 날도 이런 싸움이 있으리라 여기고 채비했다.')],
  ],
});

// 게르고비아의 성벽. 뒤쪽 산길을 쌓으러 갔던 군사들이 함성을 듣고 돌아와 성벽 앞의 군단을 몰아냈다. (45~50장) 맵은 카이사르 편과 같다.
export const gergoviaWall = fight('게르고비아의 성벽', same(gergovia), {
  bonus: 9,
  me: [['vercingetorix', 1, 5], ['teutomatus', 1, 6]],
  foe: [['centurionFabius', 6, 2, 2, 'hold'], ['centurionPetronius', 7, 3, 3, 'hold'], ['infantry', 3, 3], ['infantry', 5, 3], ['infantry', 9, 3], ['infantry', 4, 5], ['archer', 8, 2, 0, 'hold'], ['infantry', 8, 5], ['archer', 6, 5], ['spear', 5, 2, 0, 'hold'], ['infantry', 10, 4]],
  names: { infantry: '제8군단병' },
  size: [6, 7], spots: [[2, 5], [2, 2], [3, 2], [3, 5], [2, 6]], choose: HILL,
  win: 'centurionFabius centurionPetronius',
  turns: [
    [1, [], B(null, '산길을 쌓으러 갔던 이들은 처음에는 함성에, 나중에는 성을 빼앗겼다는 잇단 소식에 놀라, 기병을 앞세우고 앞다투어 달려왔다.'),
      G('teutomatus')('저는 낮잠 자다 웃통도 못 입고 뛰어나왔습니다! 저 백인대장 둘만 잡으면 모두 산 아래로 구를 겁니다!')],
    [3, [come('infantry-2', 'infantry-3', 'spear-1')], B(null, '조금 전까지 로마 군사에게 손을 내밀던 여인들이, 이제 제 편에게 머리를 풀어 보이고 아이들을 안아 올리며 싸워 달라고 빌었다.')],
    [5, [weaken(0.88, 'centurionFabius', 'centurionPetronius')], B('centurionPetronius', '나는 너희와 함께 살아 나갈 수 없다. 공을 탐내 너희를 이 위험에 끌어들였으니, 너희 목숨만은 내가 지키겠다!')],
  ],
});

// 언덕 아래. 제10군단이 조금 평평한 곳에서, 제13군단의 부대가 더 높은 곳에서 뒤쫓는 것을 막았다. 베르킨게토릭스는 군사를 돌렸다. (51장)
export const tenthLegion = fight('언덕 아래의 제10군단', same(gergovia), {
  me: [['vercingetorix', 6, 6], ['litaviccus', 7, 6]],
  foe: [['caesar', 6, 9, 3, 'hold'], ['sextius', 10, 8, 2], ['infantry', 4, 8], ['infantry', 6, 8], ['infantry', 8, 8], ['spear', 7, 8], ['archer', 5, 9], ['archer', 8, 9], ['cavalry', 2, 8], ['cavalry', 12, 8], ['infantry', 11, 9]],
  names: { infantry: '제10군단병' },
  size: [6, 7], spots: [[5, 6], [8, 6], [4, 5], [9, 5], [6, 5]], choose: HILL,
  win: { hold: 7 },
  turns: [
    [1, [], B(null, '밀려 내려온 군단을 뒤쫓는 갈리아 사람들 앞을, 조금 평평한 곳에 서 있던 제10군단이 막아섰다.'),
      G('litaviccus')('저 군단은 흐트러지지 않았소. 산기슭을 등지고 버티면 저들도 더는 못 올라오오.')],
    [3, [come('caesar')], X('caesar', '제10군단, 자리를 지켜라. 뒤에서 뛰는 군사들이 줄을 설 때까지다.')],
    [6, [weaken(0.88, 'infantry-1', 'infantry-2', 'infantry-3')], B(null, '베르킨게토릭스는 산기슭에서 군사를 돌려 벽 안으로 들어갔다. 이날 로마군은 백인대장 마흔여섯과 칠백 명에 조금 못 미치는 군사를 잃었다.')],
  ],
});
