import {skills} from './skills.js'
import {kits} from '../c9/kits.js'
import {promoted} from '../c10/art.js?c11'
import {sample} from '../c7/art.js'
import {vehicle} from '../c7/vehicles.js?c11'
import {roster} from '../c7/registry.js'
import {drawEffect} from '../../src/render/effects.js'
import {cue,keyAt,stance,travel} from './cues.js'

export function actor(id,key,d){
 const skill=skills[id],h=kits.get(id)
 const {motion,action,frame}=stance(h,skill,key)
 let origin
 motion.origin=(ctx,x,y)=>{
  const p=ctx.getTransform().transformPoint({x,y})
  origin=[Math.round(p.x),Math.round(p.y)]
 }
 const pic=skill.ship?vehicle(roster.find(r=>r.type===skill.ship),d,action,frame,motion):
  promoted({officer:id,level:50,motion},d,action,frame)
 return {pic,origin}
}
function terrain(sea){
 const canvas=document.createElement('canvas');canvas.width=520;canvas.height=304
 const c=canvas.getContext('2d')
 const bg=c.createLinearGradient(0,0,0,304)
 bg.addColorStop(0,sea?'#163a57':'#3d533d');bg.addColorStop(.55,sea?'#28697c':'#859449');bg.addColorStop(1,sea?'#163955':'#455332')
 c.fillStyle=bg;c.fillRect(0,0,520,304)
 let seed=17
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let j=0;j<2900;j++){
  const x=Math.floor(random()*260)*2,y=Math.floor(random()*152)*2
  c.fillStyle=random()>.5?'#fffac51c':'#081b261c'
  c.fillRect(x,y,sea?4+Math.round(random()*14):2+Math.round(random()*4),2)
  if(!sea&&j%7===0){c.fillRect(x+2,y-3,2,4);c.fillRect(x+5,y-2,2,3)}
 }
 return canvas
}
const scenes=[terrain(false),terrain(true)]
export function stage(canvas,id,d,classic=true){
 const c=canvas.getContext('2d'),skill=skills[id],sea=!!skill.ship
 const cache=new Map(),enemy=roster.find(r=>r.id===(sea?'sea-seki':'infantry'))
 const get=k=>{
  if(!cache.has(k))cache.set(k,actor(id,k,d))
  return cache.get(k)
 }
 const right=d===2,sign=right?1:-1,flip=x=>right?x:520-x
 const targets=skill.hits.map(([dx,dy,damage])=>({x:flip(354+dx*90),y:152+dy*91,damage}))
 const foes=[0,2,5].map(k=>sample(enemy,right?6:2,k?4:0,k))
 const point=(x,y)=>({x:x/68-.5,y:y/68-.5})
 return (t,mark=false)=>{
  const event=cue(skill,t),k=keyAt(skill,t),{pic,origin}=get(k)
  const x=flip(98+travel(skill,t)),age=(t-skill.impact)*skill.ms
  c.imageSmoothingEnabled=false
  c.drawImage(scenes[+sea],0,0)
  const hitFrame=event.hit&&age<175&&!targets.some(v=>v.damage===null)?age<90?1:2:0
  targets.forEach(({x:u,y:v},j)=>{
   c.fillStyle=j?'#2c181662':'#40161588'
   c.beginPath();c.ellipse(u,v+29,33,8,0,0,Math.PI*2);c.fill()
   c.drawImage(foes[hitFrame],u-37+(hitFrame===1?sign*5:0),v-40,76,76)
  })
  c.drawImage(pic,x-76,76,152,152)
  const pin=(anchor,cx)=>[cx+(anchor[0]-64)*152/128,152+(anchor[1]-64)*152/128]
  const [u,v]=pin(origin,x)
  if(event.fx>0&&event.fx<1){
   const start=['dragon','rush'].includes(skill.effect)?[u,v]:pin(get(3).origin,flip(98+travel(skill,event.release)))
   const last=['dragon','rush'].includes(skill.effect)?targets.at(-1):targets[0]
   if(['formation','pincer'].includes(skill.effect)&&event.phase===1){
    const f=(t-event.release)/(skill.impact-event.release)
    for(let j=0;j<9;j++){
     const progress=Math.max(0,f-j*.035)
     c.fillStyle=skill.effect==='formation'?'#c1f5ff':'#ffe6ab'
     c.fillRect(Math.round(u+(last.x-u)*progress),Math.round(v+(last.y-v)*progress-22*Math.sin(progress*Math.PI)),j<3?5:2,3)
    }
   }
   drawEffect(c,{kind:skill.effect,from:point(...start),to:point(last.x,last.y),t:event.fx,clock:t,classic,crest:kits.get(id),water:sea},{tile:68,originX:0,originY:0})
   if(event.phase===1){
    c.strokeStyle='#fff4ad';c.lineWidth=2;c.beginPath();c.arc(u,v,4+event.fx*6,0,Math.PI*2);c.stroke()
   }
  }
  if(mark){
   c.strokeStyle='#ffe567';c.lineWidth=2;c.beginPath();c.moveTo(u-9,v);c.lineTo(u+9,v);c.moveTo(u,v-9);c.lineTo(u,v+9);c.stroke()
  }
  if(event.hit){
   c.font='bold 19px system-ui';c.textAlign='center'
   for(const target of targets){
    const text=target.damage===null?'봉쇄':'−'+target.damage
    const ty=target.y-27-Math.min(12,age*.06)
    c.lineWidth=5;c.strokeStyle='#19212b';c.strokeText(text,target.x,ty)
    c.fillStyle=target.damage===null?'#93fff0':'#ffe2ac';c.fillText(text,target.x,ty)
   }
  }
  return event
 }
}
