import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat } from './terrain.js';
import { banner, flakes, ridge, sky, waves } from './scene-parts.js';
import { galley, horizon, town } from './scenes-hayreddinC5.js';

const {lily,rome:red,cream,sand,snow,stone,iron,steel,black,bronze,sea,leather,night,far,leaf,water,hide}=INK;

// 종횡비가 달라도 매듭과 편지, 바퀴가 가운데 남도록 그린다.
function valley(colour=leaf,evening=false){
  const p=sky(evening?sand:far,y=>.45+y/19);
  p.paint(ellipse(60,26,10,10),cream,{tone:1});
  ridge(p,far,51,25,7);
  ridge(p,colour,66,23,33,-.4);
  p.paint(flat(0,60,96,38),colour,{detail:(x,y)=>Math.sin(2*y+.15*x)*.5});
  return p;
}
function tower(p,x,y,w,h){
  p.paint(flat(x,y,w,h),stone,{detail:(a,b)=>(b%7<1 || (a+Math.floor(b/7)*5)%15<1)?-.8:.3});
  p.paint(flat(x+w-4,y,4,h),iron,{tone:-.4});
  for(let i=x;i<x+w-2;i+=7)p.paint(flat(i,y-4,5,6),stone);
  p.paint(flat(x+w/2-1,y+7,3,9),black);
}
function wheel(p,x,y,r){
  p.paint(ellipse(x,y,r,r),iron).paint(ellipse(x,y,r-2,r-2),leather).paint(ellipse(x,y,r-4,r-4),hide);
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3;
    p.paint(limb(x,y,1.4,x+Math.cos(a)*(r-3),y+Math.sin(a)*(r-3),1.3),leather);
  }
  p.paint(ellipse(x,y,4,4),bronze);
}
function pike(p,x,y,dx,dy){
  p.paint(limb(x,y,1.3,x+dx,y+dy,.9),leather);
  p.paint(shape([[x+dx-2,y+dy],[x+dx*1.16,y+dy*1.16],[x+dx+2,y+dy]]),steel);
}
function table(){
  const p=sky(night,y=>y/45);
  for(let i=0;i<8;i++){
    p.paint(flat(0,i*13,97,12),leather,{tone:-.6,detail:(x,y)=>Math.sin(y*3+x*.13)*.48});
  }
  return p;
}
export const BAYARD = {
  bySew(){
    const p=table();
    p.paint(curve([[-5,10],[13,19],[39,15],[73,4],[98,4],[98,62],[68,64],[23,80],[-5,75]]),lily,
      {detail:(x,y)=>Math.cos(x*.18+y*.05)*.8});
    for(let x=6;x<89;x+=5){
      const y=71-x*.18;
      p.line(cream,3,x,y,x+2,y-3);
    }
    p.paint(limb(-5,68,4.6,100,25,4.6),leather,{tone:.6});
    p.paint(limb(28,54,3.6,67,40,3.6),water);
    for(let i=0;i<3;i++){
      const x=31+16*i,y=53-6.5*i;
      p.paint(limb(x-3,y-5,4,x+3,y+6,4),lily,{tone:.6});
      p.paint(limb(x+2,y-5,2.5,x-2,y+5,2.5),water);
    }
    p.paint(limb(38,86,1.1,76,60,.4),steel);
    p.paint(ellipse(38,86,2,2),snow).line(cream,3,38,86,18,79).line(cream,3,18,79,7,93);
    return p;
  },
  byLetter(){
    const p=table();
    p.paint(shape([[8,24],[70,14],[86,65],[22,80]]),sand);
    p.paint(shape([[8,24],[70,14],[48,52]]),cream);
    p.paint(limb(37,54,2,35,70,2),red).paint(limb(44,53,2,51,68,2),red);
    p.paint(ellipse(42,50,11,10),red).paint(ellipse(42,49,8,7),red,{tone:-.5});
    p.line(sand,4,42,44,42,53).line(sand,4,38,47,42,51).line(sand,4,46,47,42,51);
    p.paint(curve([[58,66],[58,51],[65,33],[91,7],[88,32],[79,42],[84,41],[76,53]]),snow);
    p.paint(limb(49,82,1,81,23,.6),bronze);
    return p;
  },
  byFlood(){
    const p=valley(stone);
    town(p,0,54,42);
    waves(p,sea,53);
    banner(p,lily,36,25,43);
    p.paint(shape([[-1,74],[39,62],[48,67],[36,76],[16,79],[0,87]]),hide);
    for(let i=0;i<46;i++)p.line(snow,2,i*13%100,i*29%81,i*13%100-4,i*29%81+11,.4);
    return p;
  },
  byBridge(){
    const p=valley(hide,true);
    tower(p,57,26,22,25);
    waves(p,sea,48);
    for(let j=0;j<16;j++){
      const y=44+3.5*j,x=64-j*1.8,w=9+j*1.42;
      p.paint(flat(x-w,y,w*2,3.6),j%4?hide:sand);
    }
    p.paint(limb(11,96,2,55,45,1),leather).paint(limb(68,96,2,74,45,1),leather);
    p.paint(limb(31,61,4,60,68,4),iron);
    wheel(p,49,61,13);
    return p;
  },
  byBreach(){
    const p=valley(hide);
    tower(p,0,25,36,39);
    tower(p,62,19,35,43);
    banner(p,red,65,3,18);
    p.paint(shape([[-1,52],[34,35],[46,54],[53,49],[66,31],[96,35],[97,66],[0,65]]),stone);
    for(let i=0;i<27;i++)p.paint(ellipse(25+i*23%49,50+i*11%20,5,3),i%3?stone:iron);
    p.paint(limb(18,78,5,60,63,5),iron);
    wheel(p,28,78,16);
    return p;
  },
  byArch(){
    const p=valley(sand,true);
    town(p,16,57,66);
    p.paint(shape([[24,95],[47,56],[54,56],[86,96]]),hide);
    for(const x of [0,69])tower(p,x,12,28,84);
    p.paint(flat(20,0,59,21),iron);
    for(let i=0;i<11;i++){
      const a=i*Math.PI/10;
      p.paint(ellipse(48+27*Math.cos(a),46-28*Math.sin(a),7,7),stone);
    }
    p.paint(flat(23,47,8,50),leather).paint(flat(65,47,8,50),leather);
    for(const y of [54,75])p.paint(flat(21,y,12,4),iron).paint(flat(63,y,12,4),iron);
    return p;
  },
  byCoast(){
    const p=horizon();
    galley(p,28,32,.76,red);
    town(p,0,51,30);
    p.paint(shape([[0,8],[16,22],[34,61],[44,84],[60,95],[-1,96]]),stone);
    p.paint(shape([[91,20],[76,40],[68,65],[27,96],[96,97],[97,22]]),hide);
    tower(p,73,21,20,27);
    banner(p,lily,16,28,35);
    return p;
  },
  byOlive(){
    const p=valley(sand,true);
    town(p,34,53,48);
    p.paint(shape([[22,96],[74,54],[77,54],[59,97]]),hide);
    for(const [x,y,s] of [[82,65,10],[50,63,6],[20,83,15]]){
      p.paint(limb(x,y,3,x-4,y-2*s,2),leather).paint(limb(x-2,y-s,2,x+s,y-2*s,1),leather);
      for(let i=0;i<5;i++)p.paint(ellipse(x+s*Math.cos(i*2),y-2.4*s+s*.45*Math.sin(i*2),s*.85,s*.8),leaf);
    }
    return p;
  },
  bySnow(){
    const p=valley(snow);
    tower(p,59,32,18,24);
    town(p,25,56,29,iron);
    for(let i=0;i<10;i++){
      const x=58-4*i,y=57+4*i;
      p.paint(ellipse(x,y,1+i*.27,1.4),far).paint(ellipse(x+6+2*i,y,1+i*.27,1.4),far);
    }
    flakes(p,100,12);
    return p;
  },
  byLances(){
    const p=valley(leaf,true);
    banner(p,red,60,25,37);
    for(let i=0;i<9;i++)pike(p,6+i*11,75,9, -30-i*17%23);
    banner(p,lily,24,12,65);
    for(let i=0;i<8;i++){
      pike(p,i*14,92,24,-52+i%3*5);
      p.paint(ellipse(3+i*14,69+i%2*6,8,9),steel).paint(ellipse(3+i*14,87+i%2*6,12,11),i%2?lily:sea);
    }
    return p;
  },
  bySmoke(){
    const p=sky(night,y=>y/16);
    p.paint(ellipse(29,24,9,9),cream);
    ridge(p,sea,60,25,31,-.55);
    banner(p,red,35,21,41);
    for(let i=0;i<7;i++)pike(p,18+i*11,71,-8,-23);
    for(let i=0;i<15;i++){
      const x=i*7,y=56+Math.cos(i)*7;
      p.paint(ellipse(x,y,11,9+i%3*2),i%2?far:stone,{tone:-.7});
    }
    p.paint(flat(0,68,96,30),night);
    for(let x=8;x<90;x+=29){
      p.paint(ellipse(x,75,8,8),iron).paint(ellipse(x,92,13,12),black);
      p.paint(limb(x+6,89,2,x+21,55,1.5),leather).line(steel,3,x+16,71,x+23,52);
      p.paint(ellipse(x+15,73,2,2),bronze);
    }
    return p;
  },
};
