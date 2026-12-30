import { F, G, LAST, X, come, fight, weaken } from './kit.js';
import { beat } from '../army.js';

// 『타리크 알파타시』 14장 부기 256~257쪽. 야누전은 1491년 11월 무렵. 앙쿤드의 별도 날짜, 두 곳의 상세 지형·배치는 전하지 않는다.
// 젠네의 병종 외형을 빌리되 야누와 앙쿤드의 수비대를 각각 구별한다.
export const yanu = {
  ...fight('야누의 숲길', 'jenne', `
    ....f.....f....
    ..f.........f..
    .......f.......
    f..f.......f..f
    .....f...f.....
    ..f.........f..
    ....f.....f....
    ...............
    f.............f
    ...............
    ...f.......f...`, {
    name: '야누군',
    me: [['sonniali', 7, 9], ['hunterSN', 6, 9]],
    foe: [['archer', 4, 1, 3, 'guard'], ['archer', 10, 1, 3, 'guard'], ['spear', 3, 2, 1], ['spear', 11, 2, 1], ['spear', 7, 3, 1], ['cavalry', 1, 3], ['cavalry', 13, 3], ['infantry', 4, 4], ['infantry', 10, 4], ['infantry', 6, 5], ['infantry', 8, 5]],
    size: [6, 8], spots: [[8, 9], [5, 9], [9, 9], [6, 10], [8, 10], [7, 10], [5, 10], [9, 10]], choose: LAST,
    win: { hold: 8 },
    turns: [
      [1, [], F(null, '부이라는 고을을 세워 다스린 여인이 있었다. 이름은 야누였다. 그와 손니 알리 사이에 전쟁이 벌어졌다.'), X('hunterSN', '왼쪽 풀숲에서 새가 울면 오른쪽에서 화살이 날아옵니다. 저쪽도 새소리를 쓰네요.'), G('신호를 주고받는 두 궁병을 모두 물려야 한다. 새소리가 그치면 출발해.')],
      [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('hunterSN', '전하, 저 새는 밤에만 웁니다. 양옆에 기병이 있어요.')],
      [6, [weaken(0.88, 'archer-1', 'archer-2')], X('hunterSN', '이젠 저도 대답해 줘야지요. 우리도 똑같은 소릴 내면 자기편을 어떻게 가리겠습니까?')],
    ],
  }),
  win: beat('archer-1', 'archer-2'),
  goal: '목표: 야누군 궁병 두 부대 격파 · 손니 알리가 퇴각하면 패배 · 도전: 장수 전원 생존',
};

export const ankand = fight('배 이백 척', 'jenne', `
  rrrrrrrrrrrrrrr
  rrrr.......rrrr
  rr....f.....rrr
  r............rr
  ...f.......f..r
  ...............
  ..f....f....f..
  f.............f
  ...............
  ...............
  ...............`, {
  name: '앙쿤드',
  me: [['sonniali', 7, 9], ['sorkoSN', 8, 9]],
  foe: [['spear', 7, 1, 3, 'guard'], ['archer', 5, 2, 2], ['archer', 9, 2, 2], ['spear', 6, 3, 1], ['spear', 8, 3, 1], ['infantry', 5, 4], ['infantry', 9, 4], ['cavalry', 1, 4, 1], ['cavalry', 13, 4, 1], ['infantry', 6, 5], ['infantry', 8, 5]],
  size: [6, 8], spots: [[6, 9], [5, 9], [9, 9], [6, 10], [8, 10], [7, 10], [5, 10], [9, 10]], choose: LAST,
  win: { reach: [[6, 1], [7, 1], [8, 1]], to: '북쪽 나루' },
  turns: [
    [1, [], F(null, '손니 알리는 야누의 누이가 세운 앙쿤드를 치려고 배 이백 척을 모았다.'), X('sorkoSN', '물가엔 배가 닿는데 숲 뒤가 안 보입니다. 풀 한 포기만 헤치면 배 한 척 나갈 틈이 있어요.'), G('내가 북쪽 나루까지 가서 자리를 짚어 주지. 내 바가지가 보이면 노를 멈춰.')],
    [3, [come('cavalry-1', 'cavalry-2', 'infantry-1', 'infantry-2')], X('sorkoSN', '배를 묶은 줄이 자꾸 끊어져요. 말이 물을 건너고 있습니다!')],
    [6, [come('spear-2', 'spear-3')], X('sorkoSN', '뱃머리를 가로로 돌려라. 물을 따라 미끄러지면 나루를 놓친다!')],
  ],
});
