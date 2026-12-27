// C1 original 64px study. Coordinates are local to the figure, feet at y=59.
function figure(type,pose,size=64,body=null,gear=null,mount=null,view=null){
 const scale=size/64, unit=1/scale, fine=size>=128, rich=size>=192
 const px=v=>Math.round(v*scale)
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=size
 const c=canvas.getContext('2d')
 if(view?.mirror){c.translate(128,0);c.scale(-1,1)}
 const edge='#100f19', gold=['#4b281c','#955321','#df993a','#ffe495','#fff6cb'],
 iron=['#272032','#414257','#707b8b','#b1bfc4','#ecf4df'],
 blue=['#101839','#162c61','#1d5496','#2987c0','#78cbda'],
 red=['#390f23','#7d1723','#be3126','#ff7037','#ffba47'],
 hide=['#301b23','#593032','#884531','#c6844a','#fed181']
 const general=type===0,ride=type===1,bow=type===3,back=pose===2,hit=pose===3,side=pose===1||hit
 const metal=general?gold:iron,cloth=ride?red:blue
 function dot(k,x,y,w=1,h=1){c.fillStyle=k;c.fillRect(px(x),px(y),Math.max(1,px(x+w)-px(x)),Math.max(1,px(y+h)-px(y)))}
 function line(k,x,y,X,Y,r=1){
  const len=Math.ceil(scale*Math.max(1,Math.abs(X-x),Math.abs(Y-y)))
  for(let j=0;j<=len;j++)dot(k,x+(X-x)*j/len,y+(Y-y)*j/len,r,r)
 }
 function poly(k,...a){
  const ys=a.filter((_,i)=>i%2)
  for(let y=Math.min(...ys);y<=Math.max(...ys);y+=unit){
   const cross=[]
   for(let i=0;i<a.length;i+=2){
    const j=(i+2)%a.length,l=a[i+1],r=a[j+1]
    if((l>y)!==(r>y))cross.push(a[i]+(a[j]-a[i])*(y-l)/(r-l))
   }
   cross.sort((a,b)=>a-b)
   for(let i=0;i<cross.length;i+=2){
    if(size===64)line(k,Math.ceil(cross[i]),y,Math.floor(cross[i+1]),y)
    else dot(k,cross[i],y,cross[i+1]-cross[i]+unit,unit)
   }
  }
 }
 function oval(k,x,y,w,h){
  for(let i=-px(h);i<=px(h);i++){
   const a=Math.round(px(w)*Math.sqrt(1-(i/px(h))**2))
   c.fillStyle=k
   c.fillRect(px(x)-a,px(y)+i,2*a+1,1)
  }
 }
 function band(p,x,y,w,h){
  dot(edge,x,y,w,h);dot(p[0],x+1,y+1,w-2,h-2)
  dot(p[2],x+2,y+1,w-4,h-3);dot(p[3],x+2,y+1,w-4)
  dot(p[1],x+w-4,y+2,2,h-3);dot(p[4],x+3,y+1,2)
  if(size>64){
   dot(p[1],x+1,y+h-1-unit,w-2,unit)
   dot(p[4],x+1,y+1,unit,h-2)
   if(fine&&w>=7){
    for(const u of [x+1.5,x+w-2.5]){
     dot(edge,u,y+h/2,1,1)
     dot(p[4],u,y+h/2,unit,unit)
    }
    dot(p[3],x+3,y+2,unit,h-3)
   }
   if(rich)line(p[0],x+2,y+h-1.8,x+w-2,y+h-1.8,unit)
  }
 }
 function plates(x,y,w,n,p){
  for(let i=0;i<n;i++){
   dot(edge,x,y+i*3,w,4)
   for(let j=1;j<w-2;j+=3){
    dot(p[j>w*.66?0:1],x+j,y+i*3+1,3,2)
    dot(p[j>w*.66?2:3],x+j,y+i*3+1,2)
    dot(p[2],x+j+1,y+i*3+2)
    if(size>64){
     const u=x+j,v=y+i*3
     dot(p[0],u+2.5,v+1,unit,2)
     dot(p[4],u+.5,v+1,unit,unit)
     if(fine)dot(p[3],u+.5,v+1.5,unit,1)
     if(rich){
      dot(edge,u+1.5,v+1.5,unit,unit)
      dot(p[2],u+.3,v+2.6,2,unit)
     }
    }
   }
  }
 }
 function boot(x,y,to){
  line(edge,x-3,y-10,x+to-3,y-3,7)
  line(iron[1],x-2,y-9,x+to-2,y-4,5)
  line(iron[3],x-1,y-9,x+to-1,y-5)
  x+=to;band(hide,x-3,y-5,7,5)
  dot(edge,x-4,y-2,10,4);dot(hide[2],x-2,y-1,7);dot(gold[3],x+1,y-1,2)
 }
 function cape(x,y,h){
  const tail=x-(side?25:13),b=y+h
  poly(edge,x-8,y,x+8,y,x+11,b-5,x+6,b,x-5,b-2,tail,b,tail+4,b-9)
  poly(cloth[1],x-7,y+1,x+7,y+1,x+9,b-5,x+6,b-2,x-4,b-4,tail+2,b-2,tail+6,b-10)
  poly(cloth[2],x-5,y+2,x+3,y+4,x+2,b-6,x-5,b-8,tail+5,b-5)
  line(cloth[3],x-5,y+5,tail+5,b-6);line(cloth[0],x+3,y+8,x+7,b-6,2)
  for(let i of [0,3]){
   line(gold[2],tail+2,b-2-i,x-4,b-4-i);line(gold[3],x-4,b-4-i,x+6,b-2-i)
   if(size>64)line(gold[4],tail+3,b-2-i,x-4,b-4-i,unit)
   if(fine)for(let j=-2;j<6;j+=2)dot(gold[4],x+j,b-5+j*.2,unit,unit)
  }
  if(back)for(let i=0;i<2;i++){
   const a=5-i*3;for(let s of [-1,1]){line(gold[3],x,y+9-a,x+s*a,y+9);line(gold[2],x+s*a,y+9,x,y+9+a)}
  }
 }
 function horse(){
  if(side){
   poly(edge,15,33,6,35,1,51,6,49,10,41,18,39)
   line(hide[2],11,35,4,46,2)
   for(const [x,k,f] of [[22,26,29],[39,37,34],[16,12,9],[44,hit?53:46,hit?49:48]]){
    const y=hit&&x===44?50:58
    line(edge,x-3,39,k-2,48,6);line(edge,k-2,48,f-2,y-2,4)
    line(hide[2],x-2,40,k-1,48,3);line(hide[3],k,49,f,y-2)
    band(iron,f-2,y-3,6,5)
   }
   oval(edge,30,38,21,10);oval(hide[1],30,37,20,9)
   oval(hide[2],18,36,7,6);line(hide[3],14,35,19,32,2)
   poly(edge,35,37,44,23,49,19,55,22,62,34,58,38,51,35,46,45)
   poly(hide[2],39,36,47,23,53,24,60,34,58,36,50,32,44,43)
   plates(13,34,32,3,iron);band(red,22,32,17,12)
   line(gold[3],23,42,38,42)
   for(let i=0;i<4;i++)band(iron,40+i*2,33-i*3,10,5)
   poly(edge,49,25,48,17,53,22,56,18,56,25,62,32,56,34)
   line(iron[2],51,23,58,31,3);line(iron[4],52,23,59,31)
   dot(edge,54,27,3,2);dot(gold[4],55,27)
   line(gold[2],56,33,61,30);line(edge,58,35,40,37);line(gold[2],40,36,33,28)
   if(size>64){
    line(hide[3],12,37,17,34,unit)
    line(edge,47,24,50,27,unit)
    line(gold[3],49,25,56,32,unit)
    dot(iron[4],54.5,27,unit,unit)
    line(edge,59,33,60,34,unit)
    for(let i=0;i<4;i++)line(hide[1],5+i,46-i,9+i,37-i,unit)
    if(fine){
     line(iron[3],49,21,51,24,unit)
     line(red[2],43,28,47,21,unit)
     for(let i=0;i<6;i++)dot(gold[3],15+i*4,43,1,1)
     line(gold[2],55,34,51,38,unit)
     line(gold[3],51,38,42,37,unit)
     if(rich)for(let j=0;j<4;j++)line(iron[1],46+j,23,43+j,26,unit)
    }
   }
  }else{
   for(let x of [25,38])boot(x,58,x<30?-1:1)
   oval(edge,32,39,13,13);oval(hide[2],32,38,12,12)
   plates(22,36,21,4,iron)
   if(back){poly(edge,28,39,35,39,37,55,32,58,30,50);line(hide[2],31,42,34,54,2)}

  }
 }
 oval('#19131ac7',31,59,ride&&side?25:17,2)
 if(ride&&mount)mount.base(c)
 else if(ride)horse()
 if(!body&&!ride){boot(25,58,side?-7:-1);boot(36,58,hit?9:side?6:2)}
 if(!body&&ride&&side)boot(29,45,2)
 const x=(ride&&side?28:hit?34:31)+(view?.motion?.lean??0)/2
 const y=(body?(ride?18:hit?23:21):ride?18:general?23:25)+(view?.motion?.bob??0)/2
 const kit=gear?.(c,type,pose,x*2,y*2)
 if(kit)kit.behind()
 else if((general||ride)&&!back)cape(x,y,ride?17:31)
 if(!kit&&bow){
  line(edge,x-10,y+8,x-17,y-12,4)
  for(let i=0;i<3;i++)line(gold[3],x-16+i*2,y-11,x-18+i*2,y-16+i)
 }
 if(body) body(c,type,pose,x*2,y*2)
 else {
 if(!ride){
  plates(x-10,y+13,21,4,metal)
  band(cloth,x-3,y+14,7,12);line(cloth[3],x-1,y+16,x-1,y+23);dot(gold[3],x-1,y+21,3)
  line(gold[2],x-10,y+25,x+10,y+25)
 }
 band(metal,x-8,y,17,15)
 plates(x-7,y+5,15,3,metal)
 band(hide,x-9,y+12,19,5);band(gold,x-3,y+12,7,5)
 if(general){oval(edge,x,y+7,4,4);oval(gold[2],x,y+7,3,3);dot(blue[2],x-1,y+6,3,3);dot(gold[4],x-1,y+6)}
 for(let d of [-1,1]){
  const sx=x+d*(side?7:9)
  if(!bow||!hit)line(edge,sx-2,y+4,sx+d-2,y+11,6)
  band(metal,sx-5,y+1,11,6);plates(sx-4,y+5,9,general?2:1,metal)
  line(gold[2],sx-4,y+5,sx+3,y+5)
 }
 if((general||ride)&&!back){
  const elbow=x-12
  line(edge,elbow-2,y+7,elbow-3,y+14,6)
  line(cloth[2],elbow,y+8,elbow-1,y+13,3)
  band(metal,elbow-4,y+11,8,5)
  band(hide,elbow-3,y+15,7,6)
  for(let d of [-1,1]){
   const a=x+8*d
   poly(edge,a-6,y+1,a-2,y-2,a+3,y-2,a+7,y+3,a+6,y+5,a-6,y+5)
   poly(metal[2],a-5,y+1,a-2,y-1,a+2,y-1,a+6,y+4,a-4,y+3)
   line(metal[4],a-3,y+1,a+2,y);line(metal[1],a-3,y+3,a+4,y+3)
  }
 }
 if(side&&general){
  poly(edge,x-10,y+3,x-7,y+8,x-14,y+25,x-26,y+29,x-17,y+15)
  poly(blue[2],x-11,y+6,x-9,y+10,x-15,y+23,x-24,y+27)
  line(blue[3],x-13,y+13,x-21,y+24,2)
  line(gold[3],x-23,y+26,x-14,y+22)
  band(gold,x-13,y+2,11,6)
  plates(x-12,y+7,9,2,gold)
  band(hide,x-9,y+13,7,6)
 }
 if(size>64 && !back){
  for(const d of [-1,1]){
   const u=x+(side?7:9)*d
   line(metal[4],u-3,y+2,u,y+1,unit)
   line(metal[1],u-3,y+3,u+3,y+3,unit)
   if(fine){
    line(metal[3],u-4,y+2,u-4,y+4,unit)
    line(metal[0],u+3,y+2,u+4,y+4,unit)
   }
  }
  if(!ride){
   line(cloth[3],x+1,y+16,x+1,y+22,unit)
   for(const d of [-1,1])line(gold[2],x,y+23,x+d*2,y+21,unit)
  }
 }
 }
 if(kit)kit.overArmor()
 else if(back&&(general||ride))cape(x,y,ride?22:31)
 if(ride&&mount)mount.tack(c)
 else if(ride&&!side&&!back){
    c.save();c.translate(0,px(3))
    poly(edge,24,24,30,29,34,29,40,24,38,39,35,46,29,46,26,39)
    poly(iron[2],26,28,32,32,38,28,36,39,34,44,30,44)
    line(iron[4],32,30,32,41);dot(edge,28,34,3,2);dot(edge,34,34,3,2)
    band(gold,28,39,9,5)
    if(size>64){
     dot(gold[4],29,34,unit,unit);dot(gold[4],35,34,unit,unit)
     line(gold[2],28,31,32,34,unit);line(gold[2],36,31,32,34,unit)
     if(fine)for(const a of [30,34])dot(edge,a,44,1,1)
    }
    c.restore()
 }
 const head=x+(view?.headOffset??(side?3:0))
 if(kit?.customHead){
  kit.finish(head*2)
  return canvas
 }
 if(body){
  // Keep the helmet anchored above the collar.
  c.save()
  c.translate(px(head),px(y))
  c.scale(.91,.91)
  c.translate(-px(head),-px(y))
 }
 oval(edge,head,y-6,7,8)
 if(!back){
  const a=head+(view?.eyeOffset??(side?3:0))
  dot(hide[3],a-4,y-7,9,6);dot(hide[4],a-2,y-6,5,4)
  dot(edge,a-3,y-6,3);dot(edge,a+1,y-6,3);
  dot('#fff2cc',a-3,y-5);dot('#fff2cc',a+2,y-5);
  dot(hide[1],a-1,y-3,3)
  dot(hide[2],a,y-5,1,2)
  if(general||ride)poly(edge,a-4,y-3,a,y-2,a+4,y-3,a+1,y+3)
  if(size>64){
   // Brow, cheek and chin at the target pixel pitch.
   poly('#af693d',a-4,y-5,a-2,y-4,a,y-1,a-4,y-2)
   line(hide[2],a-3,y-6.7,a,y-6,unit)
   line(hide[2],a+3,y-6.7,a+1,y-6,unit)
   for(const d of [-1,1]){
    const u=a+2*d
    dot('#fff2c8',u-.75,y-5.6,2,1)
    dot(edge,u+(side?.5:0),y-5.7,unit,1.3)
    if(fine)line(edge,u-1,y-6-d*.4,u+1,y-6+d*.4,unit)
   }
   line('#ffedd1',a+.5,y-5,a+1,y-4,unit)
   line(hide[1],a-1,y-2.6,a+2,y-2.6,unit)
   if(general||ride){
    line(edge,a,y-3.5,a-3,y-2,unit)
    line(edge,a+1,y-3.5,a+3,y-2,unit)
    if(fine)for(let j=-2;j<=2;j++)line(iron[0],a+j,y-1.5,a+j*.55+1,y+1.5-Math.abs(j)*.5,unit)
   }
   if(rich){
    dot('#ffdda1',a-2,y-4,1.3,unit)
    line(hide[2],a+2,y-4,a+3,y-4.7,unit)
    dot('#ffd4a0',a,y-2,1,unit)
   }
  }
 }else plates(head-6,y-8,13,3,metal)
 if(kit){
  if(body)c.restore()
  kit.finish(head*2)
  return canvas
 }
 oval(metal[1],head,y-10,6,4);oval(metal[2],head-1,y-11,4,3)
 line(metal[4],head-3,y-12,head-1,y-13)
 band(bow?blue:metal,head-7,y-11,15,5)
 dot(gold[3],head-1,y-13,2,6)
 if(size>64){
  for(const d of [-1,1]){
   line(metal[3],head+d,y-13,head+4*d,y-11,unit)
   line(metal[1],head+2*d,y-13,head+5*d,y-11,unit)
   if(fine)for(let j=2;j<=6;j+=2)dot(gold[4],head+d*j,y-9,unit,unit)
  }
  oval(gold[0],head,y-10,1.5,1.5)
  oval(gold[3],head,y-10,1,1)
  dot(ride?blue[2]:red[2],head-.5,y-10.5,1,1)
  if(rich)dot(gold[4],head-.5,y-10.5,unit,unit)
 }
 if(!back){
  for(const d of side?[-1]:[-1,1]){
   const u=head+d*6
   line(edge,u-1,y-8,u+d-1,y-2,3)
   line(metal[2],u,y-8,u+d,y-2)
  }
 }
 if(general||ride){
  const top=Math.max(0,y-21)
  poly(edge,head,y-13,head-3,top+1,head-10,top,head-15,top+8,head-7,top+4)
  line(red[2],head-2,y-15,head-6,top+2,2);line(red[3],head-6,top+2,head-12,top+5,2)
  if(size>64){
   line(red[4],head-3,y-15,head-7,top+1,unit)
   line(red[3],head-7,top+1,head-14,top+6,unit)
   if(fine)line(red[1],head-6,top+3,head-13,top+7,unit)
  }
 }
 if(body)c.restore()
 if(back&&bow){
  line(edge,x-12,y+14,x+5,y-4,7)
  line(hide[2],x-11,y+15,x+6,y-3,5)
  for(let i=0;i<3;i++)line(gold[3],x+6,y-2+i*2,x+14,y-11+i*3,2)
  line(gold[2],x-2,y+4,x+3,y+9,2)
  line(gold[3],x+15,y-8,x+20,y+8,2)
  line(gold[3],x+20,y+8,x+15,y+24,2)
  line(iron[4],x+15,y-8,x+15,y+24)
 }else if(bow){
  const bx=hit?55:47,by=y+8,hand=hit?29:40
  line(edge,x-12,by-3,x-14,by+3,6);line(blue[2],x-11,by-2,x-13,by+3,4)
  line(edge,x+4,by-2,bx-2,by-2,5);line(blue[2],x+4,by,bx-1,by,2)
  for(let d of [-1,1]){
   line(edge,bx,by,bx-3,by+d*12,3);line(edge,bx-3,by+d*12,bx-9,by+d*19,2)
   line(gold[2],bx+1,by,bx-2,by+d*12);line(gold[3],bx-2,by+d*12,bx-8,by+d*19)
   line(iron[4],bx-9,by+d*19,hand,by)
  }
  line(edge,x-13,by+3,hand,by,5);line(blue[3],x-13,by+4,hand,by+1,2)
  line(edge,hand,by,61,by);line(gold[3],hand,by-1,60,by-1)
  poly(iron[4],63,by,57,by-3,57,by+3);band(hide,hand-3,by-2,6,5)
  if(size>64){
   line(iron[1],57,by,62,by,unit)
   for(const d of [-1,1]){
    line(gold[4],bx+1,by,bx-2,by+d*12,unit)
    if(fine)for(let j=4;j<9;j+=1.5)line(hide[1],bx-j*.25,by+d*j,bx+2-j*.25,by+d*j,unit)
    if(rich)line(iron[3],hand+4,by,hand+1,by+2*d,unit)
   }
  }
 }else{
  const hx=x+(body?14:11),hy=hit?y+7:y+13
  if(body){
   const ex=x+9,ey=hit?y+10:y+12
   line(edge,x+5,y+5,ex-2,ey-2,5)
   line(cloth[2],x+6,y+6,ex-1,ey-1,3)
   line(edge,ex-2,ey-2,hx-2,hy-2,5)
   line(metal[1],ex-1,ey-1,hx-1,hy-1,3)
   line(metal[3],ex-1,ey-1,hx-1,hy-1,1)
  }else{
  line(edge,x+6,y+6,hx-2,hy-2,6)
  line(cloth[2],x+7,y+7,hx-1,hy,3)
  line(metal[3],x+8,y+7,hx,hy)
  }
  if(general){
   const tx=hit?61:53,ty=hit?47:6
   line(edge,hx-2,hy-2,tx-2,ty,5);line(iron[2],hx-1,hy,tx-1,ty,3)
   line(iron[4],hx,hy,tx,ty);line(gold[2],hx-4,hy+(hit?3:-2),hx+4,hy+(hit?-4:1),2)
   if(size>64){
    line(iron[4],hx+1,hy,tx+1,ty,unit)
    line(iron[1],hx-.8,hy,tx-.8,ty,unit)
    if(fine)line(iron[3],hx+.5,hy,tx+.5,ty,unit)
    if(rich)for(const t of [.34,.62,.85])dot('#ffffff',hx+(tx-hx)*t,hy+(ty-hy)*t,1.5,unit)
   }
  }else{
   const tx=hit?61:ride?46:50,ty=hit?hy:ride?2:7
   const ax=hit?6:hx-4,ay=hit?hy:ride?44:57
   line(edge,ax,ay,tx,ty,3);line(hide[3],ax+1,ay,tx+1,ty)
   if(hit)poly(iron[4],63,ty+1,55,ty-2,55,ty+4)
   else poly(iron[4],tx+2,ty-2,tx-2,ty+7,tx+4,ty+6)
  }
  if(body){
   oval(edge,hx,hy,2.7,2.7)
   oval(hide[2],hx,hy,2,2)
   for(let i=-1;i<=1;i++)line(hide[4],hx-1.5,hy+i,hx+.5,hy+i,unit)
   if(general){
    line(edge,hx-2,hy+3,hx,hy,1)
    oval(gold[3],hx-2,hy+3,.8,.8)
   }
  }else band(hide,hx-2,hy-1,6,6)
  if(!general&&!ride&&!back){
   const m=x-10
   oval(edge,m,y+12,9,11);oval(gold[2],m,y+12,8,10);oval(blue[1],m,y+12,7,9)
   for(let i=-1;i<=1;i++)line(blue[3],m+i*4,y+5,m+i*4,y+19)
   oval(edge,m,y+12,4,4);oval(iron[2],m,y+12,3,3);dot(iron[4],m-1,y+10,2,2)
   if(size>64)for(let i=0;i<(fine?16:8);i++){
    const angle=i*Math.PI/(fine?8:4)
    dot(gold[4],m+7.6*Math.cos(angle),y+12+9.5*Math.sin(angle),unit,unit)
    if(rich)line(blue[3],m+4*Math.cos(angle),y+12+4*Math.sin(angle),m+6*Math.cos(angle),y+12+7*Math.sin(angle),unit)
   }
  }
 }
 return canvas
}
