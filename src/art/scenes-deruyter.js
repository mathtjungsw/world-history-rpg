import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { person } from './people.js';
import { fire, ridge, sky, waves } from './scene-parts.js';
import { sail } from './scenes-napoleon.js';

const {black,bronze,cream,dawn,far,grass,iron,leaf,leather,rome,sand,sea,silver,snow,steel,umber,water}=INK;
const planks={detail:(x,y)=>Math.floor(y)%6===0||Math.floor(x+y/6*13)%40===0?-.8:.2};
function waterline(ink=steel,sun=66){
  const p=sky(ink,y=>y/24+.1);
  p.paint(ellipse(sun,26,10,10),cream,{tone:1.6});
  waves(p,sea,45);
  for(let i=0;i<9;i++)p.paint(limb(sun-i-2,47+i*4,.7,sun+i+2,47+i*4,.6),silver,{edge:false});
  return p;
}
function man(p,x,y,size,coat=black){
  person(p,x,y,size,coat,{hat:leather});
  for(const dx of [-1,1])p.paint(limb(x+dx*2.4*size,y-16.6*size,.6*size,x+dx*.8*size,y-15.1*size,.6*size),cream);
}
function flag(p,x,y){
  p.paint(limb(x,y,1,x,y+41,1),leather);
  for(const [j,ink] of [rome,snow,water].entries()){
    const v=y+j*5;
    p.paint(curve([[x,v],[x-13,v-2],[x-31,v+2],[x-32,v+8],[x-13,v+4],[x,v+6]]),ink);
  }
}
function strake(p,x,y,z){
  sail(p,x,y,z,INK.republicDR);
  for(const h of [2,6]){
    p.paint(limb(x-21*z,y-h*z,.8*z,x+18*z,y-h*z,.8*z),bronze);
    for(let i=-4;i<=4;i++)p.paint(flat(x+(i*4-2)*z,y-(h+1)*z,2*z,2*z),black);
  }
}
function rail(p,y){
  p.paint(flat(0,y+4,96,96-y),umber,planks);
  for(let x=7;x<96;x+=17)p.paint(limb(x,y-12,2,x,y+3,2.4),leather);
  p.paint(flat(0,y-14,96,4),leather);
}

export const DERUYTER = {
  drWalk(){
    const p=waterline(dawn);
    strake(p,68,56,.64);
    p.paint(flat(0,66,96,30),umber,planks);
    for(const x of [4,26,90])p.paint(limb(x,0,3,x,78,4),leather);
    p.paint(flat(0,4,96,8),leather);
    for(const y of [48,55,63])p.paint(limb(40,y,1,96,y+9,1.7),bronze);
    for(let n=0;n<8;n++){
      const a=Math.PI*n/4;
      p.paint(limb(37,60,1.7,37+19*Math.cos(a),60+19*Math.sin(a),1.4),cream);
    }
    for(let n=0;n<16;n++){
      const a=Math.PI*n/8,b=a+Math.PI/8;
      p.paint(limb(37+19*Math.cos(a),60+19*Math.sin(a),2,37+19*Math.cos(b),60+19*Math.sin(b),2),leather);
    }
    p.paint(ellipse(37,60,4,4),bronze);
    man(p,59,81,1.18,water);
    return p;
  },
  drDitch(){
    const p=sky(far,y=>y/22);
    ridge(p,leaf,51,14,3);
    ridge(p,grass,63,12,4);
    p.paint(shape([[0,71],[35,59],[78,61],[96,69],[96,96],[0,96]]),umber);
    for(let i=0;i<16;i++)p.paint(limb(i*6,69,2,i*6+3,45+(i%3)*3,.5),leather);
    fire(p,71,49,.78);
    man(p,34,84,1.24,water);
    p.paint(limb(21,76,2,52,47,1.3),iron);
    p.paint(limb(56,69,5,79,54,4),iron);
    for(const x of [55,68])p.paint(ellipse(x,76,9,10),leather).paint(ellipse(x,76,3,4),bronze);
    return p;
  },
  drCape(){
    const p=waterline(dawn,32);
    p.paint(shape([[96,12],[79,22],[75,35],[62,42],[59,56],[96,54]]),umber);
    p.paint(shape([[96,20],[88,23],[80,44],[72,51],[96,54]]),leather);
    sail(p,16,52,.44,rome);
    strake(p,45,77,1.08);
    return p;
  },
  drRoad(){
    const p=waterline(water,72);
    sail(p,75,53,.62,leaf);
    strake(p,33,61,.78);
    p.paint(shape([[0,58],[96,78],[96,96],[0,96]]),sand,planks);
    for(const [x,y] of [[9,75],[18,85],[29,79],[9,64],[72,92]]){
      p.paint(flat(x-7,y-10,15,13),leather);
      p.paint(limb(x-6,y-9,1,x+7,y+2,1),bronze);
    }
    man(p,50,81,1.25,rome);
    man(p,62,80,1.2);
    return p;
  },
  drWindow(){
    const p=waterline(dawn,45);
    sail(p,36,52,.45,water);
    for(const x of [0,77])p.paint(flat(x,0,19,96),leather);
    for(const x of [19,48,77])p.paint(limb(x,0,1.6,x,62,1.6),umber);
    for(const y of [9,33,58])p.paint(flat(15,y,66,3),leather);
    p.paint(flat(0,61,96,35),umber,planks);
    man(p,63,74,1.66);
    p.paint(shape([[27,67],[47,69],[58,84],[24,82]]),cream);
    for(const y of [71,74,77])p.paint(limb(30,y,.6,46,y+1,.5),leather);
    p.paint(ellipse(47,80,3,2),rome);
    p.paint(curve([[32,77],[10,55],[13,44],[27,56]]),silver);
    return p;
  },
  drWake(){
    const p=waterline(steel,46);
    for(const [x,y,z] of [[7,49,.25],[21,51,.38],[34,54,.5],[52,59,.72],[72,70,1.02]])strake(p,x,y,z);
    for(let i=0;i<5;i++)p.paint(limb(60,69+i,1,2+i*4,77+i*4,1.2),silver);
    return p;
  },
  drDeck(){
    const p=waterline(far,68);
    strake(p,75,56,.6);
    rail(p,75);
    p.paint(limb(32,0,3,32,89,6),leather);
    flag(p,52,10);
    for(const x of [1,94])p.paint(limb(32,0,.8,x,74,1),black);
    for(let y=48;y<=58;y+=4)p.paint(limb(27,y,1.4,37,y+1,1),bronze);
    man(p,52,83,1.5);
    p.paint(limb(56,53,1.3,75,48,2),bronze);
    return p;
  },
  drBank(){
    const p=waterline(steel,27);
    for(const [x,y] of [[16,53],[74,60],[45,76],[94,85]]){
      p.paint(ellipse(x,y,27,4),silver);
      p.paint(ellipse(x,y-2,24,3),sand);
    }
    strake(p,47,58,.8);
    p.paint(limb(25,0,1,26,74,1),leather);
    for(let y=11;y<70;y+=11)p.paint(limb(24,y,1.2,27,y+1,1),rome);
    p.paint(shape([[23,73],[28,73],[30,86],[21,86]]),iron);
    return p;
  },
  drFort(){
    const p=waterline(steel,78);
    p.paint(shape([[0,46],[29,38],[62,56],[82,65],[0,76]]),grass);
    p.paint(shape([[0,31],[36,26],[63,34],[56,55],[37,61],[0,54]]),silver,planks);
    p.paint(shape([[36,26],[63,34],[56,55],[37,61]]),iron);
    for(const x of [9,24,43,55])p.paint(limb(x,41,2.5,x+11,39,2),black);
    sail(p,78,63,.48,rome);
    strake(p,57,87,.78);
    return p;
  },
  drSmoke(){
    const p=waterline(far,28);
    sail(p,6,52,.5,rome);
    sail(p,70,55,.82,rome);
    fire(p,62,58,.94);
    strake(p,32,75,1.19);
    for(const [x,y] of [[50,67],[63,65],[78,62],[81,48],[90,59]]){
      p.paint(ellipse(x,y,10,7),silver,{edge:false,tone:.6});
    }
    p.paint(ellipse(49,68,4,2),bronze,{tone:1.5});
    return p;
  },
};
