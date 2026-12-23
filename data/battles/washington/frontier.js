import { G, I, X, come, fight, startle, weaken } from './kit.js';

// 1754년부터 1758년까지. 오하이오강을 두고 영국과 프랑스가 다툰 때. 어빙의 『워싱턴의 생애』를 따른다.

// 1754년 5월 28일 새벽. 주몽빌의 골짜기
export const glen = fight('비 그친 골짜기의 15분', 'newfrance', `
  ffmmmfffmmff
  ff.mmf..fmmf
  f...f....fmm
  .........ffm
  ..f.......fm
  f.........fm
  ff..f....ffm
  ffff..f.fmmm`, {
  theme: 'night', bonus: 7, ours: '버지니아군',
  me: [['washington', 1, 4], ['halfking', 2, 3]],
  foe: [['jumonville', 9, 4, 2, 'hold'], ['musket', 8, 3], ['infantry', 7, 5], ['infantry', 8, 6, 0, 'guard']],
  size: [4, 5], spots: [[1, 3], [2, 5], [1, 5]], choose: 'stephen gistC craik vanbraam peyroney',
  win: 'jumonville',
  turns: [
    [1, [], I(null, '1754년 5월 27일 밤. 비가 억수같이 퍼붓고 칠흑같이 어두웠다. 스물두 살의 중령 워싱턴은 군사 마흔을 한 줄로 세워 숲길을 걸었다. 서로 부딪히고 길을 잃으며 밤새 걸은 끝에, 해 뜰 무렵 ‘반왕’이라 불린 타나차리슨의 막사에 닿았다.'), G('halfking')('프랑스군은 저 바위 골짜기에 있소. 오른쪽은 당신이, 왼쪽은 우리가 갑시다. 말은 숲에서 느려지니 나무 사이로 달려들지 마시오.')],
    [2, [startle('newfrance')], I(null, '프랑스군은 놀라 총을 집어 들었다. 양쪽이 15분쯤 총을 주고받았다.')],
    [5, [], I(null, '쿨롱 드 주몽빌은 첫 총성에 쓰러졌다고 어빙은 적었다. 스물한 명이 사로잡혔다. 워싱턴이 처음 치른 싸움이었다.')],
  ],
});

// 1754년 7월 3일. 네세시티 요새
export const necessity = fight('비에 잠긴 네세시티 요새', 'newfrance', `
  ffffff..ffffff
  fff........fff
  ff..........ff
  f....cccc....f
  .....c..c.....
  .....c..c.....
  f....cc.c....f
  ff..........ff
  fff........fff
  ffffff..ffffff`, {
  ours: '버지니아군',
  me: [['washington', 6, 4], ['mackay', 7, 6]],
  foe: [['villiers', 12, 4, 2], ['musket', 11, 2], ['musket', 11, 7], ['infantry', 10, 5], ['infantry', 2, 2, 0, null, '원주민 전사'], ['infantry', 2, 7, 0, null, '원주민 전사'], ['musket', 6, 0, 0, null, '원주민 사수']],
  size: [5, 6], spots: [[6, 5], [7, 4], [7, 5], [5, 5]], choose: 'craik stephen vanbraam peyroney gistC lewisA stewartR',
  win: { hold: 7 },
  turns: [
    [1, [], I(null, '1754년 7월 3일. 주몽빌의 친족 빌리에가 프랑스군 5백에 원주민 수백을 이끌고 왔다. 워싱턴은 풀밭 한가운데에 통나무를 둘러 만든 작은 울타리에 ‘필요에서 지었다’는 뜻의 이름을 붙여 두었다.'), G('washington')('문으로 나가 싸우면 숲에서 쏘는 총에 맞는다. 울타리에 기대어 버티자. 다친 부대는 가운데로 들여라.')],
    [4, [weaken(0.92, 'washington')], I(null, '종일 비가 퍼부었다. 참호에는 물이 차고 총은 젖어 쏠 수 없었다.')],
    [6, [], I(null, '밤 여덟 시, 프랑스 쪽에서 이야기를 하자고 외쳤다.')],
  ],
});

// 1755년 7월 9일. 머논가힐라
export const monongahela = fight('머논가힐라의 붉은 외투', 'newfrance', `
  ffmmfffffmmfff
  ff..ffff...fff
  f....ff.....ff
  f............f
  ..............
  ..............
  f............f
  ff...ff....fff
  fff.ffff..ffff
  ffffffffffffff`, {
  ours: '영국·버지니아군',
  me: [['washington', 3, 4], ['braddock', 4, 5]],
  foe: [['dumasJ', 11, 4, 3], ['ligneris', 12, 5, 2], ['musket', 6, 2, 0, null, '원주민 사수'], ['musket', 7, 7, 0, null, '원주민 사수'], ['infantry', 9, 3, 0, null, '원주민 전사'], ['infantry', 9, 6, 0, null, '원주민 전사'], ['musket', 10, 1, 0, 'guard', '원주민 사수'], ['infantry', 11, 7], ['infantry', 12, 3]],
  size: [6, 7], spots: [[3, 5], [2, 4], [2, 5], [4, 4], [3, 3]], choose: 'craik stewartR stephen gageT burton gistC peyroney lewisA bullitt',
  win: { hold: 8 },
  turns: [
    [1, [], I(null, '1755년 7월 9일. 브래독 장군이 이끈 영국군이 번쩍이는 총검과 북소리로 강을 건넜다. 워싱턴은 이보다 아름다운 광경을 본 적이 없다고 뒷날 자주 말했다. 숲으로 들어서자 보이지 않는 곳에서 총알이 쏟아졌다.'), G('washington')('붉은 외투들이 한데 뭉쳐 허공에 쏘고 있다! 버지니아 사람은 나무 뒤로 흩어져라. 이기려 들지 말고 군사를 살려 물러나야 한다.')],
    [3, [weaken(0.9, 'braddock')], I('braddock', '나무 뒤에 숨지 말고 줄을 서라!'), I(null, '숲속 싸움을 아는 버지니아군만이 적과 비슷하게 싸웠다. 브래독은 그들을 꾸짖으며 넓은 땅에 줄을 세우려 했다.')],
    [5, [come('dumasJ')], I(null, '브래독이 총에 맞았다. 장군의 부관은 모두 쓰러지고 워싱턴 혼자 명령을 들고 이리저리 달렸다. 타던 말 둘이 쓰러지고 외투에 총알구멍이 넷 났다.')],
    [7, [], I(null, '워싱턴은 말에서 뛰어내려 놋쇠 대포를 제 손으로 돌려 숲을 겨누기까지 했다. 장교 여든여섯 가운데 스물여섯이 죽고 서른여섯이 다쳤다.')],
  ],
});

// 1758년 9월. 그랜트의 언덕. 토머스 불릿
export const grantHill = fight('짐수레로 막은 길', 'newfrance', `
  mmff.....ffmm
  mf..........f
  f....ff.....f
  ....f........
  .............
  ....f........
  f....ff.....f
  mf..........f
  mmff.....ffmm`, {
  ours: '버지니아군',
  me: [['bullitt', 2, 4]],
  foe: [['aubry', 11, 4, 3], ['musket', 9, 2], ['musket', 9, 6], ['infantry', 8, 4, 0, null, '원주민 전사'], ['infantry', 10, 3], ['infantry', 7, 1, 0, null, '원주민 전사'], ['infantry', 10, 6, 0, null, '원주민 전사']],
  size: [5, 6], spots: [[2, 3], [2, 5], [3, 4], [1, 4], [3, 3]], choose: 'craik stephen mercer stewartR lewisA gistC peyroney',
  win: { hold: 7 },
  turns: [
    [1, [], I(null, '1758년 9월. 그랜트 소령이 8백 명을 이끌고 뒤켄 요새 앞까지 나섰다. 북을 치며 허세를 부리다 숲에 숨은 적에게 걸렸다. 브래독 때와 똑같은 일이 벌어졌다.'), G('bullitt')('뒤에 남은 우리 쉰 명이 짐을 지키고 있었소. 짐수레를 엎어 담을 만듭시다! 달아나는 이들이 숨 돌릴 때까지만 버티면 됩니다.')],
    [4, [come('aubry')], X('bullitt', '수레 사이로 고개 내밀지 마시오! 줄을 맞춰 한꺼번에 쏩니다!')],
    [6, [], I(null, '불릿은 도망쳐 온 이들을 다시 모아 적을 막고, 다친 이를 거두어 물러났다. 포브스 장군은 버지니아군을 모두 앞에서 칭찬했다.')],
  ],
});
