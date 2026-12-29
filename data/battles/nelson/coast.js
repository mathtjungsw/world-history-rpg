import { sail, come, weaken, G, X, M } from './kit.js';

// 함정 수와 내구도는 해전의 압박을 턴으로 옮긴 수치다. 원정 일지의 함정 목록과 구분한다.
export const hyeres=sail('이에르, 신호를 기다리는 돛', 'france', `
 ssssssssss..ff
 sssssssssss...
 ssssssssssssss
 sssswsssssssss
 ssssssssssssss
 ssssssssswssss
 ssssssssssssss
 sssssswsssssss
 ssssssssssssss`,{
 me:[['nelson',3,4],['andrewsG',2,5]],
 foe:[['liner',9,4,4,'guard','알시드호'],['liner',10,3],['liner',11,6],['frigate',7,3],['frigate',8,5],['frigate',12,3,0,'hold'],['liner',11,2,0,'hold']],
 size:[4,6],spots:[[1,3],[2,3],[1,5],[3,6],[2,7]],choose:'hosteW hintonM nisbetJ fremantleT jeffersonM',
 win:'liner-1',aim:'프랑스 후미의 알시드호 격파',bonus:10,
 turns:[
  [1,[],M(null,'1795년 7월 13일. 바람이 북쪽으로 돌아 두 함대가 포문을 서로에게 보였다.'),G('nelson')('아군 배가 다 올 때까지 기다리면 저들이 만으로 들어갑니다. 맨 뒤 알시드호부터 멈춰 세우시오.')],
  [4,[come('frigate-3','liner-4')],X('andrewsG','함장님, 신호수가 자꾸 뒤를 봅니다. 본대와 거리가 너무 벌어졌습니다.')]
 ]
});

export const finale=sail('피날레, 선창의 밧줄', 'france', `
 ssssssss.....f
 ssssssssssf...
 sssssssssss...
 ssssssssssss..
 sssssssssss...
 sssssssssss...
 sssssssssss...
 ssssssssss..ff
 ssssssssss.fff`,{
 me:[['nelson',3,4],['cockburnG',3,2]],ships:{nelson:'liner',cockburnG:'frigate'},ship:'gunboat',
 foe:[['gunboat',10,3,3,'guard','북쪽 수송선'],['gunboat',9,6,3,'guard','남쪽 수송선'],['cannon',11,2,1,'guard','언덕의 포대'],['cannon',11,6,0,'guard'],['gunboat',7,3],['gunboat',7,6],['frigate',8,5],['gunboat',8,1]],
 ashore:'cannon-1 cannon-2',size:[4,6],spots:[[1,3],[2,5],[2,2],[3,6],[2,7]],choose:'hosteW hintonM nisbetJ andrewsG jeffersonM',
 win:'gunboat-1 gunboat-2',aim:'북쪽과 남쪽 수송선 모두 무력화',bonus:12,
 turns:[
  [1,[],X(null,'알라시오에서 배를 잃은 뒤에도 프랑스군은 해안을 따라 군수품을 나른다. 이번엔 피날레의 포대 아래에 닻을 내렸다.'),G('nelson')('간격이 멀군. 한쪽을 몰아쳐도 반대쪽에서 밧줄을 풀면 그만이야. 두 척 모두 붙잡으시오.')],
  [4,[weaken(.88,'cannon-1','cannon-2')],X('cockburnG','우리 포가 불을 뿜을 때마다 저쪽 포문이 조용해집니다. 노를 저을 때입니다.')]
 ]
});
export const genoa=sail('제노바, 세 발의 답장', 'france', `
 ssssssss......
 sssssssss.....
 ssssssssss..ff
 sssssssssss...
 sssssssssss...
 sssssssssss...
 ssssssssssss..
 sssssssss.....
 sssssss.......`,{
 me:[['nelson',3,4],['berryE',2,3]],
 foe:[['gunboat',9,4,4,'guard','프랑스 보급선'],['cannon',10,2,1,'guard','프랑스 해안포'],['cannon',11,5,1,'guard'],['gunboat',8,5],['gunboat',7,4],['gunboat',6,6],['frigate',8,3],['gunboat',9,6]],
 ashore:'cannon-1 cannon-2',size:[4,5],spots:[[1,4],[3,6],[2,5],[2,2]],choose:'hosteW nisbetJ hintonM millerR',
 win:'gunboat-1',aim:'포대 아래 프랑스 보급선 제압',bonus:8,
 turns:[
  [1,[],M(null,'탈영병 셋을 찾으러 보낸 보트가 제노바 근처 프랑스 포대의 공격을 받았다.'),G('nelson')('저 포대 밑의 보급선 한 척만 가져오시오. 제노바 시내에는 포를 쏘지 마시오.')],
  [3,[],X('berryE','연기가 없어 우리가 훤히 보입니다.'),X('nelson','우리도 훤히 보이지. 포대 바로 곁의 집들까지.')],
 ]
});

export const secondFrigate=sail('새벽 네 시 반, 놓아야 할 배', 'spain', `
 ssssssssssssss
 ssswssssssssss
 ssssssssssssss
 sssssssssswsss
 ssssssssssssss
 ssssssssssssss
 ssssswssssssss
 ssssssssssssss
 ssssssssssssss`,{
 me:[['nelson',3,4],['cockburnG',2,3]],ship:'frigate',theme:'night',
 foe:[['frigate',8,4,4,undefined,'새로 접근한 프리깃'],['gunboat',6,2],['gunboat',7,6],['gunboat',9,3],['gunboat',10,6],['liner',12,2,0,'hold'],['liner',12,6,0,'hold']],
 size:[4,5],spots:[[1,4],[3,6],[2,5],[2,2]],choose:'hosteW nisbetJ prestonDA jeffersonM',
 win:'frigate-1',aim:'뒤따라온 프리깃 격퇴',bonus:8,
 turns:[
  [1,[],M(null,'미네르브가 사비나를 끌고 가던 중 또 한 척이 나타났다. 넬슨은 붙잡은 배를 놓아주고 돌아섰다.'),G('nelson')('하디가 저 배에 있소. 우리가 돌아가려면 먼저 새로 붙은 프리깃을 떼어 내야 하오.')],
  [4,[come('liner-1','liner-2')],X('cockburnG','수평선이 밝아집니다. 저 큰 돛 둘이 더 가까워지기 전에 빠져나가야 합니다.')]
 ]
});

// 외레순에서는 포대를 격파할 필요가 없다. 스웨덴 쪽 바깥 수로로 돌아서도 된다.
const strait=sail('외레순, 사정거리 밖으로', 'denmark', `
 ..............
 ...sssssssss..
 ..ssssssssss..
 .ssssssssssss.
 ssssssssssssss
 ssssssssssssss
 ssssssssssssss
 ssssssssssssss
 ssssssssssssss`,{
 me:[['nelson',2,5],['gravesR',1,4]],
 foe:[['cannon',4,0,0,'guard'],['cannon',7,0,0,'guard'],['cannon',9,0,0,'guard'],['gunboat',6,3],['gunboat',7,5],['gunboat',8,7],['gunboat',10,6],['gunboat',11,4]],
 ashore:'cannon-1 cannon-2 cannon-3',size:[5,7],spots:[[1,5],[2,3],[2,6],[3,4],[1,7],[3,7]],choose:'foleyT hardyT blighW riouE fremantleT stewartCol murrayNav',
 win:{hold:10},aim:'넬슨이 오른쪽 아래 수로의 표시 칸에 도착',bonus:10,
 turns:[
  [1,[],X(null,'1801년 3월 30일. 덴마크의 성에서 포성이 울렸다. 맞은편 스웨덴 해안에선 아직 연기가 오르지 않았다. 수로를 가로막는 소형선은 게임용 각색이다.'),G('nelson')('덴마크 포대에 다가가지 마시오. 아래쪽을 따라 오른쪽 끝의 표시까지 빠져나갑시다.')],
  [4,[],X('gravesR','상륙할 때 쓰려던 보트에 줄을 맸습니다. 앞선 배가 모래에 얹히면 바로 끌어내겠습니다.')]
 ]
});
export const sound={...strait,win:[{type:'reach',unit:'nelson',cells:[[13,5],[13,6],[13,7],[13,8]]}]};
