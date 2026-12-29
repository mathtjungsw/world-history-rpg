import { G, NEMAN, O, P, VILNIA, W, X, come, fight, startle, weaken } from './kit.js';
// 1382~1384년. 집안싸움과 네만강
// 1382년 6월. 빌뉴스 성벽 앞.
export const vilnius = fight('다시 열린 문', 'trakai', `
  .f...........f.
  ...............
  ...f.......f...
  ...............
  ....f......f...
  ...............
  ...............
  cccc.cc.cc.cccc
  ...............
  ....f.....f....
  ...............`, {
  us: '빌뉴스군',
  me: [['jagiello', 7, 8]],
  foe: [['youngvytJG', 7, 1, 1, 'guard'], ['trakflagJG', 5, 3, 1], ['spear', 4, 5], ['infantry', 8, 5], ['archer', 9, 3], ['horsearcher', 11, 3], ['spear', 6, 4]],
  size: [5, 6], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [4, 8], [10, 8], [7, 9]], choose: VILNIA,
  win: 'trakflagJG youngvytJG', names: { horsearcher: '트라카이 궁기병' },
  turns: [
    [1, [], P(null, '1382년 6월 12일, 삼촌 케스투티스가 멀리 나간 사이 빌뉴스 사람들이 일어나 야기에우워에게 문을 열어 주었다. 앞장선 이는 리가에서 온 장사꾼 하눌이었다. 소식을 들은 사촌 비타우타스가 트라카이에서 달려왔다.'), X('youngvytJG', '형! 문 열어! 작년에는 내가 열어 줬잖아!'), G('작년에는 네 아버지가 내 자리에 앉았지. …문 앞에서 말하자. 안은 좁으니까.')],
    [4, [come('horsearcher-1')], W(null, '양쪽에 전사가 삼백 명쯤씩이었다. 비타우타스가 성벽 가까이 다가와 싸웠다.')],
    [6, [startle('trakai'), weaken(0.86, 'youngvytJG', 'trakflagJG')], X('trakflagJG', '깃발을 돌려라! 성안 사람들까지 다 저쪽 편이다!')],
  ],
});
// 1382년 7월. 트라카이의 호숫가.
export const trakai82 = fight('적인 줄 안 깃발', 'trakai', `
  ddddd.....ddddd
  dddd..ccc..dddd
  dddd.......dddd
  dddd..c.c..dddd
  ddddd.....ddddd
  dddddd...dddddd
  ...............
  ...............
  ..f.........f..
  ...............
  .....f...f.....`, {
  us: '리투아니아군', name: '트라카이군',
  me: [['jagiello', 7, 8]],
  foe: [['trakkeepJG', 7, 2, 1, 'guard'], ['lakebowJG', 8, 4, 1], ['spear', 7, 5], ['infantry', 6, 4], ['infantry', 6, 2], ['archer', 5, 2], ['archer', 9, 2]],
  size: [5, 7], spots: [[6, 8], [8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8]], choose: VILNIA,
  win: 'lakebowJG trakkeepJG',
  turns: [
    [1, [], W(null, '기사단의 군대가 깃발을 펴고 다가왔다. 야기에우워는 적인 줄 알고 들로 물러났다. 도우러 온 군대라는 것을 알자 모두 소리를 질렀다.'), G('손을 흔드는데… 인사야, 겨누는 거야? …인사래. 그래도 손은 칼에서 떼지 마. 나도 안 뗄 거니까.')],
    [4, [come('spear-1', 'infantry-1')], W(null, '두 군대는 호숫가에 나란히 진을 쳤다. 투석기가 하나씩 섰다.')],
    [6, [startle('trakai'), weaken(0.86, 'trakkeepJG', 'lakebowJG')], X('trakkeepJG', '케스투티스 공은 어디 계신지 모르고, 앞에는 두 나라 깃발이 섰다. …사흘이면 할 만큼 했다.')],
  ],
});
// 1383년 가을. 다시 트라카이.
export const trakai83 = fight('마흔 날의 호수', 'ordensland', `
  ddddd.....ddddd
  dddd.......dddd
  dddd.c...c.dddd
  dddd.......dddd
  ddcccc...ccccdd
  dddddd...dddddd
  ...............
  ...............
  ..f.........f..
  ...............
  .....f...f.....`, {
  us: '리투아니아군', name: '트라카이 수비대',
  me: [['jagiello', 7, 8], ['skirgailaJG', 6, 8]],
  foe: [['rabeJG', 7, 1, 1, 'guard'], ['trakbroJG', 7, 3, 1], ['spear', 7, 5], ['spear', 6, 5], ['infantry', 8, 3], ['infantry', 6, 2], ['archer', 6, 3], ['archer', 8, 2]],
  size: [6, 7], spots: [[8, 8], [5, 8], [9, 8], [6, 9], [8, 9], [7, 9], [4, 8], [10, 8]], choose: VILNIA,
  win: 'trakbroJG rabeJG',
  turns: [
    [1, [], W(null, '비타우타스는 기사단에게로 달아났고, 이듬해 가을 그 군대와 함께 돌아와 트라카이를 빼앗았다. 기사단은 요한 라베와 예순 남짓한 사람을 성에 남기고 돌아갔다.'), X('rabeJG', '예순 명이라고? 문이 좁으니 예순 명이면 넉넉하다. 겨울이 먼저 올 거다.'), G('호수가 얼기 전에 끝내자. 얼면 저쪽도 이쪽도 걸어서 다닐 테니.')],
    [4, [come('spear-1', 'spear-2')], O(null, '투석기 여럿이 밤낮으로 돌을 던졌다. 성벽이 군데군데 내려앉았다.')],
    [6, [startle('ordensland'), weaken(0.86, 'rabeJG', 'trakbroJG')], O(null, '포위가 마흔 날쯤 이어졌다. 11월 초, 지키던 이들은 살려 보낸다는 약속을 받고 성을 내주었다.')],
  ],
});
// 1384년 5월 25일. 숲가의 풀밭.
export const wilkenberg = fight('풀 뜯는 말들', 'ordensland', `
  ff....fff....ff
  f..............
  ...............
  ...f.......f...
  ...............
  ...............
  ..f.........f..
  ...............
  f.............f
  ff...........ff
  fff.........fff`, {
  us: '리투아니아군', name: '라그니트의 기사들',
  me: [['jagiello', 7, 8], ['skirgailaJG', 5, 8]],
  foe: [['wigandJG', 7, 2, 2, 'guard'], ['handflagJG', 6, 3, 1], ['reneckJG', 9, 3, 1], ['cavalry', 4, 3], ['cavalry', 11, 4], ['infantry', 7, 4], ['archer', 5, 2], ['archer', 9, 1]],
  size: [6, 7], spots: [[6, 8], [8, 8], [4, 8], [9, 8], [6, 9], [8, 9], [7, 9], [10, 8]], choose: VILNIA,
  win: 'handflagJG reneckJG wigandJG', names: { cavalry: '손님으로 온 기사', infantry: '말을 지키던 종자' },
  turns: [
    [1, [], W(null, '1384년 5월, 라그니트의 사령관 비간트 폰 발더스하임이 약탈을 마치고 돌아가는 길에 말을 풀어 풀을 먹였다. 기사들은 투구를 벗고 쉬고 있었다.'), X('reneckJG', '여기 5월은 참 좋군. 집에 편지를 써야겠소. 아무 일도 없었다고.'), G('쉿. 말은 놀라게 하지 마. 놀라야 할 건 사람들이야.')],
    [4, [come('cavalry-1', 'cavalry-2')], W(null, '기수는 두 손을 잃고도 깃대를 품에 안고 놓지 않았다.')],
    [6, [startle('ordensland'), weaken(0.86, 'wigandJG', 'handflagJG', 'reneckJG')], O(null, '사령관이 쓰러졌다. 레네크 백작과 마르크바르트 폰 잘츠바흐는 붙잡혀 여섯 해를 갇혀 지냈다.')],
  ],
});
// 1384년 가을. 네만강의 섬.
export const marienwerder = fight('강 가운데 새 성', 'ordensland', `
  ...............
  dddd.......dddd
  ddd..c.c.c..ddd
  ddd.........ddd
  dddccc.c.cccddd
  dddd.......dddd
  dddddd...dddddd
  dddddd...dddddd
  ...............
  ...............
  ..f.........f..`, {
  us: '리투아니아군', name: '섬의 수비대',
  me: [['jagiello', 7, 9], ['skirgailaJG', 6, 9]],
  foe: [['cleenJG', 7, 2, 2, 'guard'], ['hermannJG', 8, 3, 1], ['spear', 7, 5], ['spear', 6, 5], ['infantry', 7, 3], ['infantry', 5, 3], ['archer', 4, 3], ['archer', 10, 3], ['cannon', 6, 3]],
  size: [6, 8], spots: [[8, 9], [5, 9], [9, 9], [7, 10], [6, 10], [8, 10], [4, 9], [10, 9]], choose: NEMAN,
  win: 'hermannJG cleenJG',
  turns: [
    [1, [], W(null, '1384년 봄, 기사단이 네만강 섬에 넉 주 만에 새 성을 지었다. 그해 여름 비타우타스가 사촌에게로 돌아왔다. 가을에 야기에우워는 열한 공후와 함께 섬을 에워쌌다.'), X('hermannJG', '저 큰 투석기, 추가 끈 하나에 매달려 있군. 화약 한 줌이면 되겠어.'), G('저 포수, 아까부터 투석기만 보고 있어. 나를 봐야지, 왜 나무를 봐?')],
    [4, [come('spear-1', 'infantry-1')], W(null, '성안의 포수 헤르만이 큰 투석기의 추를 맞혀 부수었다. 다리를 놓고 참호를 파는 일이 이어졌다.')],
    [6, [startle('ordensland'), weaken(0.86, 'cleenJG', 'hermannJG')], W(null, '여섯 주 뒤 성이 떨어졌다. 기사 쉰다섯과 다른 이백오십 명이 붙잡혔다.')],
  ],
});
