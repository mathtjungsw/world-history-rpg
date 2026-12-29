import { prepareMissions } from './group24-missions.js';

// 원정 순서와 가장 가까운 편성표를 빌린다. 새 임무의 성·교량과 양쪽 길은 별도로 둔다.
const routes={
  tmKath:['khwarezm',[[4,4],[5,2],[6,6]]],
  tmVan:['iran',[[4,6],[6,3],[7,4]]],
  tmMardin:['iran',[[4,2],[4,6],[6,4]]],
  tmAmid:['iran',[[3,3],[5,6],[7,5]]],
  tmAvnik:['iran',[[4,5],[6,2],[7,6]]],
  tmNusrat:['india',[[4,4],[5,3],[8,6]]],
  tmLoni:['india',[[3,6],[6,5],[7,3]]],
  tmRiver:['india',[[4,2],[5,6],[9,3]]],
  tmMirat:['india',[[4,3],[5,2],[7,5]]],
  tmBahruz:['india',[[4,6],[6,4],[8,5]]],
  tmSagimi:['georgia',[[4,6],[6,3],[10,5]]],
  tmGori:['georgia',[[5,5],[6,3],[7,6]]],
  tmTortum:['georgia',[[3,4],[5,5],[6,2],[7,3]]]
};
const omit={
  tmKath:['umarShaykhT','sarayMulk'],
  tmVan:['sarayMulk'],
  tmMardin:['sarayMulk'],tmAmid:['sarayMulk'],tmAvnik:['sarayMulk'],
  tmNusrat:['sulaymanShahT'],
  tmLoni:['sulaymanShahT'],tmRiver:['sulaymanShahT'],
  tmSagimi:['karaOsman'],tmGori:['karaOsman'],tmTortum:['karaOsman']
};
export function prepareTimur(steps) {
  prepareMissions(steps,(id,plan)=>{
    const [foe,tiles]=routes[id];
    return {name:'티무르',foe,tiles,omit:omit[id],deploy(line,names,rows){
      if(['tmMardin','tmAmid','tmKath','tmTortum'].includes(id))line[0][2]=3;
      if(['tmVan','tmAvnik','tmGori','tmLoni'].includes(id))line[0][2]=5;
      if(id==='tmAvnik')rows[1]='mmmmmmm.c....';
      if(['tmNusrat','tmRiver','tmSagimi'].includes(id))line[0][0]='cavalry';
      if(id==='tmRiver') {
        names.elephant='델리 전투 코끼리';
        line[2][0]='elephant';
      }
      if(id==='tmBahruz')line[0][0]='archer';
      if(id==='tmMirat')line[3][0]='archer';
      if(id==='tmAmid')line[4][0]='spear';
    }};
  });
  for(const {id,battle} of steps){
    if(!routes[id])continue;
    if(routes[id][0]==='georgia')battle.build='west';
    // 누레딘·알라다드는 강가의 우익, 샤 말리크·알라다드는 로니에서 명령을 받은 장수들이다.
    const front={tmNusrat:['nuruddinT','allahdadT','shahMalikT'],tmLoni:['jahanshahB','shahMalikT','allahdadT'],tmRiver:['mubashirB','allahdadT'],tmMirat:['allahdadT'],tmBahruz:['nuruddinT','pirMuhammadJ']}[id];
    if(front){
      const rank=({officer})=>front.includes(officer)?front.indexOf(officer):front.length;
      battle.muster.choose.sort((a,b)=>rank(a)-rank(b));
    }
  }
}
