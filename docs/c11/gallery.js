import {stage} from './stage.js'
import {kits} from '../c9/kits.js'
import {skills,unlock} from './skills.js'
import {phases,styles} from './cues.js'

const el=id=>document.getElementById(id)
const ids=[...kits.keys()].sort((a,b)=>kits.get(a).name.localeCompare(kits.get(b).name,'ko'))
for(const id of ids)el('pick').add(new Option(kits.get(id).name+' · '+skills[id].name,id))
let id=ids.includes(location.hash.slice(1))?location.hash.slice(1):'guanyu',dir=2,paint,t=0,raf,auto=false,at=0
function show(value){
 t=Math.min(1,Math.max(0,value))
 const skill=skills[id],e=paint(t,el('mark').checked)
 el('scrub').value=Math.round(t*1000)
 el('status').textContent=styles[skill.effect][0]+' · '+Math.round(t*skill.ms)+' / '+skill.ms+' ms'
 for(const [j,b] of [...el('steps').children].entries())b.setAttribute('aria-pressed',j===e.phase)
 el('result').textContent=e.hit?(skill.hits[0][2]===null?skill.hits.length+'부대 이동 봉쇄':'피해 '+skill.hits.map(v=>v[2]).join(' · ')):'판정 시점 '+Math.round(skill.ms*skill.impact)+' ms'
}
function stop(){
 cancelAnimationFrame(raf);raf=0;el('play').textContent='기술 재생'
}
function tick(now){
 if(at===0)at=now
 const prev=at
 at=now
 if(prev<=now){
  if(t===1)t=0
  show(t+(now-prev)*Number(el('speed').value)/skills[id].ms)
  if(t===1){
   if(!auto)return stop()
   at=now+900
  }
 }else at=prev
 raf=requestAnimationFrame(tick)
}
function start(){
 if(raf)return
 if(t===1)t=0
 at=0;el('play').textContent='일시 정지';raf=requestAnimationFrame(tick)
}
function repeat(value){
 auto=value;el('auto').setAttribute('aria-pressed',auto)
 if(auto)start()
}
function select(key){
 stop();id=key
 el('pick').value=id
 const skill=skills[id]
 el('title').textContent=kits.get(id).name+' · '+skill.name
 el('quote').textContent='“'+skill.line+'”'
 el('rule').textContent=skill.rule
 el('info').textContent='레벨 '+unlock+' 습득 · 레벨 50 시연 · '+(skill.ship?'해전 / 세키부네 상대':'평지 / 보병 상대')
 paint=stage(el('scene'),id,dir)
 show(0)
 if(auto)start()
}
function jump(key){history.replaceState(null,'','#'+key);select(key)}
for(const key of ['guanyu','zhugeliang','yisunsin','jeanne','caesar','napoleon']){
 const b=document.createElement('button')
 b.textContent=skills[key].name;b.onclick=()=>jump(key)
 el('presets').append(b)
}
phases.forEach((label,j)=>{
 const b=document.createElement('button')
 b.textContent=label;b.onclick=()=>{
  stop();repeat(false)
  const s=skills[id]
  show([.08,styles[s.effect][1]+.05,s.impact,.94][j])
 }
 el('steps').append(b)
})
el('pick').onchange=()=>jump(el('pick').value)
el('play').onclick=()=>{if(raf){stop();repeat(false)}else start()}
el('auto').onclick=()=>repeat(!auto)
el('flip').onclick=()=>{
 dir=8-dir;el('flip').textContent=dir===2?'왼쪽 보기':'오른쪽 보기'
 paint=stage(el('scene'),id,dir);show(t)
}
el('mark').onchange=()=>show(t)
el('scrub').oninput=()=>{stop();repeat(false);show(Number(el('scrub').value)/1000)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();repeat(false)}})
select(id)
