// 전투용 난수와 분리된 지도 좌표. 카메라가 움직여도 효과의 기준점은 전장에 남는다.
export function environmentOf(data) {
  const rows=data.rows, water=[], lamps=[];
  const rain=data.weather==='rain' || (data.weather==null &&
    /폭우|빗속|장맛비|비바람|가을비|겨울비|소나기|비 내리|빗줄기/.test(data.title) &&
    !/소나기 뒤|비가 그친/.test(data.title));
  const fog=data.theme==='fog'||data.weather==='fog';
  const snow=!rain && (data.weather==='snow'||data.theme==='snow');
  for(let y=0;y<rows.length;y++) for(let x=0;x<rows[y].length;x++) {
    const mark=rows[y][x];
    if('rswd'.includes(mark)) water.push({x,y,fast:mark==='w'||mark==='d'});
    if(data.theme==='night' && mark==='c' && ((rows[y][x-1]!=='c' && (rows[y+1]?.[x]!=='c'||y%2===0))||(x+2*y)%7===0))
      lamps.push({x:x+.18,y:y+.6});
  }
  return rain||snow||fog||water.length||lamps.length ? {rain,snow,fog,water,lamps} : null;
}

const fraction=x=>x-Math.floor(x);
const rand=i=>fraction(Math.sin(i*173.41+12.7)*17543.41);
const flakes=Array.from({length:360},(_,i)=>[rand(i),rand(i+400),rand(i+800)]);

// 반투명 안개 한 조각만 만들어 여러 크기로 재사용한다.
let mist;
function mistSprite() {
  if(mist) return mist;
  mist=document.createElement('canvas');
  mist.width=mist.height=128;
  const ctx=mist.getContext('2d');
  const fade=ctx.createRadialGradient(64,64,0,64,64,64);
  fade.addColorStop(0,'rgba(238,248,255,.48)');
  fade.addColorStop(1,'rgba(212,232,243,0)');
  ctx.fillStyle=fade;
  ctx.fillRect(0,0,128,128);
  return mist;
}

export function drawEnvironment(ctx,camera,env,time) {
  const {originX,originY,tile,cols,rows,viewW,viewH}=camera;
  const t=time/1000,w=cols*tile,h=rows*tile;
  const dot=Math.max(1,Math.round(tile/40));
  const visible=(x,y,pad)=>x+originX>=-pad && x+originX<=viewW+pad &&
    y+originY>=-pad && y+originY<=viewH+pad;
  ctx.save();
  ctx.translate(originX,originY);
  ctx.beginPath();
  ctx.rect(0,0,w,h);
  ctx.clip();
  for(const cell of env.water) {
    if(!visible(cell.x*tile,cell.y*tile,tile)) continue;
    for(let j=0;j<(cell.fast?4:2);j++) {
      const i=(cell.y*cols+cell.x)*4+j;
      const a=fraction(t*(cell.fast ? .68 : .32)+flakes[i%360][0]);
      const x=Math.round((cell.x+.23+.34*a+.12*(j%2))*tile);
      const y=Math.round((cell.y+.27+.45*flakes[i%360][1]+.035*Math.sin(6*a))*tile);
      const len=Math.round(tile*(cell.fast ? .17 : .12));
      ctx.globalAlpha=Math.sin(a*Math.PI)*(cell.fast ? .83 : .62);
      ctx.fillStyle='#ceffff';
      ctx.fillRect(x,y,len,dot);
      ctx.fillRect(x+len,y-dot,Math.ceil(len*.48),dot);
    }
  }
  ctx.globalAlpha=1;
  if(env.rain) {
    ctx.fillStyle='rgba(26,49,86,.19)';
    ctx.fillRect(0,0,w,h);
  }
  if(env.fog) {
    ctx.save();
    ctx.scale(1,.33);
    for(let i=0;i<18;i++) {
      const [u,v,r]=flakes[i];
      const radius=(2.4+r*3)*tile;
      const x=fraction(u+t*(.004+r*.003))*(w+2*radius)-radius;
      const y=v*h*3+Math.sin(t*.26+i)*tile*.65;
      if(visible(x,y*.33,radius)) ctx.drawImage(mistSprite(),x-radius,y-radius,radius*2,radius*2);
    }
    ctx.restore();
  }
  for(const lamp of env.lamps) {
    const x=Math.round(lamp.x*tile), y=Math.round(lamp.y*tile);
    const flicker=Math.sin(t*6+lamp.x*7+lamp.y)+.45*Math.sin(t*12+lamp.y);
    const r=tile*(.88+.055*flicker);
    if(!visible(x,y,r)) continue;
    const glow=ctx.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,'rgba(255,203,75,.8)');
    glow.addColorStop(.38,'rgba(252,137,33,.38)');
    glow.addColorStop(1,'rgba(240,110,18,0)');
    ctx.fillStyle=glow;
    ctx.fillRect(x-r,y-r,2*r,2*r);
    ctx.fillStyle='#391f17';
    ctx.fillRect(x-dot,y,dot*2,dot*8);
    ctx.fillStyle='#fa6824';
    ctx.fillRect(x-3*dot,y-4*dot,6*dot,6*dot);
    ctx.fillRect(x-dot+Math.round(flicker*dot),y-7*dot,3*dot,4*dot);
    ctx.fillStyle='#fff496';
    ctx.fillRect(x-dot*2,y-dot*3,dot*4,dot*4);
  }
  if(env.snow||env.rain) {
    const count=Math.min(flakes.length,Math.ceil(cols*rows*(env.rain?2.4:1.65)));
    ctx.lineWidth=dot;
    ctx.strokeStyle='rgba(207,228,253,.54)';
    ctx.beginPath();
    for(let i=0;i<count;i++) {
      const [u,v,r]=flakes[i];
      const speed=env.rain?4.6+r*1.4:.45+r*.45;
      const x=Math.round(fraction(u+(env.rain?-speed*.26*t:.42*Math.sin(t*.8+i)+t*.12)/cols)*w);
      const y=Math.round(fraction(v+speed*t/rows)*h);
      if(!visible(x,y,tile)) continue;
      if(env.rain) {
        const length=tile*(.13+.19*r);
        ctx.moveTo(x,y);
        ctx.lineTo(x-length*.26,y+length);
      } else {
        const size=Math.max(1,Math.round(tile*(.021+r*.044)));
        ctx.fillStyle='rgba(64,90,128,.48)';
        ctx.fillRect(x,y+dot,size,size);
        ctx.fillStyle='rgba(255,255,255,.91)';
        ctx.fillRect(x,y,size,size);
      }
    }
    if(env.rain) ctx.stroke();
  }
  ctx.restore();
}
