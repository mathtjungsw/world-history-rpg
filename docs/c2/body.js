// 128px body. All seams, rims and specular highlights follow the plate curvature.
function armor(c,type,pose,cx,cy,angle=0,motion=null){
 const lord=type===0,rider=type===1,bow=type===3,back=pose===2,attack=pose===3,side=pose===1||attack
 const black='#100f19', steel=['#141321','#262139','#3e4157','#646e87','#97abbc','#d2e0dc','#fffae0'],
 brass=['#251620','#553025','#854620','#c07a2b','#e7ae49','#ffe594','#ffffdf'],
 fabric=rider?['#140f1e','#37142a','#651426','#9f2323','#d83a29','#f66732','#ffd288']:
 ['#0c1022','#101d39','#122c59','#154588','#236bb0','#5facd3','#c9f9df']
 const plate=lord?brass:steel
 const round=Math.round
 function pixel(color,x,y,w=1,h=1){
  c.fillStyle=color;c.fillRect(round(x),round(y),w,h)
 }
 function rod(color,x,y,u,v,r=1){
  const n=Math.max(1,Math.ceil(Math.hypot(u-x,v-y)))
  for(let j=0;j<=n;j++)pixel(color,x+(u-x)*j/n-r/2,y+(v-y)*j/n-r/2,r,r)
 }
 function rivet(x,y){
  pixel(black,x-1,y-1,3,3);pixel(brass[3],x,y,2);pixel(brass[6],x,y-1)
 }
 // Rows follow the narrowing or flaring silhouette. Light comes from upper left.
 function shell(x,y,top,bottom,h,bend,p,shift=0,rows=0){
  for(let j=-1;j<=h;j++){
   const v=j/h
   const width=round(top+(bottom-top)*v+Math.sin(v*Math.PI)*1.6)
   for(let i=-width;i<=width;i++){
    const a=i/width,b=Math.sqrt(Math.max(0,1-a*a))
    const X=x+i+shift*v,Y=y+j+round(b*bend)
    let tone=round(1.3+b*2.4-a*1.4-v*.9)
    if(Math.abs(a+.36+.24*v)<.13)tone++
    if(rows){
     const step=j%rows, seam=(i+width+Math.floor(j/rows)%2*3)%6
     if(step===0||seam===0)tone-=2
     if(step===1&&seam>1)tone++
     if(step===2&&seam===2)tone=5
    }
    if(j===0)tone=a<.25?5:3
    if(j===h-1)tone=a<0?3:2
    if(Math.abs(i)===width||j===h||j===-1)tone=0
    pixel(p[Math.max(0,Math.min(6,tone))],X,Y,1,2)
   }
  }
 }
 function limb(x,y,u,v,p,r){
  rod(black,x,y,u,v,r+3);rod(p[1],x,y,u,v,r)
  rod(p[3],x-1,y,u-1,v,r-3);rod(p[5],x-2,y,u-2,v)
 }
 function foot(x,y,d){
  const start=x-6+(d<0?-5:0)
  pixel(black,start,y-4,17,6);pixel(brass[1],start+1,y-3,15,3)
  pixel(brass[3],start+3,y-3,10);pixel(steel[4],start+3,y-4,6)
  pixel(black,start-1,y,19,2)
 }
 if(!rider){
  for(const d of [-1,1]){
   const step=motion?.step??0
   const lift=Math.max(0,d*(motion?.lift??0))
   const depth=(angle*d>0?-8:0)-lift
   const hip=62+d*8
   const heel=62+d*(attack?25:side?21:15)+(attack?2:0)+d*step
   const knee=heel-d*(attack&&d>0?-2:4)+Math.round(lift*.65)
   limb(hip,cy+30,knee,94+depth,fabric,12)
   limb(knee,95+depth,heel,114+depth,steel,10)
   shell(knee,91+depth,6,5,7,1,plate)
   shell(knee+(heel-knee)*.5,103+depth,5,4,7,1,steel,(heel-knee)*.5)
   rod(brass[4],heel-5,111+depth,heel+4,111+depth)
   foot(heel,118+depth,angle||side?1:d)
  }
  for(let d of [-1,1]){
   shell(62+d*7,cy+27,7,10,17,2,steel,d*7,5)
   rod(brass[3],62+d*14,cy+29,62+d*23,cy+44)
  }
  shell(62,cy+28,7,8,19,2,fabric,side?4:0)
  const m=side?66:62
  for(let d of [-1,1]){
   rod(brass[4],m+d*6,cy+42,m,cy+47)
   rod(brass[2],m+d*6,cy+39,m,cy+44)
  }
 }else if(side){
  limb(cx+1,cy+21,cx+11,cy+39,fabric,12)
  limb(cx+11,cy+39,cx+6,cy+53,steel,9)
  shell(cx+11,cy+36,6,5,7,2,plate)
  foot(cx+6,cy+56,1)
  rod(brass[4],cx+1,cy+48,cx,cy+58)
  rod(brass[4],cx,cy+58,cx+16,cy+58)
  rod(brass[2],cx+16,cy+58,cx+13,cy+51)
 }else{
  for(let d of [-1,1]){
   limb(cx+d*10,cy+23,cx+d*22,cy+37,fabric,10)
   limb(cx+d*22,cy+37,cx+d*23,cy+49,steel,8)
   foot(cx+d*23,cy+51,d)
  }
 }
 const waist=rider?cx:62,turn=angle?6:side?4:0,wide=bow?14:17
 // Undersuit, broad breastplate, overlapping belly lames and belt.
 shell(cx,cy-1,wide,11,28,2,fabric,waist-cx)
 shell(cx,cy,wide,wide-4,14,3,plate,(waist-cx)*.5)
 shell((waist+cx)/2,cy+13,wide-4,10,12,3,steel,(waist-cx)*.5,4)
 for(let d of [-1,1]){
  rod(black,cx+d*(wide-4),cy+2,cx+turn,cy+10,3)
  rod(brass[4],cx+d*(wide-4),cy+1,cx+turn,cy+9)
  rod(plate[5],cx+d*8,cy+11,cx+turn,cy+14)
 }
 if(lord&&!back){
  for(const d of [-1,1]){
   const x=cx+turn
   rod(brass[4],x+d*5,cy+12,x+d*10,cy+9,2)
   rod(brass[2],x+d*4,cy+14,x+d*9,cy+12)
  }
 }
 if(lord||rider){
  const x=cx+turn,y=cy+12
  for(let i=-5;i<=5;i++){
   const r=5-Math.abs(i)
   pixel(black,x-r-1,y+i,2*r+3)
   pixel(brass[i<0?5:3],x-r,y+i,2*r+1)
  }
  pixel(fabric[2],x-2,y-2,5,5);pixel(fabric[5],x-1,y-1,2,2)
 }
 shell(waist,cy+25,12,12,5,1,brass)
 pixel(black,waist+turn-4,cy+25,9,7);pixel(brass[4],waist+turn-3,cy+26,7,5)
 pixel(brass[1],waist+turn-2,cy+27,5,3);pixel(brass[6],waist+turn,cy+28)
 for(let d of [1,-1]){
  const shoulder=cx+d*(wide-(side?4:1)),y=cy+(angle?-d*angle*3:side&&d<0?2:0)
  const elbow=shoulder+5*d
  limb(shoulder,y+7,elbow,y+21,fabric,10)
  if(d<0&&!bow){
   const fist=elbow+(side?9:3)
   limb(elbow,y+21,fist,y+30,plate,9)
   shell(fist,y+28,5,4,7,1,brass)
   for(let j=0;j<3;j++)pixel(brass[1],fist-2,y+31+j*2,6)
  }
  const w=bow?6:lord?10:8
  shell(shoulder+d*3,y+6,w-1,w,10,-2,steel,d*2,4)
  shell(shoulder,y-1,w-4,w+1,10,-3,plate,d*3)
  rod(brass[4],shoulder+d*3-w,y+9,shoulder+d*3,y+6)
  rod(brass[2],shoulder+d*3,y+6,shoulder+d*3+w,y+9)
  rivet(shoulder+d*4,y+3)
 }
}
