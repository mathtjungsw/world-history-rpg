import { prepareMissions as buildFields } from './group24-missions.js';
export { mission } from './group24-missions.js';

const leaders={scipio:'스키피오',gyeonhwon:'견훤',vercingetorix:'베르킨게토릭스',guanyu:'관우',zhugeliang:'제갈량'};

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
    if(['scPlainHorse','gyPangArrow','ghGongsan','vgBank','ghJomul','gyBaimaRide'].includes(id))line[0][0]='cavalry';
    if(id==='gyDike')line[0][0]='archer';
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
    if(id==='scTruceBreach')variant.omit=['masinissa','dacamas'];
    if(id==='gyXiapiWall')variant.foe='lu';
    if(id==='zlQishan')variant.omit=['jiangwei','zhaoyun','dengzhi','masu'];
    if(id==='zlAgain')variant.omit=['mengjie'];
    if(['bay','sea','strait'].includes(plan.map))variant.ship='nuseon';
    return variant;
  });
}
