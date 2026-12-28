import { A, D, DESERT, G, HILLS, LAST, SALT, X, come, fight, startle, weaken } from './kit.js';

// 1541~1545년. 소금산맥에서 칼린자르까지

// 1541년 초. 화살과 새끼 호랑이를 보낸 사람들
export const gakkhar = fight('호랑이를 보낸 산', 'tribe', `
  mmmmf....mmmm
  mmm..f...fmmm
  mm...cc....mm
  m....cc.....m
  m..........fm
  mm...ff....mm
  mmmf......mmm
  mm.........mm
  m....rr.....m
  .....rr......
  .....rr......`, {
  me: [['shershah', 3, 9], ['khawasSS', 3, 8]],
  foe: [['sarangSS', 6, 1, 2, 'guard'], ['adamSS', 8, 3, 1], ['archer', 3, 3, 0, 'hold'], ['archer', 10, 3, 0, 'hold'], ['archer', 5, 5, 0, 'hold'], ['cavalry', 6, 4], ['cavalry', 9, 5], ['spear', 4, 4], ['spear', 8, 6], ['infantry', 7, 2], ['horsearcher', 7, 6]],
  size: [7, 8], spots: [[2, 9], [4, 9], [2, 10], [3, 10], [4, 10], [2, 8]], choose: SALT,
  name: '가카르', names: { archer: '벼랑의 활잡이', cavalry: '가카르 기병', spear: '고갯길의 창병', infantry: '고갯길의 보병', horsearcher: '가카르 궁기병' }, win: 'sarangSS',
  turns: [
    [1, [], A(null, '사랑 가카르는 인사하러 오지 않았다. 셰르 샤는 군대를 모두 이끌고 산길을 돌며 카불로 가는 길목에 성을 쌓을 자리를 찾았다.'), X('sarangSS', '화살과 호랑이를 보냈으니 우리 대답은 다 했다. 산은 선물에 없다!'), G('산을 가지러 온 게 아니다. 이 길에 문을 하나 달러 왔다.')],
    [3, [come('cavalry-1', 'cavalry-2', 'horsearcher-1')], X('khawasSS', '위에서 돌이 굴러옵니다! 화살보다 이게 더 아프군요!')],
    [6, [weaken(0.85, 'sarangSS', 'adamSS')], X('adamSS', '형님, 저들이 싸우다 말고 땅을 잽니다. 정말로 여기 살 생각인가 봅니다.')],
  ],
});

// 1543년. 솥을 녹인 포위
export const raisin = fight('솥을 녹여라', 'rajput', `
  mmcccccccccmm
  mmc.......cmm
  mc.........cm
  mc..f...f..cm
  mc.........cm
  mccccc.cccccm
  mm.........mm
  mmf.......fmm
  m...........m
  .............
  .............`, {
  me: [['shershah', 6, 9], ['isaHajibSS', 5, 9]],
  foe: [['puranSS', 6, 2, 3, 'guard'], ['spear', 6, 5, 0, 'guard'], ['spear', 5, 4], ['spear', 7, 4], ['cavalry', 4, 7], ['cavalry', 8, 7], ['infantry', 6, 7], ['archer', 3, 4, 0, 'hold'], ['archer', 9, 4, 0, 'hold'], ['elephant', 6, 3], ['infantry', 4, 2], ['archer', 8, 2, 0, 'hold']],
  size: [7, 8], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: HILLS,
  name: '라이신', win: 'puranSS',
  turns: [
    [1, [], A(null, '셰르 샤는 라이신 성에 아무도 다가가지 말라고 명했다. 그런데 천오백 명이 몰래 나가 성문 앞에서 한낮까지 싸우고 돌아왔다. 왕은 사람들 앞에서 꾸짖고, 며칠 뒤 상을 주었다.'), X('isaHajibSS', '꾸짖으신 분과 상 주신 분이 같은 분 맞습니까?'), A('shershah', '너희 솜씨는 보았다. 이제 내가 이 성에 무엇을 하는지 보아라.')],
    [4, [come('cavalry-1', 'cavalry-2', 'infantry-1')], A(null, '왕은 진영의 놋쇠를 모두 가져오게 했다. 시장의 것도, 천막 안의 솥과 접시와 냄비도 녹아서 박격포가 되었다.'), X('isaHajibSS', '제 국자도 냈습니다. 오늘부터 손으로 먹습니다.')],
    [6, [weaken(0.84, 'puranSS', 'spear-1'), startle('rajput')], X('puranSS', '벽마다 구멍이 났다. 식구들을 안쪽으로 옮겨라. …아직은 아니다, 아직은.')],
  ],
});

// 1544년 초. 말에서 내린 사람들
export const samel = fight('모래로 쌓은 벽', 'rajput', `
  .............
  ..f.......f..
  .............
  .............
  ....f...f....
  .............
  .............
  ..cc.ccc.cc..
  ..c.......c..
  ..c.......c..
  ..c.......c..`, {
  me: [['shershah', 6, 9], ['mahmudGSS', 6, 8]],
  foe: [['jaitaSS', 5, 1, 3, 'advance'], ['kumpaSS', 7, 1, 3, 'advance'], ['spear', 4, 2, 0, 'advance'], ['spear', 6, 2, 0, 'advance'], ['spear', 8, 2, 0, 'advance'], ['cavalry', 2, 2], ['cavalry', 10, 2], ['infantry', 3, 1], ['infantry', 9, 1], ['cavalry', 1, 0], ['cavalry', 11, 0]],
  size: [7, 9], spots: [[5, 8], [7, 8], [5, 9], [7, 9], [4, 8], [8, 8], [6, 10]], choose: DESERT,
  name: '마르와르', win: { hold: 8 }, theme: 'sand',
  turns: [
    [1, [], A(null, '모래땅에서는 흙벽이 서지 않았다. 답을 찾은 사람은 손자 마흐무드였다. 자루에 모래를 담아 쌓은 것이다. 왕 말데브는 떠났지만, 자이타와 쿰파는 떠나지 않았다.'), X('mahmudGSS', '할아버지, 자루가 버틸까요? 제가 꿰맨 것도 있는데요.'), G('네가 꿰맨 자루 뒤에는 내가 서겠다.')],
    [3, [come('cavalry-1', 'cavalry-2')], D(null, '자이타와 쿰파는 의심을 벗으려고 싸웠다. 그들은 말에서 내려 짧은 창과 칼을 들고 걸어 들어왔다.'), X('kumpaSS', '편지에 무어라 적혔든 상관없다. 우리 답장은 여기 있다!')],
    [5, [come('cavalry-3', 'cavalry-4')], X('jaitaSS', '걸어라! 말은 돌아갈 사람에게 필요한 것이다!'), X('mahmudGSS', '앞줄이 밀립니다! 자루가… 자루가 터졌어요!')],
    [7, [weaken(0.84, 'jaitaSS', 'kumpaSS')], G('다리에 힘을 줘라. 저런 사람들과 싸운 이야기는 살아야 할 수 있다.')],
  ],
});

// 1545년 5월 22일. 하늘보다 높이 쌓은 흙산
export const kalinjar = fight('바위산의 칼린자르', 'rajput', `
  mmcccccccccmm
  mc.........cm
  mc...f.f...cm
  mc.........cm
  mccccc.cccccm
  mmm.......mmm
  mm.........mm
  m....mmm....m
  .....m.m.....
  .............
  .............`, {
  me: [['shershah', 6, 9], ['isaHajibSS', 5, 9]],
  foe: [['kiratSS', 6, 1, 4, 'guard'], ['spear', 6, 4, 0, 'guard'], ['spear', 5, 3], ['spear', 7, 3], ['archer', 2, 3, 0, 'hold'], ['archer', 10, 3, 0, 'hold'], ['archer', 4, 2, 0, 'hold'], ['archer', 8, 2, 0, 'hold'], ['infantry', 4, 6], ['infantry', 8, 6], ['cavalry', 6, 6], ['elephant', 6, 2]],
  size: [7, 8], spots: [[7, 9], [4, 9], [8, 9], [5, 10], [6, 10], [7, 10]], choose: LAST,
  name: '칼린자르', names: { infantry: '산길의 보병', spear: '성문의 창병', archer: '바위 위의 활잡이' }, win: 'kiratSS',
  turns: [
    [1, [], A(null, '일곱 달 동안 흙을 쌓았다. 흙산은 마침내 성벽보다 높아져 성안의 골목이 내려다보였다. 5월 22일, 셰르 샤는 아침을 먹고 흙산에 올라 직접 활을 쏘았다.'), A('shershah', '다리야 칸이 오지 않는군. 퍽 늦는다.'), X('isaHajibSS', '화약통을 하나씩 짊어지고 올라옵니다. 넘어지면 큰일이니까요.')],
    [3, [come('infantry-1', 'infantry-2', 'cavalry-1')], X('kiratSS', '일곱 달을 쌓은 산이면 일곱 달은 더 내려다보고만 있어라!')],
    [6, [weaken(0.84, 'kiratSS', 'spear-1')], X('isaHajibSS', '성문 쪽 활이 뜸해졌습니다! 사다리를 앞으로!')],
  ],
});
