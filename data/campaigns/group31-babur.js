import { mission, prepareMissions } from './group24-missions.js';
import { adapted, commentary } from '../stories/lines.js';

// 각 임무의 기준 명단은 가장 가까운 시기의 기존 전투에서 가져온다.
export function order(id,name,model,map,task,enemy,leader,backdrop,context,detail,line,command){
  return mission(id,name,model,map,task,enemy,leader,[
    commentary('바부르나마와 베버리지의 보충 해설',null,context,{scene:backdrop}),
    adapted(null,detail),adapted('babur',line)
  ],command);
}

const options={
  bdKohik:['timur',[[3,2],[4,3],[5,5]],['khwajaQazi']],
  bdDitch:['steppe',[[3,4],[7,5],[8,3]],['qambarAliB']],
  bdMosque:['uzbek',[[5,3],[4,5],[6,2]]],
  bdDrum:['steppe',[[6,3],[8,5],[3,4]],['nasirB','qambarAliB']],
  bdNukint:['steppe',[[3,6],[6,4],[5,2]],['qambarAliB','jahangirB','nasirB','waisL']],
  bdSangur:['tribe',[[3,2],[6,6],[8,3]],['nasirB']],
  bdChaupara:['tribe',[[6,6],[5,2],[4,5]],['nasirB']],
  bdIce:['tribe',[[4,3],[6,5],[8,4]],['nasirB']],
  bdFlocks:['tribe',[[4,4],[7,3],[6,6]],['khanMirzaB']],
  bdGardez:['tribe',[[4,3],[5,4],[7,2]],['dostB']],
  bdSayyid:['india',[[4,4],[6,2],[6,5]],['mahdiKhwajaB']],
  bdFever:['iran',[[5,4],[5,6],[7,2]]],
  bdMoat:['iran',[[6,3],[4,6],[3,4]]],
  bdDipal:['india',[[4,5],[6,4],[7,3]]],
  bdOmen:['rajput',[[4,4],[7,6],[7,2]]],
  bdCross:['india',[[6,6],[5,4],[8,5]],['malikQasimB']],
  bdGuns:['india',[[5,3],[6,4],[8,2]]],
};
export function prepareBabur(steps){
  prepareMissions(steps,id=>{
    const [foe,tiles,omit]=options[id];
    return {name:'바부르',foe,tiles,omit,
      deploy(line,names){
        if(['steppe','uzbek'].includes(foe)){
          names.horsearcher='기마 궁수';
          line[0][0]='cavalry';
          line[2][0]='horsearcher';
        }
        if(['bdMoat','bdFever','bdSangur','bdIce'].includes(id))line[3][0]='archer';
        if(['bdOmen','bdCross'].includes(id))line[0][0]='cavalry';
        if(id==='bdCross'){names.elephant='전투 코끼리';line[6][0]='elephant';}
        if(id==='bdGuns'){names.musket='벵골 총병'; line[2][0]='musket';}
      }
    };
  });
  for(const s of steps){
    if(['bdDrum','bdDitch','bdChaupara'].includes(s.id))s.battle.theme='night';
    if(s.id==='bdIce')s.battle.theme='snow';
  }
}
