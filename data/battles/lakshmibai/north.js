import { D, F, G, N, REBELS, X, come, fight, startle, weaken } from './kit.js';
import { disputed, record } from '../../stories/lines.js';

// 1858년 4월부터 6월까지. 잔시를 떠난 뒤의 싸움. 포리스트의 『인도 반란사』와 센의 『1857년』, 도드의 『인도 반란의 역사』를 따른다.

// 1858년 4월 5일. 반데르의 아침
export const bhander = fight('먹다 만 아침', 'raj', `
  f...cc......f
  ....cc...f...
  ..f..........
  .............
  ....f....f...
  .............
  .f......f....
  ....cc.......
  ff..cc.....ff`, {
  me: [['lakshmibai', 9, 4], ['mundar', 10, 5]],
  foe: [['dowkerW', 1, 4, 3], ['forbesW', 1, 1, 2, 'guard'], ['cavalry', 2, 3], ['cavalry', 2, 5], ['cavalry', 3, 7], ['musket', 0, 6], ['cavalry', 0, 2]],
  names: { cavalry: '3경기병대', musket: '하이데라바드 기마 총병' },
  size: [4, 5], spots: [[8, 3], [8, 5], [9, 6], [10, 3]], choose: 'deshmukh gulMuhammad kashiBai raghunathSingh jawahirSingh',
  win: 'dowkerW',
  turns: [
    [1, [], record('휴 로즈의 4월 30일 보고', null, '도커 중위는 반데르의 천막에서 먹다 만 아침상을 보았다. 왕비가 급히 떠난 흔적이었다.'), X('mundar', '마마, 흙먼지입니다. 서쪽 길에!'), G('앞장선 장교 도커만 떼어 내면 추격은 끝난다. 다른 기병은 상대하지 않아도 된다.')],
    [3, [come('cavalry-1', 'cavalry-2')], F(null, '마을 건너편에서 로힐라 군사와 기병 마흔 명이 돌아서서 길을 막았다. 짧고 거센 싸움 끝에 모두 쓰러졌다.')],
    [5, [weaken(0.88, 'dowkerW')], F(null, '도커는 잿빛 말을 탄 라니를 거의 따라잡았다.'), X('lakshmibai', '이만하면 가까이 왔다. 이제 돌아선다.')],
    [7, [], disputed('반데르의 추격에 관한 여러 기록', null, '도커가 총에 맞았다고도 하고, 라니가 몸소 칼로 베었다고도 한다. 로즈의 보고에는 부상으로 추격을 멈춘 일만 적혀 있다.')],
  ],
});

// 1858년 5월 7일. 쿤치
export const kunch = fight('줄지어 물러난 십삼 킬로미터', 'raj', `
  ........ff.....
  .cc..f.........
  .cc.......f....
  .....cc........
  ...f.cc...f....
  ...............
  .cc....f.......
  .cc........cc..
  ....f......cc..
  ff.....f.......`, {
  me: [['lakshmibai', 4, 5], ['tantiaTope', 3, 3]],
  foe: [['hughRose', 1, 0, 3], ['stuartCS', 0, 3, 2], ['gallR', 2, 9, 1], ['infantry', 0, 5], ['infantry', 3, 0], ['cavalry', 5, 0], ['cavalry', 5, 9], ['cannon', 0, 1]],
  names: { infantry: '86연대', cavalry: '14용기병대', cannon: '기마 포병대' },
  ours: REBELS,
  size: [5, 7], spots: [[4, 3], [6, 5], [5, 6], [3, 5], [6, 2], [7, 4]], choose: 'gulMuhammad raoSahib kashiBai deshmukh mardanSingh mundar raghunathSingh jawahirSingh',
  win: { hold: 8 },
  turns: [
    [1, [], F(null, '5월 7일, 휴 로즈는 밤새 길을 돌아 쿤치의 북서쪽 뒤로 나타났다. 정면을 향해 쌓은 방어선은 쓸모가 없어졌다.'), X('tantiaTope', '앞이 아니라 뒤로 왔군. 성은 내주고 군대를 건집시다. 뒤를 막아 줄 사람이 필요합니다.'), G('우리가 뒤를 맡는다. 군대가 칼피로 가는 길에 다 오를 때까지 버텨라.')],
    [3, [come('infantry-1', 'infantry-2')], F(null, '25연대가 숲으로 뛰어들어 사원과 담을 두른 정원을 빼앗았다.')],
    [5, [weaken(0.9, 'infantry-1', 'infantry-2', 'stuartCS')], F(null, '더위에 병사들이 줄지어 쓰러졌다. 총에 맞은 사람보다 햇볕에 쓰러진 사람이 많을 지경이었다.')],
    [7, [], F(null, '봉기군은 삼 킬로미터가 넘는 긴 줄을 이루어 천천히 물러났다. 멈추어 줄을 맞추고, 쏘고, 다시 물러서는 모습에 흐트러짐이 없었다.')],
  ],
});

// 1858년 5월 22일. 칼피 앞 골라울리
export const golauli = fight('열 시의 골짜기', 'raj', `
  ff.....f.....ff
  f....f.....f..f
  ......ff.......
  ..f.........cc.
  .......f....cc.
  ...ff..........
  ........f...cc.
  .f..........cc.
  .....f....f....
  ff.........f.ff`, {
  theme: 'sand',
  me: [['lakshmibai', 2, 4], ['raoSahib', 1, 6]],
  foe: [['stuartCS', 11, 4, 2, 'guard'], ['mortarCaptain', 13, 4, 1, 'guard'], ['lowthH', 11, 7, 1], ['cannon', 12, 6, 0, 'guard'], ['infantry', 9, 3], ['musket', 9, 6], ['infantry', 10, 8], ['musket', 10, 1]],
  names: { cannon: '박격포대', infantry: '86연대', musket: '라이플 여단' },
  ours: REBELS,
  size: [5, 7], spots: [[3, 3], [3, 6], [2, 5], [1, 3], [2, 7], [4, 4]], choose: 'gulMuhammad bandaNawab kashiBai mundar deshmukh raghunathSingh mardanSingh jawahirSingh',
  win: 'stuartCS mortarCaptain',
  turns: [
    [1, [], F(null, '5월 22일, 야무나강 가의 골라울리. 봉기군은 영국군을 강으로 몰아넣거나 그 자리에서 죽겠다고 맹세했다.'), X('lakshmibai', '열 시 전에는 치지 마라. 해가 높이 오르면 저들의 총보다 햇볕이 먼저 저들을 쓰러뜨린다.'), G('골짜기로 붙어 오른쪽 언덕으로 치고 올라가자. 준장과 박격포대를 밀어내면 저들은 강에 빠진다.')],
    [3, [weaken(0.88, 'stuartCS', 'lowthH', 'infantry-1', 'infantry-2')], F(null, '햇볕에 쓰러진 병사들로 줄이 얇아졌고, 대포는 소리를 멈추었다. 준장은 말에서 내려 포병들에게 칼을 뽑아 목숨으로 대포를 지키라고 했다.')],
    [6, [come('lowthH', 'musket-1')], X('raoSahib', '조금만 더 가면 대포에 손이 닿습니다!')],
  ],
});

// 1858년 6월 1일. 모라르
export const morar = fight('딘, 딘! 넘어온 군대', 'sindhia', `
  ff.....f.....f
  f............f
  ....f....f....
  .............c
  ............cc
  ............cc
  .............c
  ....f....f....
  f............f
  ff.....f.....f`, {
  me: [['lakshmibai', 3, 4], ['tantiaTope', 2, 5]],
  foe: [['jayajirao', 12, 4, 3, 'hold'], ['sindhiaGuard', 10, 5, 2], ['cavalry', 9, 3, 1], ['cavalry', 9, 6, 1], ['infantry', 7, 4], ['infantry', 7, 5], ['cannon', 10, 2], ['cannon', 10, 7]],
  names: { infantry: '신디아 보병', cavalry: '신디아 친위 기병', cannon: '신디아 포대' },
  ours: REBELS,
  size: [5, 7], spots: [[3, 5], [3, 3], [2, 4], [2, 6], [4, 4], [4, 6]], choose: 'raoSahib bandaNawab gulMuhammad mundar kashiBai deshmukh raghunathSingh',
  win: 'jayajirao',
  turns: [
    [1, [], D(null, '6월 1일, 신디아는 팔천 명과 대포 스물네 문을 이끌고 모라르에 나왔다. 첫 포성이 울리자마자 봉기군이 대포 쪽으로 내달렸다.'), X('tantiaTope', '저 군사들과는 벌써 이야기를 해 두었습니다. 소리 높여 부르기만 하면 됩니다.'), G('보병은 곧 흔들린다. 끝까지 싸울 사람은 신디아와 친위대뿐이다.')],
    [2, [weaken(0.6, 'infantry-1', 'infantry-2', 'cannon-1', 'cannon-2'), startle('sindhia')], N(null, '“딘!” 믿음을 지키라는 외침이 울리자 맞은편에서도 같은 소리로 대답했다. 신디아의 군사 다수가 봉기군에 합류했다.')],
    [5, [weaken(0.9, 'sindhiaGuard')], D(null, '친위대만은 갈라서지 않고 싸웠다. 예순 명 남짓이 죽거나 다친 뒤에야 물러섰다.'), X('jayajirao', '…아그라로 간다. 말을 가져와라.')],
  ],
});

// 1858년 6월 17일. 코타키세라이. 마지막 싸움
export const kotahKiSerai = fight('뛰어넘지 못한 물길', 'raj', `
  ff...f....f..ff
  f..............
  ....f.....f....
  ...............
  .cc......f.....
  .cc............
  ......f........
  ...........f...
  f...f.........f
  ff.....f....fff`, {
  theme: 'sand',
  me: [['lakshmibai', 4, 4], ['mundar', 3, 5]],
  foe: [['smithMW', 13, 4, 3], ['rainesJ', 11, 6, 2], ['hicksJ', 12, 2, 2], ['heneageC', 13, 7, 2], ['cavalry', 11, 3], ['cavalry', 12, 8], ['infantry', 10, 5], ['cannon', 14, 5], ['musket', 10, 7]],
  names: { cavalry: '8후사르', infantry: '95연대', musket: '10 뭄바이 연대', cannon: '기마 포병대' },
  ours: REBELS,
  size: [5, 7], spots: [[5, 5], [4, 6], [5, 3], [4, 2], [3, 3], [3, 6]], choose: 'gulMuhammad kashiBai deshmukh raghunathSingh raoSahib bandaNawab',
  win: { hold: 9 },
  turns: [
    [1, [], D(null, '6월 17일, 괄리오르 남동쪽 코타키세라이. 스미스 준장의 여단이 좁은 산길을 빠져나왔다. 라니도 괄리오르를 지키러 전장에 나섰다.'), G('물길을 등지고 버틴다. 사람들이 괄리오르로 물러날 시간을 벌자.')],
    [3, [come('infantry-1', 'cavalry-1')], X('mundar', '마마, 후사르가 돌아 들어옵니다.'), X('lakshmibai', '문다르, 칼을 두 자루 들어라. 하나가 부러져도 쉬지 않게.')],
    [5, [come('hicksJ', 'heneageC')], D(null, '힉스와 헤니지가 이끄는 8후사르가 비탈을 내달려 풀바그의 진영까지 뚫고 들어갔다.')],
    [7, [weaken(0.88, 'hicksJ', 'heneageC', 'cavalry-1', 'cavalry-2')], D(null, '돌아온 기병들은 더위와 피로에 안장에 앉아 있기도 어려웠고, 많은 말이 쓰러졌다.')],
    [9, [], X('lakshmibai', '아직이다. 마지막 한 사람이 물길을 건널 때까지.')],
  ],
});
