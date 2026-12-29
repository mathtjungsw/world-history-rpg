import { prepareMissions } from './group24-missions.js';

const terrain={
  agWuta:[[3,3],[4,4],[6,6]],agRescue:[[5,2],[6,5],[6,6]],agRight:[[6,4],[7,4],[4,3]],
  agRing:[[3,2],[5,5],[7,4]],agScout:[[4,5],[5,3],[7,3]],agWing:[[7,3],[6,5],[3,5]]
};
export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'아골타',tiles:terrain[id],
    // 적진에 고립된 알본을 구하러 갈 때는 아군 출발점에 알본을 겹쳐 놓지 않는다.
    omit:id==='agRescue'?['zonggan']:[],
    deploy(line,names,r){
      if(id==='agWuta'){r[1]='.mm..f..c..mm';r[6]='....rr..c....';line[4][0]='archer';}
      if(id==='agRescue'){r[1]='...ff...m...m';r[7]='..mmm.....f..';line[0][0]='cavalry';}
      if(id==='agRight'){r[2]='m....mf..ff.m';r[7]='mm....mm...mm';line[5][0]='cavalry';}
      if(id==='agRing'){r[1]='..ff..ff....m';r[7]='..fm....mm...';line[1][0]='cavalry';}
      if(id==='agScout'){r[2]='....rr..ff...';r[1]='....rrr......';line[2][1]=11;}
      if(id==='agWing'){r[1]='mm..m...mm...';r[6]='m...mm.....mm';line[0][0]='cavalry';line[3][0]='archer';}
    }
  }));
}
