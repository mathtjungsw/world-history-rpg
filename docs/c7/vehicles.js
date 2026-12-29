import {vessels} from './registry.js'
import {pen,ink,gold,shine,steel,red,blue,wood} from './pen.js'

// Project longitudinal, lateral and vertical coordinates independently.
// The hull, oars, wheels and deck fittings share one heading.
export function vehicle(r,d,a,i,m,commander=null){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const c=canvas.getContext('2d'),{line,oval,poly,rod,rim,spark,dot}=pen(c)
 const theta=d*Math.PI/4,s=Math.sin(theta),v=-Math.cos(theta)
 const t=i*Math.PI/4,walk=a===1,go=m.reach||0
 const pulse=Math.sin(i*Math.PI/7)
 if(a===5)c.globalAlpha=1-.85*i/7
 const size=['sea-trireme','sea-quinquereme','sea-kwaeseon'].includes(r.id) ? .88 : 1
 const scale=size-(a===3 ? .08*pulse:a===5 ? .25*i/7:0)
 c.translate(64+(a===4?Math.round(Math.sin(t*2.5)*3*pulse):0),64-Math.round((a===6?6*pulse:a===2?go*3:0)))
 c.scale(scale,scale)
 c.translate(-64,-64)
 const base=79+(walk?Math.round(Math.sin(t)*2):0)+(a===4?Math.round(4*pulse):0)
 const pt=(x,y,z)=>[64+s*x+v*y,base+(v*x-s*y)*.43-z]
 const beam=(u,w,width=3,k=wood)=>rod(...pt(...u),...pt(...w),width,k)
 const face=(k,...p)=>poly(k,...p.map(args=>pt(...args)))
 const box=(x,w,h,z,H,k)=>{
  const l=x-w,b=x+w
  for(const n of [-1,1]){
   if(-n*s>=0)face(k,[l,n*h,z],[b,n*h,z],[b,n*h,z+H],[l,n*h,z+H])
   if(n*v>=0)face('#572e29',[x+n*w,h,z],[x+n*w,-h,z],[x+n*w,-h,z+H],[x+n*w,h,z+H])
  }
  face('#b27a47',[l,-h,z+H],[b,-h,z+H],[b,h,z+H],[l,h,z+H])
 }
 const flag=(x,z,k)=>{
  const [u,b]=pt(x,0,z)
  const end=u+(s<0?1:-1)*(16+Math.round(2*Math.sin(t)))
  rod(u,b+26,u,b,2)
  poly(k,[u,b],[end,b+2],[end+(u-end)*.35,b+7],[end,b+12],[u,b+10])
  dot(shine,(u+end)/2,b+4,3,3)
 }
 const crew=(x,y,z,k)=>{
  const [u,b]=pt(x,y,z+(m.cheer||0)*5)
  if(commander)return commander(c,u,b)
  rim(u-6,b-12,12,13,k)
  oval(ink,u,b-17,8);oval('#dc9458',u,b-16,5)
  oval(k,u,b-21,7,4);line(gold,u-7,b-19,u+7,b-19,2)
  if(v>=0)dot(ink,u+s*4,b-16,3,2)
  else dot(ink,u-5,b-18,10,6)
 }
 const wheel=(x,y,z,size)=>{
  const [u,b]=pt(x,y,z),w=Math.max(4,Math.round(size*Math.abs(s)))
  oval(ink,u,b,w+2,size+2);oval(wood,u,b,w,size)
  for(let j=0;j<8;j++){
   const f=j*Math.PI/4+(walk?t*.5:0)
   line(gold,u,b,u+w*Math.cos(f),b+size*Math.sin(f),2)
  }
  oval(ink,u,b,4);oval(r.hub??steel,u,b,2)
 }
 const id=r.id
 if(r.afloat){
  const [kind,tiers,n]=vessels[r.type],galley=kind==='galley',sail=kind==='sail'
  const L=kind==='boat'?34:galley?50:45,W=galley?12:18
  m.origin?.(c,...pt(L-5,0,4))
  const hull=[[L,0],[L-14,W],[-L+8,W],[-L,0],[-L+8,-W],[L-14,-W]]
  for(let j=0;j<4;j++){
   const [u,b]=pt(-L+j*8,0,-11)
   oval(j%2?'#c3faff':'#76bbd4',u,b,11,2)
  }
  for(let z=-12;z<=3;z++){
   const k=z===3?'#be8955':z===2?gold:z%4===0?ink:kind==='iron'?steel:z<0?'#562e29':wood
   const f=1+Math.min(0,z)*.013
   poly(k,...hull.map(([x,y])=>pt(x*f,y*f,z)))
  }
  if(galley){
   beam([L-10,0,-2],[L+7,0,-5],4,gold)
   for(const side of [-1,1])for(let j=0;j<8;j++){
    const x=-29+j*8
    const sweep=walk?Math.sin(t)*9:0
    beam([x,side*W,2],[x-10+sweep,side*30,-10+(walk?Math.cos(t)*5:0)],2,steel)
    for(let row=1;row<n;row++)dot(gold,...pt(x,side*W,-row*2),2)
   }
   if(tiers===2)box(-14,11,9,4,10,red)
  }
  if(kind==='shell'){
   for(let j=-30;j<=30;j+=4){
    const h=6+16*Math.sqrt(1-(j/32)**2)
    beam([j,-14,6],[j,0,h],4,steel);beam([j,0,h],[j,14,6],4,steel)
    if(j%8===2)beam([j,0,h],[j,0,h+5],2,ink)
   }
   beam([34,0,3],[43,0,19],8,wood)
   const [u,b]=pt(45,0,21);oval(ink,u,b,10,7);oval(gold,u,b,8,5);dot(red,u+4*s,b-2,3)
  }else if(kind==='tower'||kind==='iron'){
   for(let j=0;j<tiers;j++){
    const w=28-j*7,h=15-j*3,z=4+j*13
    box(-3,w,h,z,10,kind==='iron'?steel:r.type==='seki'?red:wood)
    for(let x=-w+1;x<w-4;x+=7)dot(ink,...pt(x,s>0?-h:h,z+6),4,4)
    for(const k of [-1,1])face(kind==='iron'?'#303849':r.archers?r.standard:r.type==='nuseon'?red:blue,
     [-w-5,k*(h+3),z+9],[w,k*(h+3),z+9],[w-4,0,z+16],[-w,0,z+16])
    beam([-w,0,z+16],[w-4,0,z+16],2,gold)
   }
  }
  if(sail||galley||kind==='boat'){
   if(sail){
    box(-4,32,15,3,tiers*5,wood)
    for(let j=0;j<tiers;j++)for(let h=-29;h<25;h+=8)dot(ink,...pt(h,s>0?-15:15,6+j*5),4,3)
   }
   for(const x of sail?[-24,0,24]:[0]){
    const h=sail?55-Math.abs(x)*.4:kind==='boat'?31:40
    beam([x,0,5],[x,0,h],2)
    for(let j=0;j<(sail?2:1);j++){
     const z=h-j*15
     const [u,b]=pt(x,0,z)
     const w=sail?10:14
     poly(j?'#d6b777':shine,[u-w,b+2],[u+w,b],[u+w+2,b+14],[u-w+2,b+16])
     line('#a2794b',u,b+1,u+2,b+15)
     if(galley && r.sailBand){
      // 살라미스의 두 함대는 작은 화면에서도 돛 띠와 뱃전으로 구별한다.
      line(r.sailBand,u-8,b+3,u-6,b+15,7)
      line(r.sailBand,u+4,b+2,u+6,b+14,7)
      beam([-L+8,s>0?W:-W,5],[L-14,s>0?W:-W,5],5,r.sailBand)
      dot(shine,...pt(L-10,0,5),5,5)
      dot(ink,...pt(L-10,0,5),3,3)
      if(r.archers)crew(17,0,7,r.sailBand)
     }else if(galley)line(red,u-7,b+3,u-5,b+15,4)
    }
   }
  }
  flag(-22,Math.min(59,kind==='tower'?34+tiers*9:43),r.standard??(r.type==='healer'?'#36845b':r.type==='strategist'?blue:red))
  if(r.type==='nuseon' && r.archers){
   // 후한 강동의 누선. 누각 지붕과 앞 갑판의 궁수를 진영색으로 맞춘다.
   crew(32,0,5,r.standard)
   flag(16,49,r.standard)
  }else if(r.type==='nuseon')flag(16,49,gold)
  if(r.type==='healer'||r.type==='strategist'){
   const [u,b]=pt(0,0,33)
   for(let k=-2;k<=2;k++)line(r.type==='healer'?'#78dd85':shine,u,b,u+k*5,b-13+Math.abs(k)*2,4)
  }
  if(kind==='boat')beam([17,0,8],[38,0,14],6,steel)
  spark(...pt(L,0,9),go)
 }else{
  oval('#19141b88',64,105,47,7)
  if(r.type==='elephant'){
   const skin=id==='tusk'?'#857571':'#68657a'
   for(let k=0;k<4;k++){
    const [x,y]=pt(k<2?-19:20,k%2?12:-12,-21)
    const lift=walk?Math.round(5*Math.sin(t+k*2)):0
    rim(x-7+lift,y-30,14,32,skin);dot('#dcc9a9',x-6+lift,y,12,3)
   }
   const [x,y]=pt(28,0,3)
   function head(){
    oval(ink,x,y,23,21);oval(skin,x,y,22,20)
    for(const k of [-1,1]){
     oval('#484557',x+k*17,y,8,14)
     line(shine,x+k*7,y+10,x+k*12+8*s,y+22-go*12,4)
    }
    if(!r.wild)rim(x-10,y-17,20,12,id==='tusk'?gold:red);
    dot(ink,x+6*s,y,4,3)
    line(ink,x,y+5,x+10*s,y+20,10);line(skin,x,y+5,x+10*s,y+20,8)
    line(skin,x+10*s,y+20,x+21*s,y+19-go*20,6)
   }
   if(v<0)head()
   oval(ink,59,75,34,25);oval(skin,59,74,33,24)
   if(!r.wild){
    rim(36,55,42,28,id==='tusk'?red:blue)
    box(-5,18,14,20,11,id==='tusk'?gold:wood)
    crew(-4,0,31,red);flag(commander?-26:-19,61,r.standard??(id==='tusk'?gold:blue))
   }
   if(v>=0)head()
  }else{
   const side=s<0?1:-1
   wheel(-9,-side*16,-8,14)
   box(-9,22,16,-7,13,wood)
   if(id==='chariot'){
    for(const k of [-1,1]){
     const f=k*10
     for(const j of [-1,1])beam([25+j*10,f,-3],[25+j*13+(walk?6*Math.cos(t+k)*j:0),f,-23],4,wood)
     oval(ink,...pt(27,f,0),18,12);oval(k>0?wood:'#664038',...pt(27,f,0),16,10)
     beam([31,f,3],[42,f,23],9,wood)
     oval(ink,...pt(44,f,23),10,8);oval(wood,...pt(44,f,22),9,6)
     line(ink,...pt(43,f,28),...pt(40,f,35),4)
     dot(shine,...pt(47,f,24),2)
     beam([35,f,17],[-6,0,22],2)
    }
    crew(-12,0,9,red);flag(commander?-33:-28,43,r.standard??blue)
    m.origin?.(c,...pt(23,0,24+go*9))
    beam([-12,0,25],[23,0,24+go*9],2,gold)
   }else if(id==='siege'){
    for(const k of [-1,1])beam([-23,k*10,6],[0,0,32],4)
    beam([0,0,32],[19,0,4],4)
    beam([-27+go*52,0,12+go*34],[12-go*22,0,42-go*18],5)
    oval(ink,...pt(-27+go*52,0,12+go*34),8)
   }else if(id==='rocket'){
    for(let j=-3;j<=3;j++)for(let k=0;k<3;k++){
     beam([-20,j*5,10+k*6],[18,j*5,27+k*6],2,red)
     spark(...pt(20,j*5,28+k*6),go)
    }
    crew(-26,0,15,blue)
   }else{
    crew(-28,0,10,blue)
    beam([-16,0,10],[39-go*6,0,21],13,steel)
    oval(ink,...pt(39-go*6,0,21),6)
    m.origin?.(c,...pt(39-go*6,0,21))
    spark(...pt(43,0,21),go)
   }
   wheel(-9,side*16,-8,15)
  }
 }
 return canvas
}
