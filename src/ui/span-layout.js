// 같은 인물이 세기를 건너도 같은 자리를 쓴다. 앞 번호에 몰리는 성긴 연대도
// 너비를 고루 쓰도록 중앙부터 가장 넓은 빈 구간의 가운데를 차례로 고른다.
export function laneCenters(count) {
  if (count<=0) return [];
  const runs = [[0,count]];
  const result = [];
  while (runs.length) {
    runs.sort(([a,b],[c,d]) => (d-c)-(b-a));
    const [start,end] = runs.shift();
    const mid = Math.floor((start+end)/2);
    result.push((mid+.5)/count);
    if (start < mid) runs.push([start,mid]);
    if (mid+1 < end) runs.push([mid+1,end]);
  }
  return result;
}

const gap = 5;
const fit = (x,left,right) => Math.max(left,Math.min(x,right));

// 이름을 가로로 읽고 누를 수 있도록 막대 중심을 포함하는 자리만 후보로 삼는다.
// 짧은 생애부터 배정하고 가능한 한 각 구간 중앙에 둔다.
function arrange(items,width,tracks) {
  const free = Array.from({length:tracks},()=>[[0,width]]);
  const placed = [];
  let longest = 0;
  for (const item of items) {
    const {w,center,begin,end} = item;
    const duration = (end-begin)*tracks/100;
    const target = (begin+end)*tracks/200;
    const ideal = center-w/2;
    const inset = Math.min(7,center,width-center);
    let best;
    for (let row=0;row<tracks;row++) {
      const distance = Math.abs(row+.5-target);
      const over = Math.max(0,distance-duration/2);
      const score = distance+over*4;
      if (best && score>=best.cost) continue;
      for (const [i,[a,b]] of free[row].entries()) {
        if (b-a<w || center-inset<a || center+inset>b) continue;
        const left = fit(ideal,a,b-w);
        const cost = score+Math.abs(left-ideal)/w*1.8;
        if (!best || cost<best.cost) best={row,i,left,cost,over};
      }
    }
    if (!best) return null;
    const {row,i,left,over} = best;
    const [a,b] = free[row][i];
    free[row].splice(i,1,[a,left-gap],[left+w+gap,b]);
    longest = Math.max(longest,over);
    placed.push({...item,left,row});
  }
  return {placed,longest};
}

// 화면에서 잰 글자 너비와 높이를 사용한다. 모든 열린 세기에 동일한 배율을 적용한다.
export function placeSpanNames(groups,width) {
  if (!(width>0)) return {height:0,groups:groups.map(()=>[])};
  let tracks = 7, step = 50;
  const sorted = groups.map(group=>group.map(item=>{
    step = Math.max(step,Math.ceil(item.h)+6);
    return {...item,w:Math.min(width,Math.ceil(item.w)),center:item.x*width};
  }).sort((a,b)=>(a.end-a.begin)-(b.end-b.begin) || b.w-a.w || a.center-b.center));
  // 붐비는 시대가 한적한 시대의 이름을 가리지 않게 필요한 높이를 먼저 구한다.
  for (const group of sorted) {
    const occupied = group.reduce((total,item)=>total+item.w+gap,0);
    tracks = Math.max(tracks,Math.ceil(occupied/(width*.64)));
  }
  const limit = Math.max(tracks,...sorted.map(group=>group.length));
  let layouts;
  for (;tracks<=limit;tracks++) {
    layouts = sorted.map(group=>arrange(group,width,tracks));
    if (layouts.every(l=>l && (l.longest<=1.35 || tracks>=16))) break;
    if (tracks===limit) break;
  }
  // 세기의 첫해나 끝해만 걸쳐도 이름이 그 막대를 가리지 않도록 양 끝을 비운다.
  const margin = Math.max(6,Math.ceil(tracks*step/98));
  return {height:tracks*step+margin*2,groups:layouts.map(layout=>layout.placed.map(item=>({
    ...item,y:margin+(item.row+.5)*step,
  })))};
}
