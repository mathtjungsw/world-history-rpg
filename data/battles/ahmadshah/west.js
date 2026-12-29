import { A, G, WEST, X, come, fight, startle, weaken } from './kit.js';
// 1749~1751년. 태어난 땅과 겨울의 성
export const herat = fight('계단 쪽 벽', 'khurasan', `
  c...c..c..c...c
  ...............
  .....ccccc.....
  cccc.ccccc.cccc
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  f.............f
  ...............`, {
  region: 'highland',
  me: [['ahmadshah', 7, 8], ['jahanAH', 5, 8]],
  foe: [['amirAH', 7, 1, 2, 'guard'], ['bahbudAH', 9, 4, 1], ['cavalry', 11, 5], ['cavalry', 3, 5], ['musket', 4, 4], ['musket', 10, 4], ['cannon', 5, 1], ['infantry', 6, 4]],
  size: [5, 6], spots: [[6, 8], [8, 8], [9, 8], [6, 9], [7, 9], [8, 9]], choose: WEST.replace(' darweshAH', ''), // 다르웨시 알리 칸은 이 싸움 뒤에 헤라트를 맡은 사람이다
  win: 'bahbudAH amirAH',
  turns: [
    [1, [], A(null, '헤라트. 총독 아미르 칸은 아홉 달을 버티었다. 아흐마드가 태어났다고도 하는 도시였다.'), X('jahanAH', '전하, 여기서 태어나셨다면서요. 문 좀 열어 달라고 해 보시지요.'), G('아기 때 일이라 저쪽이 나를 못 알아보네.')],
    [3, [come('cavalry-1', 'cavalry-2', 'bahbudAH')], X('amirAH', '협상하러 온 사람한테는 차를 줘라! 사다리를 들고 온 사람한테는 돌을 주고!')],
    [5, [startle('khurasan'), weaken(0.82, 'bahbudAH', 'amirAH')], A(null, '말이 오가는 사이, 밤에 병사들이 계단 쪽 벽을 타고 올라가 성문을 안에서 열었다.'), G('문은 열었다. 이제 병사들 손을 막아라. …막으라고 했다!')],
  ],
});
export const nisha = fight('덮어 둔 구덩이', 'khurasan', `
  c...c.....c...c
  ...............
  cccc.ccccc.cccc
  .......m.......
  ...............
  .ff.........ff.
  ...............
  ...............
  ...............
  m.............m
  mmm.........mmm`, {
  region: 'highland',
  me: [['ahmadshah', 7, 4], ['shahwaliAH', 5, 4]],
  foe: [['abbasAH', 7, 1, 2], ['jafarAH', 7, 9, 2, 'guard'], ['cavalry', 11, 6], ['cavalry', 3, 6], ['musket', 4, 1], ['musket', 10, 1], ['infantry', 9, 8, 0, 'guard'], ['spear', 5, 8, 0, 'guard'], ['cavalry', 12, 8], ['musket', 8, 10]],
  size: [5, 6], spots: [[6, 4], [8, 4], [9, 4], [6, 5], [7, 5], [8, 5]], choose: WEST,
  win: 'jafarAH', // 자파르 칸은 이 포위에서 죽었다. 남쪽 길목에 세운 것은 각색이다
  turns: [
    [1, [], A(null, '니샤푸르의 새 총독 압바스 쿨리 칸은 열여덟 살이었다. 삼촌과 싸운 척하며 시간을 끌었고, 그사이 눈이 왔다. 북쪽 벽이 뚫린 날, 그 안쪽에는 밤새 판 구덩이가 덮여 있었다.'), X('shahwaliAH', '들어간 병사들이 안 보입니다! 벽 안에 바닥이 없습니다!'), G('…저 나이에 구덩이라. 나는 저 나이에 감옥에 있었는데.')],
    [3, [come('cavalry-1', 'cavalry-2', 'cavalry-3')], X('abbasAH', '기도가 끝났다. 이제 나도 간다! 삼촌, 진짜로 화내신 건 아니지요?')],
    [5, [come('abbasAH', 'jafarAH')], A(null, '성안과 성 밖에서 한꺼번에 밀려왔다. 아흐마드는 포위를 풀고 눈길로 물러났다.'), G('대포는 두고 간다. 사람을 태워라. 대포는 안 춥다!')],
  ],
});
export const cannon = fight('딱 한 번 쏜 대포', 'khurasan', `
  c...c.....c...c
  ...............
  .....ccccc.....
  cccc.ccccc.cccc
  ...............
  ...............
  ..f.........f..
  ...............
  ...............
  f.............f
  ...............`, {
  region: 'highland',
  me: [['ahmadshah', 7, 8], ['ustadAH', 7, 7]],
  foe: [['abbasAH', 7, 1, 2, 'guard'], ['wallAH', 6, 4, 2], ['cavalry', 11, 5], ['cavalry', 3, 5], ['musket', 4, 4], ['musket', 10, 4], ['cannon', 9, 1], ['spear', 8, 4], ['infantry', 5, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [5, 8], [6, 9], [7, 9], [8, 9]], choose: WEST,
  win: 'wallAH abbasAH',
  turns: [
    [1, [], A(null, '1751년, 다시 니샤푸르. 기병들이 저마다 쇳덩이를 안장에 싣고 왔다. 성 앞에서 녹여 커다란 대포 하나를 부어 만들었다.'), X('ustadAH', '전하, 금이 좀 갔습니다. 한 번은 됩니다. 두 번은 저도 모릅니다.'), G('저쪽은 그걸 모르지?')],
    [3, [come('cavalry-1', 'cavalry-2', 'wallAH')], A(null, '첫 포탄이 벽을 뚫고 집 여러 채를 무너뜨렸다. 대포도 함께 터졌다.'), X('ustadAH', '표정 관리하십시오! 다들 태연하게! 다음 포탄을 고르는 척하십시오!')],
    [5, [startle('khurasan'), weaken(0.82, 'wallAH', 'abbasAH')], A(null, '대포가 터진 줄 모르는 시민들이 문을 열겠다고 했다. 젊은 총독은 끝까지 막으려다 붙잡혔다.'), X('abbasAH', '잠깐, 저 대포 이상하다! 왜 다들 저쪽을 안 보게 막고 서 있지?')],
  ],
});
