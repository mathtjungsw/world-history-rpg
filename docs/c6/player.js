import {actions,weapons,names,directions,pose,sequence,strike} from './motion.js'
const el=id=>document.getElementById(id),ctx=el('field').getContext('2d')
const image=new Image()
image.src='../c1/field.webp'
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const cache=new Map()
let type=0,dir=2,choice=-1,frames=[],index=0,clock=null,playing=false,stripKey=''
const clamp=x=>Math.max(0,Math.min(1,x))
function art(t,d,a,i){
 const key=[t,d,a,i].join('/')
 if(!cache.has(key)){
  if(cache.size>=128)cache.delete(cache.keys().next().value)
  cache.set(key,oriented(t,d,a===2,pose(a,i,t)))
 }
 return cache.get(key)
}
function effect(x,y,f){
 ctx.fillStyle='#fff2a8'
 for(let i=0;i<9;i++){
  const r=11+f*25,theta=i*Math.PI*2/9
  ctx.fillRect(Math.round(x+r*Math.cos(theta)),Math.round(y+r*Math.sin(theta)),4,4)
 }
}
function draw(){
 const f=frames[index],duel=choice<0,combat=f.action===2
 const actor=f.other?2:type,enemy=f.other?type:2,heading=f.other?(dir+4)%8:dir
 const axis=heading*Math.PI/4,dx=Math.sin(axis),dy=-Math.cos(axis)
 const {impact,ms}=strike(actor)
 const t=f.t
 const elapsed=combat?f.at-frames.find(g=>g.action===2&&g.other===f.other&&g.final===f.final).at-ms*impact:0
 const response=clamp(elapsed/(f.final?520:400))
 const approach=f.action===1?f.i/7:1
 const offset=duel||combat?70:0
 const size=offset?112:142
 const first=offset+(duel&&f.action<=1?25*(1-approach):0)
 const lunge=combat&&actor!==3&&!f.hold?63*Math.sin(Math.PI*clamp(t/(impact*2))):0
 const slide=f.action===1&&!duel?104*(approach-.5):f.action===5?-44*t:f.action===4?-14*Math.sin(Math.PI*t):0
 const short=el('short').checked
 const x=192+dx*(-first+lunge+slide),y=166+dy*(-first+lunge+slide)
 const tx=192+dx*offset,ty=166+dy*offset
 ctx.imageSmoothingEnabled=true
 ctx.drawImage(image,140,0,340,288,0,0,384,324)
 ctx.fillStyle='#0d212334';ctx.fillRect(0,0,384,324)
 ctx.imageSmoothingEnabled=false
 function unit(u,v,t,d,a,i,red,alpha=1){
  ctx.globalAlpha=alpha
  ctx.fillStyle='#111b23cb';ctx.fillRect(u-29,v+size*.41,58,6)
  ctx.fillStyle=red?'#ff8669':'#61defb';ctx.fillRect(u-28,v+size*.41+1,56,3)
  ctx.drawImage(art(t,d,a,i),Math.round(u-size/2),Math.round(v-size/2),size,size)
  ctx.globalAlpha=1
 }
 const a=f.hold?0:f.action,i=f.hold?0:f.i
 const main=()=>unit(x,y,actor,heading,a,i,f.other,f.action===5?1-t*t:1)
 function opponent(){
  if(!offset||duel&&f.action===6)return
  const act=!combat?0:f.contact?(f.final?5:4):3
  const j=!combat?0:f.contact?Math.round(response*7):Math.min(4,f.i)
  const move=f.contact?(f.final?response*27:Math.sin(response*Math.PI)*14):0
  unit(tx+dx*move,ty+dy*move,enemy,(heading+4)%8,act,j,!f.other,f.final&&f.contact?1-response**2:1)
 }
 if(y<ty){main();opponent()}else{opponent();main()}
 if(combat&&actor===3&&t>=.2&&t<impact){
  const q=(t-.2)/(impact-.2)
  ctx.save();ctx.translate(x+dx*(42+q*84),y+dy*(42+q*84)-14*Math.sin(q*Math.PI))
  ctx.rotate(axis-Math.PI/2);ctx.fillStyle='#261622';ctx.fillRect(-17,-2,32,5)
  ctx.fillStyle='#ffd783';ctx.fillRect(-16,0,30,2);ctx.fillStyle='white';ctx.fillRect(12,-2,5,5);ctx.restore()
 }
 if(combat&&f.contact&&response<.55&&!short)effect(tx-dx*22,ty-dy*22,response)
 if(f.action===4&&t<.4&&!short)effect(x+dx*24,y+dy*24,t)
 const title=a===2?weapons[actor]:a===1?(actor===1?'질주':'걷기'):actions[a]
 el('label').textContent=f.hold?(f.final?'퇴각':'자세 회복'):(f.other?'반격 · ':'')+title+(f.hit?' · 명중':'')
 el('status').textContent=names[actor]+' · '+directions[heading]+'쪽'
 el('count').textContent=(index+1)+' / '+frames.length
 el('slider').value=index
 const detail=el('detail').getContext('2d')
 detail.clearRect(0,0,128,128);detail.drawImage(art(actor,heading,a,i),0,0)
 el('caption').textContent=names[actor]+' · '+title+'　'+(i+1)+' / 8'
 const key=[actor,heading,a].join()
 if(stripKey!==key){
  stripKey=key
  el('strip').replaceChildren(...Array.from({length:8},(_,j)=>{
   const b=document.createElement('button')
   b.setAttribute('aria-label',title+' '+(j+1)+'장')
   b.append(art(actor,heading,a,j))
   b.onclick=()=>{stop();type=actor;dir=heading;choice=a;el('short').checked=false;reset(j)}
   return b
  }))
 }
 Array.from(el('strip').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
}
function stop(){
 playing=false;clearTimeout(clock);el('play').textContent='재생'
}
function schedule(){
 clearTimeout(clock)
 clock=setTimeout(()=>{
  if(++index===frames.length){
   if(!el('loop').checked){index--;stop();return}
   index=0
  }
  draw();schedule()
 },frames[index].ms/Number(el('speed').value))
}
function start(){
 if(index===frames.length-1)index=0
 playing=true;el('play').textContent='정지';draw();schedule()
}
function reset(at=0){
 frames=sequence(type,choice,el('short').checked);index=at
 el('slider').max=frames.length-1
 el('dir').value=dir;el('action').value=choice
 Array.from(el('type').children).forEach((b,j)=>b.setAttribute('aria-pressed',type===j))
 draw()
 if(playing)schedule()
}
names.forEach((name,j)=>{
 const b=document.createElement('button');b.textContent=name
 b.onclick=()=>{type=j;reset()};el('type').append(b)
})
directions.forEach((d,i)=>el('dir').add(new Option(d+'쪽',i)))
;['전체 공방',...actions].forEach((a,i)=>el('action').add(new Option(a,i-1)))
el('play').onclick=()=>playing?stop():start()
el('slider').oninput=e=>{stop();index=Number(e.target.value);draw()}
function step(n){stop();index=(index+frames.length+n)%frames.length;draw()}
el('prev').onclick=()=>step(-1)
el('next').onclick=()=>step(1)
el('action').onchange=e=>{choice=Number(e.target.value);reset()}
el('dir').onchange=e=>{dir=Number(e.target.value);reset()}
el('speed').onchange=()=>{if(playing)schedule()}
el('short').onchange=()=>reset()
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
reduce.addEventListener('change',()=>{if(reduce.matches){stop();el('short').checked=true;reset()}})
el('short').checked=reduce.matches
reset()
image.decode().then(draw)
if(!reduce.matches&&!document.hidden)start()
