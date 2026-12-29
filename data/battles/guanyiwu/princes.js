import { G, M, S, X, Z, come, fight, startle, weaken } from './kit.js';
import { disputed } from '../../stories/lines.js';

// 기원전 685년. 공자 규의 신하로 노나라 군사와 함께 싸운 두 전투. 『사기』 제태공세가와 『좌전』, 『관자』 대광편을 따른다.

// 거나라에서 제나라로 가는 길. 소백을 기다린 관중
export const juRoad = fight('거나라에서 오는 길', 'luguo qiguo', `
  fmmmf...fmmmm
  ff..........m
  f...........f
  ....f....f...
  .............
  .............
  ...f....f....
  f...........f
  mf.........ff
  mmmf..f..fmmm`, {
  me: [['guanyiwu', 2, 4], ['shaohu', 3, 5]],
  foe: [['xiaobai', 11, 4, 3, 'hold'], ['baoshuya', 9, 5, 2], ['chariot', 9, 4], ['chariot', 10, 6, 0, 'hold'], ['infantry', 8, 3], ['infantry', 8, 7], ['archer', 11, 5, 0, 'guard']],
  names: { chariot: '앞장선 전차', infantry: '거나라 보병', archer: '거나라 궁병' },
  size: [4, 5], spots: [[2, 3], [2, 6], [4, 4], [1, 5]], choose: 'qinziL liangziL gongziyan caomo qingfu',
  win: 'xiaobai',
  turns: [
    [1, [], S(null, '노나라는 공자 규를 제나라로 보내면서, 관중에게 따로 군사를 나누어 거나라에서 오는 길을 막게 했다.'), X('shaohu', '먼저 닿는 쪽이 임금이 되네. 자네 활만 믿겠네.'), G('소백의 수레는 뒤쪽에서 기다린다. 전차는 숲과 산에 약하니, 나무 곁에서 맞이하라.')],
    [2, [come('chariot-1')], X('baoshuya', '앞 수레는 내가 몰겠다. 저 궁수가 누구인지 아니까.'), X('guanyiwu', '저 사람은 말을 몰 때마다 왼쪽 고삐를 먼저 당기지. …포숙이로군.')],
    [3, [come('chariot-2')], M(null, '포숙아는 수레 스무 대를 앞세우고 열 대를 뒤따르게 했다. 자기는 다섯 대로 길을 막기로 했다.'), M('baoshuya', '일이 이루어지면 내 명을 들어라. 이루어지지 않거든 공자를 살리는 것이 첫째고, 죽는 것은 그다음이다.')],
    [5, [come('xiaobai', 'archer-1')], X('guanyiwu', '포숙, 비키게. 자네를 겨눈 것이 아닐세.'), X('baoshuya', '알고 있네. 그래서 더 비킬 수가 없네.')],
    [8, [weaken(0.88, 'xiaobai')], X('xiaobai', '저 사람이 관이오인가? 화살이 자꾸 내 허리띠만 보는군.')],
  ],
});

// 가을 8월, 마른 물길 간시. 크게 진 노나라 군대가 돌아갈 길
export const ganshi = fight('물이 마른 간시', 'luguo qiguo', `
  ff....f....fff
  f............f
  ......rr......
  ..f...rr...f..
  ..............
  ..............
  .f....rr......
  ......rr...f..
  ......rr......
  f...........ff
  ff...f....ffff`, {
  me: [['guanyiwu', 1, 5], ['luzhuang', 2, 4], ['qinziL', 4, 4], ['liangziL', 4, 6]],
  foe: [['baoshuya', 11, 5, 3], ['chengfu', 10, 4, 2], ['yonglin', 9, 7, 1], ['gaoxi', 12, 3, 2, 'hold'], ['chariot', 9, 2], ['infantry', 9, 5], ['infantry', 10, 8], ['archer', 12, 6, 0, 'hold']],
  size: [5, 7], spots: [[3, 5], [2, 7], [3, 3], [5, 5]], choose: 'caomo shaohu gongziyan qingfu',
  win: { hold: 8 },
  turns: [
    [1, [], Z(null, '가을, 노나라 군대가 간시에서 제나라 군대와 싸웠다. 간시는 물이 자주 마르는 시수 가의 땅이다.'), X('luzhuang', '소백은 벌써 임금 자리에 앉았다. 그래도 여기서 등을 보일 수는 없다.'), G('이 싸움은 이기러 온 것이 아니라 돌아가려고 버티는 것이다. 여덟 턴만 견디면 길이 열린다.')],
    [3, [come('chariot-1')], disputed('관자 대광', null, '『관자』 대광에는 이 간시에서 관중이 허리띠 고리를 맞혔다는 전승도 있다. 앞선 길목의 화살과 같은 사건을 다르게 전한 것이다.')],
    [5, [come('gaoxi', 'archer-1')], Z(null, '장공은 타던 병거를 잃고 다른 수레로 옮겨 탔다. 진자와 양자는 장공의 깃발을 세우고 샛길로 달려 제나라 군사를 끌어갔다.'), X('qinziL', '이 깃발만 따라오너라! 임금은 여기 계신다!')],
    [7, [startle('qiguo')], X('liangziL', '하하, 다들 이쪽으로 온다. 우리 임금께서 멀리 가셨으면 좋겠군.')],
  ],
});
