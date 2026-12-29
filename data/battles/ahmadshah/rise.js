import { A, CAMP, FIRST, G, X, come, fight, startle, weaken } from './kit.js';
// 1747~1748년. 무너진 진영에서 처음 인도로
export const camp = fight('네 시간 만에 사라진 진영', 'afshar', `
  m.............m
  ....f.....f....
  ...............
  cc..ccc.ccc..cc
  ...............
  ...............
  .cc...c.c...cc.
  ...............
  ...............
  f.............f
  m.............m`, {
  region: 'highland', build: 'timber',
  me: [['ahmadshah', 7, 8], ['jahanAH', 5, 8]],
  foe: [['lootAH', 7, 4, 1], ['roadAH', 7, 0, 2, 'guard'], ['cavalry', 3, 4], ['cavalry', 11, 4], ['musket', 5, 2], ['infantry', 9, 2], ['infantry', 7, 6]],
  size: [4, 5], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: CAMP,
  win: 'lootAH roadAH',
  turns: [
    [1, [], A(null, '1747년 6월, 카부샨 가까운 진영. 밤사이 나디르 샤가 자기 장교들에게 죽었다. 새벽이 되자 페르시아 병사들이 보물 천막을 털고 있었다. 아흐마드의 아브달리 기병이 그리로 달려왔다.'), X('jahanAH', '대장, 저쪽은 수가 많고 우리는 사천입니다. 저쪽은 낙타를 끌고 우리는 말을 탔고요.'), G('그럼 우리가 빠르겠군. 왕께 인사만 드리고 나간다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'lootAH')], X('lootAH', '아브달리다! 저것들이 낙타를 가져간다! 내 낙타가 아니지만 아무튼 막아!')],
    [5, [startle('afshar'), weaken(0.84, 'lootAH', 'roadAH')], A(null, '아흐마드는 싸우며 길을 뚫었다. 해가 뜬 지 네 시간 만에 그 큰 진영은 자취도 없이 사라졌다.'), G('뒤돌아보지 마라. …한 번만 보고, 가자.')],
  ],
});
export const lahore = fight('싸우지 말라는 날', 'mughal', `
  c...c.....c...c
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  .f...........f.
  ...............
  ....f.....f....
  ...............
  ...............
  f.............f`, {
  me: [['ahmadshah', 7, 8], ['jahanAH', 5, 7]],
  foe: [['shahnawazAH', 7, 1, 2, 'guard'], ['asmatAH', 6, 4, 1], ['adinaAH', 13, 1, 1, 'guard'], ['cavalry', 11, 4], ['cavalry', 3, 4], ['musket', 8, 3], ['musket', 4, 3], ['cannon', 5, 1], ['infantry', 9, 3]],
  size: [5, 6], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: FIRST,
  win: 'asmatAH shahnawazAH',
  turns: [
    [1, [], A(null, '1748년 1월 11일, 라호르 성 밖. 총독 샤 나와즈 칸의 점성술사가 “오늘은 싸우지 말라”고 했다. 대포가 없는 아흐마드는 말 탄 총잡이 천 명을 내보내 쏘고 빠지게 했다.'), X('shahnawazAH', '오늘은 싸우는 날이 아니라고 별이 말했다! 저쪽에도 알려 줘라!'), G('별은 저쪽 편인가 보군. 해는 누구 편인지 보자.')],
    [3, [come('cavalry-1', 'cavalry-2', 'asmatAH')], X('asmatAH', '오늘은 쉰다더니 왜 총알이 날아옵니까! 저도 쉬고 싶습니다!')],
    [5, [startle('mughal'), weaken(0.82, 'asmatAH', 'shahnawazAH')], A(null, '해 질 무렵 물러나던 아프간 기병이 갑자기 말머리를 돌렸다. 아디나 베그의 군대는 구경만 했다.'), X('adinaAH', '…나는 별이 시키는 대로 가만히 있겠소.')],
  ],
});
export const manupur = fight('한 걸음씩 물러난 날', 'mughal', `
  f.............f
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  f...c.....c...f`, {
  me: [['ahmadshah', 7, 6], ['shahwaliAH', 5, 6]],
  foe: [['mannuAH', 7, 0, 2, 'guard'], ['safdarAH', 11, 1, 1], ['cavalry', 3, 2], ['cavalry', 9, 1], ['musket', 12, 2], ['musket', 10, 2], ['elephant', 5, 1], ['cannon', 7, 2], ['infantry', 4, 1]],
  size: [5, 6], spots: [[6, 6], [8, 6], [9, 6], [6, 8], [7, 8], [8, 8], [4, 8]], choose: FIRST,
  names: { musket: '페르시아 총병', infantry: '무굴 보병' },
  win: { hold: 7 },
  turns: [
    [1, [], A(null, '1748년 3월 11일, 마누푸르. 무굴의 재상이 천막에서 기도하다 날아온 포탄에 죽었다. 아들 미르 만누는 그 죽음을 숨기고 말에 올랐다.'), X('shahwaliAH', '저쪽 왼편이 달아납니다! 잘됐는데 어쩐지 잘 안될 것 같습니다.'), G('나도 귀가 가렵소. 이런 날은 꼭 무슨 일이 있지.')],
    [3, [come('cavalry-1', 'cavalry-2', 'musket-1', 'musket-2')], A(null, '사프다르 장이 총병 천칠백 명을 보내 언덕의 낙타포를 빼앗았다. 그때 아흐마드 쪽 로켓 수레에 불이 붙어 천 명이 넘게 쓰러졌다.'), X('safdarAH', '저 불은 우리가 붙인 것이 아니다! 그래도 고맙다!')],
    [5, [come('mannuAH', 'safdarAH')], A(null, '아흐마드는 달아나지 않고 한 걸음씩 물러나 진흙 요새까지 가서 막아 냈다.'), G('뛰지 마라. 뛰면 저쪽도 뛴다. 걸어라.')],
  ],
});
