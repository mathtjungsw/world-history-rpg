import { mission, prepareMissions } from './group24-missions.js';
import { adapted, commentary } from '../stories/lines.js';

// 같은 지역의 재전은 지난번과 다른 진입로로 그린다. 석보고와 오룡구는 대치·봉쇄가 목표다.
const plans={
  lyGouzhangSpring:['gouzhang','fort','single','구장 공격대장',[[4,4],[5,2],[6,5]],'손은군','송서 무제기'],
  lyFlags:['deadMensClothes','grove','pair','손은군 지휘대',[[3,5],[6,2],[8,4]],'손은군','송서 무제기'],
  lyDongyang:['dongyangHills','river','pair','노순의 기수',[[4,4],[5,3],[8,6]],'노순군','자치통감 권112'],
  lyShibu:['dongyangHills','gorge','hold','석보고의 지휘관',[[3,4],[6,3],[8,4]],'노순군','송서 우구진 열전'],
  lyAmbush:['fuzhouFire','grove','single','환초 복병대장',[[3,3],[4,5],[6,4],[7,6]],'환초','송서 유종 열전'],
  lyWulong:['guangguOuter','plain','hold','남연 출격대장',[[3,4],[4,3],[5,6],[8,4]],'남연','진서 모용초 재기']
};

export function advance(id,name,scene,start,detail,reply,order){
  const [model,map,task,leader,,enemy,source]=plans[id];
  return mission(id,name,model,map,task,enemy,leader,[
    commentary(source,null,start,{scene}),
    adapted(null,detail),adapted('liuyu',reply)
  ],order);
}

export function prepareLiu(steps){
  prepareMissions(steps,id=>({
    name:'유유',tiles:plans[id][4],deploy(line){
      if(id==='lyGouzhangSpring')line[3][0]='archer';
      if(id==='lyFlags')line[0][0]='spear';
      if(id==='lyDongyang'){line[4][0]='spear';line[4][1]=5;}
      if(id==='lyShibu')line[0][0]='archer';
      if(id==='lyAmbush'){line[0][0]='archer';line[3][0]='spear';}
      if(id==='lyWulong'){line[0][0]='cavalry';line[4][0]='spear';}
    }
  }));
}
