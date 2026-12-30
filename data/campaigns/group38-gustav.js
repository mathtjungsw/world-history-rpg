import { prepareMissions } from './group24-missions.js';

// 보루 두 통로는 항상 열어 둔다. 강변은 배가 닿는 곳과 건널 수 있는 여울을 육전으로 표현했다.
export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'구스타브 아돌프',
    deploy(line,names,rows){
      names.musket='총병';
      names.cannon='포병';
      line[2][0]='musket';
      line[5][0]='musket';
      if(id==='gaPskov'){
        rows[0]='rrr..ff.c....';rows[1]='.rrr....c...m';rows[2]='....rr..c....';
        rows[6]='....f...c....';line[1][0]='musket';line[5][0]='cannon';
      }
      if(id==='gaDuna'){
        rows[1]='.rrrrr....ff.';rows[2]='...rrrrr.....';rows[5]='.............';rows[7]='.rrrrrr......';
        line[3][0]='spear';line[5][0]='cannon';line[6][0]='musket';
      }
      if(id==='gaDanzig'){
        rows[0]='.rrrrr...ffff';rows[2]='...rrrrr.....';rows[3]='......r......';rows[4]='.............';rows[5]='...r...rr....';rows[6]='...r..rrr....';
        line[3][0]='musket';line[4][0]='spear';line[7][0]='infantry';
      }
      if(id==='gaRibnitz'){
        rows[1]='..rrrrr......';rows[3]='.............';rows[4]='.....rrr.....';rows[5]='.............';rows[6]='....rrrr..fff';
        line[0][0]='cavalry';line[1][0]='musket';line[5][0]='cannon';
      }
      if(id==='gaDemmin'){
        rows[1]='......rrc....';rows[2]='.....rr.c....';rows[4]='...ff...c....';rows[6]='...rr...c....';
        line[1][0]='infantry';line[3][0]='musket';line[5][0]='cannon';
      }
      if(id==='gaLandsberg'){
        rows[1]='...rrrr.c....';rows[2]='....rr..c....';rows[4]='.....rr.c..mm';rows[7]='...rrrr.c....';
        line[0][0]='spear';line[1][0]='cavalry';line[3][0]='cavalry';
      }
      if(id==='gaCastle'){
        rows[0]='mmmm....c.mmm';rows[2]='...m....c...m';rows[4]='..f...f.c..mm';rows[7]='.rrr....c....';rows[8]='rrrrrr..c....';
        line[2][0]='cannon';line[4][0]='musket';line[6][0]='infantry';
      }
      if(id==='gaDonau'){
        rows[1]='....m.m......';rows[2]='...mm......rr';rows[3]='......f.....r';rows[4]='...f.......rr';rows[5]='..........rrr';rows[6]='...ff......rr';rows[7]='....m......rr';
        line[1][0]='musket';line[5][0]='cannon';line[7][0]='spear';
      }
      if(id==='gaIngolstadt'){
        rows[0]='.....rrrc....';rows[1]='......rrc....';rows[2]='.....f.rc....';rows[4]='.......rc....';rows[6]='......rrc....';rows[7]='....rrrrc....';
        line[0][0]='musket';line[5][0]='cannon';line[6][0]='musket';
      }
      if(id==='gaRevetment'){
        rows[0]='mm....rrc....';rows[1]='......rrc....';rows[2]='......rrc....';rows[4]='......rrc....';rows[6]='......rrc....';rows[7]='....rrrrc....';
        line[3][0]='musket';line[4][0]='cavalry';line[6][0]='infantry';
      }
      if(id==='gaRippach'){
        rows[0]='....rr...mmm.';rows[1]='...rr...ff...';rows[2]='...rrr.......';rows[3]='.............';rows[4]='.....rr......';rows[5]='.............';rows[6]='...f..rr.....';
        line[0][0]='cavalry';line[1][0]='cavalry';line[4][0]='cavalry';line[6][0]='cavalry';
      }
    }
  }));
}
