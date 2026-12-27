// C4, 128px. Hip, knee/hock and hoof positions for eight phases of a gallop.
// Each tuple is [knee dx, knee y, hoof dx, hoof y]. The far pair trails by one frame.
const fore=[[12,95,23,111],[8,99,13,118],[1,100,0,118],[-3,99,-14,116],
 [2,96,-17,106],[10,94,-6,99],[17,91,6,99],[16,93,20,102]]
const hind=[[-14,97,-23,109],[-12,98,-15,113],[-7,98,1,110],[2,97,17,108],
 [3,99,22,118],[-3,100,10,118],[-9,101,-4,118],[-14,99,-17,117]]
const coats=[
 ['#1a121e','#38202a','#64312b','#994930','#c57443','#f2ac62'],
 ['#141322','#322b40','#575366','#928f9b','#c8c2bc','#fff4da'],
 ['#10111c','#191827','#252637','#3d435a','#60728a','#91a8b7']
]
function warhorse(pose,heavy=true,coat=0,frame=-1,angle=0){
 const side=pose===1||pose===3,rear=pose===2,attack=pose===3
 const run=frame>=0,phase=run?frame%8:0
 const lift=run?[1,-1,-2,-1,0,-1,-2,0][phase]:0
 const p=coats[coat],ink='#100f1b',gold='#f4bc58',white='#fff1bd'
 const iron=['#141522','#232337','#3e4256','#626c84','#9eadbd','#e3efe3']
 let ctx
 function dot(color,x,y,w=1,h=1){
  ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h)
 }
 function line(color,x,y,u,v,width=1){
  const count=Math.ceil(Math.hypot(u-x,v-y))||1
  for(let i=0;i<=count;i++)dot(color,x+(u-x)*i/count-width/2,y+(v-y)*i/count-width/2,width,width)
 }
 function path(color,w,...points){
  for(let i=2;i<points.length;i+=2)line(color,...points.slice(i-2,i+2),w)
 }
 function oval(k,x,y,a,b){
  for(let i=-b;i<=b;i++){
   const u=Math.round(a*Math.sqrt(1-i*i/(b*b)))
   dot(k,x-u,y+i,u*2+1)
  }
 }
 function muscle(x,y,w,h){
  oval(ink,x,y,w,h)
  oval(p[2],x,y-1,w-1,h-2)
  oval(p[3],x-1,y-3,w-3,h-5)
  oval(p[4],x-3,y-6,w-6,Math.max(1,Math.floor(h/4)))
 }
 function boss(x,y){
  oval(ink,x,y,3,3);oval('#ad693d',x,y,2,2);dot(white,x-1,y-1,2);dot(gold,x-1,y)
 }
 function strap(...pts){
  path(ink,4,...pts);path('#90422b',2,...pts)
 }
 function lamellar(x,y,w,rows,slant=0){
  for(let r=0;r<rows;r++){
   for(let i=0;i<w;i++){
    const t=i/w, a=x+i+r*slant,b=y+r*5+Math.round(Math.sin(Math.PI*t)*3)
    const shade=t<.18?2:t<.5?3:t<.83?2:1
    dot(ink,a,b,1,7)
    if((i+r*3)%6&&i&&i<w-1){
     dot(iron[shade],a,b+1,1,4)
     dot(iron[shade+1],a,b+1)
     if((i+r*3)%6===2)dot(iron[5],a,b+2)
    }
    if(r===rows-1)dot(t<.55?gold:'#b16c31',a,b+5)
   }
  }
 }
 function leg(base,front,far){
  const standing=front?(attack&&!far?[14,92,4,101]:[far?-4:2,99,far?-8:4,118]):[-6,99,far?3:-7,118]
  const stride=run?Math.sin(phase*Math.PI/4+(front?0:Math.PI)+(far?1.3:0)):0
  const straight=[front?1:-1,99-Math.round(4*stride),front?2:-2,(far?113:118)-Math.round(Math.max(0,stride)*11)]
  const [kx,ky,hx,hy]=!side?straight:run?(front?fore:hind)[(phase+(far?7:0))%8]:standing
  const knee=base+kx,foot=base+hx,ankle=foot+(knee-foot)*.17
  const end=hy+lift,m=far?1:2
  line(ink,base,83,knee,ky,11)
  line(p[m],base,83,knee,ky,8)
  line(p[m+1],base-2,84,knee-2,ky-1,3)
  path(ink,7,knee,ky,ankle,end-7,foot,end-3)
  path(p[m],5,knee,ky,ankle,end-7,foot,end-3)
  line(p[m+1],knee-1,ky,ankle-1,end-7,2)
  oval(p[m],knee,ky,4,4)
  line(far?iron[2]:iron[4],ankle-2,end-7,ankle+2,end-7,2)
  dot(ink,foot-4,end-4,10,6);dot(iron[1],foot-3,end-3,7,3)
  dot(iron[3],foot-2,end-3,4)
 }
 function tail(x,y){
  const swing=run?Math.round(5*Math.sin(phase*Math.PI/4)):0
  for(let i=0;i<7;i++){
   const u=rear?x-3+i:x-13+i
   const v=rear?x-6+i*2:x-21+i
   path(i%2?iron[1]:ink,4,x,y,u,y+6,v,y+21+swing,v+(rear?6:-2),y+28+swing-i)
   if(i===2||i===5)path(iron[2],1,x,y,u,y+6,v,y+20+swing)
  }
 }
 function profile(){
  leg(38,false,true);leg(78,true,true)
  tail(27,69)
  muscle(57,79,39,17)
  leg(29,false,false);leg(88,true,false)
  muscle(33,77,16,17);muscle(84,77,15,18)
  // Neck, mane and cheek.
  path(ink,21,82,75,90,57,99,49)
  path(p[2],18,82,75,90,57,99,49)
  line(p[3],86,69,98,49,10)
  line(p[4],89,64,97,53,4)
  for(let i=0;i<9;i++){
   const a=95-i*2,b=40+i*3
   path(ink,4,a+4,b+1,a-3,b-1,a-7,b+3)
   line(iron[2],a-4,b,a+2,b)
  }
  if(heavy){
   lamellar(19,70,29,3,1);lamellar(74,73,23,3,-1)
   for(let i=0;i<4;i++)lamellar(79+i*3,64-i*5,18,1)
  }else{
   path(p[5],2,21,76,24,70,31,68)
   path(p[1],2,36,80,32,85,26,87)
   path(p[4],2,94,72,92,79,88,84)
  }
  // Padded cloth over the barrel, girth and the raised rear saddle bow.
  strap(26,67,37,82,55,87);strap(75,70,91,84,97,80)
  boss(32,76);boss(88,82)
  for(let i=0;i<38;i++){
   const h=19+Math.round(4*Math.sin(i*Math.PI/37))
   dot(ink,38+i,64,1,h+2);dot(i<10?'#781c29':'#a22d26',38+i,65,1,h)
   dot(gold,38+i,63+h)
   if(i%5===0)dot('#f48440',38+i,61+h)
  }
  strap(44,62,48,67,70,67,74,63)
  const drop=attack?5:0
  ctx.save();ctx.translate(0,drop)
  for(const i of [0,7]){
   line(ink,98+i,47,94+i,35+i/2,5)
   line(p[4],98+i,45,95+i,38+i/2,2)
  }
  muscle(103,52,12,11)
  line(ink,106,52,117,65,14);line(p[3],106,52,117,65,11)
  oval(ink,117,66,8,6);oval(p[2],117,65,7,5)
  dot(ink,120,63,3,2);line(ink,114,68,122,68)
  if(heavy){
   path(ink,7,100,43,110,48,119,60)
   path(iron[3],5,100,43,110,48,119,60)
   path(iron[5],1,100,41,111,47,120,59)
   lamellar(94,48,10,2,1)
  }
  strap(100,44,98,56,112,66);strap(111,65,119,59)
  boss(99,56);boss(112,66)
  dot(ink,105,51,6,3);dot(white,108,51,2)
  ctx.restore()
 }
 // Three-quarter view. Stagger the far hooves and layer neck and rump by depth.
 function diagonal(){
  const north=angle<0
  function shank(x,y,end,dy){
   if(run){
    const f=(phase+(x<60?4:0)+(y===75?1:0))*Math.PI/4
    end+=Math.round(9*Math.sin(f))
    dy-=Math.round(10*Math.max(0,Math.cos(f)))
   }
   const joint=x+(end-x)*.4-3
   path(ink,10,x,y,joint,dy-16,end,dy-4)
   path(p[2],7,x,y,joint,dy-16,end,dy-4)
   line(p[4],x-2,y,joint-2,dy-16,2)
   dot(ink,end-4,dy-5,10,6);dot(iron[3],end-3,dy-4,6)
  }
  shank(55,75,51,north?111:100)
  shank(82,75,90,north?101:113)
  shank(35,78,29,north?119:108)
  shank(70,78,73,north?107:120)
  if(!north)tail(36,67)
  if(north)neck()
  muscle(58,79,35,18)
  muscle(43,north?82:74,18,16)
  lamellar(29,north?75:66,30,3,1)
  strap(33,north?82:72,51,91,76,83)
  for(let i=0;i<29;i++){
   const b=65+Math.round(i*angle*.24)
   dot(ink,46+i,b,1,23);dot('#8c1f22',46+i,b+2,1,18);dot(gold,46+i,b+19)
  }
  if(north)tail(39,83)
 }
 function neck(){
  const north=angle<0
  const a=north?88:91,b=north?41:62
  path(ink,23,73,78,a-7,b)
  path(p[3],19,73,78,a-7,b)
  for(let i=0;i<5;i++)line(ink,a-9-i*2,b+3+i*4,a-18-i*2,b+8+i*4,4)
  lamellar(a-19,b+3,18,3,-2)
  for(let i of [-8,5]){
   line(ink,a+i,b-3,a+i-3,b-16,6)
   line(p[4],a+i,b-4,a+i-3,b-13,2)
  }
  muscle(a,b,13,13)
  const s=1
  line(ink,a+3,b,a+14,b+s*14,15)
  line(p[3],a+3,b,a+14,b+s*14,12)
  oval(ink,a+15,b+s*14,8,6);oval(p[2],a+15,b+s*14,7,5)
  line(iron[1],a-2,b-7*s,a+16,b+9*s,7)
  line(iron[4],a-2,b-8*s,a+16,b+8*s,3)
  strap(a-9,b-4,a,b+9*s,a+12,b+14*s)
  strap(a+9,b+15*s,a+18,b+8*s)
  dot(ink,a+3,b,5,3);dot(white,a+5,b)
  dot(ink,a+18,b+13*s,3,2)
  boss(a-3,b+6*s)
  if(north){
   line(iron[1],a-5,b-7,a-12,b+8,6)
   line(iron[2],a-8,b+1,a-12,b+11,4)
  }
  else{
   lamellar(65,79,21,3)
   strap(a+10,b+15,83,83,49,68)
  }
 }
 function facing(){
  leg(56,false,true);leg(70,true,true)
  muscle(63,78,22,22)
  leg(48,false,false);leg(78,true,false)
  if(heavy)lamellar(43,73,41,3)
  strap(43,76,63,92,83,76);boss(63,91)
  if(rear)tail(63,82)
  if(!rear)for(const d of [-1,1])strap(63+d*9,76,63+d*17,68)
 }
 function frontHead(){
  for(const d of [-1,1]){
   line(ink,63+d*8,61,63+d*13,49,6)
   line(p[4],63+d*8,60,63+d*12,52,2)
  }
  muscle(63,67,14,14)
  oval(ink,63,77,10,13);oval(p[3],63,76,9,12)
  if(heavy){
   lamellar(51,56,25,1)
   line(iron[2],63,59,63,77,9);line(iron[4],62,61,62,77,2)
   boss(63,64)
  }
  for(const d of [-1,1]){
   dot(ink,61+d*7,66,5,3);dot(white,63+d*7,66)
   strap(63+d*11,61,63+d*8,79)
   boss(63+d*9,75);dot(ink,61+d*4,82,4,2)
  }
  strap(54,79,72,79);line(gold,54,78,72,78)
 }
 return {
  base(c){
   ctx=c
   // Keep saddle and rider in the same coordinate system throughout the stride.
   ctx.translate(0,-lift)
   if(angle)diagonal()
   else if(side)profile()
   else facing()
  },
  tack(c){
   ctx=c
   if(angle){if(angle>0)neck();return}
   if(side){
    const end=attack?71:66
    path(ink,3,112,end,100,end+9,84,76,60,74,48,67)
    path('#d59148',1,112,end,100,end+9,84,76,60,74,48,67)
    boss(48,67)
   }else if(!rear)frontHead()
  }
 }
}
