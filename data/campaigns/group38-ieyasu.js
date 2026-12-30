import { prepareMissions } from './group24-missions.js';

export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'도쿠가와 이에야스',
    ...(['iyNakajima','iyNishio','iyTojo','iyKaminogo'].includes(id)&&{foe:'imagawa'}),
    ...(id==='iyOdawara'&&{foe:'hojo'}),
    deploy(line,names,rows){
      names.musket='철포병';
      if(id==='iyTerabe'){rows[2]='..f..ff.c....';line[1][1]=6;}
      if(id==='iyNakajima'){rows[3]='....f...ff...';line[3][0]='spear';}
      if(id==='iyNishio'){rows[6]='.f.ffff.c....';line[3][2]=5;}
      if(id==='iyTojo'){rows[3]='.....fffff...';line[1][2]=5;}
      if(id==='iyKaminogo'){rows[1]='...mmm..c....';rows[2]='....mm..c....';line[2][0]='musket';}
      if(id==='iyYoko'){rows[5]='.......r.....';line[3][0]='spear';}
      if(id==='iyRing'){rows[4]='...ff...ff...';line[0][0]='cavalry';line[2][0]='musket';}
      if(id==='iyOdawara'){rows[3]='...ff....f...';line[0][0]='cavalry';line[2][0]='musket';}
    }
  }));
}
