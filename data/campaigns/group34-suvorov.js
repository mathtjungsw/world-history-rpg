import { prepareMissions } from './group24-missions.js';

// 7년 전쟁과 바르 연맹 전쟁의 소부대전. 강·둑 위의 통로와 사격선은 게임용 재구성이다.
const positions={
  svBogza:[[4,4],[5,5],[8,6],[9,2]],
  svKunersdorf:[[4,3],[7,4],[5,6],[8,6]],svBerlin:[[5,3],[4,4],[7,6],[9,6]],
  svReich:[[3,3],[6,2],[7,6]],svLiegnitz:[[6,3],[3,4],[8,5],[6,6]],
  svHill:[[4,3],[5,5],[8,5]],svRedoubt:[[3,4],[5,6],[7,5],[9,4]],
  svFriedberg:[[5,3],[6,4],[8,3],[7,6]],svMarsh:[[4,3],[5,4],[9,6]],
  svRear:[[5,3],[8,3],[6,5],[9,5]],svArens:[[4,5],[5,3],[7,4],[8,5],[9,2]],
  svNeugarten:[[5,4],[7,3],[10,4],[9,6]],svIce:[[4,6],[9,4],[8,3],[7,2]],
  svLanck:[[3,4],[5,4],[7,4],[10,5]],svRachow:[[4,3],[6,3],[7,5],[9,3],[8,4]],
  svTyniec:[[5,2],[5,6],[7,3],[7,5],[10,3]],
};
export function prepareSuvorov(steps){
  prepareMissions(steps,(id,{map})=>({
    name:'수보로프',tiles:positions[id],
    deploy(line,names,rows){
      Object.assign(names,{musket:'총병',cannon:'포대'});
      line[1][0]='musket';
      line[2][0]='musket';
      line[5][0]='cannon';
      if(id==='svBogza')line[0][0]='cannon';
      if(line[6])line[6][0]='infantry';
      if(['svHill','svFriedberg','svMarsh','svRear'].includes(id))line[0][0]='cavalry';
      if(['svBerlin','svRachow','svNeugarten'].includes(id)){
        rows[2]='...ff....c.c.';
        rows[6]='....f...c..c.';
      }
      if(id==='svTyniec')rows[0]='rrrrrrrrcrrrr';
      if(id==='svLanck')rows[0]='mmmmmm..c..mm';
      if(id==='svIce')rows[1]='.rrrrrrr.ff..';
      if(id==='svMarsh')rows[7]='....rrrrrrr..';
      if(id==='svLiegnitz')rows[0]='ffff....ff...';
      if(map==='fort')line[4][0]='infantry';
    }
  }));
  for(const {id,battle} of steps){
    if(positions[id])battle.sideNames.catherine=id==='svBogza'?'러시아 사단':id==='svKunersdorf'?'페르모르의 참모부':id==='svBerlin'?'베를린 원정대':'수보로프 부대';
    if(id==='svRachow')battle.theme='night';
    if(id==='svIce')battle.theme='snow';
  }
}
