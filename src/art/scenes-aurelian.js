import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { person } from './people.js';
import { ridge, sky, waves } from './scene-parts.js';

const {bronze,cream,dawn,far,ginger,grass,iron,leaf,leather,night,rome,sand,silver,snow,steel,umber,water}=INK;
function hills(light=far,mount=steel){
  const p=sky(light,y=>y/23-.4);
  p.paint(ellipse(72,20,10,10),cream,{tone:1});
  ridge(p,mount,42,18,17);
  ridge(p,iron,49,10,5);
  return p;
}
function sun(p,x,y,r){
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    p.paint(limb(x+Math.cos(a)*r,y+Math.sin(a)*r,1,x+Math.cos(a)*r*1.6,y+Math.sin(a)*r*1.6,.55),bronze,{tone:1.5});
  }
  p.paint(ellipse(x,y,r,r),bronze,{tone:1.4});
  p.paint(ellipse(x,y,r*.65,r*.65),cream,{tone:1.1});
}
function standard(p,x,y){
  p.paint(limb(x,y,1.4,x,y-50,1.2),leather);
  p.paint(flat(x-10,y-46,20,22),rome);
  p.paint(flat(x-11,y-48,22,2),bronze);
  sun(p,x,y-36,4);
  p.paint(ellipse(x,y-51,2,3),bronze);
}
function march(p,y,count,ink=rome){
  for(let i=0;i<count;i++)person(p,48+(i-count/2)*8,y+2*(i%2),.6+i*.06,ink,{hat:steel,spear:i%2===0,back:true});
}
function block(p,x,y,w,h,stone){
  p.paint(flat(x,y,w,h),stone,{detail:(a,b)=>Math.floor(b)%5===0||Math.floor(a+Math.floor(b/5)*4)%10===0?-.7:.1});
  p.paint(flat(x+w*.7,y,w*.3,h),stone,{tone:-.8});
  for(let j=0;j<w;j+=6)p.paint(flat(x+j,y-4,3,5),stone);
  for(let j=4;j<w-3;j+=9)p.paint(flat(x+j,y+7,2,6),iron);
}
function effigy(p,x,y,ink){
  p.paint(ellipse(x,y,20,20),leather);
  p.paint(ellipse(x,y-2,20,20),ink);
  p.paint(ellipse(x,y-2,17,17),ink,{tone:-1.4});
  p.paint(shape([[x-11,y+10],[x-4,y+3],[x-9,y-6],[x-4,y-13],[x+5,y-11],[x+8,y-4],[x+12,y],[x+8,y+1],[x+7,y+7],[x+3,y+6],[x+8,y+12]]),ink,{tone:1});
  p.paint(ellipse(x+4,y-4,1.4,1.4),leather);
  p.line(cream,4,x-8,y-8,x+5,y-10);
}
export const AURELIAN = {
  auWax(){
    const p=sky(night,y=>y/27);
    p.paint(flat(0,35,96,61),leather,{detail:(_,y)=>Math.floor(y)%8===0?-.8:0});
    p.paint(ellipse(19,33,11,5),bronze).paint(limb(19,34,2,19,23,2),bronze);
    p.paint(curve([[19,24],[14,17],[21,4],[21,12],[25,17]]),dawn,{tone:1.2});
    p.paint(ellipse(20,19,2,5),cream);
    for(const x of [14,49]){
      p.paint(flat(x,40,34,45),ginger).paint(flat(x+3,43,28,39),umber,{tone:-1});
      for(let j=0;j<(x===14?7:4);j++){
        const y=47+j*5;
        if(j<3||x===14)p.paint(ellipse(x+7,y,1,1),cream);
        for(let i=10;i<28-j%3*3;i+=4)p.line(sand,3,x+i,y+1,x+i+2,y-1);
      }
    }
    p.paint(limb(54,77,.35,87,26,1.7),silver);
    return p;
  },
  auLake(){
    const p=hills(far,snow);
    waves(p,water,45);
    p.paint(shape([[0,45],[28,59],[22,66],[63,84],[96,91],[96,96],[0,96]]),leaf);
    p.paint(shape([[0,67],[30,80],[39,96],[0,96]]),grass);
    standard(p,26,78);
    person(p,39,88,1.25,rome,{hat:iron,back:true});
    return p;
  },
  auRoad(){
    const p=hills(dawn);
    p.paint(flat(0,48,96,48),grass);
    p.paint(shape([[46,47],[52,47],[85,96],[7,96]]),steel,{detail:(x,y)=>Math.floor(y)%7&&Math.floor(x+Math.floor(y/7)*6)%15?.2:-.8});
    march(p,67,4);
    standard(p,25,87);
    person(p,69,91,1.5,rome,{hat:bronze,spear:true,back:true});
    return p;
  },
  auHill(){
    const p=hills();
    p.paint(curve([[-20,31],[18,43],[46,71],[108,75],[109,107],[-20,107]]),grass);
    p.paint(shape([[101,30],[59,47],[41,69],[11,95],[101,99]]),leaf);
    for(const x of [55,78]){
      p.paint(ellipse(x,66,10,10),leather).paint(ellipse(x,66,8,8),iron);
      for(const k of [-6,0,6])p.paint(limb(x-k,60,.8,x+k,72,.8),sand);
    }
    p.paint(flat(46,48,41,13),leather).paint(limb(28,60,1.4,87,60,2),ginger);
    march(p,87,4);
    return p;
  },
  auSnow(){
    const p=hills(night,snow);
    p.paint(shape([[0,19],[40,66],[62,60],[96,27],[96,96],[0,96]]),snow);
    p.paint(shape([[0,31],[29,56],[8,47],[21,74],[0,69]]),steel);
    standard(p,54,67);
    march(p,83,4,iron);
    for(let i=0;i<57;i++)p.paint(ellipse((i*23+5)%96,(i*i*7+13)%91,.9,1),cream);
    return p;
  },
  auRiver(){
    const p=hills(dawn);
    waves(p,water,51);
    for(const x of [22,42,62,82])p.paint(limb(x,44,1.7,x-4,72,2.4),leather);
    p.paint(flat(0,52,96,6),umber);
    march(p,52,7);
    p.paint(shape([[6,74],[82,75],[71,86],[21,86]]),leather);
    person(p,41,80,1,iron,{hat:bronze});
    p.paint(limb(27,67,1,56,91,2),sand);
    return p;
  },
  auCoin(){
    const p=sky(umber,y=>y/26-.3);
    for(const i of [0,1,2,3,4])p.paint(ellipse(69,49-4*i,19,5),bronze,{tone:i*.24});
    effigy(p,34,37,silver);
    effigy(p,59,61,bronze);
    p.paint(limb(7,78,2,56,89,2),leather).paint(ellipse(19,81,7,5),bronze);
    return p;
  },
  auGate(){
    const p=hills(far);
    p.paint(flat(0,57,96,39),sand);
    block(p,0,35,96,32,ginger);
    block(p,9,21,23,51,sand);
    block(p,65,21,23,51,sand);
    p.paint(ellipse(48,53,11,12),night).paint(flat(37,53,22,15),night);
    p.paint(shape([[37,68],[59,68],[85,96],[7,96]]),cream,{tone:-1});
    for(const x of [25,76])person(p,x,87,1.3,rome,{spear:true,hat:iron,back:true});
    return p;
  },
  auEast(){
    const p=hills(dawn,ginger);
    p.paint(flat(0,48,96,48),sand);
    for(const [x,y] of [[26,26],[66,33],[81,38]])block(p,x,y,13,51-y,ginger);
    p.paint(curve([[-20,46],[26,70],[84,57],[115,58],[100,109],[-15,102]]),ginger);
    p.paint(curve([[-21,91],[41,69],[80,74],[118,85],[96,108],[1,108]]),sand);
    march(p,80,6,iron);
    return p;
  },
  auSun(){
    const p=sky(dawn,y=>y/28+.4);
    p.paint(flat(0,63,96,33),sand);
    p.paint(flat(17,33,62,38),umber);
    for(let j=0;j<4;j++)p.paint(flat(12-2*j,69+4*j,72+4*j,4),j%2?ginger:cream);
    for(const x of [15,27,39,51,63,75]){
      p.paint(flat(x,32,6,37),cream).paint(flat(x+4,32,2,37),sand);
      p.paint(flat(x-2,32,10,5),bronze).paint(flat(x-2,65,10,4),cream);
    }
    p.paint(shape([[5,32],[48,8],[91,32]]),leather);
    p.paint(flat(6,30,84,4),cream);
    sun(p,48,22,5);
    march(p,93,7);
    return p;
  },
};
