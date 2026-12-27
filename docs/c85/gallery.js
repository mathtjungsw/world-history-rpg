import {lookup,rows} from './profiles.js'
import {sources} from './sources.js'
import {people} from './people.js'
import {labels,render} from './art.js'
import {actions} from '../c6/motion.js'
const el=id=>document.getElementById(id)
const selected=['itzcoatl','pachacuti'],cache=new Map()
let target=0,frame=0,timer
el('count').textContent='지도 '+new Set(people.map(p=>p[2])).size+'개 지역 · 열전 '+people.length+'편 · 대표 무장 '+rows.length+'종'
actions.forEach(x=>el('action').add(new Option(x)))
function draw(){
 selected.forEach((id,j)=>{
  const key=j*8+frame
  if(!cache.has(key))cache.set(key,render(lookup.get(id),j?6:2,el('action').selectedIndex,frame))
  const ctx=el('pic'+j).getContext('2d')
  ctx.clearRect(0,0,128,128);ctx.drawImage(cache.get(key),0,0)
 })
}
function refresh(){
 cache.clear();frame=0
 selected.forEach((id,j)=>{
  const p=lookup.get(id)
  el('who'+j).value=id
  el('text'+j).innerHTML='<strong>'+p.name+'</strong><small>'+people.find(x=>x[0]===id)[3]+'</small><strong>'+labels[p.weapon]+' · '+p.confidence+'</strong><p>'+p.note+'</p>'
  p.refs.forEach((key,n)=>{
   const a=document.createElement('a')
   a.href=sources[key];a.target='_blank';a.rel='noopener noreferrer'
   a.textContent='자료 '+(n+1)+' ↗ '+new URL(a.href).hostname.replace(/^www\./,'')
   el('text'+j).append(a)
  })
 })
 document.querySelectorAll('#cards button').forEach((b,j)=>b.setAttribute('aria-pressed',rows[j]===lookup.get(selected[target])))
 draw()
}
selected.forEach((id,j)=>{
 el('pair').insertAdjacentHTML('beforeend','<article><strong style="color:'+(j?'#ffac92">◆ 적군':'#95dfff">● 아군')+'</strong><select id="who'+j+'" aria-label="'+(j?'적군':'아군')+' 열전"></select><canvas id="pic'+j+'" width="128" height="128"></canvas><div id="text'+j+'"></div></article>')
 const s=el('who'+j)
 for(const [value,name] of [...people].sort((a,b)=>a[1].localeCompare(b[1],'ko')))s.add(new Option(name,value))
 s.onchange=()=>{selected[j]=s.value;refresh()}
})
document.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{
 target=i
 document.querySelectorAll('nav button').forEach((t,j)=>t.setAttribute('aria-pressed',j===target))
 refresh()
})
for(const row of rows){
 const b=document.createElement('button')
 b.append(render(row))
 const title=document.createElement('strong'),subtitle=document.createElement('small')
 title.textContent=row.name;subtitle.textContent=labels[row.weapon]+' · '+row.ids.map(id=>people.find(x=>x[0]===id)[1]).join(' / ')
 b.append(title,subtitle)
 b.onclick=()=>{selected[target]=row.ids[0];refresh();el('pair').scrollIntoView()}
 el('cards').append(b)
}
el('action').onchange=refresh
el('play').onclick=()=>{
 if(timer){clearInterval(timer);timer=null}
 else timer=setInterval(()=>{if(!document.hidden){frame=(frame+1)%8;draw()}},145)
 el('play').textContent=timer?'일시 정지':'동작 재생'
}
refresh()
