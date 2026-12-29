import { mission, prepareMissions } from './group24-missions.js';
import { adapted, commentary } from '../stories/lines.js';

// 같은 시기의 명단을 빌리되 진입로와 엄호 위치는 전장마다 바꾼다.
const plans={
  yfLigu:['frozenHua','grove','pair','금군 정찰대장',[[3,5],[6,3],[8,5]]],
  yfKaide:['caozhouCharge','plain','pair','금군 기수',[[3,2],[4,3],[6,5]]],
  yfWang:['xinxiangBanner','plain','hold','왕삭의 선봉',[[4,4],[5,2],[7,6]]],
  yfTuoba:['taihangSpear','gorge','single','탁발야오의 기병',[[4,5],[6,2],[8,4]]],
  yfZuo:['sishuiArrow','plain','single','조성 방면 금장',[[4,3],[7,4],[8,5]]],
  yfBlack:['sishuiArrow','grove','hold','금군 선발대',[[5,6],[6,3],[7,4]]],
  yfBridge:['sishuiArrow','river','pair','이 천호',[[5,4],[6,3],[8,5]]],
  yfEast:['nanxunGate','plain','pair','두숙오',[[3,4],[5,5],[6,2]],'동명 포위군'],
  yfPan:['tieluStep','grove','single','반성의 지휘관',[[3,4],[4,5],[5,4]],'이성의 부대'],
  yfChanglu:['tieluStep','river','single','약탈대 지휘관',[[5,6],[7,3],[6,4]],'이성의 부대'],
  yfZhong:['guangdeSix','gorge','hold','금군 추격대장',[[5,2],[6,6],[8,3]]],
  yfGuangde:['guangdeSix','grove','single','금군 지휘대',[[4,5],[5,2],[6,4]]],
  yfChangzhou:['qingshuiPavilion','river','pair','금군 만호',[[4,4],[7,5],[8,2]]],
  yfZhenjiang:['qingshuiPavilion','plain','single','금군 후위대장',[[4,6],[6,3],[8,2]]],
  yfJingan:['qingshuiPavilion','grove','pair','정안의 기병대장',[[4,4],[5,3],[8,5]]],
  yfBeitan:['chengzhouThree','plain','hold','추격군 지휘관',[[3,3],[5,4],[6,2]]],
  yfChaixu:['chengzhouThree','river','single','나루의 지휘관',[[4,5],[7,4],[8,6]]],
  yfHe:['taipingDawn','gorge','single','산등성이의 장수',[[3,5],[5,3],[8,6]],'조성의 부대'],
  yfBeizang:['pengtouRidge','gorge','hold','협공 부대장',[[4,6],[7,5],[8,3]],'조성의 부대'],
  yfXinye:['xinyeBait','river','pair','신야의 기병대장',[[4,6],[7,3],[8,5]],'제나라 군대']
};

export function advance(id,name,scene,start,detail,reply,order){
  const [model,map,task,leader,,enemy]=plans[id];
  return mission(id,name,model,map,task,enemy??'금군',leader,[
    commentary(id==='yfJingan'?'송사 악비 열전':'악가의 행실편년',null,start,{scene}),
    adapted(null,detail),adapted('yuefei',reply)
  ],order);
}

export function prepareYue(steps){
  prepareMissions(steps,id=>{
    const [,,,,tiles]=plans[id];
    return {name:'악비',tiles,deploy(line){
      if(['yfLigu','yfTuoba','yfJingan','yfChanglu','yfXinye'].includes(id))line[0][0]='cavalry';
      if(['yfKaide','yfHe','yfZhenjiang'].includes(id))line[0][0]='archer';
      if(id==='yfEast')line[1][0]='infantry';
      if(id==='yfZhong')line[3][0]='spear';
      if(id==='yfBeizang'){line[4][1]=4;line[4][2]=6;}
      if(id==='yfGuangde')line[5][0]='spear';
    }};
  });
}
