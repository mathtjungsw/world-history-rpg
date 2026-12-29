import { mission, prepareMissions } from './group24-missions.js';
import { adapted, commentary } from '../stories/lines.js';

// 하서와 청당 방면은 전통 편년을 따른다. 성들의 정확한 공격 순서는 전하지 않는다.
const plans={
  xhFu:['longmaRidge','plain','pair','부주 경계대장',[[4,2],[5,5],[6,4]]],
  xhAner:['maoniuCity','fort','single','안이성 문지기장',[[3,2],[3,6],[6,5]]],
  xhZong:['twoHundredDays','river','pair','종가성 전위장',[[4,5],[6,2],[8,3]]],
  xhDaixing:['twoHundredDays','gorge','single','대성령 수비대장',[[3,4],[5,6],[6,2]]],
  xhQing:['twoHundredDays','fort','pair','청당성 외곽 대장',[[4,3],[5,5],[9,6]]],
  xhGua:['westernGates','plain','single','과주 진영 대장',[[3,4],[4,5],[6,3]]],
  xhYan:['jinmingDawn','fort','hold','연주 구원 선봉장',[[5,3],[6,6],[9,4]]],
  xhAnyuan:['saimenFive','river','pair','안원 구원대장',[[3,2],[5,4],[9,6]]],
  xhJinReturn:['saimenFive','grove','hold','금명 추격대장',[[3,4],[4,6],[6,3]]],
  xhZhen:['sanchuanFort','fort','single','진융 성문 대장',[[3,5],[5,4],[9,3]]],
  xhQingjian:['ironWhip','fort','hold','청간성 수비대장',[[4,3],[6,5],[9,4]]],
  xhGui:['ironWhip','gorge','hold','귀낭곡 기습대장',[[4,4],[6,5],[7,6]]],
  xhLonggan:['ironWhip','grove','hold','흑송림 기병장',[[3,4],[6,3],[9,5]]],
  xhLiu:['longluoWall','fort','hold','유번보 출격대장',[[4,2],[5,4],[9,3]]],
  xhSansong:['linzhouSiege','gorge','hold','청변군 대장',[[3,3],[5,4],[6,5]]],
  xhNorth:['fuzhouCliff','gorge','hold','부주 북쪽 수비장',[[3,2],[5,4],[6,3]]],
  xhDragon:['fengzhouFall','river','pair','용문천 보병장',[[4,2],[5,3],[9,5]]],
  xhLanma:['changchengTrench','fort','single','난마성 수비대장',[[3,3],[5,2],[9,6]]],
  xhPingquan:['pengyangHill','fort','pair','평천성 수비대장',[[4,3],[5,6],[9,4]]],
  xhQin:['pengyangHill','plain','pair','평천 경계대장',[[3,4],[6,5],[8,3]]],
  xhBili:['deshengTemple','river','single','필률성 경비대장',[[3,5],[5,2],[8,6]]]
};

export function march(id,name,scene,start,detail,reply,order){
  const [model,map,task,leader]=plans[id];
  const enemy=id==='xhGua'?'하서 수비군':['xhAner','xhZong','xhDaixing','xhQing'].includes(id)?'청당군':'송군';
  return mission(id,name,model,map,task,enemy,leader,[
    commentary(id==='xhAner'?'송사 하국전':'서하서사',null,start,{scene}),
    adapted(null,detail),adapted('liyuanhao',reply)
  ],order);
}

export function prepareXia(steps){
  prepareMissions(steps,id=>{
    const [,map,,,tiles]=plans[id];
    return {name:'이원호',tiles,...(id==='xhBili'&&{foe:'dasong'}),deploy(line){
      if(map==='river')line[4][1]=5;
      if(['xhFu','xhLonggan','xhGui','xhQin','xhJinReturn'].includes(id))line[0][0]='cavalry';
      if(['xhDragon','xhDaixing','xhNorth'].includes(id))line[3][0]='infantry';
      if(['xhZong','xhYan','xhQingjian'].includes(id))line[1][0]='archer';
      if(line[7]&&['xhDragon','xhNorth','xhDaixing'].includes(id))line[7][0]='spear';
    }};
  });
}
