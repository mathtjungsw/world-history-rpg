import { G, H, L, LATE, S, X, come, fight, startle, weaken } from './kit.js';
import { record } from '../lines.js';

const Y = record.bind(null, '요사 흥종 본기');
const Q = record.bind(null, '요사 소혜 열전');
const K = record.bind(null, '요사 역신 열전');

// 1043년 8월, 요나라의 부름으로 협산의 태아족을 쳤다.
export const daierRaid = fight('협산의 태아족', 'khitan', `
  mmmm.....mmm
  mm........mm
  m...f...f..m
  ............
  ............
  ..f.....f...
  ............
  rrrr..rrrrrr
  ............
  ....f.......`, {
  name: '태아족', me: [['liyuanhao', 5, 8], ['nuoyishangdu', 7, 8]],
  foe: [['daierChief', 6, 1, 2], ['cavalry', 4, 3], ['cavalry', 8, 3], ['cavalry', 3, 4], ['cavalry', 9, 4], ['horsearcher', 5, 2], ['horsearcher', 7, 2], ['horsearcher', 6, 3], ['spear', 5, 5], ['spear', 6, 5], ['archer', 7, 1]],
  size: [6, 8], spots: [[4, 8], [6, 8], [5, 9], [6, 9], [7, 9], [8, 8], [3, 8]], choose: LATE,
  win: 'daierChief',
  turns: [
    [1, [], H(null, '요나라 협산의 부족 태아족이 명을 듣지 않았다. 요나라 임금이 쳤으나 이기지 못하자 이원호에게 군사를 모아 함께 치게 했다.'), G('남의 양을 몰아 주러 왔다. 몇 마리를 나눠 주는지 보자.')],
    [4, [come('cavalry-3', 'cavalry-4')], X('daierChief', '동쪽 황제도 서쪽 황제도 우리 풀을 먹어 본 적 없으면서 우리를 제 것이라 하는구나!')],
    [8, [weaken(0.86, 'daierChief')], H(null, '그 무리를 깨뜨려 사로잡고 얻은 것이 많았다. 요나라 임금이 혼자 차지하고 나누어 주지 않았다. 이때부터 틈이 벌어졌다.')],
  ],
});

// 1044년 10월, 하란산 북쪽. 소질리득과 고질이 포위를 뚫었다.
export const helanNorth = fight('하란산 북쪽', 'khitan', `
  mmmmmm....mmm
  mmmmm......mm
  mmmm........m
  mmm..f.......
  mm.........f.
  m............
  ....f........
  .............
  ..........f..
  mm...........`, {
  theme: 'sand', me: [['liyuanhao', 8, 4], ['nuoyishangdu', 9, 6]],
  foe: [['gudieLiao', 7, 3, 2], ['xiaodieli', 9, 2, 2], ['xiaohui', 9, 1, 1], ['cavalry', 10, 3], ['cavalry', 11, 5], ['cavalry', 12, 6], ['cavalry', 8, 1], ['horsearcher', 10, 1], ['horsearcher', 12, 4], ['spear', 11, 8], ['spear', 12, 8], ['horsearcher', 11, 3]],
  size: [7, 8], spots: [[7, 5], [8, 5], [6, 4], [7, 6], [8, 6], [6, 5], [9, 7], [8, 7]], choose: LATE,
  win: { reach: [[0, 6], [0, 7], [0, 8]], to: '하란산의 골짜기' }, bonus: 13,
  turns: [
    [1, [], L(null, '요나라 임금이 여러 길의 군사를 불러 서하를 쳤다.'), S(null, '흥종이 기병 십만을 이끌고 금숙성을 나서고, 아우 천제왕이 기병 칠천으로 남쪽 길로, 한국왕 소혜가 군사 육만으로 북쪽 길로 나아갔다. 세 길로 황하를 건너 멀리 들어왔다. 사백 리를 들어와도 적이 보이지 않았다.')],
    [3, [], K(null, '고질이 앞장섰다. 서하의 복병이 덮쳐 부하가 많이 죽자 홀로 말을 달려 뛰쳐나왔다. 이때 이원호가 와서 에워싸 형세가 몹시 급했다. 고질이 말을 달리며 활을 쏘니 시위 소리마다 쓰러졌고, 말을 뛰어 한가운데로 곧장 들이쳤다.')],
    [6, [come('spear-1', 'spear-2', 'cavalry-3')], G('두 사람이 천 사람을 가르는구나. 좋은 장수들이다. …물러난다. 물러나는 것도 싸움이다.')],
    [9, [], S(null, '한국왕이 하란산 북쪽에서 이원호와 싸워 여러 번 이겼다. 요나라 군사가 날마다 늘어나자 서하는 화의를 청했다.')],
  ],
});

// 같은 달, 하곡. 백 리를 물러나며 풀을 태운 끝에 모래바람이 불었다.
export const hequSand = fight('하곡의 모래바람', 'khitan', `
  .....f.......f
  ..............
  ..f.......f...
  ..............
  ..............
  rrrrr..rrrr.rr
  rrrrr..rrrr.rr
  ..............
  ...f......f...
  mm..........mm`, {
  theme: 'sand', me: [['liyuanhao', 6, 9], ['nuoyishangdu', 9, 8]],
  foe: [['xiaohui', 6, 1, 2], ['xiaodieli', 9, 2, 1], ['gudieLiao', 4, 2, 1], ['cavalry', 5, 4], ['cavalry', 6, 4], ['cavalry', 7, 4], ['cavalry', 11, 4], ['cavalry', 10, 3], ['horsearcher', 5, 2], ['horsearcher', 7, 2], ['horsearcher', 11, 2], ['spear', 6, 3], ['spear', 8, 3], ['spear', 5, 1]],
  size: [7, 9], spots: [[5, 8], [6, 8], [7, 8], [5, 9], [7, 9], [8, 9], [10, 8], [11, 8], [4, 8]], choose: LATE,
  win: 'xiaohui',
  turns: [
    [1, [], S(null, '이렇게 물러나기를 세 번, 모두 백 리가 넘었다. 물러날 때마다 그 땅을 붉은 흙만 남기니 요나라의 말이 먹을 것이 없었다.'), Q(null, '서하 사람들이 황하 서쪽에 거마창을 늘어놓고 방패로 가리고 섰다. 소혜가 쳐서 물리치자 이원호가 달아났다.')],
    [3, [come('cavalry-4', 'cavalry-5', 'horsearcher-3')], X('xiaohui', '무릎을 꿇은 자를 왜 놓아주는가! 하늘이 준 것을 받지 않으면 뒤에 후회한다!')],
    [5, [startle('khitan'), weaken(0.82, 'xiaohui', 'xiaodieli', 'gudieLiao')], Q(null, '갑자기 큰바람이 일어 모래가 날려 눈을 가렸다. 군대가 어지러워지자 서하 사람들이 그 틈을 탔다. 밟혀 죽은 이를 셀 수 없었다.')],
    [7, [weaken(0.86, 'cavalry-1', 'cavalry-2', 'cavalry-3')], G('저 말들의 갈비뼈가 보이느냐? 백 리 전부터 이긴 싸움이다. 이제 거두기만 하면 된다!')],
  ],
});

// 바로 그날, 득승사의 남쪽 진영. 황제가 말 몇 마리와 달아났다.
export const deshengTemple = fight('득승사의 남쪽 진영', 'khitan', `
  mm...cccc...mm
  m....c..c....m
  .....c..c.....
  .....cc.c.....
  ..............
  ..f........f..
  ..............
  .....f........
  ..............
  mm..........mm`, {
  build: 'stockade', theme: 'sand', me: [['liyuanhao', 7, 9], ['nuoyishangdu', 4, 8]],
  foe: [['liaoxingzong', 6, 1, 1, 'hold'], ['xiaohudu', 7, 4, 1], ['xiaoxiaoyou', 7, 2, 1, 'guard'], ['yeluzhongyuan', 12, 3, 1, 'guard'], ['spear', 7, 3, 0, 'guard'], ['spear', 6, 4], ['spear', 8, 4], ['cavalry', 4, 4], ['cavalry', 9, 4], ['cavalry', 12, 4, 0, 'guard'], ['horsearcher', 5, 4], ['horsearcher', 11, 4, 0, 'guard'], ['archer', 5, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold']],
  size: [7, 9], spots: [[6, 9], [8, 9], [6, 8], [7, 8], [8, 8], [5, 9], [9, 9], [3, 8], [9, 8]], choose: LATE,
  win: 'xiaohudu xiaoxiaoyou',
  turns: [
    [1, [], S(null, '다시 남쪽 진영을 치니 흥종이 크게 졌다.'), G('황제의 수레가 저 안에 있다. 수레는 빼앗아라. 사람은… 두고 보자.')],
    [5, [come('yeluzhongyuan', 'cavalry-3', 'horsearcher-2')], X('yeluzhongyuan', '형님의 깃발이 어디 갔느냐! 남쪽 길의 군사는 모두 나를 따르라!')],
    [8, [startle('khitan'), weaken(0.84, 'xiaohudu', 'xiaoxiaoyou')], S(null, '소효우의 진영에 들어가 부마 소호도를 사로잡았다. 흥종은 기병 몇과 함께 달아났고, 이원호는 가게 놓아두었다.')],
    [11, [], Y(null, '이원호가 사신을 보내 앞서 붙잡은 이들을 돌려보내 왔다. 조서를 내려 잡아 두었던 서하의 사신도 돌려보내게 했다.')],
  ],
});
