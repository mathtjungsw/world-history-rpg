import {pen,ink,wood,steel,shine,gold} from '../c7/pen.js'
import {pose} from '../c6/motion.js'
import {roster} from '../c7/registry.js'
import {paint} from '../c8/art.js'

export const labels={mac:'흑요석 날 목검',mace:'청동 곤봉',bow:'활',sword:'검',spear:'창',cross:'쇠뇌',gun:'머스킷',match:'화승총',boat:'목선',panok:'판옥선',liner:'전열함',rider:'궁기병',lance:'창기병'}
const gear={rider:'horsearcher',lance:'cavalry',liner:'sea-liner',panok:'sea-panok'}
export function render(profile,d=2,a=0,i=0,commander=null){
 const {weapon:w,dress,hat,color:k,ids}=profile
 if(gear[w])return paint(roster.find(r=>r.id===gear[w]),({lance:'easteurope',panok:'korea',liner:'europe'})[w]??({surena:'levant',nurhaci:'china'})[ids[0]]??'steppe',w==='rider'?1:2,d,a,i)
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const c=canvas.getContext('2d'),{line,poly,oval,rod,dot,spark}=pen(c)
 const m=profile.motion??pose(a,i,0),back=d<2||d===7,b=m.bob||0,go=m.reach||0
 const side=Math.abs(Math.sin(d*Math.PI/4)),dy=Math.round(-Math.cos(d*Math.PI/4)*12)
 const x=60+(m.lean||0),y=37+b,tan='#d99159',pale='#f6dfae',dark='#492938'
 const material={cotton:'#edd49e',quilt:'#daba7b',linen:'#ede2c9',bronze:'#c18140',mail:'#676680',scale:'#555669',plate:'#919eb6'}[dress]||k
 if(d>4){c.translate(128,0);c.scale(-1,1)}
 if(a===5)c.globalAlpha=1-i*.1
 if(w==='boat'){
  const h=71+b
  oval('#53838b',64,h+13,54,6)
  for(let j=0;j<5;j++){
   const u=35+j*14
   oval(ink,u,h-10,6,11);oval(k,u,h-9,5,9);oval(tan,u,h-20,4)
   poly(wood,[u-8,h-22],[u,h-29],[u+8,h-22])
  }
  poly(wood,[10,h-10],[49,h-4],[90,h-5],[117,h+dy-14],[97,h+11],[31,h+11])
  line(gold,25,h,103,h,2)
  for(let j=0;j<5;j++)rod(34+j*14,h-5,22+j*14+Math.round(8*Math.sin(i*.785))+go*12,h+21+dy/2,3)
  return canvas
 }
 const native=w==='mac'||w==='mace',light=native||dress==='linen'
 oval('#271d2970',60,112,37,5)
 for(let s of [-1,1]){
  const u=x+s*Math.round(16+(m.step||0)*.65),v=108-Math.max(0,s*(m.lift||0))
  rod(x+s*9,y+37,u,v,12,light?tan:'#44384a')
  line(dark,u-5,v,u+10,v,8);line(light?wood:'#221d2b',u-6,v+3,u+11,v+3,4)
  for(let j=1;j<4;j++)line(light?wood:k,u-5,v-5*j,u+5,v-5*j-1,2)
 }
 poly(material,[x-16,y+12],[x+15,y+12],[x+22,y+50],[x-22,y+50])
 for(let j=-16;j<20;j+=6)line('#27193188',x+j,y+36,x+j+(j>0?2:-2),y+49,2)
 line(k,x-20,y+47,x+20,y+47,4)
 poly(material,[x-20,y+11],[x-9,y+6],[x+10,y+6],[x+20,y+12],[x+14,y+36],[x-14,y+36])
 for(let j=0;j<5;j++){
  const v=y+13+j*4
  if(['scale','bronze','mail','plate'].includes(dress)){
   line('#302633',x-15,v+3,x+15,v+3,2)
   for(let u=-14;u<15;u+=dress==='mail'?4:8)line('#e8debb',x+u,v,x+u+2,v,1)
  }else if(native){
   for(let u=-13;u<=13;u+=5)dot('#94663d',x+u+j%2*2,v,2,2)
  }else dot(pale,x+4,v,2,2)
 }
 if(dress==='coat')line(pale,x+12,y+10,x-13,y+33,5)
 line(dark,x-15,y+34,x+16,y+34,6);line(wood,x-14,y+33,x+14,y+33,3)
 // Fold shadows, belt hardware and overlapping shoulder seams.
 for(let j=0;j<3;j++){
  line('#24132864',x-16+j*2,y+14,x-12+j*2,y+31,2)
  line('#fff0bc77',x+11+j,y+15,x+9+j,y+29,1)
 }
 for(let j=-2;j<=2;j++)dot(pale,x+j*6,y+32,2,2)
 dot(ink,x-2,y+30,7,7);dot(gold,x-1,y+31,5,5);dot(wood,x,y+32,3,3)
 if(dress==='coat'){
  for(let j of [-1,1])line(pale,x+j*12,y+9,x-j*11,y+32,4)
 }
 if(dress==='quilt'||dress==='cotton')for(let j=-3;j<=3;j++){
  line(k,x+j*5,y+43,x+j*5+2,y+46,2);line(k,x+j*5+2,y+46,x+j*5+5,y+43,2)
 }
 if(commander)commander(c,x+Math.round(side*4),y+9)
 else defaultHead()
 function defaultHead(){
 const head=x+Math.round(side*4),h=y-3
 oval(ink,head,h,14,15);oval(back?dark:tan,head,h,12,13)
 if(!back){
  const u=head+Math.round(5*side)
  for(let j=0;j<4;j++)line('#36162e80',head-10+j,h-4,head-8+j,h+6,2)
  line(dark,head-10,h-4,head-9,h+3,6)
  line('#fff2aa',head+9,h+1,head+9,h+5,2)
  line(dark,u-3,h+7,u+2,h+7,2)
  line('#9f5137',head-9,h+7,head+6,h+10,3)
  for(const j of [-1,1]){
   if(side===1&&j===1)continue
   dot(ink,u+j*5,h,3,4);line(ink,u+j*3,h-1,u+j*8,h-3,2)
  }
  dot(pale,u+2,h+4,3,2)
 }
 const helmet=['cone','visor','crest'].includes(hat)?material:k
 oval(ink,head,h-9,15,9);oval(helmet,head,h-9,14,8)
 if(hat==='cone'||hat==='brim')poly(helmet,[head-(hat==='brim'?22:15),h-5],[head,h-23],[head+(hat==='brim'?22:15),h-5])
 if(hat==='crest')for(let z=-13;z<=12;z++)line('#a42928',head+z,h-15,head+z,h-26+Math.round(z*z/26),2)
 if(hat==='feather')for(let z=-3;z<=3;z++)rod(head,h-10,head+z*7,h-28+Math.abs(z)*3,4,z%2?k:'#da6330')
 if(hat==='wrap')for(let z=0;z<3;z++)line(pale,head-13,h-6-z*4,head+12,h-10-z*4,3)
 if(hat==='visor'&&!back){line(steel,head-12,h+3,head+12,h+3,11);line(ink,head-9,h+1,head+10,h+1,2)}
 if(hat==='shako')poly(ink,[head-12,h-5],[head-14,h-25],[head+12,h-25],[head+11,h-5])
 if(hat==='tricorne')poly(ink,[head-20,h-17],[head,h-11],[head+20,h-17],[head+11,h-4],[head-12,h-4])
 line(ink,head-15,h-5,head+15,h-5,5);line(native?k:gold,head-14,h-6,head+14,h-6,3)
 for(let j=-4;j<=4;j++)dot('#ffe5a0',head+3*j,h-7,1,2)
 if(['cone','crest','visor'].includes(hat)){
  line(ink,head-11,h-4,head-9,h+8,6)
  line(helmet,head-11,h-4,head-9,h+8,4)
  line('#fff7b388',head-9,h-4,head-7,h+7)
  line('#ffedbd99',head-5,h-15,head-9,h-10,2)
 }
 if(hat==='band'||hat==='feather')for(let j=-2;j<=2;j++)dot(shine,head+j*5,h-7,2,3)
 }
 const u=x+Math.round(20*side)+5,v=y+26-(m.cheer||0)*13+dy/2
 function arm(s,tx,ty){
  rod(x+s*16,y+14,x+s*21,y+25,10,material)
  rod(x+s*21,y+25,tx,ty,7,light?tan:wood);oval(ink,tx,ty,5);oval(tan,tx,ty,4)
 }
 const tip=Math.min(116,u+12+Math.round(go*17)),top=Math.max(7,v-36+dy/2+go*24)
 m.origin?.(c,tip,top)
 if(w==='bow'){
  const draw=(m.pull||0)*18
  arm(1,u,v);arm(-1,u-19-draw,v)
  for(const s of [-1,1]){
   rod(u,v,u-4,v+s*20,3);rod(u-4,v+s*20,u-16,v+s*31,3)
   line(pale,u-16,v+s*31,u-19-draw,v)
  }
  line(wood,u-21-draw,v,u+17,v+dy/3,2)
 }else if(['cross','match','gun'].includes(w)){
  arm(-1,x-8,v+7);arm(1,u,v)
  const end=Math.min(119,u+29),z=v-15+go*14
  rod(x-16,v+11,end,z,7)
  if(w==='cross'){
   for(let s of [-1,1]){rod(end,z,end-10,z+s*21,3);line(pale,end-10,z+s*21,x+3,v+2)}
  }else{
   rod(x+10,v-3,end,z-3,4,steel)
   if(w==='match')oval('#ef7540',x+10,v-6,2)
   if(go>.92)spark(end-3,z-3,.65)
  }
 }else{
  arm(1,u,v)
  rod(u-3,v+9,tip,top,w==='mac'?9:4)
  if(w==='mac'){
   for(let j=0;j<6;j++){
    const px=tip+(u-tip)*j/7,py=top+(v-top)*j/7
    for(let s of [-1,1]){dot(ink,px+s*7-2,py,5,4);dot('#6697a8',px+s*7,py,2)}
   }
  }else if(w==='mace'){
   oval(ink,tip-2,top,10,9);oval('#b3743c',tip-2,top,9,8);oval('#f5b85b',tip-4,top-2,5,4)
  }else if(w==='spear'){
   rod(u-10,v+29,tip,top,3)
   poly(ids.includes('baiqi')||ids.includes('guanyiwu')?'#b48542':steel,[tip-5,top+3],[tip+3,top-6],[tip+4,top+5])
  }else if(hat==='wrap'){
   rod(u,v-4,tip-4,top+10,5,steel);rod(tip-4,top+10,tip+2,top,4,steel)
  }else rod(u,v-4,tip,top,6,steel)
  if(profile.shield===false){arm(-1,x-12,y+33);return canvas}
  const sx=x-18+Math.round((m.guardUp||0)*14),sy=y+30-Math.round((m.guardUp||0)*10)
  arm(-1,sx,sy)
  if(ids.includes('caesar')||w==='mace'){
   dot(ink,sx-16,sy-21,32,42);dot(k,sx-14,sy-19,28,38)
  }else{oval(ink,sx,sy,19,21);oval(wood,sx,sy,17,19);oval(k,sx,sy,15,17)}
  if(w==='mace'){
   for(let j=-1;j<=1;j++)for(let t=-1;t<=1;t++){
    dot((j+t)%2?pale:wood,sx+j*8-4,sy+t*10-5,8,10)
   }
  }else if(ids.includes('caesar')){
   for(let j of [-1,1])for(let t of [-1,1])line(gold,sx,sy,sx+11*j,sy+t*16,3)
  }else if(dress==='bronze'){
   oval(gold,sx,sy,12,14);oval('#a46635',sx,sy,10,12)
  }else if(hat==='wrap'){
   for(let j of [-1,1])for(let t of [-1,1])oval(gold,sx+7*j,sy+t*7,2)
  }else if(w==='mac'){
   for(let j=-2;j<=2;j++)line(j%2?pale:'#bf4d2f',sx-10,sy+j*5,sx+10,sy+j*5,3)
  }else for(let j=0;j<8;j++){
   const q=j*Math.PI/4
   line(pale,sx,sy,sx+12*Math.cos(q),sy+13*Math.sin(q),2)
  }
  if(w!=='mace')oval(ink,sx,sy,6);
  oval(native?wood:gold,sx,sy,4)
 }
 return canvas
}
