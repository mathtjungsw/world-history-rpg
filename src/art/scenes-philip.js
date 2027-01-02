import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { person } from './people.js';
import { fire, ridge, sky, waves } from './scene-parts.js';

const {black,bronze,cream,dawn,far,grass,iron,leaf,leather,rome,sand,sea,silver,steel,umber,water}=INK;
const blocks={detail:(x,y)=>Math.floor(y)%6===0||Math.floor(x+Math.floor(y/6)*6)%13===0?-.8:.25};
function valley(light=steel){
  const p=sky(light,y=>y/19);
  p.paint(ellipse(66,19,10,10),cream,{tone:1.6});
  ridge(p,far,48,29,3);
  ridge(p,leaf,59,25,23);
  ridge(p,grass,72,27,1);
  return p;
}
function shield(p,x,y,r,ink=rome){
  p.paint(ellipse(x,y,r,r),bronze).paint(ellipse(x,y,r*.8,r*.8),ink);
  p.paint(ellipse(x,y,r*.3,r*.3),bronze,{tone:1});
}
function pillar(p,x,y){
  p.paint(limb(x,4,5,x,y,7),sand,{detail:x=>Math.cos(x*2)*.55});
  p.paint(flat(x-9,y,18,5),cream).paint(flat(x-10,5,20,6),cream);
}
function line(p,x,y,n,size,tilt){
  for(let i=0;i<n;i++){
    const a=x+i*11*size,b=y-i*2;
    person(p,a,b,size,umber,{hat:bronze});
    p.paint(limb(a-3,b+2,.8,a+tilt,b-37*size,.8),leather);
    p.paint(limb(a+tilt,b-37*size,1.3,a+tilt*1.2,b-44*size,.1),silver);
    shield(p,a+2*size,b-8*size,5*size,i%2?water:rome);
  }
}
function masonry(p,x,y,w,h){
  p.paint(flat(x,y,w,h),sand,blocks);
  for(let a=x;a<x+w-5;a+=10)p.paint(flat(a,y-5,6,6),cream,blocks);
}

export const PHILIP = {
  phYard(){
    const p=valley();
    p.paint(flat(0,58,96,38),sand);
    line(p,14,68,6,.92,12);
    for(const x of [7,89])pillar(p,x,83);
    p.paint(flat(0,0,96,8),cream,blocks);
    person(p,32,92,1.4,rome);
    return p;
  },
  phHall(){
    const p=valley(dawn);
    p.paint(flat(0,50,96,46),umber,blocks);
    for(const x of [0,69])p.paint(flat(x,0,27,59),rome,{detail:x=>Math.sin(x*.55)});
    for(const x of [21,75])pillar(p,x,64);
    p.paint(flat(0,0,96,8),leather);
    for(const x of [11,85])shield(p,x,32,9,water);
    person(p,40,64,1.25,cream);
    p.paint(shape([[21,68],[74,68],[96,96],[0,96]]),leather);
    p.paint(flat(30,74,31,12),cream,blocks).paint(ellipse(73,81,6,4),bronze);
    return p;
  },
  phLine(){
    const p=valley(dawn);
    line(p,6,59,9,.73,4);
    line(p,-3,77,8,1.28,23);
    line(p,6,100,5,2.1,43);
    return p;
  },
  phHill(){
    const p=valley();
    p.paint(curve([[-4,88],[26,76],[59,65],[55,52],[65,52],[79,65],[56,81],[52,99],[-5,98]]),sand);
    for(const x of [0,104])p.paint(shape([[x,10],[x+(48-x)*.44,29],[x+(48-x)*.72,96],[x,96]]),iron,blocks);
    for(let i=0;i<4;i++)p.paint(ellipse(13+i*5,39+i*7,6,5),umber);
    line(p,30,94,4,1.13,7);
    return p;
  },
  phRoad(){
    const p=valley(dawn);
    p.paint(shape([[12,96],[57,51],[61,51],[68,96]]),sand);
    for(const x of [5,16,76,87]){
      p.paint(limb(x,75,2,x,31,1),umber);
      p.paint(ellipse(x,39,6,28),leaf,{tone:-1});
    }
    for(let i=0;i<7;i++)person(p,57-i*4,56+i*6,.43+i*.14,i%2?bronze:rome,{hat:iron});
    return p;
  },
  phCamp(){
    const p=valley(far);
    for(const [x,y,z] of [[17,57,18],[78,59,23],[38,77,31]]){
      p.paint(shape([[x-z,y],[x,y-1.45*z],[x+z,y]]),sand);
      p.paint(shape([[x-z*.38,y],[x,y-z],[x+z*.19,y]]),umber);
      p.paint(limb(x,y-1.6*z,1.2,x,y,1.4),leather);
    }
    person(p,50,81,1.3,rome);
    fire(p,68,86,1.1);
    shield(p,25,78,11);
    return p;
  },
  phWall(){
    const p=valley();
    for(let j=0;j<6;j++){
      const x=j*16,y=28+Math.sin(j*1.9)*9;
      p.paint(flat(x,y,19,29),cream,blocks);
      p.paint(shape([[x-2,y],[x+9,y-9],[x+21,y]]),rome);
      p.paint(flat(x+8,y+3,4,7),black);
    }
    masonry(p,0,43,96,31);
    masonry(p,64,21,26,58);
    p.paint(flat(36,48,18,27),umber,blocks);
    for(const x of [5,15])p.paint(limb(x,86,1.3,x+19,35,1.3),leather);
    for(let i=0;i<8;i++)p.paint(limb(6+i*2.5,82-i*6.5,1,16+i*2.5,82-i*6.5,1),leather);
    line(p,33,97,5,1.36,10);
    return p;
  },
  phPort(){
    const p=valley();
    waves(p,sea,44);
    p.paint(limb(52,11,1.3,52,65,1.5),leather);
    p.paint(curve([[18,24],[49,22],[76,18],[86,33],[81,46],[45,52],[24,50],[29,39]]),cream);
    p.paint(limb(15,24,1.1,80,17,1.3),leather);
    p.paint(shape([[6,48],[18,56],[85,54],[90,48],[89,62],[95,65],[23,68],[11,62]]),umber);
    p.paint(ellipse(83,58,3,2),silver).paint(ellipse(84,58,1,1),black);
    for(let x=22;x<79;x+=6)p.paint(limb(x,59,.7,x-12,76,1),bronze);
    return p;
  },
  phForge(){
    const p=sky(umber,y=>y/42);
    p.paint(flat(0,0,96,70),iron,blocks);
    for(const x of [8,18,34,49])p.paint(limb(x,2,2,x-12,98,1.6),leather);
    p.paint(flat(54,26,39,43),black);
    fire(p,73,66,1.6);
    p.paint(flat(0,69,96,27),leather);
    p.paint(limb(18,94,2.6,49,66,2.4),bronze);
    p.paint(limb(37,56,6,56,77,5),iron);
    for(let j=0;j<4;j++)p.paint(ellipse(64+j*7,82+3*(j%2),5,3),bronze,{tone:1.4});
    return p;
  },
  phTheatre(){
    const p=valley(dawn);
    for(let j=0;j<6;j++){
      p.paint(ellipse(48,84,100-j*12,57-j*7),sand,blocks);
      for(let x=0;x<96;x+=6)person(p,x,29+j*7+(x-48)**2/285,.45,j%2?water:rome);
    }
    p.paint(ellipse(48,85,48,17),cream);
    for(const x of [4,92])pillar(p,x,84);
    // 관객에게 걸어가는 뒷모습을 두 호위병 사이에 둔다.
    person(p,48,86,2,cream,{back:true,pose:'open',stride:1.35,legs:sand});
    p.paint(limb(41,44,.7,55,44,.7),bronze);
    p.paint(curve([[40,52],[55,51],[58,62],[64,79],[44,81],[29,77],[38,65]]),cream,
      {detail:(x,y)=>Math.sin((x+y*.27)*1.02)*.4});
    p.paint(curve([[30,75],[44,78],[63,76],[64,79],[44,81],[29,77]]),bronze);
    for(const x of [6,85])shield(p,x,86,14);
    return p;
  },
};
