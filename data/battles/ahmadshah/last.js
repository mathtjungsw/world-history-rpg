import { A, G, LATE, N, X, come, fight, startle, weaken } from './kit.js';
// 1762~1770년. 잡히지 않는 사람들과 마지막 출전
export const amritsar = fight('등불 없는 등불 명절', 'misl', `
  f.............f
  ...............
  .....w...w.....
  .....www.w.....
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  f.............f`, {
  me: [['ahmadshah', 7, 8], ['jahanAH', 5, 8]],
  foe: [['jassaAH', 7, 1, 2], ['charhatAH', 3, 2, 1], ['cavalry', 11, 2], ['cavalry', 1, 3], ['cavalry', 13, 4], ['musket', 4, 1], ['musket', 10, 1], ['horsearcher', 12, 1], ['spear', 8, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [9, 8], [4, 8], [6, 9], [7, 9], [8, 9]], choose: LATE,
  names: { cavalry: '시크 기병', horsearcher: '시크 말 탄 총잡이' },
  win: { hold: 8 },
  turns: [
    [1, [], A(null, '1762년 10월, 디왈리 전날의 암리차르. 봄에 무너진 사원 둘레로 시크 사람들이 모였다. 왕이 화해하자고 보낸 사절은 쫓겨났다.'), X('jassaAH', '돌은 우리가 다시 쌓겠소. 그 전에 할 얘기가 있소.'), G('…사절을 다시 보낼 때가 아니군. 줄을 맞춰라.')],
    [3, [come('cavalry-1', 'cavalry-2', 'charhatAH')], X('charhatAH', '여덟 달 전 일을 잊은 줄 알았느냐! 우리 할머니도 거기 계셨다!')],
    [6, [come('jassaAH', 'cavalry-3', 'horsearcher-1')], A(null, '싸움은 아침부터 달 없는 밤까지 이어졌다. 왕은 어둠을 틈타 라호르로 물러났다.'), G('등불을 켜지 마라. …오늘은 저 사람들의 명절이었지.')],
  ],
});
export const beas = fight('산처럼 서라', 'misl', `
  ...............
  .f...........f.
  ...............
  f.............f
  ...............
  ....f.....f....
  ...............
  ...............
  .f...........f.
  rrrwwrrrrrwwrrr
  ...............`, {
  me: [['ahmadshah', 7, 6], ['nasirAH', 3, 6]],
  foe: [['jassaAH', 7, 1, 2], ['charhatAH', 3, 1, 1], ['hariAH', 11, 1, 1], ['cavalry', 1, 2], ['cavalry', 13, 2], ['cavalry', 5, 2], ['musket', 9, 2], ['musket', 6, 0], ['horsearcher', 12, 4]],
  size: [6, 8], spots: [[6, 6], [8, 6], [4, 6], [10, 6], [11, 6], [6, 7], [8, 7], [7, 7], [5, 7]], choose: LATE,
  names: { cavalry: '시크 기병', horsearcher: '시크 말 탄 총잡이' },
  win: { hold: 9 },
  turns: [
    [1, [], N(null, '1765년 봄, 군대가 수틀레지강을 건너 집으로 가는 길이었다. 이튿날부터 시크 기병이 길을 막았다. 싸움은 이레 동안 되풀이되었다.'), N('ahmadshah', '산처럼 그 자리에 서서 저들이 오게 두어라.'), X('nasirAH', '산은 답답합니다, 전하. 저는 바람 쪽이 좋은데요.')],
    [3, [come('cavalry-1', 'cavalry-3', 'hariAH')], N(null, '나시르 칸이 달아나는 상대를 쫓다가 에워싸였다. 왕은 사람을 보내 자리를 지키라고 다시 일렀다.'), X('hariAH', '따라와라! 조금만 더! 여기 경치가 좋다!')],
    [6, [come('jassaAH', 'charhatAH', 'cavalry-2')], N(null, '쏘고, 달아나고, 돌아와 다시 쏘았다. 따라간 시인은 “저들의 달아남은 달아남이 아니니, 두 번째를 조심하라”고 적었다.'), X('jassaAH', '왕이여, 또 왔소? 이번에도 배웅은 우리가 하겠소!')],
  ],
});
export const mashhad = fight('대포를 쏘지 않은 성', 'khurasan', `
  c...c..c..c...c
  ...............
  cccc.ccccc.cccc
  ...............
  ...............
  .f...........f.
  ...............
  ...............
  ...............
  f.............f
  ...............`, {
  region: 'highland',
  me: [['ahmadshah', 7, 8], ['jahanAH', 5, 8], ['nasirAH', 9, 8]],
  foe: [['nasrullahAH', 7, 1, 2, 'guard'], ['alimardanAH', 13, 4, 2, 'guard'], ['cavalry', 10, 4], ['cavalry', 4, 4], ['cavalry', 13, 7], ['musket', 4, 1], ['musket', 10, 1], ['spear', 6, 3], ['cannon', 9, 1]],
  size: [5, 7], spots: [[6, 8], [8, 8], [6, 9], [7, 9], [8, 9], [4, 9], [10, 9]], choose: LATE,
  win: 'alimardanAH nasrullahAH',
  turns: [
    [1, [], A(null, '1770년, 마슈하드. 샤 루흐의 아들 나스룰라가 성문을 닫고, 틈만 나면 기병을 몰고 뛰쳐나왔다. 왕은 성안에 거룩한 무덤이 있다며 대포를 쏘지 못하게 했다.'), X('jahanAH', '전하, 대포를 멀리서 끌고 왔는데 쳐다만 보십니까?'), G('저 안에는 대포로 맞히면 안 되는 분이 계시네.')],
    [3, [come('cavalry-1', 'cavalry-2', 'nasrullahAH')], X('nasrullahAH', '우리 증조할아버지가 나디르 샤다! 당신도 그 밑에 있었다며!')],
    [5, [come('alimardanAH', 'cavalry-3'), startle('khurasan'), weaken(0.82, 'alimardanAH', 'nasrullahAH')], A(null, '타바스에서 온 알리 마르단 칸의 원군은 자한 칸과 나시르 칸이 막았다. 원군의 대장은 싸우다 죽었다.'), G('…그래, 그분 밑에 있었지. 귀에 표시도 있다. 부탁도 받았고.')],
  ],
});
