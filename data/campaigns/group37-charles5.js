import { prepareMissions } from './group24-missions.js';

export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'카를 5세',
    deploy(line,names,rows){
      names.musket='총병';
      if(id==='c5Duren'){
        rows[1]='.mm.....c....';rows[4]='...f....c....';rows[7]='....rrr.c....';
        line[2][0]='musket';line[5][0]='musket';
      }
      if(id==='c5Supply'){
        rows[2]='ff...f.......';rows[4]='.............';rows[5]='......ff.....';
        line[0][0]='cavalry';line[1][0]='cavalry';line[4][1]=5;
      }
      if(id==='c5Chalons'){
        rows[0]='..rr..ffff...';rows[2]='.....rrr.....';rows[5]='.......r.....';rows[7]='....rr.......';
        line[1][0]='cavalry';line[2][0]='musket';line[5][0]='musket';
      }
      if(id==='c5Night'){
        rows[1]='m.fff.......m';rows[3]='.............';rows[7]='....mmm...ff.';
        line[5][0]='musket';line[3][0]='spear';
      }
    }
  }));
}
