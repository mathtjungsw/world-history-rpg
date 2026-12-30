import { prepareMissions } from './group24-missions.js';

export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'수레나',
    deploy(line,names,rows){
      line[3][0]='infantry';
      if(id==='suSquare'){
        rows[2]='.............';rows[3]='..f..........';rows[4]='...f.........';rows[5]='.............';
        line[1][1]=8;line[7][0]='spear';
      }
      if(id==='suWheel'){
        rows[1]='..ff.........';rows[3]='.............';rows[4]='.....mm......';rows[6]='...f.........';
        line[0][0]='infantry';line[2][0]='spear';line[7][0]='infantry';
      }
      if(id==='suCouriers'){
        rows[0]='mmmm..mmmmmmm';rows[1]='mmmm....mmmmm';rows[2]='...m.........';rows[6]='...ff..mm....';
        line[0][0]='cavalry';line[1][0]='cavalry';line[1][1]=6;
      }
    }
  }));
}
