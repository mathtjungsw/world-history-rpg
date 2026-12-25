// 해 질 녘 강을 사이에 둔 동서의 성채. 같은 화면 크기에서는 배치가 바뀌지 않는다.
export function paintDusk(canvas) {
  const H = 180, W = Math.max(120, Math.min(960, Math.round(H * canvas.clientWidth / (canvas.clientHeight || H))));
  if (canvas.width === W && canvas.height === H) return;
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d');
  let seed = 31;
  const rnd = n => (seed = seed * 16807 % 2147483647) % n;
  const rect = (x,y,w,h,color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
  };
  const mid = Math.floor(W/2);
  const sky = c.createLinearGradient(0,0,0,H);
  for (const [at,color] of [[0,'#111a36'],[.29,'#413359'],[.48,'#bd5360'],[.66,'#ffa65a'],[.79,'#ffd881'],[1,'#713458']]) sky.addColorStop(at,color);
  rect(0,0,W,H,sky);
  for(let i=0;i<W/3;i++) {
    const x=rnd(W), y=rnd(72);
    rect(x,y,1,1,'#ffdfaf90');
    if (!(i%11)) {
      rect(x-1,y,3,1,'#ffdfa776');
      rect(x,y-2,1,5,'#ffdfa776');
    }
  }
  for(let y=-22;y<=22;y++){
    const r=Math.round(Math.sqrt(484-y*y));
    rect(mid-r,117+y,2*r+1,1,'#fff3b6');
  }
  for(let i=0;i<W/9;i++){
    const x=rnd(W), y=62+rnd(58);
    for(let j=0;j<5;j++) rect(x+rnd(23),y+rnd(5),3+rnd(28),1+rnd(2),y<90?'#ff967632':'#ffe49757');
  }
  const ridge=(base,amp,tone,light)=>{
    let noise=0;
    for(let x=0;x<W;x++){
      noise=noise*.85+rnd(3)-1;
      const edge=Math.abs(x-mid)/mid;
      const y=base-edge*amp+Math.sin(x*.081)*5+Math.cos(x*.188)*2+noise;
      rect(x,y,1,H-y,tone);
      if (rnd(4)) rect(x,y,1,1+rnd(4),light);
    }
  };
  ridge(132,42,'#b05459','#d66859');
  ridge(142,40,'#6e3b55','#994358');
  rect(0,143,W,37,'#9d515d');
  for(let i=0;i<W*2;i++){
    const y=rnd(37), x=rnd(W);
    rect(x,143+y,1+rnd(10),1,Math.abs(x-mid)<12+rnd(18)?'#ffca75':'#e9856755');
  }
  const dark='#191e36', edge='#47304b', gold='#ffb357';
  function tower(x,base,w,h,east) {
    const top=base-h;
    rect(x-w,top,w*2,h,dark);
    rect(x-w,top,Math.ceil(w*.62),h,edge);
    if(east) {
      for(let n=0;n<3;n++){
        const y=top-n*8,r=w+3-n*2;
        rect(x-r+4,y-4,2*r-8,6,dark);
        for(let j=0;j<6;j++){
          const s=Math.ceil(r*(6-j)/6);
          rect(x-s,y-j-4,s*2,1,dark);
        }
        for(const sign of [-1,1]) rect(x+sign*r-1,y-6,2,3,dark);
        for(let k=-r+5;k<r-3;k+=3) rect(x+k,y-2,1,2,gold);
      }
      rect(x,top-30,1,8,dark);
    } else {
      for(let j=0;j<w*2;j+=4) rect(x-w+j,top-3,2,4,dark);
      for(let j=0;j<2*w;j+=4)rect(x-w+1+j,top+3,1,3,gold);
    }
    for(let i=0;i<h/3;i++)rect(x-w+1+rnd(w*2-2),top+7+rnd(h-8),1,2,rnd(3)?edge:gold);
  }
  for(const dir of [-1,1]){
    for(let n=0;n<38;n++){
      const x=mid+dir*(mid*.16+rnd(Math.max(1,Math.floor(mid*.78))));
      const h=4+rnd(13);
      rect(x,146-h,3+rnd(7),h,dark);
      rect(x+2,148-h,1,2,gold);
    }
    const x=mid+dir*Math.floor(mid*.63);
    tower(x-dir*17,149,5,19,false);
    tower(x,150,10,dir>0?27:42,dir>0);
    tower(x+dir*18,149,5,30,false);
    const pole=dir<0?x:x+dir*18;
    const y=dir<0?86:101;
    rect(pole,y,1,24,dark);
    for(let j=0;j<21;j++){
      const wave=Math.floor(Math.sin(j*.26)*2);
      rect(pole+dir*j,y+wave,1,j<15?10:10-(j-15),j<9?'#e34d32':'#942d39');
      rect(pole+dir*j,y+wave,1,1,'#ff9050');
    }
  }
  for(let i=0;i<6;i++){
    const x=mid+29+i*5, y=89+rnd(12);
    rect(x,y,1,1,dark);rect(x-2,y-1,2,1,dark);rect(x+1,y-1,2,1,dark);
  }
  ridge(181,49,'#15192c','#2a233e');
  ridge(190,42,'#0e1324','#161b2f');
}
