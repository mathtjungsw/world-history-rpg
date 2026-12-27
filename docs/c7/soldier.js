import {pen,ink,gold,shine,steel,red,blue,wood} from './pen.js'
export function soldier(r,d,a,i,m,decorate=null){
 const id=r.id,t=r.type
 const mounted=['cavalry','horsearcher'].includes(t)
 const base=mounted?1:t==='archer'?3:t==='infantry'?0:2
 const ready=m.reach||0
 const style={heavy:!['light','flower','horsearcher','keshig'].includes(id),
  coat:['flower','light','gaema'].includes(id)?1:['heavy','tiger','keshig'].includes(id)?2:0,
  bow:t==='horsearcher',sword:['samurai','flower'].includes(id)}
 style.helmet=(c,x,y)=>{
  const {line,oval,poly,rim,dot}=pen(c)
  if(['musket','guard','janissary'].includes(id)){
   const h=id==='guard'?15:12
   poly(id==='janissary'?shine:ink,[x-12,y-18],[x-14,y-18-h],[x+11,y-19-h],[x+11,y-18])
   rim(x-13,y-21,27,4,red)
   if(id==='guard')oval(red,x-10,y-33,4,6)
   dot(gold,x-2,y-28,5,6)
  }else if(['samurai','gaema','heavy','tiger'].includes(id)){
   for(const s of [-1,1]){
    line(ink,x,y-19,x+s*18,y-32,5)
    line(id==='heavy'?steel:gold,x,y-19,x+s*18,y-32,3)
   }
  }else if(['strategist','healer','mountain'].includes(id)){
   const k=t==='healer'?'#318761':t==='strategist'?blue:'#70402a'
   poly(k,[x-18,y-17],[x-7,y-31],[x+6,y-32],[x+18,y-17])
   line(shine,x-15,y-18,x+15,y-18,2)
   if(t==='healer')for(let s of [-1,1])oval('#aedd79',x+s*3,y-25,3,4)
  }else if(r.branch||t==='spear'){
   const k=id==='bow'?'#61ccb6':id==='white'?shine:['keshig','legion','english'].includes(id)?red:id==='flower'?'#ff88ad':gold
   for(let j=0;j<4;j++)line(k,x-1,y-24,x-12+j*4,Math.max(3,y-36+j),3)
  }
 }
 style.behind=(c,x,y)=>{
  const {rod,poly,line,rim}=pen(c)
  if(['bow','english'].includes(id)){
   const sx=x-28
   rod(sx,20,sx+8,84,2,id==='bow'?blue:red)
   for(let j=0;j<3;j++)line(shine,sx+j*2,20,sx-5+j*2,9+j,2)
  }
  if(['javelin','phalanx','spear','white'].includes(id)){
   const count=id==='phalanx'?4:id==='javelin'?3:1
   for(let j=0;j<count;j++){
    const u=x-29+j*13
    rod(x-12+j*4,y+37,u,15,2)
    poly(steel,[u-1,5+j],[u-4,15],[u+3,15])
    line(id==='white'?shine:red,u,17,u-9,24,3)
   }
  }
  if(['healer','mountain','strategist'].includes(t))rim(x-29,y,20,32,t==='healer'?'#378360':wood)
  if(id==='tiger'||id==='flower'){
   rod(x-24,y+18,x-24,6,2)
   poly(id==='tiger'?'#cb6923':'#c7436d',[x-24,7],[x-46,9],[x-38,16],[x-46,24],[x-24,23])
   for(let j=0;j<3;j++)line(id==='tiger'?ink:shine,x-39+j*5,11,x-34+j*5,20,2)
  }
 }
 function special(c,x,y,{bracer,hand,blade},rear,side,angle){
  const {line,rod,oval,poly,rim,dot,spark}=pen(c)
  const vx=side?1:angle?.72:0,vy=side?0:rear?-1:1
  const u=x+20+ready*6,v=y+19-12*(m.cheer||0),accent=id==='white'?shine:red
  bracer(x+14,y+15,u,v)
  if(t==='musket'||id==='cross'){
   const cross=id==='cross'
   const bx=x+16+vx*(cross?24:29),by=y+10+vy*28-(1-ready)*16
   const ax=x-16,ay=y+24
   m.origin?.(c,bx,by)
   rod(ax,ay,bx,by,cross?5:7)
   if(cross){
    for(const k of [-1,1]){
     const end=[bx-13+k*vy*16,Math.max(4,Math.min(123,by+k*19))]
     rod(bx,by,...end,2);line(shine,...end,x+7,y+17)
    }
    rod(bx,by,bx+7,by-2,2,steel)
   }else{
    rod(x+3,y+15,bx,by,4,steel)
    if(ready>.8)spark(bx,by,ready)
   }
   bracer(x-15,y+15,x-6,y+21);hand(x-6,y+21);hand((bx+x)/2,(by+y+15)/2)
   return
  }
  if(t==='healer'||t==='strategist'){
   const high=18+ready*14,tip=v-high
   if(t==='healer'){
    rod(u-5,110,u+4,tip,3)
    oval(ink,u+4,tip,8);oval('#50a478',u+4,tip,6);oval(shine,u+3,tip-1,3)
    rim(x-24,y+17,20,20,'#236655')
    for(const s of [-1,1])oval('#a8ee80',x-14+s*4,y+25,3,5)
   }else{
    for(let j=-3;j<=3;j++){
     line(ink,u,v,u+j*5,tip+Math.abs(j)*3,6)
     line(j%2?'#acb8be':shine,u,v,u+j*5,tip+Math.abs(j)*3,4)
    }
    rod(x-24,y+23,x-11,y+31,7,shine)
   }
   hand(u,v);return
  }
  const tx=Math.min(114,u+9+ready*(30*vx-9)),ty=8+(v+vy*38-8)*ready
  m.origin?.(c,tx,ty)
  if(t==='mountain'){
   rod(u-4,v+13,tx,ty+6,4)
   poly(steel,[tx-11,ty+3],[tx+6,ty],[tx+12,ty+13],[tx-3,ty+8])
   line(shine,tx+6,ty+1,tx+11,ty+11)
  }else if(['legion','immortal','shield'].includes(id))blade(u,v,tx,ty+12,true)
  else{
   rod(u-(tx-u)*.65,v-(ty-v)*.65,tx,ty,3)
   blade(u,v,tx,ty,false)
   line(accent,tx-4,ty+12,tx-12,ty+18,2)
  }
  hand(u,v)
  if(['legion','immortal','shield'].includes(id)){
   const w=id==='legion'?29:34,h=id==='shield'?53:44
   const sx=x-31+13*(m.guardUp||0),sy=y+5-9*(m.guardUp||0)
   rim(sx,sy,w,h,id==='legion'?red:id==='immortal'?'#935125':blue)
   for(const s of [-1,1]){
    const mid=sx+w/2
    line(gold,mid,sy+h/2,mid+s*12,sy+6,3)
    line(gold,mid,sy+h/2,mid+s*11,sy+h-7,3)
   }
   oval(ink,sx+w/2,sy+h/2,7);oval(steel,sx+w/2,sy+h/2,5);dot(shine,sx+w/2-2,sy+h/2-3,3)
  }
 }
 if(['shield','legion','immortal','mountain','musket','healer','strategist'].includes(t)||['cross','legion','immortal','javelin','guard','janissary','phalanx','white','spear'].includes(id))style.weapon=special
 decorate?.(style)
 return oriented(base,d,a===2,m,style)
}
