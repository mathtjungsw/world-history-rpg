import {regions} from './styles.js'
import {pose} from '../c6/motion.js'
import {soldier} from '../c7/soldier.js?c8'
import {vehicle} from '../c7/vehicles.js'
import {pen,ink,gold,shine,steel,red} from '../c7/pen.js'
const cloth='101d39 122c59 154588 236bb0 5facd3 37142a 651426 9f2323 d83a29 f66732 142049 16376b 18589a 3894bc 9ed6da 581328 96202a d53724 ff8135 ffce78 162c61 1d5496 2987c0 78cbda 781c29 a22d26 f48440 1b4879 b5342a'.split(' ')
const plate='3e4157 646e87 97abbc 854620 c07a2b e7ae49 55576b 8795a6 bdcdd1 965324 d88c35 ffce60'.split(' ')
function shade(hex,v){
 return [16,8,0].map(s=>{const n=parseInt(hex,16)>>s&255;return Math.round(v<1?n*v:n+(255-n)*(v-1))})
}
export function tint(canvas,color,metal,pattern){
 const c=canvas.getContext('2d'),im=c.getImageData(0,0,128,128),b=im.data
 const colors=new Map()
 for(const [keys,tone] of [[cloth,color],[plate,metal]])for(const h of keys){
  const [r,g,b]=shade(h,1)
  colors.set(parseInt(h,16),shade(tone,(r+g*2+b)/480))
 }
 for(let i=0;i<b.length;i+=4){
  if(pattern && b[i]===162 && b[i+1]===45 && b[i+2]===38){
   const x=(i/4)%128,y=Math.floor(i/512)
   if((y+Math.abs(x%pattern-pattern/2))%8<2){b.set([255,202,112],i);continue}
  }
  const rgb=colors.get((b[i]<<16)+(b[i+1]<<8)+b[i+2])
  if(rgb)b.set(rgb,i)
 }
 c.putImageData(im,0,0)
}
export function paint(r,key,e,d,a,i){
 const [, ,color,coat]=regions[key],mounted=['cavalry','horsearcher'].includes(r.type)
 const m=pose(a,i,mounted?1:0)
 const metal=['bc7939','86949e','606b83'][e]
 const canvas=r.afloat||['chariot','elephant','cannon'].includes(r.type)||r.id==='rocket'?vehicle(r,d,a,i,m):soldier(r,d,a,i,m,style=>{
  if(mounted&&!r.branch){style.coat=coat;style.heavy=e===1&&r.type==='cavalry'}
  if(!r.branch)style.plume=false
  const old=style.helmet
  style.helmet=(c,x,y)=>{
   old(c,x,y)
   if(r.branch||['healer','strategist','mountain','musket'].includes(r.type))return
   const {line,oval,poly,dot,rod}=pen(c),k='#'+color,h=Math.max(17,y-20)
   const band=(w,t,col)=>{line(ink,x-w,h+t,x+w,h+t,6);line(col,x-w,h+t,x+w,h+t,4)}
   const fan=(count,len,col)=>{
    for(let j=-count;j<=count;j++){
     const u=x+j*len,v=h-14+Math.abs(j)*2
     line(ink,x,h-2,u,v,5);line(j%2?col:shine,x,h-2,u,v,3)
    }
   }
   switch(key){
    case 'korea':for(const s of [-1,1])rod(x+s*6,h-2,x+s*12,h-14,4,shine);break
    case 'china':band(11,-5,k);band(7,-10,'#3a9276');break
    case 'japan':for(const s of [-1,1])poly(gold,[x,h],[x+s*12,h-5],[x+s*21,h-15],[x+s*16,h-3],[x,h+2]);break
    case 'steppe':band(15,-3,'#76412b');for(let j=-14;j<15;j+=3)dot('#d09d72',x+j,h-6+j%2,2,4);break
    case 'southeast':for(let j=0;j<3;j++)band(12-j*4,-j*5,gold);break
    case 'india':oval(k,x,h-5,14,8);line(shine,x-12,h-4,x+8,h-10,2);oval(red,x,h-5,4);break
    case 'levant':for(let j=0;j<3;j++)band(15-j,-j*4, j===1?k:shine);break
    case 'mediterranean':for(let j=-15;j<=12;j++)line(j%3?red:'#fa6742',x+j*.65,h-4,x+j,h-15+Math.round(j*j/29),2);break
    case 'europe':band(13,-2,steel);if(d>1&&d<7){band(11,5,steel);line(ink,x-7,h+4,x+9,h+4,2)}break
    case 'easteurope':for(let j=0;j<4;j++)line(shine,x-10,h-j,x-22+j*3,h-8-j*2,3);break
    case 'americas':if(e===2)poly(ink,[x-18,h-8],[x,h-3],[x+17,h-9],[x+11,h+2],[x-11,h+2]);else fan(4,5,k);break
    case 'westafrica':band(14,-6,gold);for(let j=-10;j<=10;j+=5)oval(k,x+j,h-6,2);break
    case 'maghreb':for(let j=0;j<3;j++)band(15-j*2,-j*4,j%2?shine:'#3f6fc0');line(ink,x-15,h-4,x-20,h+6,5);line('#3f6fc0',x-15,h-4,x-20,h+6,3);break
    case 'andes':for(let j=-12;j<=12;j+=4)line(j%8?k:gold,x+j,h,x+j,h+6,3);break
   }
   band(14,0,e===0?gold:e===1?k:steel)
   for(let j=-1;j<=1;j++)dot(shine,x+j*(5+e*2)-1,h-1,2,2)
  }
 })
 tint(canvas,color,metal,mounted?8+coat*4:0)
 return canvas
}
