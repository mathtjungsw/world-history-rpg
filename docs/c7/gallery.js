import {directions,actions} from '../c6/motion.js'
import {roster,groups} from './registry.js'
import {sample} from './art.js'
const el=id=>document.getElementById(id),screen=document.querySelector('#stage canvas')
let current=roster[0],group=-1,dir=2,action=0,i=0,timer=null
const frames=new Map()
function render(){
 if(!frames.has(i))frames.set(i,sample(current,dir,action,i))
 const ctx=screen.getContext('2d')
 ctx.clearRect(0,0,128,128)
 ctx.drawImage(frames.get(i),0,0)
}
function stop(){
 clearInterval(timer);timer=null;el('play').textContent='재생'
}
function show(){
 frames.clear()
 i=action===2?4:0
 el('stage').classList.toggle('sea',current.afloat)
 el('name').textContent=current.name
 el('tag').textContent=groups[current.group]+(current.branch?' · 고유 병종':'')
 el('gear').textContent=current.gear
 render()
}
function choose(r){
 current=r;show()
 for(const card of el('cards').children)card.setAttribute('aria-pressed',card.dataset.id===r.id)
 el('stage').scrollIntoView({block:'start'})
}
el('save').onclick=()=>{
 el('save').download=current.name+'-'+directions[dir]+'-'+actions[action]+'.png'
 el('save').href=screen.toDataURL()
}
el('play').onclick=()=>{
 if(timer!==null){stop();return}
 timer=setInterval(()=>{i=(i+1)%8;render()},155)
 el('play').textContent='정지'
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
for(const [id,list] of [['direction',directions],['action',actions]]){
 list.forEach((name,j)=>el(id).add(new Option(name,j)))
 el(id).onchange=()=>{dir=Number(el('direction').value);action=Number(el('action').value);show()}
}
el('direction').value=dir
const cards=roster.map(r=>{
 const b=document.createElement('button')
 b.dataset.id=r.id;b.classList.toggle('sea',r.afloat)
 const title=document.createElement('span'),note=document.createElement('small')
 title.textContent=r.name;note.textContent=r.branch?'고유 병종':groups[r.group]
 b.append(sample(r,2),title,note)
 b.onclick=()=>choose(r)
 return b
})
function filter(){
 const q=el('find').value.trim().replaceAll(' ','')
 const list=roster.filter(r=>(group===-1||group===r.group||group===6&&r.branch)&&(r.name+r.gear).replaceAll(' ','').includes(q))
 el('count').textContent=list.length?list.length+'개 표시':'검색 결과가 없어요.'
 el('cards').replaceChildren(...list.map(r=>cards[roster.indexOf(r)]))
 if(list.length&&!list.includes(current)){current=list[0];show()}
 for(const b of cards)b.setAttribute('aria-pressed',b.dataset.id===current.id)
 Array.from(el('groups').children).forEach((b,j)=>b.setAttribute('aria-pressed',j-1===group))
}
;['전체',...groups,'고유 병종'].forEach((text,j)=>{
 const b=document.createElement('button');b.textContent=text
 b.onclick=()=>{group=j-1;filter()};el('groups').append(b)
})
el('find').oninput=filter
filter();show()
