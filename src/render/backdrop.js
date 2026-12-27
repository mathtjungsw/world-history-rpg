import { paintField } from './fields.js';
// 격자와 부대 아래에 두는 각색 배경. 전투 난수나 저장 상태를 쓰지 않는다.
const size = 48;
const layers = new WeakMap();

function noise(n) {
  const v = Math.sin(n * 17.179) * 15831.17;
  return v - Math.floor(v);
}

function mask(ctx, rows, marks) {
  ctx.beginPath();
  rows.forEach((row,y) => {
    for (let x=0; x<row.length; x++)
      if (marks.includes(row[x])) ctx.rect(x*size,y*size,size,size);
  });
  ctx.clip();
}

// 명량의 거센 물살 안에서만 휘감기는 물거품을 그린다.
function strait(ctx,rows,reverse) {
  mask(ctx,rows,'w');
  ctx.globalAlpha=.76;
  for (const [x,y,r,spin] of [[7,4.18,0.94,1],[7.68,6.72,1.01,-1],[5.78,5.32,.57,-1],[9.26,5.4,.68,1]]) {
    ctx.save();
    ctx.translate(x*size,y*size);
    ctx.scale(1,.82);
    const radius=r*size;
    const depth=ctx.createRadialGradient(0,0,1,0,0,radius);
    depth.addColorStop(0,'#00192df5');
    depth.addColorStop(.46,'#138a9ea1');
    depth.addColorStop(1,'#1687a100');
    ctx.fillStyle=depth;
    ctx.fillRect(-radius,-radius,radius*2,radius*2);
    for(let i=0;i<64;i++) {
      const angle=i*2.4;
      const start=noise(i)*.8;
      ctx.beginPath();
      for(let k=0;k<40;k++){
        const t=start+k*.009;
        const a=angle+t*5*spin*(reverse?-1:1);
        const d=radius*(t+.05);
        const u=d*Math.cos(a), v=d*Math.sin(a);
        ctx.lineTo(u,v);
        if(noise(i*41+k)>.86){
          ctx.fillStyle='#ddffff9e';
          ctx.fillRect(u+noise(i+k)*4,v+noise(k)*4,1.6,1.6);
        }
      }
      ctx.strokeStyle=['#caffffe0','#4ab8c799','#073c5d99','#8ae0dd88'][i%4];
      ctx.lineWidth=.65+noise(i+25)*1.6;
      ctx.stroke();
    }
    ctx.restore();
  }
}

// 한산도. 섬의 바위 위에 해송을 심고 연안에는 옥빛 여울을 덧입힌다.
function islands(ctx,rows) {
  const shores=[];
  rows.forEach((row,y)=>{
    for(let x=0;x<row.length;x++) {
      if(row[x]!=='m') continue;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])
        if(rows[y+dy]?.[x+dx]==='s') shores.push([x,y,dx,dy]);
    }
  });
  ctx.save();
  mask(ctx,rows,'s');
  for(const [x,y,dx,dy] of shores) {
    const a=(x+.5+.84*dx)*size, b=(y+.5+.84*dy)*size;
    const shallows=ctx.createRadialGradient(a,b,4,a,b,65);
    shallows.addColorStop(0,'#39e2b659');
    shallows.addColorStop(1,'#12bbbf00');
    ctx.fillStyle=shallows;
    ctx.fillRect(a-65,b-65,130,130);
  }
  ctx.restore();
  mask(ctx,rows,'m');
  for(const [x,y,dx,dy] of shores) {
    for(let i=0;i<14;i++) {
      const seed=75*y+17*x+i;
      const a=Math.round((x+.5+.22*dx)*size+noise(seed)*27-14);
      const b=Math.round((y+.5+.22*dy)*size+noise(seed+33)*27-14);
      const h=7+Math.floor(noise(seed+62)*12);
      ctx.fillStyle='#10232677';
      ctx.fillRect(a-3,b,9,3);
      ctx.fillStyle='#392e22';
      ctx.fillRect(a,b-h,2,h);
      for(let j=0;j<3;j++){
        const w=Math.round(h*(.34-.07*j));
        const top=b-Math.round(h*(.47+.22*j));
        ctx.fillStyle='#0d3028';
        ctx.fillRect(a-w,top,2*w+1,4);
        ctx.fillStyle='#265334';
        ctx.fillRect(a-w+1,top-2,w*2-1,4);
        ctx.fillStyle=i%3?'#547638':'#799049';
        ctx.fillRect(a-w+1,top-2,w,2);
        ctx.fillRect(a-1,top-3,3,1);
      }
    }
  }
}

export function drawBackdrop(ctx,camera,battle,style) {
  const reverse=battle.turn>=(style.reverseTurn ?? style.ignite);
  let layer=layers.get(battle);
  if (!layer || layer.reverse!==reverse || layer.style!==style) {
    const canvas=document.createElement('canvas');
    canvas.width=battle.rows[0].length*size;
    canvas.height=battle.rows.length*size;
    const brush=canvas.getContext('2d');
    if(style.kind==='strait') strait(brush,battle.rows,reverse);
    else if(style.kind==='islands') islands(brush,battle.rows);
    else paintField(brush,battle.rows,style,reverse,mask,noise,size);
    layers.set(battle,layer={canvas,reverse,style});
  }
  const {originX,originY,tile,cols,rows}=camera;
  ctx.drawImage(layer.canvas,originX,originY,tile*cols,tile*rows);
}
