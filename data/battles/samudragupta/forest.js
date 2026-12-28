import { D, G, K, P, SOUTH, X, but, come, fight, startle, weaken } from './kit.js';

// 345년 무렵으로 가정한 남쪽 원정의 첫 부분. 코살라에서 큰 숲을 지나 마하나디강까지

// 기둥 글 19줄. 코살라의 마헨드라
export const kosala = fight('남쪽 길의 첫 이름', 'kosala', `
  ...f....mm....
  .........m....
  .ccccc........
  .c...c....f...
  .c...c........
  .cc.cc........
  ........f.....
  ..............
  .f..........f.
  ....f.........
  ..............
  ..............`, {
  me: [['samudragupta', 6, 10], ['dhruvabhutiSG', 5, 10]],
  foe: [['mahendraSG', 3, 3, 1, 'hold'], ['ferryHeadSG', 7, 4, 1], ['spear', 2, 4, 0, 'guard'], ['spear', 4, 4, 0, 'guard'], ['archer', 2, 3, 0, 'guard'], ['archer', 4, 3, 0, 'guard'], ['elephant', 8, 5], ['infantry', 3, 7], ['infantry', 10, 5]],
  size: [4, 6], spots: [[4, 10], [7, 10], [8, 10], [5, 11], [6, 11]], choose: but(SOUTH, 'dhruvabhutiSG'),
  win: 'ferryHeadSG mahendraSG',
  turns: [
    [1, [], P(null, '남쪽 길의 왕들 이름은 코살라의 마헨드라로 시작한다.'), K(null, '이 코살라는 갠지스 쪽이 아니라 남쪽의 코살라다. 뒷날의 도읍은 오늘날의 시르푸르였다.'), X('dhruvabhutiSG', '전하, 저 성은 낮고 코끼리는 높습니다. 저는 늘 반대로 해 달라고 빌었는데요.'), G('높은 것부터 지나가게 두고 낮은 데로 들어가세.')],
    [3, [come('elephant-1', 'infantry-1', 'infantry-2')], X('ferryHeadSG', '이 강은 비가 오면 바다가 된다! 비가… 안 오는구나.')],
    [6, [weaken(0.84, 'mahendraSG', 'ferryHeadSG')], X('mahendraSG', '갠지스에서 여기까지 걸어왔단 말이냐. 신발은 몇 켤레나 버렸느냐.')],
  ],
});

// 기둥 글 19줄. 큰 숲, 마하칸타라의 비야그라라자
export const mahakantara = fight('호랑이라는 이름의 왕', 'atavi', `
  fff....fffff.
  ff......ffff.
  f...ff....ff.
  ...ffff......
  ....ff....f..
  f..........ff
  ff....f....ff
  f....fff.....
  ......f......
  ..........f..
  .f...........
  .............`, {
  name: '큰 숲',
  me: [['samudragupta', 6, 10], ['dhanakaSG', 7, 10]],
  foe: [['vyaghraSG', 5, 1, 1], ['honeyHeadSG', 9, 3, 1], ['archer', 3, 3], ['archer', 8, 2], ['archer', 7, 4], ['infantry', 1, 5], ['infantry', 11, 5], ['spear', 4, 2, 0, 'guard'], ['spear', 6, 2, 0, 'guard']],
  size: [4, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: but(SOUTH, 'dhanakaSG'),
  win: 'honeyHeadSG vyaghraSG',
  turns: [
    [1, [], P(null, '코살라 다음에 나오는 이름은 마하칸타라의 비야그라라자다. ‘큰 숲’의 ‘호랑이 왕’이라는 뜻이다.'), D(null, '분델칸드에 글을 남긴 바카타카의 신하 비야그라와 같은 사람이라고도 하고, 오리사 남쪽 숲의 왕이라고도 한다.'), X('dhanakaSG', '활줄이 눅눅합니다. 비나 줄도 그렇고요. 이 숲은 소리를 먹습니다.'), G('그럼 소리 내지 말고 가세. 호랑이도 그렇게 한다더군.')],
    [3, [come('infantry-1', 'infantry-2', 'archer-1')], X('honeyHeadSG', '저 사람들 벌집 옆으로 간다! 말해 줘야 하나? …말해 주지 말자.')],
    [6, [startle('atavi'), weaken(0.84, 'vyaghraSG', 'honeyHeadSG')], X('vyaghraSG', '호랑이는 한 마리면 숲이 꽉 찬다. 그대까지 들어올 자리는 없다.')],
  ],
});

// 기둥 글 19줄. 카우랄라의 만타라자
export const kaurala = fight('강이 넓어지는 곳', 'kalinga', `
  ....f......f..
  ..............
  .f............
  ........f.....
  ..............
  ssss......ssss
  sssss....sssss
  .sss......ssss
  ...........ss.
  ....f.........
  ..............
  ..............`, {
  name: '카우랄라',
  me: [['samudragupta', 6, 10], ['virakaSG', 7, 10]],
  foe: [['mantaSG', 7, 1, 1, 'hold'], ['raftHeadSG', 7, 4, 1], ['spear', 5, 4], ['spear', 8, 4], ['archer', 4, 3], ['archer', 10, 3], ['infantry', 6, 3], ['elephant', 9, 2], ['infantry', 2, 3], ['archer', 6, 1, 0, 'guard']],
  size: [4, 6], spots: [[5, 10], [8, 10], [5, 11], [6, 11], [7, 11]], choose: but(SOUTH, 'virakaSG'),
  win: 'raftHeadSG mantaSG',
  turns: [
    [1, [], P(null, '세 번째 이름은 카우랄라의 만타라자다.'), D(null, '카우랄라가 어디인지는 의견이 갈린다. 마하나디강 가의 손푸르 둘레라는 설을 따라 강이 넓어지는 곳에 싸움터를 놓았다.'), X('virakaSG', '건널 데가 저기 한 군데뿐입니다. 저쪽도 그걸 압니다.'), G('다 아는 길이면 숨길 것도 없지. 천천히, 빽빽하게 가세.')],
    [3, [come('spear-1', 'spear-2', 'infantry-2')], X('raftHeadSG', '뗏목을 다 이쪽에 매 놨다. 저쪽에는 한 척도 없다. 하하, 그런데 걸어오네?')],
    [6, [weaken(0.84, 'mantaSG', 'raftHeadSG')], X('mantaSG', '강이 우리 성벽이었는데. 가뭄에는 성벽도 마르는구나.')],
  ],
});
