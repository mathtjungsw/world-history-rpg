import { prepareMissions } from './group24-missions.js';

// 실위와 오고의 싸움은 별개다. 병종은 북방 기마병을 공용으로 쓴다.
const fields={
  xgShiwei:[[4,3],[5,5],[6,6]], xgEast:[[4,3],[8,6],[3,5]],
  xgDay:[[5,3],[6,5],[4,6]], xgYan:[[4,2],[5,4],[6,5]],
  xgJuma:[[4,6],[6,3],[9,4]], xgFront:[[4,3],[8,4],[8,5]],
  xgPass:[[5,4],[6,6],[8,3]]
};
export function prepareXiuge(steps){
  prepareMissions(steps,(id,{map})=>({
    name:'야율휴가',foe:id==='xgShiwei'?'wugu':'dasong',tiles:fields[id],
    deploy(line){
      if(map==='river')line[4][1]=5;
      if(id==='xgShiwei')line[1][0]='cavalry';
      if(id==='xgFront')line[0][0]='cavalry';
      if(id==='xgPass')line[2][1]=8;
    }
  }));
}
