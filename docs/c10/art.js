import {field} from '../c95/faces.js?c11'
import {pen,ink,shine} from '../c7/pen.js'
import {rankOf,family} from './model.js'

export function promoted(unit,d=2,a=0,i=0){
 const {rank}=rankOf(unit)
 if(!rank)return field(unit,d,a,i)
 let finish
 const picture=field(unit,d,a,i,(c,h,x,y,m)=>{
  c.save()
  const vehicle=['chariot','cannon','elephant'].includes(h.type)
  c.translate(Math.round(x),Math.round(y+(vehicle?5*(m.cheer||0):0)))
  const matrix=c.getTransform()
  const {dot,line,oval,poly,rod}=pen(c)
  const elite=rank===2,k=h.color,kind=family(h)
  const trim=elite?'#ffc35a':'#c4eaff',shadow=elite?'#97502c':'#526584'
  const wind=Math.round((m.wind||0)*.6)
  function stripe(u,v,w,z){
   line(ink,u,v,w,z,5);line(shadow,u,v,w,z,3);line(trim,u,v-1,w,z-1,2)
  }
  function gem(u,v,size=5){
   oval(ink,u,v,size+1);oval(trim,u,v,size);oval(shadow,u,v,size-1)
   dot(shine,u-1,v-2,2,3)
  }
  function cloth(u,v,w,len){
   poly(k,[u,v],[u+w,v],[u+w,v+len-3],[u+w/2,v+len+2],[u,v+len-3])
   stripe(u,v,u,v+len-3);stripe(u+w,v,u+w,v+len-3)
   for(const j of [-1,1]){
    line(trim,u+w/2,v+len,u+w/2+j*w/2,v+len-4,2)
    if(elite){
     line(trim,u+w/2,v+len-5,u+w/2+j*w/2,v+len-10,2)
     line(trim,u+w/2+j*(w/2-2),v+len-4,u+w/2+j*(w/2-2)+wind,v+len+4,3)
    }
   }
   gem(u+w/2,v+6,4)
  }
  function pennant(u,v){
   const edge=u-20+wind
   rod(u,v+29,u,v,2)
   poly(k,[u,v+1],[edge,v+4],[edge+5,v+10],[edge,v+16],[u,v+14])
   line(trim,u-1,v+2,edge+1,v+5,2)
   gem(u-8,v+9,3)
  }
  // The shared collar anchor follows the body and mirrors with the pose.
  if(kind==='strategist'){
   const cuff=-4+Math.round(6*(m.guardUp||0))
   stripe(cuff-6,17,cuff-5,36)
   for(let j=0;j<3;j++)dot(shine,cuff-9,19+j*6,3,3)
   if(elite){
    stripe(cuff-13,14,cuff-13,34)
    const hand=22+Math.round(7*(m.reach||0)),v=22-Math.round(7*(m.reach||0)+15*(m.cheer||0)+7*(m.guardUp||0))
    line(k,hand,v+3,hand+wind+1,v+19,4)
    gem(hand+wind+1,v+18,3)
    line(trim,-25,59,0,62,3);line(trim,0,62,18,57,3)
   }
   gem(4,25)
  }else if(kind==='woven'){
   for(let j=0;j<rank;j++)for(let n=0;n<7;n++){
    const u=-14+3*n+j*6,v=5+n*4
    dot(ink,u-1,v-1,6,6);dot(n%2?'#e06129':'#28aa99',u,v,4,4);dot(shine,u+1,v+1,2,2)
   }
   for(let j=0;j<rank*3;j++)rod(-16,9,-23-j*2+wind,6+j*4,3,j%2?trim:'#219b84')
  }else if(kind==='elephant'){
   finish=()=>cloth(-21,21,38,24)
  }else if(kind==='chariot'){
   finish=()=>{cloth(-14,6,31,13);gem(3,36,6)}
   if(elite)pennant(-20,-26)
  }else if(kind==='cannon'){
   finish=()=>{
    for(const dx of elite?[24,40,58]:[24,58]){
     const u=dx-Math.round((m.reach||0)*5),v=12-Math.round((dx-12)*.2)
     stripe(u,v-7,u+3,v+7)
    }
    gem(19,37,6)
   }
   if(elite)pennant(-10,-29)
  }else{
   if(h.coat>=0){
    stripe(-35,37,-20,46)
    stripe(-29,33,-14,42)
    gem(-29,41,4)
    if(elite)cloth(-36,40,18,13)
   }
   if(kind==='uniform'){
    stripe(-20,5,4,25)
    for(let j=0;j<7;j++)line(trim,-25+j*2,8,-25+j*2,elite?17-j%2*3:11,2)
    stripe(-25,6,-11,6)
    gem(-16,6,4)
   }else{
    for(let j=0;j<rank;j++){
     const u=-22-j*4,v=5+j*9
     poly(shadow,[u-6,v+5],[u+1,v-3],[u+10,v-4],[u+14,v+4],[u+8,v+10],[u-5,v+10])
     line(trim,u-5,v+4,u+3,v-2,3);line(trim,u+3,v-2,u+10,v-2,3)
     line(trim,u-4,v+8,u+11,v+6,2)
    }
    gem(-17,6)
    if(h.coat<0)stripe(-25,12,-40+wind,35)
    if(elite){
     for(let j=0;j<2;j++){
      const u=-42+j*6+wind,v=h.coat>=0?25:42
      poly(k,[-21,8],[u,v],[u+6,v-1],[u+9,v+3],[-15,12])
      line(trim,-21,10,u+2,v-2,2)
     }
    }
   }
  }
  if(kind==='legion'||(kind==='woven' && ['m','t','c'].includes(h.weapon))){
   // Follow the forward displacement of the shield in the guard animation.
   finish=()=>{
    const roman=kind==='legion',round=h.weapon==='m'||h.weapon==='t',guard=m.guardUp||0
    const u=Math.round(roman?-22.5+13*guard:-22+16*guard)
    const v=Math.round(roman?27-9*guard:28-12*guard)
    const edge=roman?trim:elite?'#ffc253':'#6ae6d1'
    if(round){
     for(let j=0;j<24;j++){
      const t=j*Math.PI/12
      dot(j%2?edge:shine,u+16*Math.cos(t)-1,v+18*Math.sin(t)-1,3,3)
     }
    }else{
     for(let j of [-1,1]){
      line(edge,u-13,v+j*19,u+13,v+j*19,3)
      line(edge,u+j*13,v-19,u+j*13,v+19,2)
      if(elite)line(shine,u-11,v+j*15,u+11,v+j*15,2)
     }
    }
    if(elite){
     for(let j of [-1,1]){
      line(edge,u-11,v,u,v+10*j,3)
      line(edge,u+11,v,u,v+10*j,3)
     }
     gem(u,v,5)
    }
   }
  }
  c.restore()
  if(finish){
   const paint=finish
   finish=()=>{c.save();c.setTransform(matrix);paint();c.restore()}
  }
 })
 finish?.()
 return picture
}
