import { prepareMissions } from './group24-missions.js';

// 초반 데칸 전선은 우마투르의 합류 단계만 사용한다. 이름이 지워진 메두루의 상대는 동부 전장의 병사 그림만 빌린다.
const terrain={
  kdDiwani:[[4,2],[5,3],[6,6]],kdRaichur:[[4,3],[6,5],[7,2]],
  kdGulbarga:[[3,2],[4,6],[7,3]],kdBidar:[[6,4],[7,6],[5,5]],kdUmmattur:[[5,2],[4,4],[6,5]],
  kdMeduru:[[3,5],[6,4],[7,5]],kdSagar:[[4,6],[7,2],[5,4]]
};
export function prepareCampaign(steps){
  prepareMissions(steps,id=>({
    name:'크리슈나데바라야',tiles:terrain[id],
    omit:['kamaVj','kondamarasuVj','adapaVj'],
    foe:id==='kdUmmattur'?'ummattur':id==='kdMeduru'?'gajapati':'bijapur',
    deploy(line,names,r){
      names.elephant='전투 코끼리';
      if(id==='kdDiwani'){r[1]='..fff...f...m';r[7]='.m..ff....fff';line[0][0]='cavalry';line[3][0]='cavalry';}
      if(id==='kdRaichur'){r[1]='..m...f.c....';r[7]='...m....c..mm';line[4][0]='archer';}
      if(id==='kdGulbarga'){r[1]='m...mm....f.m';r[7]='mm....f....mm';line[1][0]='cavalry';}
      if(id==='kdBidar'){r[2]='...fff..c....';r[6]='....mm..c....';line[3][0]='archer';}
      if(id==='kdUmmattur'){r[1]='rrr...f.c...m';r[7]='..rrr...c..mm';line[4][0]='spear';}
      if(id==='kdMeduru'){r[1]='..rrr......ff';r[7]='...rrr...fff.';line[4][1]=5;line[0][0]='cavalry';}
      if(id==='kdSagar'){r[2]='...m....c..mm';r[6]='....m.f.c....';line[3][0]='elephant';}
    }
  }));
  for(const {id,battle} of steps){
    if(id==='kdRaichur'||id==='kdBidar')battle.build='islam';
  }
}
