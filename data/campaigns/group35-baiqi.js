import { prepareMissions } from './group24-missions.js';

// 이궐과 장평의 서로 다른 전선을 별개 원정으로 세지 않는다.
const foes={bqHan:'hanguo',bqJin:'weiguo'};
export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'백기',foe:foes[id]??'zhaoguo',
    deploy(line,names,rows){
      if(id==='bqHan'){
        rows[0]='.....mm......'; rows[8]='.......mmmm..'; line[2][1]=10;
      }else if(id==='bqLin'){
        line[4][1]=5; rows[1]='mm..rr...f..m'; rows[7]='ff.rrrr.ff...'; line[5][0]='spear';
      }else if(id==='bqLishi'){
        rows[2]='m....ff..f.mm'; rows[6]='....m....f..m'; line[3][0]='archer';
      }else if(id==='bqQi'){
        rows[0]='....mmm.c..mm'; rows[2]='....ff..c....'; rows[7]='....mm..c....'; line[1][1]=6;
      }else if(id==='bqJin'){
        rows[1]='...fff..ff...'; rows[7]='...mm...ff...'; line[2][1]=11;
      }else if(id==='bqRampart'){
        rows[2]='...mmm.......'; rows[6]='...mmm.......'; rows[4]='.f.f..f......'; line[4][0]='spear';
      }else if(id==='bqFour'){
        rows[1]='mm........mmm'; rows[2]='m....mm....mm'; rows[6]='m....mm....mm'; rows[7]='mmm........mm'; line[6][0]='cavalry';
      }
    }
  }));
}
