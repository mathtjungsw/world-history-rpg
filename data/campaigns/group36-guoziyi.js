import { prepareMissions } from './group24-missions.js';

// 성 앞의 진을 유지하는 임무도 두 곳의 출입구를 그대로 쓴다.
const terrain={
  gzYun:[[4,4],[6,3],[7,6]],gzXian:[[5,5],[3,2],[4,6]],gzHeng:[[3,2],[6,2],[4,4]],
  gzCounter:[[4,4],[5,3],[6,6]],gzWugong:[[4,4],[6,3],[7,4]],gzChang:[[3,4],[6,3],[8,4]],
  gzRoute:[[4,5],[5,3],[7,2]],gzWei:[[4,2],[5,6],[7,4]],gzYe:[[3,3],[4,6],[6,4]]
};
export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'곽자의',tiles:terrain[id],
    deploy(line,names,r){
      if(id==='gzYun'){r[1]='mm......c....';r[7]='mm...f..c..mm';line[3][0]='cavalry';}
      if(id==='gzXian'){r[1]='...rr...c...m';r[7]='..rrr...c...m';line[2][1]=10;}
      if(id==='gzHeng'){r[1]='..mm...ff...m';line[1][0]='cavalry';}
      if(id==='gzCounter'){r[7]='....mm...mmmm';line[0][0]='cavalry';}
      if(id==='gzWugong'){r[1]='mm...mmm...mm';r[7]='mm...mm...mmm';line[3][0]='spear';}
      if(id==='gzChang'){r[0]='..rrrr.......';r[1]='...rr...ff...';line[0][0]='cavalry';}
      if(id==='gzRoute'){r[0]='..mmmmmmm....';r[2]='....mm....ff.';line[0][0]='cavalry';line[1][0]='cavalry';}
      if(id==='gzWei'){r[1]='....rr..c....';r[2]='....rr..c....';r[7]='.....rr.c....';line[4][0]='spear';}
      if(id==='gzYe'){r[1]='...rrr..c....';r[6]='....rr..c....';r[7]='..rrrr..c....';line[4][1]=5;}
    }
  }));
}
