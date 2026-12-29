import { fight, sail, X, G, L, W, come } from './kit.js';

// 노이방 뒤 랑장 방어와 반끼엡의 연속 수전. 병력과 나루 위치는 각색이다.
export const langGiang = fight('랑장, 뒤로 오는 사람들', `
  mmmfff...fmmmm
  mm..f......mmm
  m......f....mm
  .....f.......m
  ..ff...r.....m
  ......rrr....m
  ...f...r.f....
  m...f......f..
  mm....ff....mm
  mmmm......mmmm`, {
  me:[['tranhungdao',4,5],['datuong',4,3]],
  foe:[['cavalry',9,3],['cavalry',10,6],['horsearcher',11,2],['infantry',8,5],['infantry',9,6],['spear',9,2],['archer',11,4],['archer',12,6,0,'hold']],
  size:[5,7],spots:[[2,5],[3,3],[3,4],[3,6],[2,7],[1,4]], choose:'nghienT phamngulao thikien dialo thienthanh lanRung',
  win:{hold:8},turns:[
   [1,[],L(null,'노이방 관문이 무너진 뒤 흥도왕은 랑장주로 물러나 지켰다.'),X('datuong','왕의 배를 찾았을 땐 우리 말고 아무도 없었습니다. 그 사람들이 이제야 오네요. 길이 둘로 갈렸던 겁니다.'),G('tranhungdao')('여덟 턴을 벌어라. 얕은 물을 돌아오는 기병부터 살펴라.')],
   [4,[come('archer-2')],X('tranhungdao','다른 길로 온 사람은 어디서 왔는지 물어 두어라. 다음에 우리가 쓸 길이다.')]
  ]
});
export const newOars = sail('반끼엡, 마르지 않은 널빤지', `
  mmmssssssssmmm
  mmssssssssssmm
  msssssfssssssm
  ssssssssfsssss
  ssssssssssssss
  sssssfssssssss
  ssssssfsssssss
  mmsssssssssssm
  mmmssssssssmmm`, {
  me:[['tranhungdao',3,4],['yetkieu',3,6]],
  foe:[['omarY',11,4,3],['kwaeseon',7,2],['kwaeseon',7,6],['nuseon',9,2],['nuseon',10,5],['nuseon',9,7],['kwaeseon',11,3,0,'hold'],['kwaeseon',11,6,0,'hold']],
  size:[5,7],spots:[[2,4],[1,3],[3,5],[2,2],[2,6],[1,5]],choose:'nghienT tangT hienT phamngulao thikien dialo datuong',
  win:'omarY',bonus:10,turns:[
   [1,[],W(null,'강가에서 배를 찾고 판자와 못과 석회를 모아 배를 지었다. 오마르에게 수군을 맡겨 여러 차례 싸웠다.'),X('yetkieu','저 배의 왼쪽 노는 우리 마을 겁니다. 자루에 새긴 물새가 저기서도 보입니다.'),G('tranhungdao')('완성된 배부터 물에 띄우고 있다. 배들을 모으는 오마르의 지휘선을 물려라.')],
   [4,[come('kwaeseon-3','kwaeseon-4')],X('yetkieu','물새 쪽으로 눈이 갑니다. 저 노를 깎느라 손에 박인 굳은살이 아직 남았는데.')]
  ]
});
