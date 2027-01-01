import {pen,ink,gold,shine} from '../c7/pen.js'
const hairColors={
 black:['#211b29','#534053'],grey:['#555160','#bcb4ae'],white:['#b9b8bb','#fff7d6'],
 brown:['#623628','#b87744'],blond:['#ab672c','#f7cc66'],copper:['#803923','#d78244']
}
export const complexions={
 fair:['#904334','#d8885e','#ffbc87','#ffe4b5'],tan:['#793738','#bc6940','#ef9752','#ffd39a'],
 bronze:['#612938','#a7502a','#de8241','#ffbe72'],deep:['#532430','#853e29','#b75f33','#f39f56'],
 dark:['#321e2c','#652f27','#954934','#d57b43']
}
export function locks(model){return hairColors[model.hair]}

export function details(c,id,model,wind){
 const {poly,oval,line,dot,rod}=pen(c)
 const {hat,beard,color:k}=model,[hair,light]=locks(model)
 const red='#b9332c',dark='#292439',silver='#b3c9db'
 function band(y,col,width=14){
  line(ink,-width,y,width,y-1,6);line(col,-width,y,width,y-1,4)
  line('#fff7cc77',-width+2,y-1,width-2,y-2)
 }
 function jewel(x,y,col=red){
  oval(ink,x,y,3);oval(gold,x,y,2);oval(col,x,y,1);dot(shine,x-1,y-1,1)
 }
 function plume(col){
  const tail=-21+wind
  poly(col,[-1,-25],[-6,-32],[-14,-31],[-22,tail],[-14,tail-3],[-10,-26],[-4,-25])
  line('#ffedb579',-14,-29,-7,-30,2)
 }
 function curls(){
  for(let j=0;j<7;j++){
   const x=-12+j*3,y=-15-Math.round(4*Math.sin(j*.49))
   oval(ink,x,y,5);oval(hair,x,y,4);line(light,x-2,y-2,x+1,y-3,2)
  }
  for(let j=0;j<3;j++){oval(ink,-11,-12+5*j,5);oval(hair,-11,-12+5*j,4);dot(light,-13,-14+5*j,2)}
 }
 if(beard!=='none'){
  if(beard!=='moustache'){
   const len={point:12,long:19,short:6,greyjaw:10,full:11,fork:12}[beard]
   const w=beard==='point'?4:0,t=6+wind
   poly(hair,[-4+w,-5],[4,-1],[11,-3],[11,4],[t+2,len],[t,len-3],[t-3,len-1],[-3+w,4])
   line(light,0+w,-1,3+w,4);line(light,8,1,t+1,len-3)
   if(beard==='fork'||beard==='long')line(ink,6,5,t,len,2)
   if(id==='ashurbanipal')for(let j=2;j<9;j+=3)line(light,1+j/2,j,10,j)
  }
  const tip=beard==='moustache'?-2:-1
  line(ink,10,-4,1,-2,4);line(hair,11,-4,tip,-2,2);line(light,9,-5,3,-4)
  if(beard==='moustache')line(hair,0,-3,-3,1,3)
 }
 if(hat==='kabuto'){
  poly(k,[-13,-18],[-5,-15],[-7,1],[-23,3],[-18,-6])
  for(let j=0;j<4;j++)line('#d08058',-15-j,-12+j*4,-8,-12+j*4,2)
  poly(k,[-16,-16],[-12,-24],[-6,-27],[5,-27],[12,-21],[14,-16])
  line('#798cc5',-13,-20,-6,-25,2);line(ink,-17,-16,17,-16,5)
  line('#738cc3',-15,-17,15,-17,2)
  oval(ink,5,-25,8);oval(gold,5,-25,7);oval(k,5,-25,4)
  line(shine,1,-29,5,-31,2)
 }else if(hat==='kush'||hat==='nemes'){
  if(hat==='nemes'){
   poly(k,[-18,-17],[-17,-27],[-9,-30],[9,-30],[16,-15],[-5,-15],[-9,11],[-18,8],[-17,-4],[-23,-8])
   for(let j=-26;j<=-18;j+=4)line(gold,-15,j,11,j,2)
   for(let j=-12;j<=7;j+=4)line(gold,-17,j,-9,j+1,2)
  }else{
   oval(ink,0,-20,15,10);oval(k,0,-20,14,9)
   line('#77a3c4',-10,-24,-4,-27,2)
   poly(k,[-13,-17],[-19,-11],[-18,1+wind],[-14,-4])
  }
  band(-15,gold)
  for(const u of hat==='kush'?[2,10]:[7]){
   line(ink,u,-15,u,-23,5);line(gold,u,-15,u,-23,3)
   oval(ink,u,-23,4,5);oval(gold,u,-23,3,4);oval(red,u,-23,1,2);dot(shine,u-1,-26,2)
  }
 }else if(hat==='diadem'||hat==='woven'){
  const end=hat==='woven'?14:3
  poly(hair,[-15,end+wind],[-16,-19],[-11,-23],[6,-23],[12,-15],[-7,-14],[-8,end-4+wind])
  for(const x of [-14,-11])line(light,x,-12,x+1,end-5+wind,2)
  if(hat==='diadem'){
   poly(k,[-15,-17],[-8,-20],[0,-22],[6,-32],[11,-22],[15,-19],[14,-15],[-15,-14])
   for(let x=-12;x<11;x+=5)dot('#58d7c9',x,-18,3,2)
   line(gold,-14,-14,14,-15,2);jewel(6,-21)
   oval(ink,-5,-5,5);oval(k,-5,-5,4);oval(gold,-5,-5,2)
  }else{
   band(-16,k)
   for(let x=-12;x<=12;x+=6)line(shine,x,-15,x+2,-18,2)
  }
 }else if(['helm','cheek','tails','veil','wing','horn'].includes(hat)){
  const edge=['yuefei','huoqubing','charles5'].includes(id)?silver:gold
  if(hat==='helm'&&!['yangsu','wanggeon','gyeonhwon'].includes(id))plume(id==='xenophon'?k:id==='huoqubing'?'#3280a1':red)
  if(hat==='cheek'&&id==='hannibal')plume('#882829')
  if(hat==='tails'){
   for(const j of [0,5])poly(k,[-12,-18+j],[-25,-25+j+wind],[-20,-15+j],[-12,-12+j])
  }
  const veil=hat==='veil'?id==='timur'?'#3a6997':k:id==='yiseonggye'?red:k
  poly(veil,[-15,-16],[-6,-14],[-5,-5],[-9,3],[-18,1])
  for(let j=0;j<3;j++)line('#eee1bd9c',-15,-11+j*4,-9,-10+j*4,2)
  poly(k,[-15,-15],[-13,-22],[-6,-27],[1,-29],[9,-24],[13,-16])
  line('#fff7dc99',-11,-21,-4,-25,3);line(edge,0,-27,5,-16,2)
  band(-15,edge,hat==='tails'?19:14)
  if(hat==='wing'){
   for(let j=0;j<4;j++)rod(-10,-15-j,-21+j,-31+3*j,3,id==='zhuyuanzhang'?gold:shine)
  }
  if(hat==='horn'||id==='gyeonhwon'){
   for(const s of [-1,1])poly(id==='gyeonhwon'?silver:shine,[s*8,-18],[s*17,-21],[s*21,-32],[s*13,-25],[s*6,-24])
  }
  if(hat==='cheek')rod(-4,-15,0,-4,4,k)
  if(id==='qijiguang'){
   poly(red,[-16,-22],[-21,-20],[-24,-2+wind],[-18,-8+wind])
   line('#e86937',-19,-17,-22,-7,2)
  }
  if(id==='lishimin'||id==='yiseonggye')line(red,-15,-14,-15,1,3)
  if(id==='yangsu'||id==='guoziyi')rod(0,-26,0,-31,4,gold)
  if(id==='yuefei')line(ink,-12,-18,11,-20,2)
  if(id==='baiqi')poly(dark,[-13,-19],[-9,-30],[7,-30],[12,-18])
  if(id==='xiangyu')poly(gold,[0,-20],[5,-29],[10,-20],[5,-14])
  if(id==='charles5')line(ink,-2,-12,13,-12,2)
  jewel(6,-17,id==='gimyusin'?'#a84880':red)
 }else if(hat==='board'){
  poly(k,[-11,-15],[-8,-27],[7,-27],[10,-15])
  band(-16,gold);band(-26,k,16)
  for(let j=-2;j<=2;j++)dot(shine,j*6,-28,2,2)
  if(id==='liubang')for(const x of [-14,14])line(gold,x,-25,x,-18,2)
  jewel(4,-19)
 }else if(['laurel','band','curl','queue','bob','knot'].includes(hat)){
  if(hat==='bob'){
   poly(hair,[-16,0],[-15,-18],[-7,-24],[6,-23],[12,-13],[0,-14],[-4,-1])
   for(let j=-13;j<0;j+=4)line(light,j,-18,j-2,-4,2)
   line('#78677f',-9,-20,5,-20,2)
  }else if(hat==='knot'){
   oval(ink,-4,-25,6,7);oval(hair,-4,-25,5,6)
   line(gold,-9,-22,1,-22,2);line(light,-11,-13,-5,-20,2)
   if(id==='quangTrung'){
    poly(k,[-9,-22],[-21,-24],[-17,-19+wind],[-8,-19])
    line(k,-11,-21,1,-21,4);line(shine,-9,-22,0,-22)
   }
  }else{
   if(hat==='queue'||id==='surena'){
    poly(hair,[-14,-9],[-20,3+wind],[-13,6+wind],[-9,-6]);dot(ink,-17,-5,7,4)
   }
   curls()
   if(id==='washington'){
    poly(ink,[-15,-8],[-23,-11],[-21,-4],[-16,-5],[-20,4+wind],[-14,1])
    line(light,-7,-22,4,-23,2)
   }
   if(id==='suvorov'){
    line(hair,-6,-14,8,-15,5)
    line(light,-3,-16,9,-17,2)
    dot('#715544',-17,-6,6,2)
   }
   if(hat==='laurel'){
    oval(hair,-1,-20,10,5)
    line(light,-7,-22,2,-24,2)
    for(let j=-3;j<=3;j++){
     const x=j*4,y=-15-Math.abs(j)*2
     poly(k,[x-4,y-6],[x+2,y-4],[x+4,y],[x-1,y])
     line('#b0cb64',x-3,y-5,x+1,y-2,2)
    }
   }
   if(hat==='band'){band(-16,k);jewel(6,-17,id==='surena'?k:red)}
   if(hat==='curl')for(let j=-2;j<=2;j++)oval(hair,3*j,-22,4)
   if(id==='antonius'){
    for(let j=0;j<3;j++)line(light,j*4-2,-22,j*4+1,-17,2)
    line(hair,-10,-12,-7,-5,3)
   }else if(id==='savoyE'){
    for(let j=0;j<4;j++){
     const x=-14-j,y=-12+6*j
     oval(ink,x,y,6);oval(hair,x,y,5);oval(light,x+1,y,3);oval(hair,x+1,y+1,2)
    }
   }else if(id==='ney'){
    poly(hair,[-9,-14],[0,-16],[1,-9],[-1,-2],[-5,-4],[-5,-10])
    line(light,-4,-12,-3,-5,2);line(light,2,-23,9,-21,2)
   }
  }
 }else if(hat==='wrap'||hat==='fur'){
  if(['nurhaci','xiuge'].includes(id))plume(red)
  if(id==='babur')rod(5,-21,14,-30,4,'#418a55')
  const top=id==='suleiman'?-24:-21
  oval(ink,0,top,15,9);oval(k,0,top,14,8)
  if(hat==='wrap'){
   for(let j=0;j<3;j++)line(j===1?'#aaa6a0':shine,-12,-16-j*3,10,-20-j*3,2)
   if(id==='baibars')band(-16,'#427453')
   if(id==='suleiman')line(gold,4,-30,6,-18,3)
   if(id==='lakshmibai'){line(hair,-11,-10,-15,7+wind,5);oval(gold,-5,-3,3)}
  }else{
   const wool=['nurhaci','aguda'].includes(id)?'#5b3a35':'#e2d4bd'
   band(-16,wool,16)
   for(let j=-14;j<=14;j+=3)dot('#9d805f',j,-19+Math.abs(j)%3,2,2)
   if(id==='aguda')line(gold,-10,-22,8,-22)
   if(id==='genghis')oval(red,0,-27,3)
   if(id==='sobieski')rod(3,-20,-3,-31,3,shine)
  }
  jewel(5,-18)
 }else if(hat==='cocked'){
  if(id!=='wellington')plume(shine)
  poly(k,[-20,-15],[-16,-21],[-6,-24],[2,-28],[19,-19],[15,-14])
  line(gold,-17,-17,16,-18,2);line(silver,-14,-21,-5,-23)
  jewel(-8,-20)
 }else{
  if(['rays','sun'].includes(hat)){
   const accent=id==='sundiata'?'#a05434':id==='ieyasu'?'#c5943d':gold
   for(let j=-3;j<=3;j++)rod(-2,-16,j*6,-31+j*j,3,accent)
   oval(ink,0,-16,14,7);oval(k,0,-16,13,6)
   band(-15,id==='pachacuti'||id==='sundiata'?red:k)
   if(id==='pachacuti')for(let j=0;j<=10;j+=3)dot(red,j,-14,2,4)
  }else if(hat==='temple'){
   for(let j=0;j<4;j++)band(-16-4*j,j%2?k:gold,14-j*4)
   oval(gold,-5,-4,3)
  }else if(hat==='blue'||hat==='tower'){
   const u=hat==='blue'?14:10
   poly(k,[-13,-15],[-u,-27],[-7,-31],[9,-30],[u,-16])
   for(let j=0;j<3;j++)line(hat==='blue'?'#609ee0':gold,-9,-19-j*4,8,-20-j*4,2)
   band(-15,gold)
  }else{
   poly(k,[-13,-16],[-14,-27],[-7,-22],[-2,-31],[5,-22],[13,-28],[12,-15])
   for(let j=-1;j<=1;j++)oval(gold,j*12,-26+(j?0:-4),2)
   band(-16,gold)
   if(id==='tranhungdao')for(let j=-1;j<=1;j++)oval(gold,j*9,-24,4,5)
   if(id==='chandragupta')band(-15,shine)
   if(id==='gwanggaeto')rod(-10,-20,-19,-29,4,red)
   if(id==='shapur'){oval(gold,0,-26,6);oval(k,0,-28,5)}
  }
  jewel(5,-18,id==='richard'?'#2e68aa':red)
 }
}
