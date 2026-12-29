import { prepareMissions as buildFields } from './group24-missions.js';
export { mission } from './group24-missions.js';

const leaders={napoleon:'나폴레옹',lishimin:'이세민',saladin:'살라딘',jeanne:'잔 다르크',wanggeon:'왕건'};

// 두 성문과 여울, 강 양쪽의 출발 지점은 고정한다. 뒤쪽 길과 엄호 위치는 임무별로 고른다.
const cover=[[3,2],[4,2],[5,2],[7,2],[4,3],[6,3],[5,4],[6,4],[4,4],[3,5],[5,5],[7,5],[4,6],[5,6],[6,6],[7,6]];
function front(id,{map},base) {
  const {focus,sides:[,foe]}=base;
  const sea=['sea','bay','strait'].includes(map);
  const seed=[...id].reduce((n,ch)=>(n*31+ch.charCodeAt(0))>>>0,13);
  const tiles=sea?[]:Array.from({length:4},(_,i)=>cover[(seed+i*(3+2*((seed>>>5)%5)))%cover.length]);
  return {name:leaders[focus],tiles,deploy(line,names,rows){
    if(sea){
      if(focus==='napoleon'){
        names.frigate='호위함';names.liner='전열함';
        for(const unit of line)unit[0]=unit[0]==='atake'?'liner':'frigate';
      }else{
        names.nuseon='누선';names.kwaeseon='쾌선';
        for(const unit of line)unit[0]=unit[0]==='atake'?'nuseon':'kwaeseon';
      }
      return;
    }
    if(focus==='napoleon'){
      names.musket='총병';names.cannon='포대';
      for(const unit of line) {
        if(unit[0]==='spear')unit[0]='infantry';
        if(unit[0]==='archer')unit[0]=unit[1]===9 && map==='fort'?'cannon':'musket';
      }
    }else if(['turk','dingyang','xia','zengid'].includes(foe) && line[2]){
      names.horsearcher='궁기병';
      line[2][0]='horsearcher';
      if(map!=='fort')line[0][0]='cavalry';
    }else if(foe==='england')names.archer='장궁병';
    // 전위와 주장의 위치를 따로 조정한다. 도하 지점과 성벽 위는 비운다.
    const positions=[[10,3],[10,5],[11,4],[10,4],[11,5]];
    const [x,y]=positions[(seed>>>6)%positions.length];
    if('.f'.includes(rows[y][x])){line[0][1]=x;line[0][2]=y}
    if(line[1] && (seed&32) && '.f'.includes(rows[5][7]))line[1][2]=5;
  }};
}

export function prepareMissions(steps) {
  buildFields(steps,(id,plan,base)=>{
    // 툴롱 시기의 명단만 빌리고, 라마달레나에서는 사르데냐 수비대와 만난다.
    const variant=front(id,plan,base);
    const side={npMadd:'sardinia',npRippach:'russia',npBobr:'prussia',npPeters:'prussia'}[id];
    if(side)variant.foe=side;
    // 금성의 육전 편성을 해전에 옮겨도 조선 시대의 기본 판옥선을 쓰지 않는다.
    if(id==='wgPorts')variant.ship='nuseon';
    return variant;
  });
}
