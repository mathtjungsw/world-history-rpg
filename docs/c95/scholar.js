import {pen,ink,gold,shine} from '../c7/pen.js'
import {pose} from '../c6/motion.js'

// Cloth shadow, midtone, light, sash and trim. Game silhouettes, not reconstructions.
export const robes={
 masayuki:['#571f33','#a72a3d','#de6553','#25223b','#ffe0a0'],
 zhugeliang:['#516681','#a7bbbf','#e8ecdb','#234269','#77b7ca'],
 eulji:['#163648','#285977','#55869a','#422437','#cb925a'],
 ganggamchan:['#432646','#724764','#b27581','#222747','#deb775'],
 guanyiwu:['#654133','#a57849','#d6b979','#382526','#e4ce96'],
 abumuslim:['#171a29','#323344','#53556b','#126359','#82c8a9'],
 lijingTang:['#23243a','#364967','#778dae','#231f32','#edc074'],
 gwonyul:['#482436','#932f31','#d86545','#223039','#f8d891'],
 gimchunchu:['#492451','#87395e','#d27690','#382049','#ffcc62'],
 luxun:['#113849','#1b6486','#48adbc','#14305b','#bdeae3'],
 simayi:['#161529','#343759','#666993','#231d34','#beb7d4']
}
export function scholar(h,d,a,i,face,motion){
 const pic=document.createElement('canvas')
 pic.width=pic.height=128
 const c=pic.getContext('2d'),{line,poly,oval,dot,rod}=pen(c)
 const [shade,base,lit,belt,trim]=robes[h.id]
 const m=motion??pose(a,i,0),wind=m.wind||0,step=m.step||0,reach=m.reach||0
 const x=57+(m.lean||0),y=40+(m.bob||0),sway=Math.round(wind*.6+step*.35)
 if(d===6){c.translate(128,0);c.scale(-1,1)}
 if(a===5)c.globalAlpha=1-i*.11
 oval('#19182565',58,114,34,5)
 for(const side of [-1,1]){
  const u=57+side*(13+Math.round(step*.65)),v=110-Math.max(0,side*(m.lift||0))
  rod(u,94,u,v,10,shade)
  poly(ink,[u-6,v-4],[u+4,v-5],[u+11,v],[u+13,v-2],[u+12,v+4],[u-6,v+4])
  line('#b89a73',u-5,v+2,u+10,v+2)
 }
 // Outer panels hang from the waist. Keep the front hem clear of the toes.
 const left=x-30+sway,right=x+24-Math.round(step*.45),hem=104+Math.round(wind*.35)
 poly(shade,[x-14,y+23],[x+14,y+23],[right,hem-3],[x+3,hem+3],[left,hem],[left-3,hem-4],[x-21,88])
 poly(base,[x-10,y+22],[x+10,y+22],[right-4,hem-6],[x+6,hem-2],[x-7,hem-1],[left+7,hem-5])
 poly(lit,[x+4,y+24],[x+10,y+24],[right-6,hem-7],[x+6,hem-4])
 for(const j of [-2,-1,0]){
  line(shade,x+4*j,y+27,x+j*9+sway,hem-4,3)
  line(lit,x+4*j+2,y+30,x+j*9+3+sway,hem-6)
 }
 line(trim,left+2,hem-3,x+3,hem,2);line(trim,x+3,hem,right-2,hem-5,2)
 // The far cuff and the hand holding the fan.
 const hx=x+25+Math.round(7*reach),hy=y+22-Math.round(7*reach+15*(m.cheer||0)+7*(m.guardUp||0))
 poly(shade,[x+6,y+4],[x+15,y+6],[hx-2,hy-5],[hx,hy+19],[x+14,y+39])
 line(trim,hx-3,hy-4,hx-1,hy+16,3)
 poly(base,[x-14,y+4],[x-5,y-1],[x+8,y],[x+16,y+8],[x+13,y+27],[x-14,y+27])
 if(h.id==='lijingTang'||h.id==='gwonyul'){
  for(const side of [-1,1]){
   line(belt,x+2,y+10,x+side*10+2,y+4,6)
   line(trim,x+2,y+9,x+side*10+2,y+3,2)
  }
  if(h.id==='gwonyul'){
   dot(belt,x,y+13,12,9);dot(trim,x+1,y+14,10,7)
   line(base,x+3,y+19,x+8,y+15,2);line(base,x+6,y+17,x+9,y+19,2)
  }
 }else{
  line(lit,x-7,y+1,x+9,y+20,6)
  line(belt,x+11,y+4,x-4,y+24,7);line(lit,x+12,y+4,x-2,y+24,3)
 }
 line(ink,x-16,y+25,x+14,y+24,9);line(belt,x-15,y+25,x+13,y+24,6)
 line(trim,x-15,y+23,x+13,y+22)
 line(belt,x+7,y+25,x+5+sway,hem-10,5)
 line(trim,x+7,y+26,x+5+sway,hem-11)
 oval(ink,x+7,y+25,4);oval(gold,x+7,y+25,3);dot(belt,x+6,y+24,3)
 // Broad sleeve folds over the near arm.
 const elbow=x-21+Math.round(sway*.6),cuff=x-1+Math.round(6*(m.guardUp||0))
 poly(shade,[x-10,y+3],[elbow,y+9],[elbow-4,y+30],[elbow-1,y+43],[cuff,y+39],[cuff+1,y+18])
 poly(base,[x-10,y+3],[elbow+2,y+10],[elbow-1,y+26],[elbow+4,y+35],[cuff-3,y+32],[cuff-2,y+16])
 line(lit,x-11,y+6,elbow+4,y+13,4)
 line(lit,elbow+3,y+25,cuff-4,y+18,4)
 line(shade,elbow+3,y+29,cuff-5,y+23,2)
 line(belt,cuff-2,y+15,cuff-1,y+38,5)
 line(trim,cuff-1,y+16,cuff,y+37,2)
 // A tied scroll tucked in the near sleeve.
 rod(cuff-1,y+18,cuff+8,y+12,5,'#e5c78b')
 line(belt,cuff+1,y+14,cuff+5,y+18,2)
 face(c,h,x+3,y,m,a,i)
 const lean=3+Math.round(10*reach-5*(m.guardUp||0))
 m.origin?.(c,hx+lean,hy-28)
 rod(hx-3,hy+7,hx+lean,hy-9,3)
 if(h.id==='masayuki'){
  const cx=hx+lean,cy=hy-22
  poly('#fff2d6',[hx,hy-2],[cx-12,cy],[cx-7,cy-6],[cx+6,cy-6],[cx+12,cy])
  for(let j=-2;j<=2;j++)line('#985b36',hx,hy-2,cx+j*5,cy-4+Math.abs(j)*2)
  oval('#bd2931',cx,cy+3,4)
 }else{
  const spread=h.id==='zhugeliang'?3:2
  for(let j=-spread;j<=spread;j++){
   const u=hx+lean+j*5,v=hy-28+Math.abs(j)*3
   const feather=h.id==='zhugeliang'?(j%2?'#cddee1':'#fffde9'):(j%2?trim:lit)
   poly(feather,[hx,hy-2],[u-3,v+7],[u-2,v+2],[u+1,v],[u+3,v+6],[u+2,v+11])
   line('#766450',hx,hy-2,u,v+6)
   dot(shine,u-1,v+3,2)
  }
 }
 oval(ink,hx,hy,5);oval('#da8a50',hx,hy,4);line('#ffcf87',hx-2,hy-2,hx+2,hy-2,2)
 return pic
}
