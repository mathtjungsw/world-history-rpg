import {kits,weapons} from './kits.js'
import {ready,portrait,hero} from './art.js'
import {actions} from '../c6/motion.js'
import {people} from '../c85/people.js'
const el=id=>document.getElementById(id)
const list=[...kits.values()].sort((a,b)=>a.name.localeCompare(b.name,'ko'))
const cache=new Map()
let dir=2,frame=0,timer
await ready
el('guest').add(new Option('본인 열전',''))
for(const h of list){
 el('pick').add(new Option(h.name,h.id))
 el('guest').add(new Option(h.name+' 열전',h.id))
}
actions.forEach(x=>el('action').add(new Option(x)))
function draw(){
 const unit={officer:el('pick').value,campaign:el('guest').value||el('pick').value}
 if(!cache.has(frame))cache.set(frame,hero(unit,dir,el('action').selectedIndex,frame))
 const c=el('live').getContext('2d')
 c.clearRect(0,0,128,128);c.drawImage(cache.get(frame),0,0)
}
function refresh(){
 frame=0;cache.clear()
 const h=kits.get(el('pick').value),guest=kits.get(el('guest').value)
 el('heroName').textContent=h.name+' · '+people[h.index][3]
 el('route').textContent=(!guest||guest===h?'본인 열전':guest.name+' 열전의 객장')+' · '+h.name
 el('gear').textContent=[h.unit,weapons[h.weapon],h.mount].join('　/　')
 el('bio').textContent=h.bio
 el('parts').textContent='전용 초상화 '+h.name+' · 공통 몸체 '+h.unit+' · '+h.mount+' · '+weapons[h.weapon]
 const c=el('portrait').getContext('2d')
 c.clearRect(0,0,96,96);portrait(c,h,0,0)
 document.querySelectorAll('#cards button').forEach(b=>b.setAttribute('aria-pressed',b.value===h.id))
 draw()
}
function select(){
 el('guest').value=''
 history.replaceState(null,'','#'+el('pick').value)
 refresh()
}
el('pick').onchange=select
el('guest').onchange=el('action').onchange=refresh
el('flip').onclick=()=>{dir=8-dir;el('flip').textContent=dir===2?'왼쪽 보기':'오른쪽 보기';refresh()}
el('play').onclick=()=>{
 if(timer){clearInterval(timer);timer=null}
 else timer=setInterval(()=>{if(!document.hidden){frame=(frame+1)%8;draw()}},145)
 el('play').textContent=timer?'일시 정지':'동작 재생'
}
function filter(){
 const q=el('search').value.replaceAll(' ','')
 let count=0
 for(const b of el('cards').children){
  b.style.display=b.textContent.replaceAll(' ','').includes(q)?'':'none'
  if(!b.style.display)count++
 }
 el('count').textContent=count?'전체 '+list.length+'명 중 '+count+'명 표시':'일치하는 장수가 없습니다.'
}
el('search').oninput=filter
el('pick').value=kits.has(location.hash.slice(1))?location.hash.slice(1):'guanyu'
refresh()
const lazy=new IntersectionObserver(entries=>{
 for(const {isIntersecting,target} of entries)if(isIntersecting){
  target.firstChild.replaceWith(hero({officer:target.value}))
  lazy.unobserve(target)
 }
},{rootMargin:'350px'})
for(const h of list){
 const b=document.createElement('button')
 b.value=h.id;b.setAttribute('aria-pressed',b.value===el('pick').value)
 const c=document.createElement('canvas');c.width=c.height=128
 b.append(c,h.name)
 const sub=document.createElement('small')
 sub.textContent=h.unit+' · '+weapons[h.weapon]
 b.append(sub)
 b.onclick=()=>{el('pick').value=h.id;select();el('current').scrollIntoView()}
 el('cards').append(b);lazy.observe(b)
}
filter()
