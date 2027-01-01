import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { standing } from './beasts.js';
import { ridge, starry, waves } from './scene-parts.js';
import { earth } from './scenes-chandragupta.js';
import { palm, sun } from './scenes-hellas.js';
import { table } from './scenes-jeanne.js';
import { tentsFar, veiled } from './scenes-shapur.js';
import { daylight, dusk, turban } from './scenes-suleiman.js';
import { adobe, carpet, paper, pennant, snowPeaks, stones } from './scenes-timur.js';
import { jarR, lamp, loaf, oven, river, room, tower } from './scenes-yusuf.js';

const { saffarid:copper, sea:blue, cream, sand, bronze, leather, silver, iron, night, water, adobe:clay, steel }=INK;
const man = (p,x,y,size,coat=copper,cloth=blue,more={}) =>
  turban(p,x,y,size,coat,{cloth,cap:coat,trim:bronze,beard:INK.black,skin:INK.tan,...more});

// 밑에 남긴 세 자국은 그릇과 주인공의 망토를 잇는 게임 속 표식이다.
function bowl(p,x,y,r,full=false) {
  p.paint(curve([[x-r,y],[x+r,y],[x+r*0.73,y+r*0.57],[x,y+r*0.72],[x-r*0.73,y+r*0.57]]),copper,
    {tone:0.45,detail:(u,v)=>Math.cos((u-x)*4/r)*0.86+Math.sin((v-y)*2.1)*0.4})
    .paint(ellipse(x,y,r,r*0.27),bronze,{tone:1.3})
    .paint(ellipse(x,y,r*0.88,r*0.18),full?water:copper,{tone:full?0.4:-0.8,edge:false});
  for(const i of [-1,0,1])p.line(cream,4,x+i*r*0.21-1,y+r*0.49,x+i*r*0.21+1,y+r*0.32,1);
}
function mallet(p,x,y,s) {
  p.paint(limb(x-15*s,y+18*s,1.6*s,x,y,1.5*s),leather,{tone:1.1})
    .paint(shape([[x-7*s,y-3*s],[x-4*s,y-7*s],[x+8*s,y+s],[x+5*s,y+6*s]]),iron,{tone:0.6})
    .paint(limb(x-4*s,y-6*s,0.7*s,x+7*s,y+1.5*s,0.7*s),silver,{tone:1,edge:false});
}
function workshop(last) {
  const p=room({night:last,window:last?night:INK.dawn});
  if(last)lamp(p,48,42);
  else {oven(p,15,59,1.6);jarR(p,86,60,1.3);}
  man(p,last?68:57,78,1.93,last?leather:copper,last?sand:blue,{left:[-9,-10]});
  table(p,49,76,44);
  bowl(p,last?33:60,69,last?22:17,true);
  mallet(p,last?75:34,last?60:53,1.13);
  for(const [k,r] of [[0,1.1],[4,1.4],[9,1.8]])p.paint(ellipse((last?33:60)+3,84+k,r,r*1.34),water,{tone:1});
  return p;
}
function road(pass) {
  const p=daylight();
  if(pass)snowPeaks(p,42);
  else {sun(p,70,21,9);ridge(p,clay,45,15,2); }
  earth(p,45,sand,0.1);
  if(!pass){adobe(p,17,53,0.85);palm(p,9,61,1.2);river(p,57,5,2);}
  for(const x of [45,54])p.paint(limb(x,46,0.25,x*1.65-50,98,1.1),leather,{tone:1.3,edge:false});
  standing(p,65,68,0.88,leather,{saddle:blue});
  standing(p,29,85,1.28,pass?iron:silver,{saddle:copper});
  man(p,48,90,1.34,pass?iron:copper,pass?cream:blue);
  return p;
}
export const YAQUB={
  ysForge:()=>workshop(false),
  ysRim:()=>workshop(true),
  ysRoad:()=>road(false),
  ysPass:()=>road(true),
  ysCamp(){
    const p=dusk();
    ridge(p,leather,48,16,3);
    earth(p,48,clay,-0.2);
    tentsFar(p,[7,29,70,91],57,1.25,sand);
    pennant(p,52,64,52,copper);
    man(p,29,86,1.6);man(p,63,83,1.35,iron,cream);man(p,80,89,1.35,INK.khariji,sand);
    return p;
  },
  ysScales(){
    const p=room({window:blue});
    man(p,18,82,1.6,blue,cream);man(p,79,83,1.6);
    table(p,48,81,45);
    p.paint(limb(48,80,2,48,37,1.5),leather).paint(limb(23,39,1.3,73,33,1.3),bronze);
    for(const [x,y] of [[23,39],[73,33]]){
      for(const dx of [-13,13])p.paint(limb(x,y,0.45,x+dx,y+24,0.45),cream);
      bowl(p,x,y+24,13);
    }
    for(const x of [36,41,46,54,59])p.paint(ellipse(x,78,2.2,1),silver,{tone:1});
    return p;
  },
  ysLamp(){
    const p=room({night:true,window:night});
    carpet(p,68,36,blue);man(p,46,82,1.85,copper,blue,{sit:true,lift:6.4});
    jarR(p,17,86,1.24);bowl(p,46,78,10,true);lamp(p,72,81);
    return p;
  },
  ysLetter(){
    const p=room({window:blue});
    man(p,23,78,1.63);man(p,73,78,1.68,blue,cream,{left:[-9,-8]});
    table(p,48,78,43);paper(p,48,74,36,17);lamp(p,15,75);
    for(const [x,y] of [[31,65],[65,65],[32,82]])p.paint(ellipse(x,y,3.2,2.1),iron);
    p.paint(limb(56,72,0.7,68,49,0.6),cream,{tone:1.1});
    return p;
  },
  ysGates(){
    const p=daylight();sun(p,48,20,10);earth(p,53,sand,0.5);
    for(const x of [17,79]){adobe(p,x,60,1.7);tower(p,x,67,1.6);}
    pennant(p,83,44,32,INK.tahirid);
    man(p,49,72,1.35);man(p,21,95,1.74,leather,cream,{back:true});man(p,77,96,1.82,iron,sand,{back:true});
    return p;
  },
  ysRuin(){
    const p=dusk();ridge(p,clay,41,12,3);earth(p,44,leather,0.6);
    adobe(p,82,51,0.9);stones(p,32,65,31,24,4,clay);
    p.paint(limb(5,41,1.9,48,59,2.6),leather);
    veiled(p,26,86,1.65,INK.leaf,sand);man(p,74,88,1.8);
    bowl(p,45,79,10);stones(p,8,88,12,9,6);
    return p;
  },
  ysCanal(){
    const p=starry();ridge(p,night,37,10,7,-0.5);waves(p,blue,39,-0.5);
    p.paint(shape([[-3,97],[0,66],[69,44],[80,45],[45,97]]),leather,{tone:-0.1});
    for(const [x,y,s] of [[61,51,0.57],[51,57,0.7],[42,66,0.93],[28,77,1.13]])man(p,x,y,s,iron,sand);
    man(p,16,97,1.7);lamp(p,30,85);
    p.paint(limb(58,85,0.7,94,72,0.7),bronze).paint(shape([[92,72],[83,62],[68,68],[74,80]]),copper);
    return p;
  },
  ysBread(){
    const p=room({night:true,window:night});carpet(p,71,48,blue);
    man(p,27,75,1.68,copper,blue,{sit:true,lift:6.4});man(p,68,75,1.5,leather,sand,{sit:true,lift:6.4});
    table(p,48,81,40);loaf(p,37,77,2.3);lamp(p,17,76);
    for(const x of [53,60])p.paint(ellipse(x,76,3.1,3.5),sand,{tone:1});
    p.paint(limb(34,90,1.3,77,86,2),steel,{tone:1}).paint(limb(72,81,1,73,92,1),bronze);
    return p;
  },
};
