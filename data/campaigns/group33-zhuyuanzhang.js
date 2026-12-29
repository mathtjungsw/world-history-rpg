import { mission, prepareMissions } from './group24-missions.js';
import { adapted, commentary } from '../stories/lines.js';

// 화주·태평의 첫 진입과 뒤따른 농성은 지휘 시점이 다르다.
// 인접 전투의 첫 출전 레벨을 쓰되, 아직 합류하지 않은 장수는 뺀다.
const plans={
  zNorth:['hezhou','river','pair','북문 공격대',[[3,1],[5,4],[6,3]],['dengyu']],
  zHeYang:['hezhou','fort','hold','공성군 지휘관',[[5,2],[4,5],[6,7]],['dengyu']],
  zTaiPing:['niuzhu','fort','single','태평 수비장',[[3,4],[5,5],[7,2]]],
  zWu:['meihuamen','fort','pair','무주 수비장',[[3,3],[6,5],[7,6]],['hudeji']],
  zAnqing:['jiangzhou','bay','single','수채의 지휘선',[[5,2],[4,6],[7,4]],['fuyoude','dingpulang']],
  zHukou:['jiangzhou','strait','pair','정찰선장',[[6,3],[5,6],[9,4]]],
  zSix:['jingjiang','sea','pair','한의 대형 전선',[[6,4],[4,6],[8,3]]],
  zRing:['jingjiang','bay','hold','한의 기함',[[6,3],[4,4],[8,6]]],
  zGuan:['wuchang','gorge','single','고관산 수비장',[[4,4],[6,6],[8,4]],['guoying']]
};

export function advance(id,title,scene,source,context,detail,line,order){
  const [model,map,task,leader]=plans[id];
  const enemy=['zNorth','zHeYang','zTaiPing','zWu'].includes(id)?'원':'한';
  return mission(id,title,model,map,task,enemy,leader,[
    commentary(source,null,context,{scene}),adapted(null,detail),adapted('zhuyuanzhang',line)
  ],order);
}

export function prepareZhu(steps){
  prepareMissions(steps,(id,plan,template)=>{
    const [,,,,tiles,omit]=plans[id];
    return {name:'주원장',tiles,omit,deploy(line,names){
      if(template.sea){
        names.kwaeseon='한 쾌선';
        names.nuseon='한 누선';
        for(const u of line)u[0]=u[0]==='atake'?'nuseon':'kwaeseon';
        if(id==='zSix')line[2][0]='nuseon';
        if(id==='zAnqing')line[5][0]='nuseon';
      }
      if(id==='zNorth'){line[0][0]='cavalry';line[4][1]=5;}
      if(id==='zGuan')line[0][0]='archer';
      if(id==='zWu')line[4][0]='spear';
    }};
  });
  // 화양 농성은 성벽 안쪽에 아군을 놓고 포위군을 바깥에 둔다.
  const field=steps.find(s=>s.id==='zHeYang').battle;
  const enemies=[[5,4],[6,3],[4,6],[2,3],[3,5],[4,2],[5,5],[1,5]];
  for(const u of field.units){
    if(u.side===field.sides[0])u.x=12-u.x;
    else [u.x,u.y]=enemies.shift();
  }
  field.muster.spots=field.muster.spots.map(([x,y])=>[12-x,y]);
}
