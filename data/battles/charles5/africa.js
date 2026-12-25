import { A, ALGIERS, G, S, TUNIS, X, come, fight, startle, weaken } from './kit.js';

// 1535년 튀니스와 1541년 알제. 바다를 건너간 두 번의 원정. 하나는 이겼고 하나는 폭풍에 졌다

// 6월. 참호를 파는 군대를 올리브 숲의 기병이 괴롭혔다. 황제가 창을 들고 앞장섰다.
export const oliveGrove = fight('카르타고의 올리브 숲', 'corsair', `
  ssssff..f.fff
  sss..f....f.f
  ss...........
  ss..c..f...f.
  s......f.....
  s..c.....f..f
  s............
  ss..c...f..f.
  sss.......f.f
  ssssf...ff.ff`, {
  me: [['charles5', 3, 6], ['alarconC5', 4, 5]],
  foe: [['groveC5', 10, 4, 3], ['jaferC5', 9, 7, 2], ['cavalry', 8, 2], ['cavalry', 9, 8], ['archer', 9, 3], ['archer', 9, 5], ['infantry', 8, 6], ['cavalry', 11, 6]],
  size: [4, 6], spots: [[3, 4], [2, 5], [4, 7], [2, 7], [3, 8], [2, 4]], choose: TUNIS,
  theme: 'sand', win: 'groveC5', build: 'islam',
  turns: [
    [1, [], S(null, '1535년 6월, 군대는 옛 카르타고 터에 내려 골레타 요새로 참호를 파 들어갔다. 올리브 숲에서 날마다 기병이 쏟아져 나왔다.'), G('저들의 말은 가볍다. 쫓아가지 말고 참호 앞으로 끌어들여라. …내가 먼저 쫓아가면 누가 좀 말리고.')],
    [3, [come('cavalry-1', 'archer-1', 'infantry-1')], S(null, '황제는 “산티아고!”를 외치며 창을 들고 앞장서 달려 나갔다. 늙은 알라르콘이 물러나시라고 했으나 듣지 않았다.'), X('alarconC5', '폐하! 황제는 하나뿐이고 창은 만 자루입니다! 순서를 바꿔 쓰지 마십시오!')],
    [6, [weaken(0.86, 'groveC5'), startle('corsair')], X('groveC5', '저 금빛 갑옷이 정말 왕이라고? 왕이 왜 제일 앞에 있어!')],
  ],
});

// 7월 14일. 땅과 바다에서 여섯 시간 넘게 두드린 뒤 골레타를 쳤다.
export const goletta = fight('골레타의 탑', 'corsair', `
  sssssssssssss
  ssss.cccc.sss
  sss..c..c..ss
  sss.cc..cc.ss
  ss..c....c..s
  ss..cc..cc..s
  s...........s
  s...f...f...s
  s...........s
  ss...f......s
  sss.......sss`, {
  me: [['charles5', 6, 9], ['vastoC5', 5, 8]],
  foe: [['sinanC5', 6, 3, 4, 'hold'], ['cachidiabloC5', 7, 5, 3, 'guard'], ['musket', 5, 5, 0, 'guard'], ['musket', 8, 5, 0, 'guard'], ['cannon', 5, 2, 0, 'hold'], ['cannon', 8, 2, 0, 'hold'], ['infantry', 6, 5], ['infantry', 4, 6], ['infantry', 9, 6], ['archer', 7, 4, 0, 'guard']],
  size: [5, 7], spots: [[7, 8], [4, 8], [8, 8], [6, 8], [7, 9], [8, 9], [4, 9]], choose: TUNIS,
  theme: 'sand', win: 'sinanC5', build: 'islam',
  turns: [
    [1, [], S(null, '7월 14일 새벽, 뭍의 대포와 도리아의 갤리선이 번갈아 골레타를 때렸다. 카치디아블로는 성벽 위를 뛰어다니며 군사를 붙들었다.'), G('성벽이 무너진 데는 가운데 문 옆이다. 총병은 멀리서 벽 위를 쓸고, 창은 문으로 붙어라.')],
    [3, [come('infantry-1', 'infantry-2', 'infantry-3')], A(null, '황제가 외쳤다. “오, 나의 병사들, 스페인의 사자들이여!”'), X('cachidiabloC5', '재를 뿌려라! 눈을 못 뜨는 사자는 고양이다!')],
    [6, [weaken(0.86, 'sinanC5', 'cachidiabloC5'), startle('corsair')], S(null, '탑이 무너지며 포수들이 깔렸다. 시난은 호수를 헤치고 튀니스 쪽으로 물러났다.')],
  ],
});

// 7월 20일. 물 없이 열두 마일. 적은 우물을 막고 기다렸다.
export const wells = fight('우물가의 싸움', 'corsair', `
  ff.f...f..f.ff
  f..........f.f
  ....c..c......
  ..f......c..f.
  .......r......
  .c...rr....c..
  ..............
  f...........f.
  sss........fff
  sssss....fffff
  sssssss.ffffff`, {
  me: [['charles5', 7, 8], ['alarconC5', 6, 8], ['albaC5', 8, 9]],
  foe: [['hayreddinC5', 7, 2, 5, 'guard'], ['sinanC5', 4, 3, 2], ['cachidiabloC5', 10, 3, 2], ['cannon', 7, 1, 0, 'hold'], ['musket', 4, 2, 0, 'guard'], ['musket', 9, 3, 0, 'guard'], ['cavalry', 12, 4], ['cavalry', 1, 4], ['infantry', 6, 4], ['infantry', 8, 4], ['archer', 11, 5]],
  size: [6, 8], spots: [[5, 7], [6, 7], [7, 7], [8, 7], [9, 8], [5, 8], [8, 8], [7, 9]], choose: TUNIS,
  theme: 'sand', win: 'hayreddinC5', build: 'islam',
  turns: [
    [1, [], S(null, '7월 20일, 군대는 불볕 속을 걸었다. 바르바로사는 십만이라는 군대로 우물가의 폐허에 자리 잡고, 목마른 적을 기다렸다.'), G('물은 저 뒤에 있다. 그러니 오늘 우리 편은 겁이 아니라 목이 민다. 대열만 흩뜨리지 마라.')],
    [2, [], S(null, '황제가 “아버지” 하고 부르며 어떻게 하면 좋겠느냐고 묻자, 알라르콘은 “이긴 싸움이니 치십시오”라고 답했다. 물러나시라는 바스토 후작에게는 웃으며 말했다. “황제가 대포에 맞아 죽은 적은 없소.”')],
    [4, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], S(null, '올리브 숲에서 나온 기병이 뒤를 노리자, 알바 공작이 멈춰 서서 새내기 병사들로 막아 냈다.'), X('hayreddinC5', '저들은 침도 안 나올 거다. 한 시간만 붙들어라. 해가 우리 편이다!')],
    [7, [weaken(0.86, 'hayreddinC5'), startle('corsair')], S(null, '총소리 한 번에 앞줄이 무너지자, 바르바로사가 아무리 다그쳐도 군대는 돌아서지 않았다.')],
  ],
});

// 1541년 10월 24일. 알제를 내려다보는 언덕을 얻는다.
export const algiersHill = fight('알제 위의 언덕', 'algiers', `
  mmmm.ccc..ssss
  mmm..c.c...sss
  mm..........ss
  mf...f...f..ss
  m............s
  f...f.....f..s
  m............s
  mf....f.....ss
  mm..........ss
  mmmf......ssss`, {
  me: [['charles5', 7, 8], ['sandeC5', 5, 8]],
  foe: [['hillC5', 6, 2, 4, 'guard'], ['cavalry', 3, 4], ['cavalry', 9, 4], ['archer', 4, 3], ['archer', 8, 3], ['infantry', 6, 4], ['musket', 5, 2, 0, 'guard'], ['cavalry', 10, 6], ['infantry', 7, 3]],
  size: [5, 7], spots: [[6, 8], [8, 8], [4, 8], [6, 9], [7, 9], [5, 9], [9, 8]], choose: ALGIERS,
  win: 'hillC5', build: 'islam',
  turns: [
    [1, [], S(null, '1541년 10월 23일, 뒤늦은 계절에 군대가 알제 앞 모래밭에 내렸다. 언덕의 기병은 밤새 모닥불을 보고 총을 쏘았다. 황제는 산데에게 언덕을 빼앗으라고 했다.'), G('밤에 잠을 못 잤으니 다들 화가 났을 것이다. 좋다. 그 화를 언덕 위로 가지고 올라가라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'archer-1')], X('sandeC5', '저 말 탄 놈들은 산양입니다! 쫓지 말고 갈 데를 막으십시오!')],
    [6, [weaken(0.86, 'hillC5'), startle('algiers')], S(null, '스페인 군사들은 힘겹게 언덕을 올라, 알제가 바로 내려다보이는 곳에 천막을 쳤다. 날씨는 아직 맑았다.')],
  ],
});

// 10월 25일 새벽. 폭풍을 틈탄 출격. 황제가 말을 타고 무너지는 줄을 붙들었다.
export const stormBridge = fight('폭풍 속의 다리', 'algiers', `
  mm.cccccc.ssss
  mf.c....c..sss
  m..cc..cc..sss
  m...........ss
  rr....r...rrss
  .rrr.rrrrrr..s
  ......r......s
  .f...........s
  ...f....f...ss
  f...........ss
  mf.........sss`, {
  me: [['charles5', 6, 9], ['colonnaC5', 5, 7], ['maltaC5', 4, 6]],
  foe: [['hasanC5', 5, 2, 5], ['gateC5', 4, 4, 3], ['cavalry', 3, 3], ['cavalry', 7, 3], ['infantry', 5, 4], ['infantry', 8, 3], ['archer', 6, 3], ['archer', 9, 3], ['infantry', 2, 3], ['cavalry', 9, 4]],
  size: [6, 8], spots: [[7, 8], [5, 9], [7, 9], [4, 8], [6, 8], [9, 9], [5, 8], [8, 9]], choose: ALGIERS,
  theme: 'night', win: 'hasanC5', build: 'islam',
  turns: [
    [1, [weaken(0.94, 'charles5', 'colonnaC5', 'maltaC5')], S(null, '밤새 우박과 찬비가 쏟아져 천막이 날아가고 화승이 젖었다. 25일 새벽, 하산 아가가 성문을 열고 쳐 나왔다. 이탈리아 군사들이 무너졌다.'), G('총은 젖었다. 창과 칼로 다리목을 막아라. 달아나는 사람은 내 말 옆까지만 달아나라.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1', 'cavalry-2')], S(null, '몰타의 기사들이 나무다리에서 버텼다. 그들은 물러나는 적을 성문 앞까지 쫓아갔다.'), X('maltaC5', '섬사람은 비를 무서워하지 않습니다. 섬에는 비가 안 오니까 반갑기만 합니다!')],
    [5, [weaken(0.88, 'hasanC5', 'gateC5')], S(null, '황제는 칼을 뽑아 들고 말을 몰아, 독일말로 병사들을 꾸짖으며 함께 돌격했다. 셔츠에서 물이 흘러내렸다.')],
    [8, [startle('algiers')], X('hasanC5', '바람이 우리를 돕는다! 성안으로 들어가 바다가 하는 일을 구경하자!')],
  ],
});

// 10월 말. 부서진 배의 돛대로 다리를 놓아 불어난 강을 건넌다.
export const floodRiver = fight('돛대로 놓은 다리', 'algiers', `
  mm..f....rr...
  m.......rr..f.
  ..f.....r.....
  .......rr.....
  .......r....f.
  ..f...........
  .......rr.....
  .......rr.....
  f......rr..f..
  .....ssrrs....
  ssssssssssssss`, {
  me: [['charles5', 9, 5], ['quijadaC5', 8, 5]],
  foe: [['riverC5', 2, 5, 4], ['cavalry', 4, 3], ['cavalry', 4, 7], ['archer', 3, 4], ['archer', 3, 6], ['cavalry', 1, 3], ['infantry', 5, 5], ['cavalry', 1, 7], ['archer', 5, 2]],
  size: [5, 7], spots: [[9, 4], [9, 6], [10, 5], [10, 4], [10, 6], [9, 3], [11, 5]], choose: ALGIERS,
  win: 'riverC5', build: 'islam',
  turns: [
    [1, [], S(null, '배 백오십 척이 부서졌다. 군대는 메타푸스 곶으로 물러났다. 비로 불어난 강 앞에서, 떠밀려 온 배의 돛대와 활대를 엮어 다리를 놓았다.'), G('아픈 사람과 독일 사람부터 다리로 보내라. 우리는 여기서 뒤를 본다. 말고기는 건너가서 먹고.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], S(null, '스페인 총병 하나는 화약이 젖은 척 헛불을 켜 보이고, 달려드는 기병을 가까이서 쏘아 떨어뜨렸다.'), X('riverC5', '저들은 사흘을 굶었다! 강만 건너지 못하게 해!')],
    [6, [weaken(0.86, 'riverC5'), startle('algiers')], X('quijadaC5', '폐하, 다리가 아직 섭니다. 돛대가 하늘을 보던 버릇이 있어서 자꾸 일어서려고는 합니다만!')],
  ],
});
