import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { person } from './people.js';
import { ridge, sky, waves } from './scene-parts.js';

const { far,bronze,cream,steel,sea,chu,iron,night,leather,black,sand,snow,water,hide,grass,dawn,wa }=INK;
const soil=(p,ink,y)=>p.paint(flat(0,y,96,96-y),ink,{detail:(x,v)=>Math.cos(x*.4+v*1.6)*.55});
function valley(light=far,ground=sand){
  const p=sky(light,y=>y/18-.4);
  p.paint(ellipse(67,20,9,9),cream,{tone:1.6});
  ridge(p,far,40,22,7);
  ridge(p,iron,50,15,5);
  soil(p,ground,49);
  return p;
}
function guard(p,x,y,z,ink=chu,pose='down'){
  person(p,x,y,z,ink,{hat:bronze,pose,spear:pose==='down',back:true});
  p.paint(ellipse(x-4*z,y-11*z,5.8*z,6.6*z),bronze).paint(ellipse(x-4*z,y-11*z,4.6*z,5.3*z),ink);
}
function tent(p,x,y,z){
  p.paint(shape([[x-21*z,y],[x,y-25*z],[x+14*z,y-22*z],[x+28*z,y],[x+9*z,y+2*z]]),cream);
  p.paint(shape([[x-21*z,y],[x,y-25*z],[x+10*z,y+2*z]]),sand);
  p.paint(shape([[x-13*z,y],[x,y-20*z],[x+2*z,y+1*z]]),night);
  p.paint(limb(x,y-28*z,z,x,y,z),leather);
}
function flame(p,x,y,z){
  for(const [k,c] of [[1,wa],[.72,bronze],[.4,cream]]){
    const r=z*k;
    p.paint(curve([[x-8*r,y],[x-7*r,y-16*r],[x-2*r,y-11*r],[x+2*r,y-27*r],
      [x+6*r,y-10*r],[x+10*r,y-16*r],[x+8*r,y],[x,y+3*r]]),c,{tone:1});
  }
}
function tower(p,x,y){
  p.paint(flat(x-10,y-37,20,37),leather,{detail:u=>Math.cos(u*1.7)});
  p.paint(flat(x-13,y-33,26,11),hide);
  for(const d of [-7,1,7])p.paint(flat(x+d-2,y-31,4,6),black);
  p.paint(shape([[x-16,y-33],[x,y-48],[x+16,y-33]]),leather);
}
export const XENOPHON = {
  xeTablet(){
    const p=sky(leather,y=>y/40);
    for(let x=7;x<96;x+=20)p.paint(limb(x,0,1,x-7,96,1),black);
    for(const x of [9,48]){
      p.paint(flat(x,19,38,57),bronze).paint(flat(x+3,22,32,51),leather).paint(flat(x+5,25,28,45),night);
      for(let j=0;j<(x===9?7:4);j++){
        const y=31+j*5;
        for(let k=0;k<5-j%3;k++)p.paint(limb(x+8+k*4,y,.7,x+10+k*4,y-2,.6),sand);
      }
    }
    for(const y of [30,60])p.paint(limb(44,y,1.5,50,y,1.5),cream);
    p.paint(limb(32,85,2,84,52,2),bronze).paint(shape([[31,84],[35,86],[22,91]]),steel);
    for(const [x,y] of [[21,12],[27,7],[12,6],[84,80]])p.paint(ellipse(x,y,5,4),bronze);
    return p;
  },
  xeTent(){
    const p=valley(dawn);
    tent(p,72,52,.58);
    tent(p,29,61,1.52);
    person(p,45,71,1.2,cream,{pose:'fold'});
    guard(p,61,72,1.1);
    p.paint(ellipse(52,82,13,9),iron).paint(ellipse(52,78,14,5),black);
    return p;
  },
  xeDust(){
    const p=valley(INK.sand);
    for(let i=0;i<14;i++)guard(p,i*7,52+Math.cos(i)*2,.54,wa);
    for(let i=0;i<7;i++)guard(p,6+i*14,76+Math.sin(i)*3,1.15,i%2?sea:chu);
    return p;
  },
  xeFlame(){
    const p=valley(night,iron);
    for(const x of [7,25,31,73,86])flame(p,x,44+Math.sin(x)*3,.37);
    tent(p,18,61,1);
    guard(p,32,73,1.25,sea);
    guard(p,66,66,1.1,wa);
    p.paint(ellipse(50,75,16,4),black);
    flame(p,50,74,1.45);
    for(let i=0;i<14;i++)p.paint(ellipse(51+Math.sin(i*3)*9,17+i*3,.7,1.4),bronze);
    return p;
  },
  xeCliff(){
    const p=valley(far,hide);
    p.paint(shape([[0,92],[0,6],[27,14],[33,45],[62,50],[32,62]]),iron);
    p.paint(shape([[96,2],[74,28],[69,56],[52,67],[42,96],[96,96]]),leather);
    p.paint(curve([[0,94],[17,67],[64,54],[32,45],[59,46],[71,57],[44,69],[20,96]]),sand);
    for(const [x,y,z] of [[58,56,.5],[48,62,.7],[32,71,.89],[15,83,1.16]])guard(p,x,y,z);
    for(const x of [72,81,89])p.paint(ellipse(x,111-x,5,5),hide);
    return p;
  },
  xeRiver(){
    const p=valley(sea);
    for(const x of [21,37,54,60,71])guard(p,x,51,.64,wa);
    waves(p,water,54);
    p.paint(shape([[0,57],[18,61],[48,79],[78,80],[96,72],[96,96],[0,96]]),sand);
    for(let j=0;j<7;j++)p.paint(ellipse(29+5*j,58+j*3,3,1.4),steel);
    guard(p,26,76,1.3,chu,'point');
    guard(p,52,86,1.1);
    return p;
  },
  xeSnow(){
    const p=sky(steel,y=>y/16);
    ridge(p,far,50,36,7);
    ridge(p,snow,55,28,3);
    soil(p,snow,51);
    for(let j=0;j<9;j++)p.paint(ellipse(23+j*2.7,90-j*3+(j%2)*2,1.6,1),far);
    flame(p,78,46,.4);
    guard(p,63,54,.63);
    person(p,36,67,.9,leather,{sit:true,pose:'fold'});
    guard(p,49,69,1.2,chu,'open');
    for(let j=0;j<93;j++)p.paint(ellipse((j*37)%96,(j*j*17+j*3)%95,.8,.8),snow,{edge:false,tone:2});
    return p;
  },
  xeSea(){
    const p=sky(water,y=>y/14+.6);
    p.paint(ellipse(52,22,10,10),cream,{tone:2});
    waves(p,sea,33,.5);
    for(let j=0;j<8;j++)p.paint(limb(46+Math.sin(j)*6,35+j*2,.6,57+Math.sin(j)*4,35+j*2,.6),snow);
    p.paint(shape([[0,20],[21,38],[36,50],[22,53],[33,59],[0,65]]),far);
    p.paint(shape([[96,34],[80,41],[67,57],[61,59],[96,61]]),iron);
    ridge(p,grass,74,16,14);
    soil(p,leather,72);
    for(let j=0;j<4;j++)for(let i=0;i<=j;i++)p.paint(ellipse(30+8*i-4*j,57+j*5,5,3),hide);
    guard(p,45,72,1.14,chu,'raise');
    guard(p,62,76,1.04,wa,'open');
    guard(p,74,72,.84,sea,'point');
    return p;
  },
  xeTimber(){
    const p=valley();
    tower(p,49,57);
    for(let x=0;x<96;x+=6){
      if(x>40&&x<59)continue;
      const y=48+Math.cos(x)*3;
      p.paint(shape([[x-3,66],[x-3,y],[x,y-6],[x+3,y],[x+3,66]]),leather);
    }
    guard(p,37,78,1.04);
    guard(p,61,81,1.12);
    return p;
  },
  xeGrove(){
    const p=valley(water,grass);
    for(const x of [41,47,54,61])p.paint(flat(x,35,4,18),cream);
    p.paint(shape([[36,35],[53,24],[70,35]]),cream);
    for(const [x,y] of [[14,59],[77,59],[25,69],[84,80]]){
      p.paint(limb(x,y,2,x+3,y-29,1),leather);
      p.paint(ellipse(x+2,y-33,9,16),grass,{tone:-1});
      p.paint(ellipse(x+6,y-29,9,10),grass);
    }
    person(p,49,70,1.06,cream,{back:true,pose:'rest'});
    p.paint(flat(30,64,8,12),snow);
    return p;
  },
};
