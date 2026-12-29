import { fight, G, X, come, weaken } from './kit.js';

// 원정에 동행한 쿠시의 몫을 두 고을 사이의 경비선 돌파로 각색했다.
// 후대 와타 전투의 두 인물이 여기서도 싸웠는지는 불확실하므로 고을 이름만 쓴다.
export const paSocma = fight('소크마와 치라케스의 갈림길', 'sinchi', `
  mmm.....mmmm
  mf......cc.m
  ...ff...cc..
  ......f.....
  .......mmm..
  ......f.....
  ...f.....cc.
  ......f..ccm
  mm.....mmmmm`, {
  them:'두 고을',
  me:[['pachacuti',1,4],['incaRocca',2,4]],
  foe:[['infantry',8,2,2,'hold','소크마 수비대'],['infantry',9,6,2,'hold','치라케스 수비대'],
    ['spear',6,2],['spear',7,6],['archer',8,5,0,'guard'],['infantry',5,4],['archer',9,3,0,'guard']],
  size:[4,5], spots:[[2,3],[2,5],[1,3]], choose:'apuMayta vicaquirau micoymana mamacuna',
  win:{targets:['infantry-1','infantry-2']},
  turns:[
    [1,[],X('incaRocca','아우야, 어느 쪽을 먼저 치든 나머지 한 곳에서 돌이 날아든다.'),
      G('처음에는 병력을 모아 가자. 양쪽 언덕의 수비대를 모두 물려야 길을 쓸 수 있다.')],
    [4,[come('archer-1','archer-2')],X(null,'울타리 뒤에서 날아오던 돌이 머리 위를 스쳤다. 소리가 점점 가까워졌다.')],
    [7,[weaken(0.87,'infantry-1','infantry-2')],X('incaRocca','북이 따로 울린다. 저들도 서로를 볼 수 없는 게야.')]
  ]
});

// 쿠람파의 전투가 벌어진 확정 위치와 성벽 배치는 전하지 않는다.
// 산마루의 마을로 이어진 두 길을 열어 두고 들의 지휘 부대를 목표로 삼는다.
export const paCurampa = fight('쿠람파, 비어 있는 집터', 'sinchi', `
  mmm..fff...mmm
  mm....f......m
  m.........f.cc
  .......f....cc
  ..f.....mm...m
  .......mmm...m
  ...f........cc
  ......ff....cc
  mf...........m
  mmm...f....mmm`, {
  them:'쿠람파',
  me:[['pachacuti',1,4],['incaRocca',2,5]],
  foe:[['infantry',11,3,5,'hold','쿠람파 지휘대'],['spear',9,2,2,'guard'],['spear',8,6,2,'guard'],
    ['infantry',6,4],['infantry',7,1],['infantry',7,8],['archer',9,3,1,'guard'],['archer',10,6,0,'guard'],
    ['archer',11,8,0,'guard'],['spear',8,1],['infantry',11,5]],
  size:[7,8], spots:[[1,3],[2,3],[3,3],[2,6],[1,6],[3,5]],
  choose:'tupacUasco mamaAnahuarqui apuMayta vicaquirau ancoAyllo capacYupanqui chananCuricoca mamacuna villacUma chimaChaui',
  win:{targets:['infantry-1']}, bonus:11,
  turns:[
    [1,[],X('incaRocca','아우야, 우리더러 살던 집을 버리라고 했다면 나도 저 산으로 올라갔을 게다.'),
      G('지휘대는 위쪽 고을 앞이다. 아래 길로 오르는 부대는 바위 뒤에서 돌아 나오는 창병을 조심하라.')],
    [3,[come('spear-3','infantry-5')],X(null,'흙벽 너머로 빈 그릇이 보였다. 곡식을 들고 옮겨 갈 준비를 한 집이었다.')],
    [7,[weaken(0.88,'infantry-1')],X('pachacuti','아직 집 안에 사람이 있다. 저 담에는 돌을 던지지 마라!')]
  ]
});

// 시에사가 짧게 적은 오마수요 길의 여러 충돌은 하나의 방어 임무로 다룬다.
export const paOmasuyo = fight('오마수요, 길 한복판의 선물', 'colla', `
  mmm......rrrrrr
  mm...f.....rrrr
  m............rr
  .......f.......
  ...f...........
  ....cc......f..
  ....cc.........
  m......f......m
  mm...........mm
  mmm..f.....mmmm`, {
  them:'오마수요',
  me:[['pachacuti',4,5]],
  foe:[['spear',8,3,2],['spear',9,6,2],['spear',7,1],['infantry',9,4,2],
    ['infantry',11,7],['infantry',10,2],['infantry',8,8],['archer',11,3],['archer',12,5,1],
    ['archer',10,7],['spear',13,6],['infantry',12,4]],
  size:[8,9], spots:[[2,4],[3,3],[4,4],[3,5],[4,6],[3,6],[2,5],[3,7]],
  choose:'mamaAnahuarqui vicaquirau incaRocca apuMayta lloqueYupanqui chimaChaui chananCuricoca villacUma mamacuna paucarViracocha',
  win:{hold:8},
  turns:[
    [1,[],X(null,'일행 한가운데 짐꾼들이 내려놓은 천 꾸러미가 쌓였다.'),
      G('여덟 턴만 여기서 버티자. 산 쪽에서 내려오는 부대가 우리 뒤로 돌아가지 못하게 해라.')],
    [4,[come('spear-4','archer-2')],X('pachacuti','돌팔매를 쥔 자들에게 벌써 선물을 펼치지 마라. 우리 쪽이 먼저 손을 비울 수 있어야 한다.')],
    [7,[weaken(0.86,'spear-1','spear-2')],X(null,'앞줄의 창끝이 한 뼘쯤 낮아졌다.')]
  ]
});
