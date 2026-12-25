import { G, J, LAST, LIAO, M, X, by, come, startle, war, weaken } from './kit.js';

// 1621년 3월 13일. 선양.
export const shenyang = war('함정과 말뚝의 선양', 'daming', `
  ffm.....ccccc
  f....r..c...c
  .....r..c...c
  .....r..c...c
  .............
  .....r..c...c
  .....r..c...c
  f....r..c...c
  rrrrrr..ccccc`, {
  me: [['nurhaci', 1, 4]],
  foe: [['heshixian', 8, 4, 4], ['youshigong', 11, 4, 2, 'hold'], ['cavalry', 7, 3], ['cavalry', 7, 5], ['spear', 6, 4], ['infantry', 7, 2], ['infantry', 7, 6], ['cannon', 10, 3, 0, 'hold'], ['cannon', 10, 5, 0, 'hold'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['spear', 9, 4, 0, 'guard']],
  size: [8, 10], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [3, 4], [0, 4], [3, 3], [3, 5]], choose: `eidu ${LIAO}`,
  win: 'heshixian youshigong',
  turns: [
    [1, [], J(null, '성 밖에는 말뚝을 박고 수숫대로 덮은 함정이 있고, 그 안에 해자가 겹겹이 있었다. 성 위에는 화포가 가득했다.'), M('하세현')(null, '하세현은 날래지만 가볍고 술을 좋아했다. 아침에 술을 마시고 집안 군사 천 명을 이끌고 나와 “적을 다 없애고 돌아오겠다”고 했다.'), G('지는 척 물러나라. 술기운이 다리까지 내려올 때쯤 돌아서면 된다.')],
    [5, [weaken(0.86, 'heshixian')], M('하세현')('heshixian', '나는 대장이 되어 성을 지키지 못했다. 무슨 낯으로 원 경략을 보겠느냐!'), M('하세현')(null, '열네 군데 화살을 맞고도 쇠 채찍을 휘두르며 싸우다 말에서 떨어져 죽었다.')],
    [9, [startle('daming'), weaken(0.86, 'youshigong')], M('하세현')(null, '항복해 성에 들어와 있던 사람들이 조교의 줄을 끊었다. 우세공은 군사를 이끌고 구하러 나왔다가 함께 죽었다.')],
  ],
});

// 같은 날. 훈허 북쪽의 사천 군사.
export const whitePikes = war('흰 창대의 군사', 'daming', `
  ffff.....rr..
  ff.......rr..
  .........r...
  ....f....r...
  .............
  .............
  ....f....r...
  .........r...
  ff.......rr..
  ffff.....rr..`, {
  me: [['nurhaci', 1, 4]],
  foe: [['qinbangping', 7, 4, 4, 'guard'], ['zhoudunji', 7, 5, 3, 'guard'], ['spear', 6, 3, 1, 'guard'], ['spear', 6, 4, 1, 'guard'], ['spear', 6, 5, 1, 'guard'], ['spear', 6, 6, 1, 'guard'], ['spear', 8, 3, 0, 'guard'], ['spear', 8, 6, 0, 'guard'], ['archer', 8, 4, 0, 'guard'], ['archer', 8, 5, 0, 'guard']],
  names: { spear: '흰 창대의 사천 군사', archer: '사천 궁병' },
  size: [8, 10], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [3, 4], [0, 4], [3, 5], [2, 6]], choose: `eidu ${LIAO}`,
  win: 'qinbangping zhoudunji',
  turns: [
    [1, [], M('동중규')('zhoudunji', '선양을 구하지 못한다면, 우리가 여기서 세 해 동안 무엇을 한 것이냐!'), J(null, '대나무 자루의 긴 창과 큰 칼을 들고, 쇠투구 위에 솜투구를, 쇠갑옷 위에 솜갑옷을 겹쳐 입었다.')],
    [4, [], M('동중규')(null, '진방병이 진을 다 치기도 전에 후금 군사가 쳐들어왔으나, 물리치고 다시 물리치기를 세 번이나 했다.'), G('방패 수레를 기다리지 않고 들어간 것이 누구냐. …물러서지는 마라. 뒤의 군사를 붙여라.')],
    [8, [startle('daming'), weaken(0.86, 'qinbangping', 'zhoudunji')], M('동중규')(null, '요동에서 싸움이 난 뒤로 장수와 군사가 바람만 보고도 무너졌는데, 오직 이날 만여 명이 수만 명과 맞섰다. 졌으나 모두 장하게 여겼다.')],
  ],
});

// 해 질 녘. 훈허 남쪽 절강 군사의 수레 진.
export const zheCamp = war('화약이 떨어질 때까지', 'daming', `
  rrrr..rrrrrrr
  ..rr...rr....
  .......ccccc.
  .f.....c...c.
  ...........c.
  ...........c.
  .f.....c...c.
  .......ccccc.
  ff..........f
  fff.......fff`, {
  me: [['nurhaci', 1, 4]],
  foe: [['tongzhongkui', 10, 4, 4, 'hold'], ['qijin', 8, 5, 3, 'guard'], ['chence', 8, 3, 3, 'guard'], ['cannon', 9, 3, 0, 'hold'], ['cannon', 9, 6, 0, 'hold'], ['musket', 7, 3, 0, 'guard'], ['musket', 7, 6, 0, 'guard'], ['musket', 8, 4, 0, 'guard'], ['spear', 7, 4, 1, 'guard'], ['spear', 7, 5, 1, 'guard'], ['spear', 9, 5, 0, 'guard']],
  names: { spear: '절강 장창병', musket: '절강 총병', cannon: '절강 화포 수레' },
  size: [8, 10], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [3, 4], [0, 4], [3, 5], [2, 6]], choose: `eidu ${LIAO}`,
  win: 'tongzhongkui',
  turns: [
    [1, [], J(null, '강 남쪽 오 리에 보병이 수레와 화포를 벌이고, 참호를 파고, 수숫대로 울타리를 엮어 진흙을 발라 놓았다.'), G('해가 진다. 저 사람들은 구원이 올 것을 믿지 않으면서도 달아나지 않는구나.')],
    [5, [weaken(0.9, 'chence')], M('동중규')(null, '화기에 많은 사람이 다치고 죽었다. 화약이 떨어지자 짧은 칼로 맞붙었고, 진책이 먼저 죽었다.')],
    [9, [startle('daming'), weaken(0.86, 'tongzhongkui', 'qijin')], M('동중규')(null, '동중규가 떠나려 하자 척금이 말렸다. 동중규는 돌아와 싸우다가 화살이 다하자 칼을 휘둘러 열일곱 사람을 죽였고, 만 발의 화살이 한꺼번에 쏟아졌다.')],
  ],
});

// 1621년 3월 19일. 랴오양성 밖.
export const liaoyangField = war('랴오양성 밖의 다섯 총병', 'daming', `
  ffff......mmm
  ff.........mm
  f...f......cc
  ...........c.
  .............
  .............
  ...........c.
  f...f......cc
  rr.........mm
  rrrr......mmm`, {
  me: [['nurhaci', 1, 4], ['hongtaiji', 2, 5]],
  foe: [['libingcheng', 10, 4, 3], ['houshilu', 10, 6, 3], ['liangzhongshan', 9, 5, 2], ['cavalry', 7, 3], ['cavalry', 7, 6], ['infantry', 8, 4], ['infantry', 8, 5], ['musket', 9, 3], ['musket', 9, 6], ['cannon', 11, 4, 0, 'hold'], ['cannon', 11, 5, 0, 'hold'], ['spear', 8, 7]],
  size: [8, 10], spots: [[2, 3], [2, 4], [1, 5], [1, 3], [1, 6], [3, 4], [0, 4], [2, 6]], choose: `eidu ${LIAO.replace('hongtaiji ', '')}`,
  win: 'libingcheng houshilu',
  turns: [
    [1, [], J(null, '명나라는 태자하의 물을 해자에 채우고 성 위에 화포를 늘어놓았다. 다섯 총병이 오만 명을 이끌고 성 밖 오 리에 진을 쳤다.'), J('nurhaci', '내가 이미 군사를 보내 치게 했다. 너는 앞으로 가지 말고 성가에 서서 지켜보아라.'), by('hongtaiji')('지켜보는 일은 뒤에 오는 붉은 깃발에게 시키십시오. 저는 가겠습니다.')],
    [5, [come('spear-1')], J(null, '누르하치가 사람을 보내 말렸으나 홍타이지는 끝내 듣지 않았다. 하는 수 없이 노란 깃발 두 부대를 붙여 돕게 했다.')],
    [8, [startle('daming'), weaken(0.86, 'libingcheng', 'houshilu')], J(null, '홍타이지가 적의 왼쪽을 뚫고 예순 리를 쫓아 안산까지 갔다가 돌아왔다.')],
  ],
});

// 3월 21일. 랴오양성.
export const liaoyangWall = war('수문을 막고 다리를 빼앗다', 'daming', `
  ff..r...ccccc
  f...r...c...c
  ....r...c...c
  ........c...c
  .............
  ........c...c
  ....r...c...c
  f...r...c...c
  ff..r...ccccc`, {
  me: [['nurhaci', 1, 4]],
  foe: [['yuanyingtai', 11, 4, 4, 'hold'], ['liangzhongshan', 7, 4, 2], ['spear', 7, 3], ['spear', 7, 5], ['cavalry', 7, 1], ['cavalry', 7, 7], ['cannon', 10, 2, 0, 'hold'], ['cannon', 10, 6, 0, 'hold'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['archer', 9, 4, 0, 'guard'], ['infantry', 10, 4, 0, 'guard']],
  names: { cannon: '성 위의 화포' },
  size: [8, 10], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [3, 4], [0, 4], [3, 3], [3, 5]], choose: `eidu ${LIAO}`,
  win: 'yuanyingtai',
  turns: [
    [1, [], J('nurhaci', '성을 두른 물에는 서쪽에 수문이 있고 동쪽에 들어오는 구멍이 있다. 왼쪽 군사는 서쪽을 파고, 오른쪽 군사는 동쪽을 막아라.'), J(null, '왼쪽에서 사람이 왔다. “수문은 파기 어려우나 다리는 빼앗을 수 있겠습니다.” 누르하치가 답했다. “그러면 빼앗아 보아라.”')],
    [5, [come('archer-1')], J(null, '저물녘 서쪽 성벽에 올랐다. 밤새 성안에서 횃불을 들고 거리마다 싸웠다.')],
    [9, [startle('daming'), weaken(0.84, 'yuanyingtai')], J(null, '원응태는 성 동북쪽 누각에서 싸움을 지휘하다 성이 깨지자 불을 지르고 죽었다. 남은 사람들은 머리를 깎고 항복했다.')],
  ],
});

// 1622년 정월. 서평보.
export const xiping = war('서평보의 삼천 명', 'daming', `
  ff......ccccc
  f.......c...c
  ....f...c...c
  ........c...c
  .............
  ........c...c
  ....f...c...c
  f.......c...c
  ff......ccccc`, {
  theme: 'snow', me: [['nurhaci', 1, 4]],
  foe: [['luoyiguan', 11, 4, 4, 'hold'], ['heiyunhe', 7, 4, 2], ['cavalry', 7, 3], ['cavalry', 7, 5], ['cannon', 10, 3, 0, 'hold'], ['cannon', 10, 5, 0, 'hold'], ['cannon', 10, 2, 0, 'hold'], ['musket', 9, 3, 0, 'guard'], ['musket', 9, 5, 0, 'guard'], ['spear', 9, 4, 0, 'guard'], ['archer', 9, 6, 0, 'guard']],
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 3], [3, 5]], choose: LIAO,
  win: 'luoyiguan',
  turns: [
    [1, [], M('나일관')(null, '나일관은 삼천 명으로 서평보를 지켰다. 가벼이 나가 싸우지 말라고 했으나 흑운학은 듣지 않고 나갔다가 이튿날 져서 죽었다.'), G('깃발을 세워 항복하라고 해라. 저런 사람이라면 대답은 뻔하지만, 그래도 물어는 보아야지.')],
    [5, [come('archer-1')], M('나일관')(null, '화포로 쏘아 다친 사람이 셀 수 없었다. 나일관은 날아온 화살에 눈을 맞아 더 싸울 수 없게 되었다.')],
    [9, [startle('daming'), weaken(0.84, 'luoyiguan')], M('나일관')('luoyiguan', '신의 힘이 다했습니다.'), M('나일관')(null, '화약도 화살도 돌도 다하자, 북쪽을 향해 두 번 절하고 스스로 목숨을 끊었다.')],
  ],
});

// 같은 날. 광녕에서 온 구원군 삼만.
export const pingyang = war('진을 칠 틈도 없이', 'daming', `
  fff.......fff
  ff.........ff
  .............
  ....r........
  ....r........
  .............
  .......r.....
  .......r.....
  ff.........ff
  fff.......fff`, {
  theme: 'snow', me: [['nurhaci', 2, 4]],
  foe: [['liuqu', 9, 4, 4], ['qibingzhong', 9, 6, 3], ['cavalry', 7, 3], ['cavalry', 7, 5], ['infantry', 8, 4], ['infantry', 8, 5], ['musket', 9, 3], ['musket', 9, 5], ['cannon', 10, 4], ['spear', 8, 2], ['cavalry', 10, 7], ['sundegong', 11, 5, 0, 'hold']],
  size: [7, 9], spots: [[1, 3], [2, 3], [3, 5], [2, 5], [1, 4], [1, 5], [1, 6], [2, 6]], choose: LIAO,
  win: 'liuqu qibingzhong',
  turns: [
    [1, [], J(null, '아직 군사를 거두지도 않았는데 삼만 명이 왔다는 소식이 왔다. 줄을 맞출 틈도 없이 저마다 뛰어들었다.'), G('줄은 싸우면서 맞춰라! 저쪽도 숨이 찬 것은 마찬가지다.')],
    [4, [weaken(0.9, 'liuqu')], M('나일관')(null, '앞장섰던 손득공은 딴마음이 있어 유거와 기병충을 앞으로 밀어 놓고 먼저 달아났다. 뒤의 군사가 그것을 보고 함께 무너졌다.')],
    [7, [startle('daming'), weaken(0.86, 'qibingzhong')], M('나일관')(null, '유거가 싸우다 죽고, 기병충은 칼 두 번과 화살 세 대를 맞고 빠져나갔으나 길에서 죽었다. 이틀 뒤 광녕이 싸우지 않고 열렸다.')],
  ],
});

// 1626년 정월. 영원성. 이기지 못하고 돌아선 싸움이다.
export const ningyuan = war('영원성의 붉은 대포', 'daming', `
  mm......ccccc
  m.......c...c
  ....f...c...c
  ........c...c
  ........c...c
  ........c...c
  ....f...c...c
  .r......c...c
  rr......ccccc`, {
  theme: 'snow', me: [['nurhaci', 2, 4]],
  foe: [['yuanchonghuan', 10, 4, 5, 'hold'], ['mangui', 9, 3, 3, 'guard'], ['zudashou', 9, 5, 3, 'guard'], ['cannon', 8, 2, 1, 'guard'], ['cannon', 8, 6, 1, 'guard'], ['musket', 8, 3], ['musket', 8, 5], ['archer', 8, 4], ['infantry', 7, 1], ['infantry', 7, 7], ['spear', 9, 4, 0, 'guard']],
  names: { cannon: '홍이포', infantry: '성 밖으로 내려온 군사' },
  size: [7, 9], spots: [[1, 3], [2, 3], [3, 4], [2, 5], [1, 5], [1, 4], [0, 4], [3, 3]], choose: LAST,
  win: { hold: 8 },
  turns: [
    [1, [], J('yuanchonghuan', '이곳은 한이 버린 땅을 내가 되찾은 것이니 죽음으로 지키는 것이 마땅하다. 이십만이라 하나 거짓이다. 십삼만인 줄 이미 안다. 그래도 적다고 여기지는 않겠다.'), G('땅이 얼어 곡괭이가 튕겨 나온다. 벽에 구멍을 내도 무너지지를 않는구나.')],
    [4, [come('cannon-1', 'cannon-2')], M('원숭환')(null, '원숭환은 복건 군사 나립에게 서양 대포를 쏘게 하여 성 밖의 군사를 다치게 했다.')],
    [7, [], J(null, '이틀을 쳤으나 끝내 이기지 못하고 군사를 거두었다.'), J(null, '스물다섯 살부터 싸워 이기지 못한 적이 없었는데, 오직 영원성 하나가 떨어지지 않으니 크게 분한 마음을 품고 돌아왔다.')],
  ],
});

// 1626년 4월. 마지막 출정. 할하의 낭누크.
export const kalka = war('시라무렌으로 가는 길', 'mongol', `
  ....ff.......
  .f...........
  ..........f..
  ......r......
  .....rr......
  .....r.......
  .............
  .f........f..
  ....ff.......`, {
  name: '할하', me: [['nurhaci', 1, 4], ['hongtaiji', 3, 4]],
  foe: [['nangnuk', 10, 4, 5], ['horsearcher', 8, 2], ['horsearcher', 8, 6], ['horsearcher', 8, 4], ['cavalry', 7, 3], ['cavalry', 7, 5], ['horsearcher', 9, 3], ['horsearcher', 9, 5], ['cavalry', 11, 2, 0, 'hold'], ['cavalry', 11, 6, 0, 'hold'], ['cavalry', 9, 1]],
  size: [7, 9], spots: [[2, 3], [2, 4], [2, 5], [1, 3], [1, 5], [0, 4], [3, 3]], choose: LAST.replace('hongtaiji ', ''),
  win: 'nangnuk', bonus: 10,
  turns: [
    [1, [], J(null, '함께 싸우고 함께 화해하자던 할하의 다섯 부가 약속을 어기자, 누르하치는 다시 말에 올라 랴오허를 건넜다. 예순여덟 살이었다.'), G('등은 아프고 무릎은 삐걱거린다만, 말에 오르면 다 잊는다. 이상한 일이지.')],
    [4, [come('cavalry-3')], X('nangnuk', '저 노인은 성벽 밑에서 끙끙대고 있다던데? 벌써 여기까지 왔다고?')],
    [7, [startle('mongol'), weaken(0.84, 'nangnuk')], J(null, '낭누크는 싸우며 달아났으나, 등 뒤에 갑자기 나타난 홍타이지의 화살에 말에서 떨어졌다.')],
  ],
});
