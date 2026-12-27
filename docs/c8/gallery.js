import {paint} from './art.js'
import {regions,eras,age} from './styles.js'
import {list} from './list.js'
import {roster} from '../c7/registry.js'
import {directions,actions} from '../c6/motion.js'
const el=id=>document.getElementById(id),keys=Object.keys(regions)
function options(id,labels,n){
 const s=el(id)
 labels.forEach(x=>s.add(new Option(x)))
 s.selectedIndex=n
}
for(let j=0;j<2;j++){
 el('pair').insertAdjacentHTML('beforeend','<article><strong style="color:'+(j?'#ffac92">◆ 적군':'#95dfff">● 아군')+'</strong><select aria-label="지역" id="r'+j+'"></select><canvas width="128" height="128"></canvas><select aria-label="시대" id="e'+j+'"></select></article>')
 options('r'+j,keys.map(k=>regions[k][0]),j+0)
 options('e'+j,eras,1)
}
options('bio',['자유 조합',...list.map(x=>x[0])],0)
options('unit',roster.map(x=>x.name),2)
options('dir',directions,2)
options('action',actions,0)
const idx=id=>el(id).selectedIndex,cache=new Map()
let frame=0,timer
function draw(){
 document.querySelectorAll('article canvas').forEach((c,j)=>{
  const key=j*8+frame
  if(!cache.has(key))cache.set(key,paint(roster[idx('unit')],keys[idx('r'+j)],idx('e'+j),idx('dir'),idx('action'),frame))
  const ctx=c.getContext('2d')
  ctx.clearRect(0,0,128,128);ctx.drawImage(cache.get(key),0,0)
 })
}
function refresh(){
 cache.clear();frame=0;draw()
 el('cards').replaceChildren()
 el('note').textContent=roster[idx('unit')].name+' · '+eras[idx('e0')]+' · 기본 자세 / 장식명은 일반 보병 기준'
 keys.forEach((k,n)=>{
  const b=document.createElement('button')
  b.innerHTML='<strong>'+regions[k][0]+'</strong><small>'+(k==='americas'&&idx('e0')===2?'접은 모자':regions[k][1])+'</small>'
  b.prepend(paint(roster[idx('unit')],k,idx('e0'),idx('dir'),0,0))
  b.setAttribute('aria-pressed',n===idx('r0'))
  b.onclick=()=>{el('r0').selectedIndex=n;el('bio').selectedIndex=0;refresh();el('pair').scrollIntoView({block:'center'})}
  el('cards').append(b)
 })
}
document.onchange=({target:t})=>{
 if(t.id==='bio'&&idx('bio')){
  const [,k,y]=list[idx('bio')-1]
  el('r0').selectedIndex=keys.indexOf(k);el('e0').selectedIndex=age(y)
 }else if(['r0','e0'].includes(t.id))el('bio').selectedIndex=0
 refresh()
}
el('same').onclick=()=>{el('r1').selectedIndex=idx('r0');refresh()}
el('play').onclick=()=>{
 if(timer){clearInterval(timer);timer=null}
 else timer=setInterval(()=>{if(!document.hidden){frame=(frame+1)%8;draw()}},145)
 el('play').textContent=timer?'일시 정지':'동작 재생'
}
refresh()
