import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat } from './terrain.js';
import { field, wall } from './scenes-hellas.js';
import { person } from './people.js';
import { banner, flame, hut, ridge, ship, sky, starry, tent, waves } from './scene-parts.js';

const {wu,wei,night,sea,far,water,cream,silver,leather,black,steel,bronze,iron,sand,hide}=INK;
function valley(dusk=false) {
  const p=sky(dusk?wu:far,y=>y/24-0.9);
  p.paint(ellipse(31,24,10,10),cream,{tone:1.6});
  ridge(p,dusk?night:far,38,14,6,0);
  ridge(p,dusk?iron:sea,49,15,13,-0.4);
  waves(p,dusk?night:sea,48);
  return p;
}
function table(){
  const p=tent(wu);
  for(let i=0;i<5;i++)p.paint(flat(0,48+10*i,96,10),leather,{tone:-0.4,detail:(x,y)=>Math.cos(x/7+y*4)*0.4});
  return p;
}
function bell(p,x,y,s) {
  p.paint(ellipse(x,y-s*9,4*s,5*s),bronze).paint(ellipse(x,y-s*9,1.8*s,2.5*s),black);
  p.paint(ellipse(x,y,10*s,10*s),bronze,{tone:1.05});
  p.paint(limb(x-s*9,y,s,x+s*9,y,s),sand);
  p.paint(ellipse(x,y+s*5,2.2*s,2.1*s),black).paint(limb(x,y+s*6,0.7*s,x,y+s*10,0.7*s),black);
  p.paint(ellipse(x-s*4,y-s*5,2*s,s),cream);
}
export const GANNING = {
  gnBell(){
    const p=valley();
    hut(p,74,52,1.22);
    ship(p,'kwaeseon',wu,59,72,0.46);
    p.paint(limb(0,4,4,95,33,3),leather,{detail:x=>Math.sin(x*2)});
    p.paint(curve([[29,10],[15,29],[27,62],[22,90],[42,75],[36,39],[45,14]]),wu,{detail:(x,y)=>(x+y)%11===0?1.6:0});
    p.paint(limb(42,15,1.5,48,37,1.5),bronze).paint(limb(55,19,1.4,69,29,1.3),bronze);
    bell(p,69,36,0.94);
    bell(p,48,50,1.34);
    return p;
  },
  gnPass(){
    const p=valley(true);
    field(p,49,hide);
    p.paint(shape([[34,96],[64,62],[52,48],[62,48],[78,64],[54,96]]),sand);
    for(const x of [0,22,92])p.paint(shape([[x-24,84],[x+2,18],[x+20,70]]),iron,{tone:x===22?-0.4:0.4});
    person(p,55,81,1.5,wu);
    banner(p,wu,43,76,34);
    return p;
  },
  gnRiver(){
    const p=valley();
    ship(p,'nuseon',wu,24,61,0.35);
    ship(p,'kwaeseon',wu,58,81,0.64,true);
    for(const x of [0,6,12,83,91]) p.paint(limb(x,96,1,x+7,68+x%11,0.6),sand);
    return p;
  },
  gnCup(){
    const p=table();
    p.paint(ellipse(50,74,27,7),black,{tone:-1.3});
    p.paint(curve([[27,54],[34,75],[49,78],[65,74],[73,54]]),silver);
    p.paint(ellipse(50,54,23,9),silver,{tone:1.3}).paint(ellipse(50,54,20,6),bronze);
    p.paint(limb(42,52,0.6,53,52,0.8),cream);
    p.paint(limb(7,84,2,31,79,2),iron).paint(shape([[31,78],[78,80],[68,84],[30,83]]),steel);
    return p;
  },
  gnMap(){
    const p=table();
    p.paint(shape([[14,34],[81,34],[87,81],[9,81]]),sand);
    for(const x of [15,81])p.paint(limb(x,31,3,x+(x<30?-5:5),83,4),bronze);
    for(const [x,y,tx,ty] of [[16,65,35,50],[35,50,63,64],[63,64,82,43]])p.paint(limb(x,y,2.3,tx,ty,2.3),sea);
    for(const [x,y] of [[32,43],[54,67],[71,50]])p.paint(shape([[x-5,y],[x,y-6],[x+5,y]]),iron);
    p.paint(limb(48,24,2,56,54,1.4),leather).paint(ellipse(56,54,3,3),black);
    return p;
  },
  gnBox(){
    const p=table();
    for(const [x,y] of [[32,53],[65,64]]){
      p.paint(flat(x-16,y-14,32,26),wu,{tone:-0.8});
      p.paint(flat(x-16,y-15,32,9),bronze).paint(flat(x-13,y-13,26,5),black);
      p.paint(flat(x-4,y-5,8,8),bronze).paint(ellipse(x,y-1,1.7,2),iron);
    }
    return p;
  },
  gnFire(){
    const p=valley(true);
    for(const [x,y] of [[18,56],[66,54],[43,66]]){
      ship(p,'nuseon',wei,x,y,0.42);
      flame(p,x,y-9,1.45);
      for(let i=0;i<6;i++)p.paint(ellipse(x+4*Math.sin(i),y+3+3*i,7-i,0.8),i%2?wu:bronze);
    }
    ship(p,'kwaeseon',wu,73,91,0.43,true);
    return p;
  },
  gnWall(){
    const p=valley();
    field(p,54,hide);
    wall(p,63,21,steel,{towers:[12,47,81]});
    banner(p,wu,43,39,23);
    for(const x of [12,69,83]){
      for(const dx of [-5,5])p.paint(limb(x+dx,77,1.6,x+dx,30,1.6),leather);
      p.paint(flat(x-9,21,18,11),leather);
      p.paint(limb(x-5,70,1,x+5,36,1),leather);
    }
    return p;
  },
  gnShield(){
    const p=tent(wu);
    for(const [x,y] of [[7,13],[89,10]]) {
      const sign=x<40?1:-1;
      p.paint(limb(x,y,2,x+50*sign,85,3),silver);
      p.paint(limb(x+31*sign,79,2,x+52*sign,61,2),bronze);
    }
    p.paint(ellipse(47,57,24,29),bronze).paint(ellipse(47,57,20,25),wu);
    p.paint(ellipse(47,57,12,15),iron).paint(ellipse(47,57,6,7),bronze);
    for(let i=0;i<10;i++)p.paint(ellipse(47+17*Math.cos(i*0.628),57+21*Math.sin(i*0.628),1.45,1.45),cream);
    return p;
  },
  gnDrum(){
    const p=valley(true);
    field(p,58,leather);
    wall(p,55,16,iron);
    for(const x of [32,64])p.paint(limb(x,36,3,x,91,3),leather);
    p.paint(ellipse(47,58,29,27),wu).paint(ellipse(43,56,25,25),cream);
    for(let i=0;i<18;i++)p.paint(ellipse(43+22*Math.cos(i*0.349),56+22*Math.sin(i*0.349),1.3,1.3),bronze);
    p.paint(limb(88,27,2.7,54,54,2.4),leather).paint(ellipse(54,54,6,6),wu);
    return p;
  },
  gnBridge(){
    const p=valley();
    for(const d of [-1,1])p.paint(limb(48+37*d,92,3,48+9*d,47,1.3),leather);
    for(let i=0;i<9;i++)if(i!==3&&i!==4){
      const y=47+i*5;
      p.paint(limb(37-i*3,y,2.4,59+i*3,y,2.4),hide);
    }
    person(p,47,57,1.22,wu);
    p.paint(limb(22,60,2.1,71,64,2.1),leather);
    return p;
  },
  gnStars(){
    const p=starry();
    ridge(p,iron,42,13,2,-1);
    field(p,49,night);
    for(const x of [12,36,58,82])hut(p,x,57,0.72);
    for(let i=1;i<15;i++) flame(p,i*7,49+(i*11)%19,0.38+(i%3)*0.16);
    for(const x of [5,22,72,89]){
      p.paint(limb(x-8,91,3,x+8,60,1),leather).paint(limb(x+8,91,3,x-8,60,1),hide);
    }
    person(p,51,87,1.88,iron,{hat:night});
    return p;
  },
};
