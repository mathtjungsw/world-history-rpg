import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { person } from './people.js';
import { ridge, sky, waves } from './scene-parts.js';

const {dawn,night,far,water,sea,iron,sand,cream,bronze,leather,black,daming,steel,snow,leaf,grass,ginger}=INK;

function coast(light=far,ground=water){
  const p=sky(light,y=>y/22-.36);
  if(light!==night)p.paint(ellipse(74,18,10,10),cream,{tone:1.5});
  ridge(p,steel,43,14,5);
  ridge(p,iron,50,11,7);
  waves(p,ground,47);
  return p;
}
function sail(p,x,y,k,cloth){
  p.paint(limb(x,y,.8*k,x,y-39*k,.7*k),black);
  p.paint(shape([[x,y-40*k],[x+10*k,y-39*k],[x,y-36*k]]),daming);
  p.paint(curve([[x-13*k,y-7*k],[x-17*k,y-21*k],[x-10*k,y-32*k],[x+3*k,y-36*k],[x+4*k,y-9*k]]),cloth);
  for(let j=0;j<5;j++){
    const h=y-k*(8+j*5);
    p.paint(limb(x-k*(14-j*.6),h,.52*k,x+3*k,h-(2+j*.85)*k,.6*k),leather);
  }
}
function junk(p,x,y,k){
  sail(p,x-6*k,y,k,ginger);
  sail(p,x+10*k,y,.76*k,cream);
  p.paint(shape([[x-24*k,y-8*k],[x+12*k,y-6*k],[x+23*k,y-11*k],[x+16*k,y],[x-17*k,y]]),leather);
  p.paint(limb(x-19*k,y-4*k,k,x+17*k,y-4*k,k),bronze);
  for(const a of [-13,-6,1,8])p.paint(ellipse(x+a*k,y-4*k,k,k),black);
  p.paint(limb(x-24*k,y+2*k,k,x+22*k,y+2*k,k),snow,{tone:-1});
}
function roof(p,x,y,k){
  p.paint(flat(x-18*k,y,36*k,12*k),daming);
  for(const a of [-14,-7,0,7,14])p.paint(flat(x+(a-1)*k,y,2*k,12*k),cream);
  p.paint(shape([[x-28*k,y-3*k],[x-15*k,y-6*k],[x-9*k,y-12*k],[x+9*k,y-12*k],[x+15*k,y-6*k],[x+28*k,y-3*k],[x+21*k,y+2*k],[x-22*k,y+2*k]]),iron);
  p.paint(limb(x-13*k,y-12*k,k,x+13*k,y-12*k,k),bronze);
}
function quay(p){
  for(let j=0;j<6;j++) p.paint(flat(0,70+j*5,96,5),leather,{tone:.35-(j%2)*.6});
  for(const x of [7,85])p.paint(limb(x,61,3.7,x,78,4),black).paint(ellipse(x,61,4,2),sand);
}
function paper(p,x,y,w,h){
  p.paint(flat(x,y,w,h),cream);
  for(let a=4;a<w-3;a+=5)for(let b=4;b<h-4;b+=4){
    if((a+b)%7>1)p.paint(flat(x+a,y+b,2,2.8),iron);
  }
}
export const KOXINGA = {
  kxPort(){
    const p=coast(dawn);
    junk(p,13,52,.59);
    junk(p,70,63,1.32);
    quay(p);
    p.paint(shape([[39,78],[49,78],[71,58],[63,58]]),sand);
    person(p,26,84,1.26,water,{back:true,hat:black});
    person(p,42,83,.85,daming,{back:true,hat:black});
    return p;
  },
  kxLedger(){
    const p=coast();
    junk(p,49,55,.86);
    for(const x of [0,81])p.paint(flat(x,0,16,68),leather);
    for(let x=16;x<=80;x+=8)p.paint(flat(x,0,2,55),iron);
    p.paint(flat(0,0,96,9),black).paint(flat(0,54,96,42),leather);
    paper(p,15,61,48,31);
    p.paint(ellipse(76,71,9,8),steel).paint(ellipse(76,70,7,5),black);
    p.paint(limb(34,84,1.2,75,59,1.6),bronze).paint(limb(29,87,.4,36,83,2),black);
    p.paint(flat(50,66,7,7),daming);
    return p;
  },
  kxCourt(){
    const p=sky(dawn,y=>y/20-.5);
    ridge(p,iron,51,20,1);
    p.paint(flat(0,52,96,44),sand);
    roof(p,48,30,1.44);
    roof(p,48,17,.95);
    p.paint(shape([[37,46],[59,46],[96,91],[0,91]]),steel);
    for(let x=0;x<5;x++)p.paint(flat(35-4*x,48+x*5,26+8*x,2),iron);
    for(const x of [9,82])p.paint(flat(x,0,6,96),daming).paint(flat(x,62,6,4),bronze);
    person(p,42,83,1.4,daming,{back:true,hat:black});
    person(p,65,80,1.16,leaf,{hat:iron});
    return p;
  },
  kxDock(){
    const p=coast(far,sea);
    junk(p,23,62,1.23);
    junk(p,63,54,.61);
    p.paint(flat(64,42,32,29),sand);
    roof(p,83,33,.88);
    quay(p);
    for(const [x,y] of [[63,82],[78,82],[69,73],[19,85]]){
      p.paint(ellipse(x,y,10,7),cream,{tone:-.7}).paint(limb(x-2,y-6,.9,x+1,y+6,.8),leather);
    }
    person(p,45,85,1.31,daming,{back:true,hat:iron});
    return p;
  },
  kxSails(){
    const p=coast();
    for(const [x,y] of [[6,50],[22,52],[38,49],[79,50],[91,53]])junk(p,x,y,.38);
    junk(p,68,63,1);
    junk(p,28,78,1.72);
    p.paint(limb(46,86,1,95,86,1),cream);
    return p;
  },
  kxStorm(){
    const p=coast(night,sea);
    p.paint(shape([[58,0],[40,23],[49,21],[32,41],[56,17],[47,18],[65,0]]),snow);
    junk(p,64,65,1.21);
    for(let j=0;j<4;j++){
      const y=63+j*10;
      p.paint(curve([[-6,y+3],[16,y-26],[50,y+12],[80,y-5],[107,y-17],[99,99],[0,99]]),j%2?iron:water);
      p.paint(limb(3+j*7,y-5,1.4,17+j*6,y-6,.6),snow);
    }
    for(let j=0;j<44;j++){
      const x=j*31%107,y=j*73%97;
      p.paint(limb(x,y,.55,x-5,y+9,.48),steel,{tone:1});
    }
    return p;
  },
  kxRoad(){
    const p=sky(far,y=>y/21);
    ridge(p,steel,41,32,4);
    ridge(p,leaf,60,28,12);
    p.paint(flat(0,59,96,37),grass);
    p.paint(shape([[34,53],[42,53],[55,67],[91,96],[20,96],[44,68]]),sand);
    for(const [x,y,k] of [[41,64,.55],[54,73,.8],[43,83,1.18],[70,91,1.56]]){
      person(p,x,y,k,daming,{back:true,hat:iron,spear:true});
    }
    for(const x of [3,12,88,95])p.paint(limb(x,86,2.4,x-4,27,1.3),leather).paint(ellipse(x-4,25,13,21),leaf);
    return p;
  },
  kxGate(){
    const p=sky(dawn,y=>y/24);
    ridge(p,iron,47,15,4);
    p.paint(flat(0,43,96,32),steel,{detail:(x,y)=>Math.floor(y)%5===0?-.8:0});
    for(let x=0;x<96;x+=8)p.paint(flat(x,37,5,7),steel);
    roof(p,48,30,1.12);
    p.paint(ellipse(48,59,10,12),black).paint(flat(38,59,20,17),black);
    p.paint(shape([[37,74],[59,74],[92,96],[2,96]]),sand);
    for(const x of [18,28,73,83])person(p,x,90,1.23,daming,{hat:iron,spear:true,back:true});
    return p;
  },
  kxBastion(){
    const p=coast(far);
    p.paint(shape([[0,68],[34,52],[96,47],[96,96],[0,96]]),sand);
    p.paint(flat(11,33,81,22),leather);
    p.paint(flat(29,21,43,19),ginger);
    for(let x=32;x<=69;x+=8)p.paint(flat(x,25,4,7),night);
    for(let x=12;x<90;x+=7)p.paint(flat(x,31,4,5),leather);
    p.paint(shape([[4,41],[25,36],[50,44],[53,62],[23,69],[1,60]]),ginger);
    p.paint(shape([[25,36],[50,44],[53,62],[23,69]]),leather);
    for(const x of [11,34,43,61,71,81])p.paint(flat(x,x<50?47:40,5,4),night);
    p.paint(limb(53,21,1,53,1,1),iron);
    [daming,snow,water].forEach((ink,i)=>p.paint(flat(54,2+i*4,17,4),ink));
    p.paint(ellipse(62,86,9,9),leather).paint(ellipse(62,86,5,5),bronze);
    p.paint(limb(43,69,6,82,83,8),iron);
    person(p,28,90,1.2,daming,{back:true,hat:steel});
    return p;
  },
};
