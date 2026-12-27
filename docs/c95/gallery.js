import {pilots,field} from './faces.js?all'
import {kits} from '../c9/kits.js'
import {hero,ready} from '../c9/art.js?c95'
import {actions} from '../c6/motion.js'
const el=id=>document.getElementById(id),frames=new Map()
const views=[...document.querySelectorAll('figure')].map(f=>[...f.querySelectorAll('canvas')])
import {designs} from './designs.js'
const keys=Object.keys(pilots).sort((a,b)=>kits.get(a).name.localeCompare(kits.get(b).name,'ko'))
const initial=location.hash.slice(1)
let officer=keys.includes(initial)?initial:'caesar',d=2,i=0,timer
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
 el('pick').value=officer
 el('name').textContent=kits.get(officer).name
 el('detail').textContent=pilots[officer]
 for(const b of el('list').children)b.setAttribute('aria-pressed',b.value===officer)
 show()
}
const lazy=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  target.firstChild.replaceWith(field({officer:target.value}))
  lazy.unobserve(target)
 }
},{rootMargin:'250px'})
function choose(key){
 officer=key
 history.replaceState(null,'','#'+key)
 refresh()
}
el('pick').onchange=()=>choose(el('pick').value)
function filter(){
 const q=el('query').value.replaceAll(' ','')
 const group=el('scope').selectedIndex
 let count=0
 for(const b of el('list').children){
  const k=kits.get(b.value)
  b.hidden=!(k.name+k.unit).replaceAll(' ','').includes(q)||(group!==0&&group!==(designs[b.value]?1:2))
  if(!b.hidden)count++
 }
 el('count').textContent=count?count+'명 · 그림을 누르면 위에서 동작을 비교할 수 있어요.':'검색 결과가 없습니다.'
}
el('query').oninput=el('scope').onchange=filter
el('next').onclick=()=>{
 const found=[...el('list').children].filter(b=>!b.hidden).map(b=>b.value)
 const pool=found.length?found:keys
 choose(pool[(pool.indexOf(officer)+1)%pool.length])
}
for(const key of keys){
 el('pick').add(new Option(kits.get(key).name,key))
 const b=document.createElement('button'),name=document.createElement('span')
 b.value=key;name.textContent=kits.get(key).name
 const blank=document.createElement("canvas");blank.width=blank.height=128
 b.append(blank,name)
 b.onclick=()=>{choose(key);el("pick").scrollIntoView()}
 el('list').append(b);lazy.observe(b)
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
filter()
