import {kits} from '../c9/kits.js'
import {actions} from '../c6/motion.js'
import {levels} from './routes.js'
import {rankOf,changes,family,roundTrip} from './model.js'
import {promoted} from './art.js'

const el=id=>document.getElementById(id),cache=new Map()
const ids=[...kits.keys()].sort((a,b)=>kits.get(a).name.localeCompare(kits.get(b).name,'ko'))
for(const id of ids){
 el('pick').add(new Option(kits.get(id).name,id))
 el('guest').add(new Option(kits.get(id).name+' 열전',id))
}
actions.forEach(label=>el('action').add(new Option(label)))
let officer=kits.has(location.hash.slice(1))?location.hash.slice(1):'guanyu'
let frame=0,dir=2,timer
const current=()=>({officer,level:Number(el('level').value)})
const panels=levels.map((level,rank)=>{
 const b=document.createElement('button')
 b.innerHTML='<span>Lv. '+level+'</span><canvas width="128" height="128"></canvas><div class="tile"><canvas width="48" height="48"></canvas></div><strong></strong>'
 b.onclick=()=>set(level)
 el('ranks').append(b)
 return b
})
function set(level){
 el('level').value=level
 const unit=current(),{rank,name}=rankOf(unit)
 panels.forEach((b,i)=>b.setAttribute('aria-pressed',rank===i))
 el('status').textContent=kits.get(officer).name+' · Lv. '+unit.level+' · '+name
 const notes=changes[family(kits.get(officer))]
 el('detail').textContent=(rank?notes[rank-1]:'기본 장비')+' · '+(rank===2?'최종 승급':'다음 승급까지 '+(levels[rank+1]-unit.level)+'레벨')
 el('result').textContent=''
}
function draw(){
 if(!cache.has(frame))cache.set(frame,levels.map(level=>promoted({officer,level},dir,el('action').selectedIndex,frame)))
 cache.get(frame).forEach((pic,j)=>{
  for(const cv of panels[j].querySelectorAll('canvas')){
   const c=cv.getContext('2d')
   c.imageSmoothingEnabled=false;c.clearRect(0,0,cv.width,cv.height);c.drawImage(pic,0,0,cv.width,cv.height)
  }
 })
}
function refresh(){
 cache.clear();frame=0
 el('pick').value=officer
 for(const opt of el('guest').options)opt.disabled=opt.value===officer
 if(el('guest').value===officer)el('guest').value=officer==='caocao'?'liubei':'caocao'
 panels.forEach((b,i)=>b.querySelector('strong').textContent=rankOf({officer,level:levels[i]}).name)
 set(current().level);draw()
}
function choose(id){
 officer=id;history.replaceState(null,'','#'+id);refresh()
}
for(const id of ['guanyu','zhugeliang','caesar','napoleon','itzcoatl','chandragupta','thutmose','washington']){
 const b=document.createElement('button')
 b.textContent=kits.get(id).name;b.onclick=()=>choose(id)
 el('samples').append(b)
}
el('pick').onchange=()=>choose(el('pick').value)
el('action').onchange=refresh
el('level').oninput=()=>set(current().level)
el('down').onclick=()=>set(current().level-1)
el('up').onclick=()=>set(current().level+1)
el('flip').onclick=()=>{dir=8-dir;el('flip').textContent=dir===2?'왼쪽 보기':'오른쪽 보기';refresh()}
el('play').onclick=()=>{
 if(timer){clearInterval(timer);timer=null}
 else timer=setInterval(()=>{if(!document.hidden){frame=(frame+1)%8;draw()}},160)
 el('play').textContent=timer?'일시 정지':'동작 재생'
}
el('guest').onchange=()=>{el('result').textContent=''}
el('restore').onclick=()=>{
 const guest=el('guest').value,unit=current()
 const other={...roundTrip(unit),campaign:guest,guest:true}
 const image=u=>promoted(u,dir,el('action').selectedIndex,frame).toDataURL()
 const same=other.level===unit.level&&image(other)===image(unit)
 el('result').textContent=kits.get(guest).name+' 열전 · Lv. '+other.level+' '+rankOf(other).name+' · '+(same?'복원 후 외형 일치':'복원 결과 확인 필요')
}
refresh()
