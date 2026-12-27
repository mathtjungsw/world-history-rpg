import {stage} from '../c11/stage.js?fx12'
import {skills} from '../c11/skills.js'
import {kits} from '../c9/kits.js'
import {drawUnit} from '../c7/art.js'
import {drawEffect,EFFECTS} from '../../src/render/effects.js'

const select=document.querySelector('select'),range=document.querySelector('input')
const [play,hit,speed]=document.querySelectorAll('button')
const list={slash:'검격 · 방패 불꽃',thrust:'창 찌르기',arrows:'화살',ram:'돌격 먼지',fire:'화공과 연기',cannon:'함포와 물보라',fall:'퇴각을 결정한 일격'}
for(const [id,name] of Object.entries(list))select.add(new Option(name,id))
for(const [id,h] of kits)select.add(new Option(h.name+' · '+skills[id].name,id))
function basic(canvas,kind,classic){
  const c=canvas.getContext('2d'),water=kind==='cannon',cache=new Map()
  const type=water?'panok':({arrows:'archer',ram:'cavalry',thrust:'spear'})[kind]||'infantry'
  const target=drawUnit({type:water?'seki':'shield',afloat:water},6)
  const config=EFFECTS[kind]
  const start=config.melee?210:108,end=340
  const point=x=>({x:x/112-.5,y:152/112-.5})
  return t=>{
    c.fillStyle=water?'#235577':'#536439';c.fillRect(0,0,520,304)
    for(let i=0;i<420;i++){
      c.fillStyle=i%2?'#00000016':'#fffac615'
      c.fillRect(i*367%520,i*i*37%307,water?14:5,2)
    }
    const f=kind==='fall'?0:t<config.impact?Math.floor(4*t/config.impact):Math.min(7,4+Math.floor(4*(t-config.impact)/(1-config.impact)))
    if(!cache.has(f))cache.set(f,drawUnit({type,afloat:water},2,2,f))
    c.drawImage(cache.get(f),start-72,80,144,144)
    c.globalAlpha=kind==='fall'?1-t:1
    c.drawImage(target,end-72,80,144,144);c.globalAlpha=1
    drawEffect(c,{kind,t,classic,water,shield:kind==='slash',from:point(start),to:point(end)},{tile:112,originX:0,originY:0})
  }
}
let renderers,config,raf,time,last,rate=.5
function draw(t){
  time=t;range.value=t*1000
  for(const paint of renderers)paint(t)
}
function stop(){cancelAnimationFrame(raf);raf=0;play.textContent='재생'}
function tick(now){
  time+=(now-last)*rate/config.ms;last=now
  draw(Math.min(1,time))
  if(time===1){stop();return}
  raf=requestAnimationFrame(tick)
}
function load(){
  stop()
  const id=select.value,skill=skills[id]
  config=skill||EFFECTS[id]
  renderers=Array.from(document.querySelectorAll('canvas'),(canvas,i)=>
    skill?stage(canvas,id,2,i===0):basic(canvas,id,i===0))
  draw(id==='fall'?.12:config.impact)
}
select.value=Array.from(select.options).some(o=>o.value===location.hash.slice(1))?location.hash.slice(1):'guanyu'
select.onchange=()=>{history.replaceState(null,'','#'+select.value);load()}
range.oninput=()=>{stop();draw(range.valueAsNumber/1000)}
play.onclick=()=>{
  if(raf){stop();return}
  if(time>=.99||time===config.impact||select.value==='fall'&&time===.12)draw(0)
  play.textContent='멈춤';last=performance.now();raf=requestAnimationFrame(tick)
}
hit.onclick=()=>{stop();draw(select.value==='fall'?.12:config.impact)}
speed.onclick=()=>{rate=rate===1?.5:1;speed.textContent=rate+'배속'}
load()
