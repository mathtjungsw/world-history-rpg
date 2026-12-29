import { mission, prepareMissions } from './group24-missions.js';
import { adapted, commentary } from '../stories/lines.js';

// 모형은 같은 시기의 출진 규모와 후보만 빌린다. 인물의 참전 범위는 편성 단계에서 다시 거른다.
const plans={
  qiRock:['cenHarbor','plain','pair','왜구의 두령',[[4,2],[5,5],[6,4]]],
  qiLongshan:['cenHarbor','grove','single','용산소의 공격대장',[[3,4],[6,3],[8,5]]],
  qiJinyun:['cenHarbor','river','pair','밤길의 후위대장',[[3,3],[5,4],[8,2]]],
  qiYanmen:['cenHarbor','gorge','hold','고갯길의 복병',[[3,4],[5,2],[7,4]]],
  qiWuniu:['cenHarbor','gorge','single','오우산의 지휘대',[[4,3],[6,6],[8,4]]],
  qiGuantou:['cenHarbor','plain','hold','상륙대 두령',[[4,5],[6,3],[9,4]]],
  qiXiaoqi:['cenHarbor','river','pair','키잡이의 호위대',[[4,6],[5,2],[7,3]]],
  qiSongpu:['oneMonth','river','single','송포의 전위대장',[[4,5],[6,2],[8,4]]],
  qiJianxi:['oneMonth','grove','pair','감계의 후위대장',[[4,3],[6,5],[9,4]]],
  qiZha:['oneMonth','plain','single','책포 주둔대장',[[3,3],[5,6],[8,3]]],
  qiTao:['oneMonth','grove','hold','도저의 반격대장',[[4,5],[7,3],[9,5]]],
  qiHai:['oneMonth','gorge','pair','해유 거점의 두령',[[4,2],[6,4],[8,5]]],
  qiFuning:['yongningChase','river','single','복녕의 두령',[[3,4],[5,2],[8,5]]],
  qiMeiling:['nanaoLanding','gorge','pair','매령의 수비대장',[[4,4],[6,5],[9,3]]],
  qiLongyan:['nanaoLanding','grove','hold','오평의 복병대장',[[3,5],[5,3],[7,6]]],
  qiAppeal:['nanaoLanding','plain','single','오평의 반격대장',[[5,2],[6,4],[8,6]]],
  qiShihe:['liaodongRescue','river','pair','토만의 기병대장',[[3,5],[5,3],[8,4]]]
};

export function advance(id,name,scene,start,detail,reply,order){
  const [model,map,task,leader]=plans[id];
  const island=model==='nanaoLanding',north=model==='liaodongRescue';
  const source=id==='qiFuning'?'명사 척계광 열전':'산동 지방지 척계광 자료집';
  return mission(id,name,model,map,task,north?'몽골군':island?'오평의 무리':'왜구',leader,[
    commentary(source,null,start,{scene}),adapted(null,detail),adapted('qijiguang',reply)
  ],order);
}

export function prepareQi(steps){
  prepareMissions(steps,id=>{
    const [,map,,,tiles]=plans[id];
    return {name:'척계광',tiles,deploy(line){
      if(map==='river')line[4][1]=5;
      if(id==='qiShihe'){line[0][0]='cavalry';line[1][0]='cavalry';return;}
      // 수로와 산길을 낀 싸움. 해변에서의 사격을 별도 함선 전투로 바꾸지 않는다.
      line[3][0]=['qiRock','qiYanmen','qiXiaoqi','qiLongyan'].includes(id)?'archer':'infantry';
      if(line[7])line[7][0]='spear';
      if(['qiWuniu','qiTao','qiFuning','qiAppeal'].includes(id))line[0][0]='spear';
      if(['qiLongshan','qiGuantou','qiJianxi','qiMeiling'].includes(id))line[1][0]='archer';
    }};
  });
}
