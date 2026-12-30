import { G, K, LAST, LATE, SULTAN, T, X, come, fight, startle, weaken } from './kit.js';

// 북쪽의 큰 도시와 아크레의 풀밭, 킬리키아의 고개

// 1268년 5월 16~18일. 이백 년 가까이 프랑크의 것이던 도시.
export const antioch = fight('안티오키아', 'antioch', `
  mmccmmmmccmmm
  mm.c.mm.c..mm
  m...........m
  mcccccccccccm
  ..c.......c..
  ..c.c.c.c.c..
  .c.........c.
  .ccccc.ccccc.
  .............
  rrr..rrr..rrr
  .............
  ..f.......f..`, {
  me: [['baibars', 6, 10], ['qalawunBB', 4, 10]],
  foe: [['manselBB', 6, 8, 3], ['silpiusBB', 6, 5, 5], ['cavalry', 4, 8], ['cavalry', 8, 8], ['archer', 3, 7, 0, 'guard'], ['archer', 9, 7, 0, 'guard'], ['infantry', 4, 6], ['infantry', 8, 6], ['spear', 6, 6], ['cannon', 5, 4, 0, 'hold']],
  size: [6, 8], spots: [[3, 10], [5, 10], [7, 10], [8, 10], [9, 10], [3, 8], [4, 11], [8, 11]], choose: SULTAN,
  win: 'manselBB silpiusBB', names: { archer: '안티오키아 석궁병', cavalry: '안티오키아 기사' },
  turns: [
    [1, [], K(null, '1268년 5월, 술탄은 트리폴리에서 북쪽으로 올라오며 군대를 셋으로 나누었다. 장수들도 어디로 가는지 몰랐다. 5월 16일, 세 갈래가 안티오키아 앞에서 만났다. 성을 맡은 원수 시몽 만셀이 기사들과 나와 싸웠다.'), G('어디로 가느냐고 사흘을 물었지? 여기다. 미리 말했으면 저쪽도 알았을 거다. 그대들은 입이 가벼워.')],
    [3, [come('cavalry-1', 'cavalry-2')], X('qalawunBB', '원수가 앞장서서 나옵니다. 성문을 두고 왜 나올까요? …저도 젊을 때는 그랬지요.')],
    [6, [weaken(0.86, 'silpiusBB')], K(null, '붙잡힌 원수가 성안에 들어가 항복을 권했으나 사흘 동안 말만 오갔다. 5월 중순, 병사들이 산 쪽의 벽을 넘었다.')],
    [8, [startle('antioch')], X('silpiusBB', '벽은 긴데 사람이 없다! 이 벽을 다 지키려면 군대가 셋은 있어야 해!')],
  ],
});

// 1269년 12월. 말 먹이는 풀밭으로 보이던 곳.
export const meadow = fight('풀밭의 매복', 'frank', `
  .f....f....f.
  .............
  ....cc.......
  .............
  .f.......f...
  .............
  ......f......
  .............
  ff.........ff
  .f.........f.
  .............`, {
  me: [['baibars', 6, 9], ['taybarsBB', 6, 7]],
  foe: [['crezequeBB', 6, 3, 4], ['baldwinBB', 8, 2, 3], ['cavalry', 4, 3], ['cavalry', 8, 4], ['cavalry', 10, 3], ['cavalry', 5, 4], ['archer', 3, 2], ['archer', 9, 1], ['spear', 7, 2]],
  size: [5, 7], spots: [[2, 9], [10, 9], [5, 8], [7, 8], [3, 10], [9, 10]], choose: LATE,
  win: 'crezequeBB', names: { cavalry: '프랑스 기사', archer: '말 탄 석궁병' },
  turns: [
    [1, [], K(null, '1269년 12월, 술탄은 사파드 쪽 들판에 군대를 숨기고 아크레에서 나온 군대가 다가오면 물러나는 척하라고 일렀다.'), T(null, '티레의 연대기는 비슷한 매복을 1267년 기사에 싣는다. 여기서부터 로베르와 올리비에의 모습은 그 기록을 따른다.'), G('타이바르스, 맛있게 도망쳐라. 너무 빨리 가면 안 따라오고, 너무 느리면 그대가 잡힌다.')],
    [2, [come('crezequeBB', 'cavalry-1', 'cavalry-2')], T(null, '올리비에는 적이 너무 많으니 과수원 길로 돌아 성에 들어가자고 했다. 로베르는 어린 아들만 그에게 맡기고 말머리를 돌렸다.'), T('crezequeBB', '나는 신을 위해 죽으려고 바다를 건너왔소. 어찌 되든 싸우러 갑니다.')],
    [4, [come('baldwinBB', 'cavalry-3')], T(null, '이백 명이 못 되는 기사들이 삼천 명 사이를 뚫고 지나갔다. 맨 뒤의 보두앵이 말을 잃자 로베르는 다시 돌아서 뛰어들었다.')],
    [5, [weaken(0.86, 'crezequeBB'), startle('frank')], T(null, '아무리 쳐도 쓰러지지 않자 맘루크들은 귓속말을 돌렸다. 보리 창고를 쳐라. 말을 치라는 뜻이었다.'), X('taybarsBB', '저 사람들, 우리말을 알아들을까 봐 귓속말로 해야 합니다. 보리 창고라니, 말들이 들으면 서운하겠네요.')],
  ],
});

// 1275년 3월. 킬리키아로 넘어가는 바위 문.
export const sisRoad = fight('시스로 가는 고갯길', 'cilicia', `
  mmm..ccc..mmm
  mmm..c.c..mmm
  mm.........mm
  mmm.f...f.mmm
  mmmm.....mmmm
  mmmmc...cmmmm
  mmm.......mmm
  mm..f...f..mm
  m...........m
  ..rr.....rr..
  .............`, {
  me: [['baibars', 6, 9], ['sunqurBB', 5, 9]],
  foe: [['gateLordBB', 6, 1, 5], ['rockBB', 6, 5, 3], ['archer', 4, 5, 0, 'guard'], ['archer', 8, 5, 0, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['cavalry', 5, 2], ['cavalry', 7, 2], ['infantry', 6, 3], ['infantry', 6, 6]],
  size: [6, 8], spots: [[4, 8], [5, 8], [7, 8], [8, 8], [7, 9], [6, 10], [5, 10], [7, 10]], choose: LAST,
  win: 'gateLordBB', names: { archer: '아르메니아 궁병' },
  turns: [
    [1, [], K(null, '1275년 봄, 술탄은 아르메니아 왕국의 킬리키아로 넘어가는 고갯길에 들어섰다. 바위 사이로 말 몇 필이 겨우 지나는 길이었다.'), G('여기서는 군대가 많아 봐야 소용없다. 앞에 선 다섯 사람이 군대다. 자, 누가 다섯을 할 테냐?')],
    [3, [come('spear-1', 'spear-2')], X('sunqurBB', '제가 셋을 하겠습니다! …나머지 둘은 누가 해도 됩니다.')],
    [6, [weaken(0.86, 'gateLordBB', 'rockBB'), startle('cilicia')], K(null, '고갯길이 뚫리자 술탄은 시스에 들어가 왕의 집에서 명절을 보냈다. 도시와 항구가 불탔고, 배로 달아나던 사람 이천 명이 바다에 가라앉았다.')],
  ],
});
