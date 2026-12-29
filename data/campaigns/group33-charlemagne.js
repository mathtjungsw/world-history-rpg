import { prepareMissions } from './group24-missions.js';

// 양문 사이의 벽과 통로는 공용 성벽 규칙에 맡긴다. 지형과 병력은 각색했다.
const spain=['theodericK','martinDeacon','fulrad'];
const later=['bernard','martinDeacon','fulrad'];
const plans={
  cmPamplona:['aquitaine',spain,[[3,2],[4,5],[5,4],[7,2]]],
  cmZaragoza:['saracen',spain,[[3,6],[4,3],[5,5],[7,6]]],
  cmWinter:['saxon',later,[[3,3],[3,4],[4,4],[5,4],[6,4],[7,2]]],
  cmWilzi:['wilzi',later,[[3,3],[4,6],[4,3],[6,2],[6,6]]]
};
export function prepareFranks(steps){
  prepareMissions(steps,id=>{
    const [foe,omit,tiles]=plans[id];
    return {name:'카롤루스',foe,omit,tiles,deploy(line,names,rows){
      if(id==='cmPamplona'){
        rows[0]='mmmmmm..c..mm';
        rows[1]='mm..ff..c....';
        rows[8]='mm....mmc..mm';
        line[4][0]='archer';
      }
      if(id==='cmZaragoza'){
        rows[0]='rrrrrrrrcrrrr';
        rows[1]='..rrrr..c....';
        rows[8]='........c....';
        line[6][0]='cavalry';
      }
      if(id==='cmWinter'){
        rows[0]='fffffffmc...m';
        rows[1]='ff..fff.c....';
        rows[7]='ff....f.c....';
        rows[8]='fffffffmc...m';
        line[2][2]=3;
      }
      if(id==='cmWilzi'){
        rows[0]='ffff...rrr...';
        rows[1]='ff.....rr...f';
        rows[7]='fff.rr..ff...';
        rows[8]='fffrr...fffff';
        line[0][0]='spear';
      }
    }};
  });
  for(const {id,battle} of steps){
    if(!plans[id])continue;
    if(battle.siege)battle.build=id==='cmWinter'?'timber':'west';
  }
}
