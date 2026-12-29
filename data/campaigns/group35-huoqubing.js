import { prepareMissions } from './group24-missions.js';

export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'곽거병',foe:'hunnu',
    deploy(line,names,rows){
      names.horsearcher='궁기병';
      line[0][0]='cavalry'; line[2][0]='horsearcher';
      if(id==='hqRanks'){
        rows[1]='...ff..mmm...'; rows[6]='....f.ff.....'; line[2][1]=10;
      }else if(id==='hqSon'){
        rows[2]='.f..rrrr..f..'; rows[6]='....rrr...m..'; line[1][0]='horsearcher';
      }else if(id==='hqLeft'){
        rows[0]='..mmm...ff...'; rows[4]='..f....f.....'; rows[7]='....f......mm'; line[5][0]='horsearcher';
      }
    }
  }));
}
