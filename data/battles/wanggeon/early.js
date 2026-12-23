import { G, S, T, X, come, fight, startle } from './kit.js';

// 898년부터 906년까지. 궁예의 장수였던 때. 『고려사』 태조세가와 『삼국사기』 궁예전을 따른다.
// 양주와 충주, 금성을 지키던 사람의 이름은 전하지 않아 직책으로 적었다. 함께 간 장수도 906년의 검식 말고는 모두 각색이다.
const ours = '궁예군';
const OLD = 'geomsik ieom hongyu sinsunggyeom baehyeongyeong bokjigyeom wangsingnyeom baksulhui yugeumpil';

// 898년. 양주와 견주
export const yangju = fight('양주와 견주', 'bandit', `
  ff....f......
  f.......ccc..
  ....f...c.c..
  ........c.c..
  ...f......c..
  ......f.c.c..
  f.......ccc..
  ....rr.......
  ..rrrrrr.f...
  rr....rrrrrrr`, {
  ours, name: '양주 성', bonus: 10,
  me: [['wanggeon', 1, 4]],
  foe: [['yangjuChief', 9, 4, 3, 'hold'], ['infantry', 6, 4], ['spear', 7, 2], ['infantry', 7, 6], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['infantry', 9, 3, 0, 'hold']],
  size: [3, 4], spots: [[1, 3], [1, 5], [2, 4]], choose: 'geomsik hongyu ieom sinsunggyeom baehyeongyeong bokjigyeom wangsingnyeom baksulhui',
  win: 'yangjuChief',
  turns: [
    [1, [], S(null, '광화 원년. 선종(궁예)이 송악성을 고치고, 왕건을 정기대감으로 삼아 양주와 견주를 치게 했다.'), G('wanggeon')('첫 싸움이오. 숲은 화살을 막아 주지만 걸음이 느려지고, 성에 든 적은 쉽게 물러나지 않소. 밖에 나온 적부터 한 부대씩 몰아치시오.')],
    [4, [come('infantry-3')], X('yangjuChief', '스물두 살짜리 애송이가 왔다고? 문을 열고 나가 쫓아 버려라!')],
    [7, [], X('wanggeon', '항복하는 이는 해치지 마라. 오늘 우리와 싸운 사람들도 내일은 한 나라 백성이다.')],
  ],
});

// 900년. 광주, 충주, 청주와 당성, 괴양
export const cheongju = fight('충주와 청주', 'bandit', `
  .f....rr...f..
  ......rr.ccc..
  ..f...rr.c.c..
  ......r....c..
  ...........c..
  .f....rr.c.c..
  ......rr.ccc..
  ...f..rr......
  ......rr...f..
  f......rr....f`, {
  ours, name: '청주 성', bonus: 10,
  me: [['wanggeon', 1, 4]],
  foe: [['cheongjuChief', 10, 4, 3, 'hold'], ['infantry', 7, 4], ['spear', 8, 3], ['cavalry', 8, 5], ['archer', 9, 2, 0, 'guard'], ['archer', 9, 5, 0, 'guard'], ['infantry', 10, 3, 0, 'hold'], ['spear', 11, 5, 0, 'hold']],
  size: [4, 5], spots: [[1, 3], [2, 5], [2, 3], [2, 4]], choose: OLD,
  win: 'cheongjuChief',
  turns: [
    [1, [], T(null, '광화 3년. 궁예가 왕건에게 광주와 충주, 청주, 그리고 당성과 괴양 같은 고을을 치게 했다.'), G('wanggeon')('강을 건널 만한 곳은 한가운데 여울뿐이오. 저쪽도 그 앞을 지킬 테니, 활 든 군사를 뒤에 세우고 천천히 건너시오.')],
    [4, [come('infantry-2')], X('cheongjuChief', '여울목에서 막아라! 여기를 넘으면 성까지 가릴 것이 없다.')],
    [7, [], T(null, '모두 평정했다. 그 공으로 왕건은 아찬이 되었다.')],
  ],
});

// 903년 3월. 배를 타고 서해를 돌아 금성으로
export const geumseong = fight('금성, 뒤에서 온 배', 'hubaekje', `
  ssssf......f..
  sss....f......
  ssss....ccccc.
  sss.....c...c.
  sss.f......cc.
  sss........cc.
  sss.f...c...c.
  ssss....ccccc.
  sss....f......
  ssssf......f..`, {
  ours, bonus: 10,
  me: [['wanggeon', 3, 4]],
  foe: [['geumseongChief', 11, 4, 3, 'hold'], ['spear', 7, 4], ['spear', 7, 5], ['infantry', 6, 2], ['cavalry', 6, 7], ['archer', 8, 3, 0, 'guard'], ['archer', 8, 6, 0, 'guard'], ['infantry', 10, 3, 0, 'hold'], ['infantry', 10, 6, 0, 'hold']],
  size: [4, 5], spots: [[3, 5], [4, 5], [3, 3], [3, 6]], choose: `jonghui ${OLD}`,
  win: 'geumseongChief',
  turns: [
    [1, [], T(null, '천복 3년 3월. 왕건이 수군을 이끌고 서해를 돌아 광주 경계에 닿아 금성군을 쳤다.'), G('wanggeon')('견훤은 북쪽만 보고 있소. 등 뒤의 바다에서 우리가 올 줄은 모를 것이오. 알아채기 전에 성문 앞까지 밀고 갑시다.')],
    [4, [come('infantry-2')], X('geumseongChief', '바다에서 군사가 왔다고? 그럴 리가 있나!')],
    [7, [come('infantry-3')], T(null, '금성을 빼앗고 둘레의 고을 열 남짓을 얻었다. 금성의 이름을 나주로 고치고 군사를 나누어 지키게 한 뒤 돌아왔다.')],
  ],
});

// 903년. 양주(지금의 양산)의 김인훈이 급히 도움을 청했다. 싸움의 모습은 기록에 없어 각색했다.
export const yangsanRescue = fight('김인훈의 다급한 편지', 'bandit', `
  .....f....rrr.
  .f.........rrr
  .....ccccc..rr
  .....c...c..rr
  f...........rr
  .....c...c..rr
  .....cc.cc..rr
  ..f........rrr
  .......f...rr.
  .f........rrr.`, {
  ours, name: '도적',
  me: [['wanggeon', 1, 4]],
  foe: [['yangsanRaider', 10, 4, 3], ['infantry', 7, 7], ['infantry', 5, 1], ['spear', 10, 5], ['archer', 10, 3], ['cavalry', 9, 7], ['infantry', 8, 1], ['archer', 6, 8]],
  size: [4, 5], spots: [[2, 4], [1, 5], [2, 5], [1, 3]], choose: `jonghui ${OLD}`,
  win: 'yangsanRaider',
  turns: [
    [1, [], T(null, '이해에 양주의 우두머리 김인훈이 위급함을 알려 오자, 궁예가 왕건에게 가서 구하게 했다.'), G('wanggeon')('성이 비어 있으니 먼저 들어가는 쪽이 이롭소. 성에 서면 덜 다치고 턴마다 조금씩 회복하오. 이번에는 한 사람도 잃지 말고 돌아갑시다.')],
    [4, [], X('yangsanRaider', '북쪽 끝에서 여기까지 구하러 오는 놈들이 있다니!')],
    [7, [], T('wanggeon', '돌아가면 변방을 편안하게 하고 땅을 넓힐 방책을 임금께 아뢰겠소.'), T(null, '둘레의 신하들이 모두 왕건을 눈여겨보았다. 궁예도 기이하게 여겨 벼슬을 알찬으로 올렸다.')],
  ],
});

// 906년. 상주 사화진. 견훤과 여러 번 싸워 이겼다.
export const sahwajin = fight('사화진, 견훤을 만나다', 'hubaekje', `
  mmf.....f...mm
  mf.........fmm
  f....f......f.
  ..........c...
  .....f...cc...
  ..............
  ...f.....cc...
  ..........c...
  f....f......f.
  mf.........fmm
  mmf....f....mm`, {
  ours,
  me: [['wanggeon', 1, 5], ['geomsik', 2, 5]],
  foe: [['gyeonhwon', 11, 5, 2, 'guard'], ['baekjeVanguard', 7, 5, 1], ['infantry', 7, 3], ['infantry', 7, 7], ['cavalry', 8, 2], ['cavalry', 8, 8], ['archer', 10, 3, 0, 'guard'], ['archer', 10, 7, 0, 'guard'], ['spear', 9, 4, 0, 'guard'], ['spear', 9, 6, 0, 'guard']],
  size: [5, 6], spots: [[1, 4], [1, 6], [2, 3], [2, 7]], choose: 'sinsunggyeom ieom hongyu baehyeongyeong jonghui bokjigyeom taepyeong yugeumpil wangsingnyeom baksulhui',
  win: 'baekjeVanguard gyeonhwon',
  turns: [
    [1, [], T(null, '천우 3년. 궁예가 왕건에게 정기장군 검식 들과 군사 3천을 이끌고 상주 사화진을 치게 했다. 견훤이 나와 맞섰다.'), G('geomsik')('저 큰 깃발이 견훤입니다. 어릴 때 호랑이가 와서 젖을 먹였다는 사람이지요. 앞장선 군사부터 떼어 놓고 싸워야 합니다.')],
    [4, [come('infantry-1', 'spear-1')], X('gyeonhwon', '저 젊은 장수가 바다로 돌아와 금성을 훔쳐 간 왕건인가. 얼굴을 봐 두어야겠다.')],
    [7, [come('gyeonhwon')], X('wanggeon', '저 사람은 물러설 때도 줄이 흐트러지지 않는구나. 오래 싸우게 될 상대다.')],
    [9, [startle('hubaekje')], T(null, '여러 번 싸워 모두 이겼다. 땅이 넓어지고 군사와 말이 강해지자, 궁예는 신라를 삼킬 마음을 품고 신라를 멸도라 부르게 했다.')],
  ],
});
