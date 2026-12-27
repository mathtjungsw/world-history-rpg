import {pilots,field} from './faces.js?robe'
import {kits} from '../c9/kits.js'
import {hero,ready} from '../c9/art.js?c95'
import {actions} from '../c6/motion.js'
const el=id=>document.getElementById(id),frames=new Map()
const views=[...document.querySelectorAll('figure')].map(f=>[...f.querySelectorAll('canvas')])
let officer='zhugeliang',d=2,i=0,timer
await ready
function show(){
 if(!frames.has(i))frames.set(i,[hero,field].map(draw=>draw({officer},d,el('action').selectedIndex,i)))
 frames.get(i).forEach((pic,j)=>{
  for(const canvas of views[j]){
   const c=canvas.getContext('2d')
   c.imageSmoothingEnabled=false
   c.clearRect(0,0,canvas.width,canvas.height)
   c.drawImage(pic,0,0,canvas.width,canvas.height)
  }
 })
}
function refresh(){
 i=0;frames.clear()
 el('name').textContent=kits.get(officer).name
 el('detail').textContent=pilots[officer]
 for(const b of el('list').children)b.setAttribute('aria-pressed',b.value===officer)
 show()
}
for(const key of Object.keys(pilots)){
 const b=document.createElement('button'),name=document.createElement('span')
 b.value=key;name.textContent=kits.get(key).name
 b.append(field({officer:key}),name)
 b.onclick=()=>{officer=key;refresh()}
 el('list').append(b)
}
actions.forEach(x=>el('action').add(new Option(x)))
el('action').onchange=refresh
el('flip').onclick=()=>{d=8-d;el('flip').textContent=d===2?'왼쪽 보기':'오른쪽 보기';refresh()}
function stop(){clearInterval(timer);timer=null;el('play').textContent='동작 재생'}
function next(){i=(i+1)%8;show()}
el('play').onclick=()=>{
 if(timer)return stop()
 el('play').textContent='일시 정지'
 timer=setInterval(()=>{if(!document.hidden)next()},155)
}
el('step').onclick=()=>{stop();next()}
refresh()
