// C3. The hand is the origin for the weapon and its grip.
function equipment(ctx,type,pose,x,y,angle=0,motion=null){
 const lord=type===0,rider=type===1,bow=type===3,back=pose===2,hit=pose===3,side=pose===1||hit
 const dark='#110f1c',silver=['#181623','#313044','#55576b','#8795a6','#bdcdd1','#f4f9de'],
 gold=['#281624','#583022','#965324','#d88c35','#ffce60','#fff1ad'],
 red=['#290f21','#581328','#96202a','#d53724','#ff8135','#ffce78'],
 blue=['#111329','#142049','#16376b','#18589a','#3894bc','#9ed6da'],
 metal=lord?gold:silver,cloth=rider?red:blue
 function dot(k,a,b,w=1,h=1){
  ctx.fillStyle=k;ctx.fillRect(Math.round(a),Math.round(b),w,h)
 }
 function line(k,a,b,u,v,r=1){
  const n=Math.ceil(Math.hypot(a-u,b-v))||1
  for(let i=0;i<=n;i++)dot(k,a+(u-a)*i/n-r/2,b+(v-b)*i/n-r/2,r,r)
 }
 function disc(k,a,b,w,h=w){
  for(let i=-h;i<=h;i++){
   const l=Math.round(w*Math.sqrt(1-i*i/(h*h)))
   dot(k,a-l,b+i,2*l+1)
  }
 }
 function boss(a,b,r,p){
  disc(dark,a,b,r+1);disc(p[1],a,b,r)
  disc(p[3],a-1,b-1,Math.max(1,r-1))
  dot(p[5],a-1,b-2,2)
 }
 function cloak(){
  const h=rider?(back?44:36):64,drift=angle?(back?-10:-18):side?(rider?-22:-29):0
  for(let j=0;j<h;j++){
   const t=j/h,w=Math.round(14+11*t),m=x+(drift+(motion?.wind??0))*Math.pow(t,1.4)
   for(let i=-w;i<=w;i++){
    const u=i/w,fold=Math.cos(u*10+Math.sin(t*4)*.55)
    let level=Math.round(2+fold-.75*u+.4*Math.sin(5*t))
    if(Math.abs(i)===w||j===h-1)level=0
    const a=m+i,b=y+j+Math.round(t*(fold*2+u*2))
    const hem=j===h-4||j===h-9||Math.abs(i)===w-2
    dot(hem?gold[fold>0?4:3]:cloth[Math.max(0,Math.min(4,level))],a,b,1,2)
   }
  }
  if(!back)return
  const b=y+(rider?17:23)
  for(let d of [-1,1]){
   for(let r of [6,10]){
    line(gold[1],x,b-r+1,x+d*r,b+1,2);line(gold[4],x,b-r,x+d*r,b)
    line(gold[3],x+d*r,b,x,b+r)
   }
   line(gold[4],x+d*3,b-1,x+d*13,b-6,2)
   line(gold[3],x+d*4,b+2,x+d*11,b-1)
  }
  boss(x,b,2,gold)
 }
 function helmet(a,plume=true){
  const p=bow?blue:metal
  if(plume&&(lord||rider)){
   const top=Math.max(2,y-40)
   for(let i=0;i<5;i++){
    const u=a-13-i,v=top+2+i
    line(red[0],a-1,y-25,u,v,4);line(red[0],u,v,a-29+i,top+14,3)
    line(red[4-i%3],a-1,y-26,u,v,2);line(red[3-i%2],u,v,a-29+i,top+14)
   }
   boss(a,y-27,3,gold)
  }
  for(let j=0;j<12;j++){
   const w=Math.round(13*Math.sqrt(1-(1-j/12)**2))
   for(let i=-w;i<=w;i++){
    const glint=(i+4+j*.3)/6
    const l=Math.min(5,Math.max(1,Math.round(3.3+2*Math.exp(-glint*glint)-j/7-i/12)))
    dot(Math.abs(i)===w?dark:p[l],a+i,y-28+j)
   }
  }
  for(const d of [-1,1]){
   line(p[1],a,y-28,a+d*8,y-18,2)
   line(p[4],a,y-28,a+d*7,y-18)
   if(!side||d<0)for(let j=0;j<4;j++){
    const u=a+d*(11+j),b=y-14+j*4
    line(dark,u-3,b,u+3,b+1,5);line(p[2],u-3,b,u+3,b+1,3)
    dot(p[4],u-3,b-1,4);dot(gold[4],u+1,b)
   }
  }
  for(let i=-14;i<=14;i++){
   const b=y-19+Math.round(Math.abs(i)*.16)
   dot(dark,a+i,b,1,5);dot(p[3],a+i,b+1,1,2);dot(gold[4],a+i,b+1)
  }
  const crest=a+(angle?(back?10:4):side?5:0)
  boss(crest,y-18,lord||rider?4:2,gold)
  dot(rider?blue[4]:red[3],crest-1,y-19,3,3);dot(gold[5],crest-1,y-19)
 }
 function bracer(a,b,u,v){
  line(dark,a,b,u,v,11);line(cloth[2],a,b,u,v,8)
  line(cloth[4],a-2,b-2,u-2,v-2,2)
  for(let i=1;i<=3;i++){
   const f=i/4,m=a+(u-a)*f,n=b+(v-b)*f
   const len=Math.hypot(u-a,v-b)||1,dx=(v-b)*4/len,dy=(a-u)*4/len
   line(metal[1],m-dx,n-dy,m+dx,n+dy,3)
   line(metal[4],m-dx,n-dy,m+dx,n+dy)
  }
 }
 function hand(a,b){
  disc(dark,a,b,5);disc(gold[1],a,b,4)
  for(let i=-3;i<=3;i+=2)line(gold[3],a-3,b+i,a+2,b+i)
  dot(gold[5],a-2,b-3,2)
 }
 function blade(a,b,u,v,sword){
  const len=Math.hypot(u-a,v-b),dx=(u-a)/len,dy=(v-b)/len
  function at(k,t,w,r=1){dot(k,a+dx*t-dy*w,b+dy*t+dx*w,r,r)}
  const neck=sword?6:len-17
  for(let t=neck;t<len;t+=.4){
   const w=Math.round(sword?Math.min(4,(len-t)*.48):Math.min(5,(len-t)*.44,(t-neck)*1.25))
   for(let i=-w;i<=w;i++){
    const tone=Math.abs(i)===w?0:i===0?5:i<0?4:2
    at(silver[tone],t,i)
   }
  }
  for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)at(gold[j===-2?5:j===0?1:3],neck+j,i)
  if(sword){
   for(let i=-9;i<=9;i++)at(gold[4],neck+Math.abs(i)*.3,i,2)
   for(let i=-13;i<5;i++)at(i%3===0?gold[3]:red[1],i,0,2)
   boss(a-13*dx,b-13*dy,3,gold)
  }else{
   for(let i=0;i<3;i++)line(red[3-i],a+dx*neck,b+dy*neck,a+dx*(neck-10)-i*2,b+dy*(neck-10)+9,2)
  }
 }
 function shield(a=x-20,b=y+25){
  for(let i=-21;i<=21;i++)for(let j=-19;j<=19;j++){
   const r=Math.hypot(i/21,j/19),theta=Math.atan2(i,j)
   if(r>1)continue
   const light=j+i<0
   let k=blue[light?3:2]
   if(Math.abs(Math.sin(theta*4))<.14)k=gold[light?4:2]
   if(r>.78)k=r>.95||r<.83?dark:gold[light?4:2]
   dot(k,a+j,b+i)
  }
  for(let i=0;i<12;i++){
   const t=i*Math.PI/6
   dot(gold[5],a+16*Math.cos(t),b+18*Math.sin(t),2,2)
  }
  boss(a,b,8,silver);boss(a,b,3,gold)
 }
 function quiver(){
  const a=back?x+8:x-22,b=y-7
  for(let j=0;j<4;j++){
   const u=a+(back?6:-6)+j*3
   line(dark,a+3,b+8,u,b-17+j,3);line(gold[3],a+3,b+8,u,b-17+j)
   line(red[3],u,b-17+j,u-2,b-10+j,2);dot(gold[5],u,b-17+j)
  }
  const u=back?x-16:a+6
  line(dark,a,b,u,y+27,15);line(gold[1],a,b,u,y+27,12)
  line(gold[3],a-3,b,u-3,y+27,2)
  for(let i of [0,.14,.85,1])line(gold[4],a+(u-a)*i-6,b+34*i-2,a+(u-a)*i+5,b+34*i+3,2)
 }
 function archery(){
  const a=back?x+30:hit?110:96,b=y+17,h=hit?58:78
  if(!back){
   bracer(x+13,b-2,a,b);bracer(x-20,b+7,h,b)
  }
  for(const d of [-1,1]){
   const curve=[[a,b],[a-1,b+d*10],[a-7,b+d*24],[a-16,b+d*32],[a-15,b+d*38]]
   for(let i=1;i<curve.length;i++){
    line(dark,...curve[i-1],...curve[i],5)
    line(gold[i%2?2:3],...curve[i-1],...curve[i],3)
    line(gold[5],...curve[i-1],...curve[i])
   }
   if(hit&&d<0){
    // Hide the upper string segment behind the archer’s cheek.
    line(silver[4],a-15,b-37,a-19,b-33)
    line(silver[4],h+15,b-15,h,b)
   }else line(silver[5],a-15,b+d*37,back?a-15:h,b)
  }
  if(!back){
   line(dark,h,b,121,b,3);line(gold[4],h,b,121,b)
   for(let i=0;i<8;i++)dot(silver[i<4?4:5],118+i,b-3+Math.floor(i/2),1,7-2*Math.floor(i/2))
   hand(h,b);hand(a,b)
  }
 }
 return {
  parts:{line,disc,hand,bracer,blade,shield,helmet,quiver},
  behind(){
   if(!back&&(lord||rider))cloak()
   if(!back&&bow)quiver()
  },
  overArmor(){
   if(back&&(lord||rider))cloak()
   else if(back&&bow)quiver()
   else{
    for(const d of [-1,1]){
     const u=x+d*((bow?14:17)-(side?4:1)+4)
     for(let i=0;i<3;i++){
      line(metal[1],u-6,y+8+i*3,u+6,y+8+i*3,2)
      line(metal[4],u-6,y+7+i*3,u+3,y+7+i*3)
     }
     boss(u,y+3,2,gold)
    }
   }
  },
  finish(head){
   helmet(head)
   if(bow){archery();return}
   const a=x+28,b=y+(hit?14:26)
   const u=lord?(hit?124:109):hit?125:rider?98:105,v=lord?(hit?99:6):hit?b:rider?3:7
   const elbow=x+17
   bracer(elbow,y+21,a,b)
   if(!lord){
    const f=hit ? .85 : .69
    const start=[a-(u-a)*f,b-(v-b)*f]
    const end=[u-(u-a)*.18,v-(v-b)*.18]
    line(dark,...start,...end,5);line(gold[1],...start,...end,3);line(gold[3],...start,...end)
   }
   blade(a,b,u,v,lord)
   hand(a,b)
   if(type===2&&!back)shield()
  }
 }
}
