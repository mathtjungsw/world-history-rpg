import { L, X, come, fight, startle, weaken } from './kit.js';

// 1793년부터 1795년까지. 툴롱 포위전과 방데미에르의 파리

// 툴롱을 내려다보는 언덕에 새로 놓은 포대로 오하라가 치고 나왔다.
export const ohara = fight('오하라의 습격', 'britain', `
  ff.........fff
  f...f.......ff
  ........c....f
  ..f.....c.....
  .c....f.......
  .cc......f....
  .c............
  ..f.....c.....
  ........c....f
  f...f.......ff
  ff.........fff`, {
  me: [['napoleon', 2, 5]],
  foe: [['ohara', 9, 5, 2], ['gravina', 9, 8, 1], ['infantry', 7, 4], ['musket', 8, 3], ['infantry', 7, 6], ['musket', 8, 7], ['cavalry', 10, 2], ['infantry', 11, 5, 0, 'hold'], ['cannon', 12, 4, 0, 'hold', '나폴리 포대']],
  size: [4, 5], spots: [[3, 4], [3, 6], [2, 4], [2, 6]], choose: 'junot muiron suchet cervoni marmont victor',
  win: 'ohara',
  turns: [
    [1, [], L(null, '1793년 11월 30일, 수비대가 말부스케를 겨눈 새 포대로 치고 나왔다. 오하라 장군이 직접 군사를 이끌고 대포에 못을 박았다.')],
    [3, [startle('britain')], L('napoleon', '도랑을 따라 언덕 뒤로 간다. 소리를 내지 마라.'), L(null, '도랑에서 갑자기 총알이 날아오자, 오하라는 자기편이 잘못 쏜 것으로 알고 그쪽으로 다가갔다.')],
    [5, [come('infantry-3')], X(null, '생나제르 쪽에서 영국군이 더 올라온다. 오하라를 놓치면 포대를 다시 빼앗긴다.')],
  ],
});

// 작은 지브롤터라 불린 뮐그라브 보루. 비 오는 밤에 올랐다.
export const littleGibraltar = fight('작은 지브롤터', 'britain', `
  ssss.......sss
  sss..........s
  ff......ccc..s
  f......c...c..
  ...f...c......
  .......cc.....
  ...f...c......
  f......c...c..
  ff......ccc..s
  sss..........s
  ssss.......sss`, {
  theme: 'night',
  me: [['napoleon', 1, 5]],
  foe: [['dundas', 10, 5, 2, 'hold'], ['sidneysmith', 12, 6, 2, 'hold'], ['gravina', 9, 7, 1], ['infantry', 7, 4], ['musket', 7, 6], ['cannon', 8, 5, 0, 'guard'], ['cannon', 8, 3, 0, 'guard'], ['cannon', 8, 7, 0, 'guard'], ['musket', 8, 2], ['musket', 8, 8], ['infantry', 6, 1], ['infantry', 6, 9]],
  size: [5, 6], spots: [[2, 4], [2, 6], [1, 4], [1, 6], [0, 5]], choose: 'dugommier muiron victor massena junot marmont suchet cervoni desgenettes',
  win: 'dundas gravina',
  turns: [
    [1, [], L('napoleon', '저 곶을 얻으면 항구와 정박지를 모두 내려다보게 됩니다. 두 요새만 떨어지면 도시는 이틀 안에 우리 것입니다.'), L(null, '12월 17일 밤, 서른 문의 대포가 밤새 포탄과 포환 팔천 발을 쏟아부었다.')],
    [3, [weaken(0.88, 'cannon-1', 'cannon-2', 'cannon-3')], L(null, '포격이 그치자 뮈롱이 앞장선 부대가 총안으로 뛰어들었다.')],
    [5, [come('sidneysmith')], X(null, '물가의 배에서 시드니 스미스가 이끄는 병사들이 내린다.')],
  ],
});

// 방데미에르 13일. 뮈라가 사블롱에서 끌어온 대포로 의회를 지켰다.
export const vendemiaire = fight('방데미에르의 포도탄', 'royalist', `
  cc..cc..cc..cc
  cc..cc..cc..cc
  ..............
  c..cc....cc..c
  c..c......c..c
  ......cc......
  ......cc......
  ..............
  rrr..rrrr..rrr
  rrr..rrrr..rrr
  ..............`, {
  me: [['napoleon', 6, 5], ['murat', 6, 7]],
  foe: [['danican', 12, 5, 2], ['lafond', 3, 10, 2], ['infantry', 2, 0], ['musket', 3, 1], ['infantry', 11, 0], ['musket', 10, 1], ['musket', 4, 10], ['infantry', 10, 10], ['infantry', 6, 0], ['musket', 13, 7], ['infantry', 0, 5, 0, 'hold']],
  size: [5, 6], spots: [[7, 7], [5, 6], [8, 6], [6, 4]], choose: 'junot marmont muiron duroc victor suchet desgenettes',
  win: 'danican lafond',
  turns: [
    [1, [], L(null, '1795년 10월 5일, 파리의 섹션들이 삼만 명을 모아 의회가 있는 튈르리로 밀려왔다.'), L('murat', '사블롱의 대포를 끌고 왔습니다! 한 발만 늦었으면 저쪽이 먼저 가져갔을 겁니다.')],
    [3, [weaken(0.86, 'infantry-1', 'infantry-3', 'musket-1', 'musket-2')], L(null, '좁은 거리로 몰려드는 국민방위대에게 포도탄이 쏟아졌다. 생로슈 교회 앞이 뚫렸다.')],
    [5, [come('infantry-5')], X('lafond', '다리를 건너라! 강 이쪽만 뚫으면 된다!')],
  ],
});
