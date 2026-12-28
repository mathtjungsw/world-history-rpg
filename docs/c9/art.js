import {resolve} from './kits.js'
import {equipment} from '../../src/render/equipment.js'
import {clothing,foot} from '../../src/render/period.js'
import {pen,gold,steel,ink,shine} from '../c7/pen.js'
import {pose} from '../c6/motion.js'
import {soldier} from '../c7/soldier.js?c11'
import {vehicle} from '../c7/vehicles.js?c11'
import {artFor} from '../c7/registry.js'
import {tint} from '../c8/art.js?c9'
import {render} from '../c85/art.js?c11'
import {lookup} from '../c85/profiles.js'
import {drawUnit} from '../c7/art.js'

// Only the archived galleries await this sheet. Field portraits are drawn by C9.5.
let sheet, loading
export const ready={then(resolve,reject){
 if(!sheet){
  sheet=new Image()
  sheet.src=new URL('faces.png',import.meta.url)
  loading=sheet.decode()
 }
 return loading.then(resolve,reject)
}}
export function portrait(c,h,x,y,size=96,head=false){
 c.imageSmoothingEnabled=false
 const sx=96*(h.index%9),sy=96*Math.floor(h.index/9)
 if(!head){c.drawImage(sheet,sx,sy,96,96,x,y,size,size);return}
 const top=Math.max(2,Math.round(y-size*.78)),mid=Math.round(x)
 c.save()
 c.translate(mid,top)
 c.beginPath()
 for(const [u,v] of [[-.5,0],[.5,0],[.5,.44],[.35,.65],[.23,.77],[.14,.92],[-.14,.92],[-.23,.77],[-.35,.65],[-.5,.44]])c.lineTo(Math.round(size*u),Math.round(size*v))
 c.closePath();c.clip()
 c.drawImage(sheet,sx,sy,96,96,-size/2,0,size,size)
 c.restore()
}
function cloak(c,h,x,y,m){
 const {poly,line}=pen(c),u=x-42+(m.wind||0),v=y+(h.coat<0?48:29)
 poly(h.color,[x+6,y+2],[x-14,y],[u+6,v-9],[u,v],[u+17,v-3],[x-12,v+6],[x+7,v-8])
 line('#00000065',x-6,y+5,u+15,v-6,4);line('#ffffff4d',x-11,y+4,u+9,v-7,2)
 line(gold,u+4,v-3,u+17,v-6,2);line(gold,u+17,v-6,x-12,v+3,2)
}
function uniform(c,t,p,x,y,k){
 const {poly,rod,dot,line}=pen(c)
 for(let sign of [-1,1]){
  rod(x+4*sign,y+22,x+18*sign,y+36,10,'#cec0a1')
  rod(x+18*sign,y+36,x+14*sign,y+53,9,ink)
 }
 poly(k,[x-18,y+3],[x+16,y+2],[x+12,y+32],[x-13,y+32])
 for(let j=0;j<5;j++){line(gold,x-8,y+7+j*5,x+8,y+7+j*5);dot(shine,x+9,y+6+j*5,2,2)}
}
function commandWeapon(h,m){
 return (c,x,y,{bracer,hand})=>{
  const {rod,poly,line}=pen(c)
  const a=x+24,b=y+19-13*(m.cheer||0),go=m.reach||0
  const u=Math.min(114,a+10+20*go),v=14+go*38
  m.origin?.(c,u,v)
  bracer(x+10,y+12,a,b);rod(a-14,b+28,u,v,4)
  if(h.weapon==='d'){
   poly(steel,[u-3,v+9],[u-6,v-6],[u+1,v-11],[u+9,v-6],[u+8,v+4],[u+2,v+13])
   line(shine,u+2,v-10,u+8,v-4,2);line(shine,u+8,v-4,u+4,v+8,2)
  }else{
   poly(steel,[u-5,v],[u+2,v-12],[u+5,v],[u,v+7])
   poly(gold,[u,v+6],[u+10,v+1],[u+8,v+10],[u,v+12])
  }
  hand(a,b)
 }
}
// A guest commander keeps the same design. Only the facing is mirrored.
export function hero(unit,d=2,a=0,i=0,headArtist=null){
 const h=resolve(unit)
 if(!h)return drawUnit(unit,d,a,i)
 const r=artFor({type:h.type,corps:h.branch}),m=unit.motion??pose(a,i,h.coat>=0?1:0)
 const face=(c,x,y)=>headArtist?headArtist(c,h,x,y,m,a,i):portrait(c,h,x,y,44,true)
 if(h.id==='shaka')return foot(r,clothing(h.id,'zulu',r,true,true),d,a,i,m,face)
 if(['elephant','chariot','cannon'].includes(h.type)){
  const carriage=h.type==='chariot'?{...r,hub:'#bd7e3b',standard:h.color}:r
  return vehicle(carriage,d,a,i,m,(c,x,y)=>{
   const {rim,rod,oval}=pen(c)
   rim(x-10,y-15,20,16,h.color)
   if(h.type==='elephant')m.origin?.(c,x+14,y-21)
   if(h.weapon==='b'){
    for(let j of [-1,1])rod(x+19,y-8,x+12,y-8+j*13,2)
   }else if(h.weapon==='p')rod(x+14,y+3,x+16,12,3)
   else oval(gold,x,y-8,3)
   if(d===6){c.save();c.translate(2*x,0);c.scale(-1,1)}
   if(headArtist)face(c,x,y-12)
   else portrait(c,h,x,h.type==='elephant'?Math.max(35,y-12):y-12,32,true)
   if(d===6)c.restore()
  })
 }
 const kit=equipment(h.id,'',{officer:h.id,type:h.type,side:unit.side},true)
 if(kit && h.coat<0 && !['wellington','suvorov','ney'].includes(h.id)){
  const p=clothing(h.id,unit.side,r,true,true,kit)
  p.cloth=[p.cloth[0],h.color,p.cloth[2]]
  return foot(r,p,d,a,i,m,face)
 }
 if(['nelson','wellington','suvorov','ney'].includes(h.id)){
  const profile={motion:unit.motion,...lookup.get(h.id),shield:false,weapon:'sword',color:h.color,dress:'coat'}
  return render(profile,d,a,i,face)
 }
 const pic=soldier(r,d,a,i,m,s=>{
  s.helmet=null;s.face=face
  if(h.coat>=0){s.heavy=h.heavy;s.coat=h.coat}
  s.sword=h.weapon==='s' || (kit?.weapon==='sabre')
  const previous=s.behind
  s.behind=(c,x,y,rear)=>{cloak(c,h,x,y,m);previous(c,x,y,rear)}
  if(['d','h'].includes(h.weapon))s.weapon=commandWeapon(h,m)
  if(['washington','bolivar','gustav','lakshmibai','sundiata','frederick','savoyE'].includes(h.id))
   s.body=(c,t,p,x,y)=>uniform(c,t,p,x,y,h.color)
 })
 tint(pic,h.color.slice(1),'8c92a2',h.coat>=0?8+4*h.coat:0)
 return pic
}
