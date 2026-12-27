// 글자 수가 긴 이름은 낱말 경계를 우선하되 한쪽에 몰리지 않게 나눈다.
export function nameLines(name) {
  const chars=Array.from(name.trim());
  const n=chars.length;
  const count=n<=4?1:n<=10?2:3;
  const words=name.trim().split(/\s+/);
  if(words.length===count && words.every(word=>Array.from(word).length<=Math.ceil(n/count)+1)) return words;
  const lines=[];
  let start=0;
  for(let i=count;i>1;i--) {
    const center=start+Math.ceil((n-start)/i);
    let end=center;
    for(const k of [center,center-1,center+1]) {
      if(chars[k]===' ' && k>start && n-k-1>=i-1) {end=k;break;}
    }
    lines.push(chars.slice(start,end).join('').trim());
    start=end;
    while(chars[start]===' ') start++;
  }
  lines.push(chars.slice(start).join(''));
  return lines;
}

// 현재 부대별로 마지막 배율의 이름표 한 장만 보관한다.
const plates=new WeakMap();
export function namePlate(unit,tile,ratio,ally,done) {
  const key=[tile,ratio,ally,done,unit.name].join(':');
  const old=plates.get(unit);
  if(old?.key===key) return old.canvas;
  const lines=nameLines(unit.name);
  const size=Math.round(Math.min(tile*[0,.235,.19,.167][lines.length],15*ratio));
  const pitch=Math.max(size+1,Math.round(size*1.06));
  const canvas=document.createElement('canvas');
  canvas.width=tile;
  canvas.height=pitch*lines.length+Math.max(1,Math.round(tile/48));
  const ctx=canvas.getContext('2d');
  ctx.font='bold '+size+'px system-ui, sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  const width=Math.min(tile,Math.ceil(Math.max(...lines.map(t=>ctx.measureText(t).width))+tile*.15));
  const left=Math.floor((tile-width)/2);
  ctx.fillStyle=ally?'#0a2a40':'#51181e';
  ctx.fillRect(left,0,width,canvas.height);
  ctx.fillStyle=ally?'#64d9fa':'#ff9778';
  ctx.fillRect(left,pitch*lines.length,width,canvas.height-pitch*lines.length);
  ctx.fillStyle=done?'#cad0d7':'#fff9e9';
  lines.forEach((s,i)=>ctx.fillText(s,tile/2,pitch*(i+.5),width-tile*.055));
  plates.set(unit,{key,canvas});
  return canvas;
}

// 외곽선만 강조해 이동 가능한 칸 안에서도 지형과 위험 구역이 보이게 한다.
const groups=new WeakMap();
export function edges(cells,kind) {
  const last=groups.get(cells);
  if(last && last.kind===kind && last.count===cells.length) return last.items;
  const items=cells.filter(c=>!kind||c.kind===kind);
  const keys=new Set(items.map(c=>c.y*1024+c.x));
  const result=items.map(({x,y})=>{
    const k=y*1024+x;
    return {x,y,mask:(!keys.has(k-1024)?1:0)|(!keys.has(k+1)?2:0)|
      (!keys.has(k+1024)?4:0)|(!keys.has(k-1)?8:0)};
  });
  groups.set(cells,{kind,count:cells.length,items:result});
  return result;
}

export function drawRange(ctx,camera,cells,danger=false) {
  if(!cells?.length) return;
  const {tile,viewW,viewH,originX,originY}=camera;
  const width=Math.max(1,Math.round(tile/26));
  const group=edges(cells,danger?null:'move');
  if(!group.length) return;
  ctx.beginPath();
  for(const cell of group) {
    const x=originX+tile*cell.x,y=originY+tile*cell.y;
    if(x+tile<=0||y+tile<=0||x>=viewW||y>=viewH) continue;
    ctx.fillStyle=danger?'rgba(180,20,38,.24)':'rgba(28,146,228,.31)';
    ctx.fillRect(x,y,tile,tile);
    if(danger) {
      for(let i=0;i<2;i++) {
        const d=tile*(i+.5)/2;
        ctx.moveTo(x+d,y); ctx.lineTo(x,y+d);
        ctx.moveTo(x+tile,y+d); ctx.lineTo(x+d,y+tile);
      }
    } else {
      ctx.fillStyle='#123752ce';
      ctx.fillRect(x+tile/2-2*width,y+tile/2-2*width,4*width,4*width);
      ctx.fillStyle='#d3fbff';
      ctx.fillRect(x+tile/2-width,y+tile/2-width,2*width,2*width);
    }
    const m=cell.mask;
    if(!danger && tile>=40){
      ctx.fillStyle='#eeffff';
      const arm=width*3;
      for(const [h,v,dx,dy] of [[1,8,0,0],[1,2,1,0],[4,8,0,1],[4,2,1,1]]){
        if((m&h)&&(m&v)){
          const a=x+dx*(tile-arm),b=y+dy*(tile-arm);
          ctx.fillRect(a,b+dy*(arm-width*2),arm,width*2);
          ctx.fillRect(a+dx*(arm-width*2),b,width*2,arm);
        }
      }
    }
    ctx.fillStyle=danger?'#ff7257':'#99f6ff';
    if(m&1) ctx.fillRect(x,y,tile,width);
    if(m&2) ctx.fillRect(x+tile-width,y,width,tile);
    if(m&4) ctx.fillRect(x,y+tile-width,tile,width);
    if(m&8) ctx.fillRect(x,y,width,tile);
  }
  if(danger) {
    ctx.lineWidth=Math.max(1,tile/34);
    ctx.strokeStyle='#ff9679bd';
    ctx.stroke();
  }
}
