import { prepareMissions } from './group24-missions.js';

export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'바이바르스',
    ...(['bbAcre','bbJaffa','bbTripoli'].includes(id)&&{foe:'frank'}),
    deploy(line,names,rows){
      names.archer='석궁병';
      if(id==='bbWall'){rows[2]='.ff..f..c....';line[3][0]='archer';}
      if(id==='bbAcre'){rows[3]='....ffff.....';line[0][0]='cavalry';}
      if(id==='bbJaffa'){rows[0]='..ssssssc..ss';rows[1]='....ss..c....';line[1][2]=5;}
      if(id==='bbTripoli'){rows[2]='...ff....ff..';line[0][0]='archer';line[1][1]=6;}
      if(id==='bbAkkar'){rows[1]='...mmm..c..mm';rows[2]='....m...c....';line[3][2]=5;line[7][2]=4;}
    }
  }));
}
