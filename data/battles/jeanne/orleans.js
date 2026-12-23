import { F, T, W, X, come, fight, startle, weaken } from './kit.js';

// 1429년 2월부터 5월까지. 보쿨뢰르에서 오를레앙까지

// 열하루 밤길. 기록에는 큰 싸움 없이 지나갔다고 하므로, 순찰대에게 들킨다는 것은 각색이다.
export const nightRoad = fight('열하루 밤길', 'burgundy', `
  fff....mm.....
  ff.......f....
  f...f.....f...
  ......f.......
  ...........f..
  .....f........
  ..f......f....
  f.....f....f..
  ff.........ff.
  fff...f...fff.`, {
  theme: 'night', bonus: 12, ours: '잔 일행', name: '순찰대', names: { cavalry: '순찰 기병', infantry: '순찰 보병', archer: '순찰 궁병' },
  me: [['jeanne', 1, 4], ['metz', 1, 5]],
  foe: [['roadPatrol', 7, 4, 1, 'hold'], ['infantry', 5, 3, 0, 'guard'], ['cavalry', 8, 7], ['archer', 9, 3, 0, 'guard'], ['infantry', 10, 5, 0, 'guard'], ['cavalry', 11, 2, 0, 'hold'], ['archer', 11, 7, 0, 'guard']],
  size: [3, 4], spots: [[2, 4], [2, 5]], choose: 'poulengy richardArcher colet',
  win: { reach: [[13, 3], [13, 4], [13, 5]], to: '동쪽 끝의 시농 길' },
  turns: [
    [1, [], W(null, '1429년 2월, 여섯 사람이 잔을 데리고 보쿨뢰르를 나섰다. 길은 부르고뉴와 잉글랜드 군사의 것이라 거의 밤에만 말을 탔다.'), W('jeanne', '두려워하지 마세요. 저는 하라고 하신 일을 할 뿐이에요.')],
    [4, [come('infantry-1', 'infantry-2')], X('roadPatrol', '거기 누구냐! 이 밤중에 말 탄 자들이라니, 멈춰라!')],
    [7, [come('roadPatrol', 'cavalry-2')], W(null, '잔은 할 수만 있다면 미사를 드리고 싶다고 했다. 들킬까 두려워 열하루 동안 두 번밖에 듣지 못했다.')],
  ],
});

// 4월 29일. 곡식 실은 배가 생루 앞을 지나 들어왔다.
export const grainBoats = fight('생루 앞을 지나는 배', 'england', `
  cc.......f....
  c....f........
  ......ccc..f..
  c.....c.c.....
  .......c......
  c..f......f...
  c............f
  rrrrrrrrrr....
  rrrrrrrrrrrrrr
  ..rrrrrrrrrrrr`, {
  bonus: 12,
  me: [['jeanne', 12, 5], ['dunois', 11, 6]],
  foe: [['guerard', 7, 3, 2, 'hold'], ['infantry', 7, 5], ['spear', 6, 5], ['archer', 6, 2, 0, 'guard'], ['archer', 8, 3, 0, 'guard'], ['infantry', 4, 4, 0, 'hold'], ['cavalry', 9, 1], ['spear', 3, 6, 0, 'guard'], ['archer', 3, 3, 0, 'guard']],
  size: [4, 5], spots: [[13, 4], [12, 6], [11, 4]], choose: 'laHire metz pasquerel poulengy villars florent',
  win: { reach: [[0, 2], [0, 4], [1, 3], [1, 4]], to: '오를레앙의 동쪽 문' },
  turns: [
    [1, [], F(null, '1429년 4월 29일. 오를레앙 사람들이 생루 요새로 몰려가 싸움을 거는 사이, 곡식을 실은 배가 강을 따라 들어왔다.'), W('dunois', '바람이 거슬러 배가 꼼짝도 못 하더니, 갑자기 바뀌었습니다. 돛을 펴라고 했습니다!')],
    [4, [come('infantry-2', 'guerard')], X('guerard', '저 하얀 깃발이 그 처녀라는 아이냐. 성문까지 가게 두지 마라!')],
    [7, [come('spear-2')], W(null, '잔은 깨끗이 고해한 군사들을 두고 혼자 성으로 들어가지 않으려 했다. 뒤누아가 다른 장수들까지 데려와 거듭 부탁해서야 강을 건넜다.')],
  ],
});

// 5월 4일. 처음 본 싸움
export const saintLoup = fight('생루 요새', 'england', `
  .f........f..
  ....cccc.....
  ....c..c...f.
  ....c..c.....
  .......c.....
  ....c..c.....
  ....cccc..f..
  f............
  ....f.....f..
  rrrrrrrrrrrrr
  rrrrrrrrrrrrr`, {
  bonus: 10,
  me: [['jeanne', 0, 5], ['aulon', 0, 4]],
  foe: [['guerard', 6, 3, 3, 'guard'], ['spear', 3, 4], ['infantry', 4, 4], ['archer', 4, 3, 0, 'guard'], ['archer', 4, 5, 0, 'guard'], ['infantry', 5, 3, 0, 'hold'], ['infantry', 5, 5, 0, 'hold'], ['archer', 6, 1, 0, 'guard'], ['spear', 2, 2]],
  size: [5, 6], spots: [[1, 5], [1, 4], [1, 3], [1, 6]], choose: 'boussac pasquerel laHire dunois florent metz poulengy pierreArc cousinot termes villars',
  win: 'guerard',
  turns: [
    [1, [], W(null, '성문에서 다친 사람이 실려 왔다. 누구냐고 묻자 프랑스 사람이라고 했다.'), W('jeanne', '프랑스 사람의 피를 보면 머리카락이 곤두서요.')],
    [3, [startle('england')], W(null, '먼저 싸우던 군사들이 밀리다가 잔의 깃발을 보고 함성을 질렀다.')],
    [6, [come('infantry-2', 'infantry-3')], F(null, '생루는 수녀원을 고쳐 만든 요새였다. 잔은 나팔을 불게 하고, 성당 물건에는 아무도 손대지 말라고 외치게 했다.')],
    [9, [], W(null, '싸움이 끝나자 잔은 고해도 못 하고 죽은 잉글랜드 군사들을 보고 울었다.')],
  ],
});

// 5월 6일 아침. 비어 있던 생장르블랑에서 물러나는 길
export const islandRetreat = fight('섬으로 물러나는 길', 'england', `
  rrrrrrrrrrrrr
  rr..ff..rrrrr
  rr......rrrrr
  rrrr.rrrrrrrr
  rrrr.rrrrrrrr
  .............
  ..f.......f..
  .............
  ....f..f.....
  ........ccccc
  .f......c...c
  ........c...c`, {
  me: [['jeanne', 4, 5], ['laHire', 5, 5], ['aulon', 3, 6]],
  foe: [['poynings', 9, 8, 3], ['infantry', 7, 9], ['spear', 7, 7], ['infantry', 8, 8], ['archer', 9, 7], ['archer', 7, 10], ['cavalry', 11, 7], ['spear', 6, 9], ['infantry', 9, 10, 0, 'hold'], ['tallEnglish', 10, 10, 2, 'hold']],
  size: [5, 6], spots: [[4, 6], [6, 6], [2, 5]], choose: 'villars gaucourt pasquerel partada florent dunois boussac basque pierreArc xaintrailles cousinot',
  win: { hold: 7 },
  turns: [
    [1, [], W(null, '5월 6일, 배를 이어 다리를 놓고 강을 건넜으나 생장르블랑 요새는 비어 있었다. 더 큰 요새를 칠 힘은 모자라 보여 물러나기로 했다.'), X('aulon', '섬으로 건너는 동안 누군가 뒤를 막아야 합니다. 제가 남겠습니다.')],
    [3, [], W(null, '오귀스탱 요새에서 잉글랜드 군사가 쏟아져 나왔다. 잔과 라 이르가 창을 옆구리에 끼고 맨 먼저 달려들었다.'), W('jeanne', '하느님의 이름으로, 겁내지 말고 나아가요!')],
    [5, [come('infantry-3', 'tallEnglish')], X('laHire', '물러나던 길은 여기까지다. 이제 저놈들이 물러날 차례다!')],
  ],
});

// 같은 날 저녁. 오귀스탱 요새
export const augustins = fight('오귀스탱 요새', 'england', `
  rrrrrr..rrrrrr
  .....f........
  ....ccccccc...
  ....c.....c...
  f...c..c..c...
  ..........c...
  f...c..c..c...
  ....c.....c...
  ....ccccccc...
  .f.........f..
  ..f......f....`, {
  bonus: 11,
  me: [['jeanne', 1, 4], ['aulon', 1, 6], ['partada', 2, 5]],
  foe: [['poynings', 9, 5, 3, 'guard'], ['tallEnglish', 5, 5, 3, 'hold'], ['spear', 3, 4], ['spear', 3, 6], ['archer', 4, 3, 0, 'guard'], ['archer', 4, 7, 0, 'guard'], ['infantry', 6, 4, 0, 'hold'], ['infantry', 6, 6, 0, 'hold'], ['archer', 7, 4, 0, 'guard'], ['cavalry', 2, 1], ['infantry', 8, 5, 0, 'hold']],
  size: [6, 7], spots: [[1, 5], [0, 5], [2, 7], [2, 3]], choose: 'maitreJean laHire pasquerel dunois villars gaucourt florent basque boussac xaintrailles cousinot pierreArc termes',
  win: 'poynings',
  turns: [
    [1, [], W(null, '에스파냐 사람 알폰소와 다른 한 군사가 누가 더 용감한지 다투다가, 손을 맞잡고 울타리까지 달려갔다.'), X('partada', '말은 그만하고 가 보세. 저 울타리 밑에서 가리자고!')],
    [3, [weaken(0.9, 'tallEnglish')], W(null, '크고 힘센 잉글랜드 군사 하나가 문을 막아 아무도 들어가지 못했다. 장 돌롱이 포수 장에게 그를 가리켰다.')],
    [6, [come('infantry-1', 'infantry-2')], W('aulon', '길이 열렸다! 모두 들어가라, 사방에서 쳐라!')],
    [9, [come('infantry-3')], W(null, '장수들이 성으로 돌아가 쉬라고 했다.'), W('jeanne', '우리 군사들을 두고 가자고요?')],
  ],
});

// 5월 7일 낮. 투렐 앞의 흙 요새. 해가 질 때까지 넘지 못했다.
export const boulevard = fight('투렐 앞의 흙 요새', 'england', `
  rrrrrr.rrrrrr
  rrrrcccccrrrr
  rrrrcc.ccrrrr
  rrrrrr.rrrrrr
  ...ccc.ccc...
  ...c.....c...
  ...c.....c...
  f..c.....c..f
  ...ccc.ccc...
  .............
  ..f.......f..
  .............`, {
  me: [['jeanne', 6, 10], ['dunois', 5, 11], ['aulon', 7, 11]],
  foe: [['glasdale', 6, 6, 4, 'hold'], ['moleyns', 6, 3, 4, 'hold'], ['spear', 6, 8], ['infantry', 5, 7], ['infantry', 7, 7], ['archer', 4, 8, 0, 'guard'], ['archer', 8, 8, 0, 'guard'], ['spear', 5, 9], ['spear', 7, 9], ['cavalry', 11, 5], ['cavalry', 1, 5], ['infantry', 6, 5, 0, 'hold']],
  size: [6, 7], spots: [[4, 11], [8, 11], [5, 10], [7, 10]], choose: 'pasquerel laHire maitreJean gaucourt villars xaintrailles florent basque boussac cousinot partada pierreArc termes',
  win: { hold: 9 },
  turns: [
    [1, [], F(null, '5월 7일 아침, 한 장수가 오늘은 쉬자고 했으나 성 사람들이 잔의 집 앞에 모여들었다.'), F('jeanne', '저를 아끼는 사람은 따라오세요!')],
    [3, [come('infantry-1', 'infantry-2')], F(null, '흙벽은 높고 도랑은 깊었다. 스무 번 다가가 스무 번 밀려났다. 잔은 거듭 말했다. “힘내요. 물러나지 말아요. 요새는 곧 여러분 것이에요.”')],
    [5, [weaken(0.92, 'jeanne')], T('jeanne', '사다리를 맨 먼저 세우다가 목과 어깨 사이에 화살을 맞았어요. 다칠 줄은 미리 알고 있었어요.'), W(null, '잔은 겁이 나서 울었다. 주문으로 낫게 해 주겠다는 이가 있었으나 그러느니 죽겠다고 했다. 기름을 바르고 다시 갑옷을 입었다.')],
    [7, [come('glasdale', 'infantry-3')], X('glasdale', '피가 났다! 피를 흘렸으니 마녀의 힘도 끝이다!')],
    [9, [], W(null, '해가 기울어도 벽은 그대로였다. 뒤누아가 물러나자고 하자 잔은 조금만 더 기다려 달라고 했다. 그리고 혼자 포도밭으로 들어가 기도했다.')],
  ],
});

// 같은 날 저녁. 투렐
export const tourelles = fight('깃발이 벽에 닿을 때', 'england', `
  .....c.c.....
  rrrrrr.rrrrrr
  rrrrrr.rrrrrr
  rrrrcccccrrrr
  rrrrc...crrrr
  rrrrcc.ccrrrr
  rrrrrr.rrrrrr
  ...ccc.ccc...
  ...c.....c...
  f..c.....c..f
  ...ccc.ccc...
  .............`, {
  bonus: 12,
  me: [['jeanne', 6, 11], ['aulon', 5, 11], ['basque', 7, 11]],
  foe: [['glasdale', 6, 4, 5, 'guard'], ['moleyns', 6, 7, 4, 'hold'], ['spear', 5, 9], ['spear', 7, 9], ['infantry', 6, 9], ['archer', 4, 10, 0, 'guard'], ['archer', 8, 10, 0, 'guard'], ['infantry', 5, 8, 0, 'hold'], ['infantry', 7, 8, 0, 'hold'], ['archer', 5, 4, 0, 'guard'], ['archer', 7, 4, 0, 'guard'], ['infantry', 6, 5, 0, 'hold']],
  size: [6, 7], spots: [[4, 11], [8, 11], [3, 11], [9, 11]], choose: 'dunois laHire pasquerel maitreJean gaucourt villars xaintrailles florent boussac cousinot partada pierreArc termes',
  win: 'glasdale',
  turns: [
    [1, [], W('jeanne', '바람이 깃발을 요새 쪽으로 날리면, 그때 요새는 여러분 것이에요.'), W(null, '장 돌롱이 바스크라는 군사에게 깃발을 맡기고 도랑으로 뛰어들었다. 깃발이 흔들리자 온 군사가 신호인 줄 알고 몰려들었다.')],
    [4, [startle('england')], W(null, '도랑 끝에 깃발이 서자 잉글랜드 군사들이 떨기 시작했다. 다친 처녀가 다시 돌아온 것이다.')],
    [6, [weaken(0.92, 'infantry-4', 'glasdale')], W('jeanne', '글래스데일! 하늘의 임금께 항복하세요! 당신은 저를 욕했지만, 저는 당신과 당신 군사들의 영혼이 가엾어요.')],
    [9, [come('moleyns', 'infantry-2', 'infantry-3')], W(null, '다리가 무너져 갑옷 입은 사람들이 강에 빠졌다. 글래스데일도 있었다. 잔은 그를 위해 울었다. 그날 밤, 잔의 말대로 다리를 건너 성으로 돌아왔다.')],
  ],
});
