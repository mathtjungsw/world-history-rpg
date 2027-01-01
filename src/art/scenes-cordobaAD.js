import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat } from './terrain.js';
import { banner, ridge, sky, waves } from './scene-parts.js';
import { galley, horizon, town } from './scenes-hayreddinC5.js';

const {rome:red,cream,sand,snow,stone,iron,steel,black,bronze,sea,leather,night,far,leaf,water,hide}=INK;

function hills(dusk=false) {
  const p=sky(dusk?sand:far,y=>.4+y/24);
  p.paint(ellipse(30,23,10,10),cream,{tone:1.2});
  ridge(p,far,45,18,7);
  ridge(p,dusk?bronze:leaf,60,19,17,-.5);
  town(p,60,44,32);
  p.paint(flat(0,59,96,38),dusk?hide:sand,{detail:(x,y)=>Math.sin(x*.35+y)*.4});
  return p;
}
function ditch(p){
  p.paint(shape([[-1,64],[95,53],[96,67],[-1,79]]),leather);
  p.paint(shape([[-1,68],[96,57],[96,66],[-1,77]]),black);
  for(let x=1;x<99;x+=7){
    const y=81-x*.12;
    p.paint(limb(x,y,1.5,x+3,y-16,1),leather).line(sand,4,x+2,y-10,x+4,y-19);
  }
}
function shaft(p,x,y,dx) {
  p.paint(limb(x,y,1.4,x+dx,y-55,1),leather);
  p.paint(shape([[x+dx-2,y-52],[x+dx+1,y-65],[x+dx+3,y-52]]),steel);
}
function timber(p,x,y,w,h){
  p.paint(flat(x,y,w,h),leather,{detail:(x,y)=>Math.sin(x*.8+y*.12)*.45});
  p.line(sand,2,x+1,y,x+1,y+h,.6);
}
export const CORDOBA = {
  gcPlain(){
    const p=hills();
    p.paint(shape([[48,46],[53,46],[43,65],[81,96],[34,96],[28,65]]),cream,{tone:-.7});
    for(const x of [10,18,74,85]) {
      p.paint(limb(x,70,2,x+1,45,1),leather);
      p.paint(curve([[x-7,52],[x-6,28],[x,20],[x+6,36],[x+6,52]]),leaf,{tone:-1});
    }
    banner(p,red,39,48,29);
    return p;
  },
  gcTack(){
    const p=hills(true);
    p.paint(curve([[-3,12],[33,1],[88,16],[103,64],[100,98],[-4,98]]),hide,{tone:-1});
    p.paint(shape([[-1,4],[95,10],[94,48],[25,60],[3,38]]),red);
    p.paint(limb(3,36,2,25,58,2),bronze).paint(limb(25,58,2,94,46,2),bronze);
    p.paint(ellipse(55,7,45,15),leather);
    timber(p,41,0,12,55);
    for(const y of [20,31])p.paint(ellipse(47,y,2.4,2.9),sand).paint(ellipse(47,y,1.6,2.1),black);
    p.paint(flat(38,44,18,11),bronze).paint(flat(41,46,12,6),leather);
    p.paint(limb(41,55,3,28,79,3),steel).paint(limb(53,55,3,66,79,3),steel);
    p.paint(limb(27,80,4,67,80,4),iron).line(snow,4,30,78,65,78);
    return p;
  },
  gcDoor(){
    const p=hills();
    for(const x of [0,79]) p.paint(flat(x,0,17,96),stone,{detail:(x,y)=>y%11<1?-1:.2});
    for(let i=0;i<5;i++)timber(p,18+i*10,1,10,95);
    for(const y of [17,71]){
      p.paint(shape([[16,y],[58,y+3],[66,y+5],[16,y+8]]),iron);
      for(const x of [22,38,53])p.paint(ellipse(x,y+4,1.4,1.4),steel);
    }
    p.paint(ellipse(57,49,6,6),bronze).paint(ellipse(57,49,4,4),leather);
    for(const y of [32,35,42,51,55,67])p.line(cream,3,33,y,42+(y%5),y-1);
    return p;
  },
  gcCourt(){
    const p=hills();
    for(const x of [5,76]){
      p.paint(flat(x,0,15,69),stone).paint(flat(x-4,50,23,10),sand);
      p.paint(limb(x+4,0,3,x+3,52,3),cream);
    }
    p.paint(flat(0,58,96,39),leather);
    p.paint(shape([[24,62],[79,64],[87,86],[12,88]]),cream);
    for(let i=0;i<4;i++)p.line(iron,1,29-i,67+i*4,60+i%2*7,68+i*4,.65);
    p.paint(ellipse(73,78,7,6),red);
    p.paint(limb(31,80,1,51,39,2),bronze).paint(curve([[39,63],[44,46],[58,30],[54,55]]),snow);
    return p;
  },
  gcFord(){
    const p=hills();
    waves(p,water,48);
    for(const [x,y,w] of [[10,80,12],[43,70,15],[61,60,8],[48,53,6],[31,51,5]]){
      p.paint(ellipse(x,y,w,w/3),stone).line(cream,3,x-w,y+2,x+w,y+3);
    }
    for(let x=70;x<98;x+=4)p.paint(limb(x,97,2,x+6,61+x%13,1),leaf);
    return p;
  },
  gcMill(){
    const p=hills();
    waves(p,sea,66);
    p.paint(flat(11,31,56,36),cream).paint(shape([[3,34],[38,14],[76,34]]),red);
    p.paint(flat(21,45,13,22),leather);
    for(const [r,colour] of [[25,leather],[21,bronze],[19,sea]])p.paint(ellipse(61,51,r,r),colour);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      p.paint(limb(61,51,2,61+27*Math.cos(a),51+27*Math.sin(a),1.5),leather);
    }
    p.paint(ellipse(61,51,6,6),bronze).paint(ellipse(61,51,3,3),iron);
    return p;
  },
  gcPikes(){
    const p=hills();
    for(const x of [6,17,31,49,63,78,87])shaft(p,x,78+x%9,x%13-3);
    banner(p,red,39,65,45);
    for(let x=0;x<102;x+=18){
      p.paint(ellipse(x,95,15,24),x%4?iron:sea).paint(ellipse(x,70,9,10),steel);
      p.paint(limb(x-10,72,2,x+10,71,2),iron);
    }
    return p;
  },
  gcDitch(){
    const p=hills(true);
    for(let i=0;i<12;i++)p.paint(ellipse(4+i*7,41+(i*3)%8,10,8),stone,{tone:i%3-.8});
    ditch(p);
    for(const x of [12,34,56,78])p.paint(limb(x,98,3,x+18,55,2),iron).line(steel,4,x+4,84,x+17,55);
    return p;
  },
  gcCoast(){
    const p=horizon();
    town(p,2,46,36);
    galley(p,10,16,.88,red,true);
    for(const x of [6,76,83])timber(p,x,67+x%8,7,28);
    return p;
  },
  gcBridge(){
    const p=horizon(true);
    for(let j=0;j<5;j++){
      const x=62-j*6,y=46+j*10,w=14+6*j;
      p.paint(shape([[x-w,y],[x+w,y],[x+w-6,y+7],[x-w+5,y+7]]),leather);
      p.paint(limb(x-w,y,1,x+w,y,1),bronze);
    }
    for(let j=0;j<17;j++){
      const x=62-j*1.6,y=41+j*3.5,w=5+j*.8;
      p.paint(flat(x-w,y,w*2,3.6),j%3?hide:sand,{tone:-.5});
    }
    for(let x=0;x<96;x+=5)p.line(snow,2,x,x*7%70,x-5,x*7%70+16,.45);
    return p;
  },
};
