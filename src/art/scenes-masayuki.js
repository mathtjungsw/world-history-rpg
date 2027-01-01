import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat } from './terrain.js';
import { field, paving } from './scenes-hellas.js';
import { person } from './people.js';
import { banner, hut, ridge, sky, waves } from './scene-parts.js';

const {wa,far,night,cream,steel,sea,bronze,iron,leather,black,sand,snow,water,hide,grass}=INK;
function valley(dawn=false) {
  const p=sky(dawn?INK.dawn:far,y=>y/23-.8);
  p.paint(ellipse(dawn?30:70,21,10,10),cream,{tone:1.7});
  ridge(p,dawn?far:steel,37,16,8,-.2);
  ridge(p,dawn?iron:sea,49,13,11,-.3);
  field(p,50);
  return p;
}
function roof(p,x,y,w){
  p.paint(shape([[x-w,y],[x-w*.6,y-4],[x,y-w*.55],[x+w*.6,y-4],[x+w,y],[x+w*.81,y+3],[x-w*.8,y+3]]),night,
    {detail:(a,b)=>(a+b)%5<1?1.7:.3});
  p.paint(limb(x-w*.85,y+3,1,x+w*.85,y+3,1),leather);
}
function tower(p,x,y){
  for(const [width,level] of [[16,0],[11,13]]){
    p.paint(flat(x-width,y-14-level,width*2,15),cream);
    for(let dx=5-width;dx<width;dx+=7)p.paint(flat(x+dx,y-9-level,3,5),black);
    roof(p,x,y-14-level,width+6);
  }
}
function board(p,x,y,w,h,t=-.4){
  p.paint(flat(x,y,w,h),leather,{tone:t,detail:(a,b)=>Math.cos(a*4+b/8)*.6});
}
function desk() {
  const p=valley(true);
  for(const x of [0,79])board(p,x,0,17,52);
  for(let i=0;i<5;i++)p.paint(flat(0,43+12*i,96,12),leather,{detail:(x,y)=>Math.sin(y*4+x/10)*.5});
  return p;
}
function scroll(p){
  p.paint(shape([[14,44],[77,44],[84,83],[7,83]]),cream);
  for(const [x,u] of [[13,5],[79,86]])p.paint(limb(x,41,3,u,86,3),sand);
}
function coinBanner(p,x,y){
  p.paint(limb(x,y,1.3,x,y-47,1.2),black);
  p.paint(shape([[x+1,y-45],[x+19,y-47],[x+17,y-27],[x+20,y-11],[x+1,y-9]]),wa);
  for(const a of [5,10,15]) for(const b of [38,32]){
    p.paint(ellipse(x+a,y-b,2,2),cream).paint(ellipse(x+a,y-b,.8,.8),black);
  }
}
function pine(p,x,y,s){
  p.paint(limb(x,y,2*s,x+2*s,y-23*s,s),leather);
  for (let i=0;i<3;i++){
    const w=(12-2*i)*s,top=y-(8+6*i)*s;
    p.paint(shape([[x-w,top],[x+s,top-12*s],[x+w,top],[x+2,top+2*s]]),sea,{tone:(i-1)*.65});
  }
}
function label(p,x,y) {
  p.paint(limb(x,y,1.1,x+15,y-1,.8),cream);
  p.paint(flat(x+17,y-3,2,4),wa);
}
export const MASAYUKI = {
  myBeam(){
    const p=valley(true);
    hut(p,69,55,1.4);
    pine(p,85,73,1.4);
    person(p,55,68,1.05,wa);
    board(p,0,0,97,10);
    board(p,6,0,30,96,.3);
    for(const y of [24,36,63])label(p,11,y);
    p.paint(limb(39,6,1.5,41,91,1),bronze);
    for(const y of [24,36,63]){
      p.paint(ellipse(41,y,4,3),wa).paint(limb(43,y,1.2,49,y+6,1),wa);
    }
    p.paint(limb(0,93,4,96,93,4),leather);
    return p;
  },
  myPass(){
    const p=valley();
    p.paint(shape([[0,26],[39,50],[62,50],[96,28],[96,96],[0,96]]),sea);
    p.paint(curve([[55,49],[50,56],[24,65],[72,72],[82,81],[67,99],[16,99],[57,78],[10,68],[15,60],[48,53]]),sand);
    for(const [x,y,s] of [[10,60,1.8],[24,50,1.05],[83,57,1.4],[11,98,2]])pine(p,x,y,s);
    person(p,37,69,.81,black);
    person(p,63,86,1.4,wa);
    coinBanner(p,71,80);
    return p;
  },
  myPlain(){
    const p=valley();
    field(p,52,snow,.2);
    for(const [x,y] of [[12,55],[18,61],[19,69],[28,76],[29,86],[39,93]])
      p.paint(ellipse(x,y,y/19,y/36),steel);
    for(let x=6;x<92;x+=14){
      banner(p,night,x,54,19+x%8);
      person(p,x+4,57,.57,iron);
    }
    person(p,65,78,1.7,wa);
    coinBanner(p,72,84);
    return p;
  },
  myFence(){
    const p=valley(true);
    for(let i=0;i<7;i++){
      const x=7+i*14,y=48+i*3;
      banner(p,iron,x-4,y-6,23);
      person(p,x+3,y,.68,night);
      p.paint(limb(x,y+6,2,x+1,y-23,1.3),leather);
    }
    for(const d of [0,8]) p.paint(limb(0,41+d,1.8,96,60+d,2.4),leather);
    for (const [x,y] of [[27,39],[64,47],[78,53]])p.paint(ellipse(x,y,7,3),cream);
    p.paint(curve([[5,95],[18,70],[45,73],[53,83],[33,91]]),wa);
    p.paint(limb(21,71,1,31,89,1),bronze);
    return p;
  },
  myInk(){
    const p=desk();
    scroll(p);
    for(let x=24;x<75;x+=8)for(let y=50;y<74-(x%3)*5;y+=5)
      p.paint(limb(x,y,.7,x+2,y+3,.8),night);
    p.paint(flat(16,66,9,10),wa);
    p.paint(flat(64,75,20,13),black).paint(ellipse(74,81,7,4),iron);
    p.paint(limb(73,76,1.6,91,23,2),bronze).paint(shape([[70,84],[70,73],[76,73]]),night);
    return p;
  },
  myDoor(){
    const p=valley(true);
    paving(p,54);
    person(p,48,66,1.24,night);
    for(const x of [0,65]) {
      for(let j=0;j<3;j++) board(p,x+10*j,0,11,96);
      for(const y of [16,66])p.paint(flat(x,y,31,5),iron);
      p.paint(ellipse(x+15,45,6,7),bronze).paint(ellipse(x+15,45,3.5,4),black);
    }
    board(p,0,0,96,7);
    return p;
  },
  myRidge(){
    const p=valley();
    tower(p,63,52);
    p.paint(shape([[0,44],[24,48],[43,68],[46,48],[91,42],[96,44],[96,96],[0,96]]),sea);
    p.paint(shape([[25,55],[43,68],[53,53],[68,62],[56,74],[71,96],[35,96],[43,75]]),leather);
    pine(p,14,61,1.4);
    pine(p,89,69,1.1);
    p.paint(limb(31,76,2,59,64,1.7),sand);
    person(p,25,87,1.2,wa);
    banner(p,wa,14,92,32);
    return p;
  },
  myBuild(){
    const p=valley();
    for(const x of [8,32,63,87])board(p,x,17,4,50);
    for(const y of [21,37])p.paint(limb(3,y,2,94,y,2),leather);
    for(const x of [8,63])p.paint(limb(x,61,1.4,x+24,23,1.4),sand);
    for(const x of [12,51,69])person(p,x,65,.87,iron);
    for(let j=0;j<4;j++){
      const x=15+j*16,y=84-j*3;
      p.paint(limb(x,y,8,x+34,y-13,6),leather).paint(ellipse(x,y,8,8),sand).paint(ellipse(x,y,4,4),bronze);
    }
    return p;
  },
  myGate(){
    const p=valley(true);
    tower(p,36,49);
    paving(p,49);
    p.paint(flat(0,46,96,13),cream);
    for(let x=4;x<96;x+=10)p.paint(flat(x,51,3,4),black);
    board(p,34,42,28,27);
    p.paint(flat(39,46,18,22),black);
    p.paint(shape([[42,67],[57,67],[89,95],[25,95]]),sand);
    roof(p,48,42,23);
    for(const x of [21,68,76])person(p,x,77,1.22,wa);
    coinBanner(p,8,89);
    banner(p,night,82,93,48);
    return p;
  },
  myMap(){
    const p=desk();
    scroll(p);
    for(const x of [26,39,52,65])p.paint(shape([[x-9,58],[x,49+x%4],[x+7,58]]),sea);
    p.paint(curve([[12,66],[35,59],[49,69],[78,58],[80,66],[48,75],[33,65],[12,70]]),water);
    for(const x of [34,64])p.paint(ellipse(x,73-x%9,3,3),wa);
    p.paint(limb(15,81,1,75,45,1),leather);
    return p;
  },
  myHill(){
    const p=valley(true);
    tower(p,51,46);
    ridge(p,sea,61,21,9);
    for(const a of [[18,64,1.2],[87,63,1.4],[33,77,.9],[4,80,1.3]])pine(p,...a);
    p.paint(curve([[46,52],[69,66],[73,99],[29,96],[56,81],[61,69]]),leather);
    hut(p,23,82,1.6);
    hut(p,79,89,1.2);
    person(p,49,87,1.25,wa);
    return p;
  },
  myReed(){
    const p=valley();
    tower(p,31,48);
    waves(p,water,51);
    p.paint(curve([[42,48],[49,57],[36,65],[53,70],[73,75],[87,97],[19,97],[58,79],[25,67],[44,57]]),hide);
    for(const x of [6,11,14,17,22,74,77,82,88,94]){
      const y=90-2*(x%9);
      p.paint(limb(x,y,1.3,x-4,y-22,.7),grass);
      p.paint(limb(x-4,y-22,1.7,x-6,y-32,1),bronze);
    }
    person(p,54,80,1.15,wa);
    return p;
  },
  myBank(){
    const p=valley();
    tower(p,64,50);
    paving(p,49);
    waves(p,sea,61);
    p.paint(shape([[0,41],[17,49],[27,60],[95,94],[0,96]]),grass);
    for(let i=0;i<4;i++)person(p,11+i*9,64+i*6,.82,night);
    p.paint(limb(3,51,1,64,86,1),sand);
    p.paint(limb(53,81,5,84,88,5),iron);
    for(const x of [58,76])p.paint(ellipse(x,88,6,6),leather).paint(ellipse(x,88,2,2),bronze);
    return p;
  },
  myBowl(){
    const p=desk();
    for(const [x,y] of [[45,50],[20,75],[74,75]]){
      p.paint(ellipse(x,y+8,7,4),night).paint(ellipse(x,y,13,9),wa);
      p.paint(ellipse(x,y-4,13,5),black).paint(ellipse(x,y-5,10,4),cream);
      for (let d=0;d<2;d++)p.paint(limb(x-15,y-15+d*3,.9,x+14,y-18+4*d,1),bronze);
    }
    return p;
  },
};
