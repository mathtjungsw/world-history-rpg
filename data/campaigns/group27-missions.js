import { prepareMissions as buildFields } from './group24-missions.js';
export { mission } from './group24-missions.js';

const leaders={nobunaga:'노부나가',washington:'워싱턴',liubei:'유비',wellington:'웰링턴',richard:'리처드'};

// 두 성문과 여울, 강 양쪽의 출발 지점은 고정한다. 뒤쪽 길과 엄호 위치는 임무별로 고른다.
const cover=[[3,2],[4,2],[5,2],[7,2],[4,3],[6,3],[5,4],[6,4],[4,4],[3,5],[5,5],[7,5],[4,6],[5,6],[6,6],[7,6]];
function front(id,{map},base) {
  const {focus,sides:[,foe]}=base;
  const sea=['sea','bay','strait'].includes(map);
  const seed=[...id].reduce((n,ch)=>(n*31+ch.charCodeAt(0))>>>0,13);
  const tiles=sea?[]:Array.from({length:4},(_,i)=>cover[(seed+i*(3+2*((seed>>>5)%5)))%cover.length]);
  return {name:leaders[focus],tiles,deploy(line,names,rows){
    if(sea){
      names.nuseon='큰 군선';names.kwaeseon='쾌선';
      for(const unit of line)unit[0]=unit[0]==='atake'?'nuseon':'kwaeseon';
      return;
    }
    if(['washington','wellington','nobunaga'].includes(focus)){
      const matchlock=focus==='nobunaga';
      names.musket=matchlock?'철포대':'총병';names.cannon='포대';
      for(const unit of line){
        if(!matchlock && unit[0]==='spear')unit[0]='infantry';
        if(unit[0]==='archer')unit[0]=!matchlock && unit[1]===9 && map==='fort'?'cannon':'musket';
      }
    }else if(focus==='richard' && foe==='ayyubid'){
      names.horsearcher='궁기병';
      line[2][0]='horsearcher';
      if(map!=='fort')line[0][0]='cavalry';
    }
    // 전위와 주장의 위치를 따로 조정한다. 도하 지점과 성벽 위는 비운다.
    const positions=[[10,3],[10,5],[11,4],[10,4],[11,5]];
    const [x,y]=positions[(seed>>>6)%positions.length];
    if('.f'.includes(rows[y][x])){line[0][1]=x;line[0][2]=y}
    if(line[1] && (seed&32) && '.f'.includes(rows[5][7]))line[1][2]=5;
  }};
}

export function prepareMissions(steps) {
  buildFields(steps,(id,plan,base)=>{
    const variant=front(id,plan,base);
    const side={nbOguchi:'daimyo',nbSawa:'azai',nbTora:'azai',lbPlain:'warlord'}[id];
    if(side)variant.foe=side;
    if(id==='gwHeights')variant.omit=['greene','thacher'];
    if(id==='gwBoston')variant.omit=['hamiltonA','gistM','smallwood','haslet','hand'];
    if(id==='gwCombs')variant.omit=['leeC'];
    if(id==='lbPlain')variant.omit=['tiankai','gongsunzan','zouding'];
    if(id==='lbSlope')variant.omit=['furong','fengxi','zhangnan','shamoke'];
    if(['bay','sea','strait'].includes(plan.map))variant.ship='nuseon';
    return variant;
  });
}
