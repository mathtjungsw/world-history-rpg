import { prepareMissions } from './group24-missions.js';

// 명단을 가져온 나웅요와 달리 첫 프롬의 상대는 북쪽에서 내려온 아바의 원군이다.
export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'바인나웅',
    ...(id==='bnPromeBank' && {foe:'ava'}),
    deploy(line,names,r){
      Object.assign(names,{musket:'총병',cannon:'포대',elephant:'코끼리 부대'});
      if(id==='bnPromeBank'){
        r[1]='.f...rr....mm';r[2]='...rrrr......';r[5]='...f...rr....';r[7]='...rrr.......';
        line[3][0]='archer';line[0][0]='elephant';
      }
      if(id==='bnMartabanDitch'){
        r[0]='.....rrrc...m';r[1]='......rrc....';r[2]='.......rc....';r[6]='.......rc....';r[7]='......rrc....';
        line[2][0]='musket';line[5][0]='cannon';line[3][0]='infantry';
      }
      if(id==='bnPromeRing'){
        r[0]='..rrr...c....';r[1]='...rr...c...f';r[7]='....f...c....';r[8]='..fffff.c....';
        line[0][0]='musket';line[2][0]='cannon';line[3][0]='infantry';
      }
      if(id==='bnAvaGates'){
        r[0]='.....rr......';r[1]='...rr....f...';r[4]='..ff...ff....';r[7]='..mm...f.....';
        line[0][0]='cavalry';line[1][0]='cavalry';line[5][0]='spear';
      }
      if(id==='bnMone'){
        r[1]='mmm.....ffmmm';r[2]='...m..f....mm';r[6]='...ff.m...mmm';r[7]='mm...fff..mmm';
        line[1][1]=6;line[3][0]='spear';line[5][0]='archer';
      }
      if(id==='bnTimber'){
        r[1]='...rrrr.c....';r[2]='...rr...c....';r[6]='..f..rr.c....';r[7]='....rrr.c....';
        line[2][0]='cannon';line[5][0]='musket';line[6][0]='musket';
      }
    }
  }));
}
