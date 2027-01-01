import { INK } from './palette.js';
export { horizon, galley, quay, town };
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat } from './terrain.js';
import { person } from './people.js';
import { banner, glitter, ridge, sky, starry, waves } from './scene-parts.js';

const {rome:red,cream,sand,snow,stone,iron,steel,black,bronze,sea,leather,night,far,leaf,water,hide}=INK;
function horizon(dark=false) {
  const p=dark?starry():sky(far,y=>0.5+y/30);
  p.paint(ellipse(69,18,8,8),dark?snow:cream,{tone:1.5});
  ridge(p,dark?night:far,41,15,13,-0.4);
  waves(p,dark?night:water,40);
  if(dark)glitter(p,69,40);
  return p;
}
// 내려 긴 선수, 기울어진 활대, 늦은 바람을 받는 삼각돛
function galley(p,x,y,size,colour,furled=false) {
  p.place(size,x,y);
  p.paint(limb(38,53,1.3,37,7,1.2),leather);
  p.paint(limb(17,42,1.1,57,0,1.2),bronze);
  if(!furled)p.paint(curve([[18,43],[55,4],[53,16],[65,39],[40,37]]),cream,
    {tone:0.6,detail:(x,y)=>Math.cos(x/6)*0.7+(Math.floor(x+y*0.4)%9===0?-0.6:0)});
  else p.paint(limb(22,39,2,53,5,1.8),cream);
  p.paint(shape([[37,8],[12,3],[19,8],[10,11],[37,12]]),colour,{tone:1});
  p.paint(shape([[2,40],[17,44],[28,48],[72,48],[91,43],[78,54],[66,58],[12,57]]),leather);
  p.paint(limb(9,46,2,19,36,1.6),bronze).paint(flat(6,35,17,5),colour);
  p.paint(limb(18,49,1,79,49,1),sand);
  p.paint(limb(69,46,2,83,46,1.6),iron);
  for(let i=17;i<71;i+=6){
    p.paint(limb(i,51,0.9,i-9,63,1.1),sand);
    p.line(snow,4,i-13,64,i-6,64,0.7);
  }
  p.place();
}
function quay(p,y) {
  p.paint(flat(-1,y,98,98-y),stone,{detail:(x,j)=>Math.floor((x+j)%16)===0?-1:0});
  for(let i=y+6;i<96;i+=8)p.line(iron,1,0,i,96,i,0.6);
}
function town(p,x,y,w,tile=red) {
  for(let i=x;i<x+w;i+=13) {
    const t=y-11-(i%5);
    p.paint(flat(i,t,13,y-t),cream,{tone:-0.6});
    p.paint(shape([[i-2,t],[i+7,t-6],[i+15,t]]),tile);
    p.paint(flat(i+2,t+2,3,4),sea).paint(flat(i+7,y-7,4,7),leather);
  }
}
function shaft(p,x,y,to,ty,cuts=0) {
  p.paint(limb(x,y,2,to,ty,2.4),sand,{tone:0.7});
  const dx=(to-x)/100,dy=(ty-y)/100;
  p.paint(limb(x+dx*68,y+dy*68,4,to,ty,6),leather,{tone:1});
  for(let n=6;n<6+cuts*4;n+=4)p.line(iron,1,x+dx*n-2*dy,y+dy*n+2*dx,x+dx*n+2*dy,y+dy*n-2*dx,0.7);
}
function writingDesk() {
  const p=horizon();
  for(let j=34;j<100;j+=10)p.paint(flat(-1,j,99,11),leather,{tone:j%3*0.3});
  return p;
}
function fort(p) {
  p.paint(ellipse(43,48,41,8),stone);
  p.paint(flat(15,31,57,18),sand);
  for(const x of [11,55]) {
    p.paint(flat(x,22,20,25),cream);
    for(let i=0;i<18;i+=7)p.paint(flat(x+i,18,6,6),cream);
    p.paint(flat(x+6,29,7,5),black).paint(limb(x+9,32,2.4,x+17,34,2),iron);
  }
  p.paint(ellipse(43,42,5,7),iron).paint(flat(38,42,10,7),iron,{edge:false});
}
export const HAYREDDIN = {
  hrOar(){
    const p=horizon();
    galley(p,19,18,0.46,red);
    p.paint(curve([[-5,58],[19,51],[67,58],[94,77],[74,91],[23,87],[-4,77]]),leather,{tone:1});
    p.paint(curve([[-5,60],[22,55],[64,59],[87,74],[67,83],[18,78]]),iron);
    shaft(p,21,42,54,92,1);
    shaft(p,37,40,77,90);
    return p;
  },
  hrFleet(){
    const p=horizon();
    galley(p,57,26,0.34,sea);
    galley(p,-5,18,0.52,red);
    galley(p,8,16,1.03,red);
    return p;
  },
  hrQuay(){
    const p=horizon();
    town(p,0,42,29);
    galley(p,27,15,0.79,red);
    quay(p,68);
    for(let i=0;i<5;i++)p.paint(ellipse(8+13*i,74+5*(i%2),7,10),i%2?cream:sand);
    person(p,69,80,1.3,sea);
    person(p,83,84,1.3,red);
    return p;
  },
  hrSleeve(){
    const p=writingDesk();
    p.paint(shape([[10,33],[38,24],[63,37],[85,25],[90,36],[69,57],[53,48],[30,79],[8,65]]),red,{tone:1});
    p.paint(limb(45,34,1.6,18,70,1.6),sand).paint(limb(78,32,2,85,42,2),cream);
    p.paint(ellipse(83,27,6,7),cream).paint(ellipse(83,27,3,4),leather);
    p.paint(limb(48,81,0.9,72,62,0.6),steel);
    p.line(cream,4,48,81,77,86,0.7);
    return p;
  },
  hrBanner(){
    const p=horizon();
    town(p,0,44,43);
    galley(p,35,27,0.61,sea);
    quay(p,72);
    banner(p,sea,23,11,72);
    banner(p,red,38,18,59);
    person(p,53,84,1.6,red);
    return p;
  },
  hrRock(){
    const p=horizon();
    fort(p);
    banner(p,red,18,1,22);
    galley(p,37,47,0.56,sea,true);
    return p;
  },
  hrMole(){
    const p=horizon();
    town(p,1,41,24);
    p.paint(shape([[0,90],[2,71],[86,40],[93,45],[42,97]]),stone);
    for(let i=0;i<6;i++){
      p.paint(flat(9+13*i,85-i*8,14,9-i*0.6),i%2?iron:sand);
      person(p,17+i*12,71-i*5,1.15-i*0.11,i%2?leather:cream);
    }
    return p;
  },
  hrVillage(){
    const p=horizon();
    quay(p,50);
    town(p,-4,58,55);
    town(p,52,56,40);
    for(const x of [23,32])p.paint(limb(x,78,1.5,x+19,31,1.5),leather);
    for(let k=1;k<7;k++)p.paint(limb(22+k*3,78-k*7,1,33+k*3,78-k*7,1),sand);
    p.paint(flat(63,66,19,14),leather);
    for(let i=65;i<=80;i+=4)p.paint(flat(i,66,2,16),sand);
    return p;
  },
  hrWell(){
    const p=horizon();
    p.paint(curve([[-4,32],[23,39],[38,58],[97,33],[98,99],[-4,99]]),sand,{tone:1});
    p.paint(flat(23,58,43,19),stone).paint(ellipse(44,57,22,7),cream).paint(ellipse(44,57,17,4),night);
    for(const x of [22,66])p.paint(limb(x,65,2,x,25,2),leather);
    p.paint(limb(15,28,2,72,28,2),leather).paint(ellipse(44,28,5,5),bronze);
    p.paint(limb(44,29,1,44,56,1),leather);
    p.paint(ellipse(71,75,8,8),hide).paint(flat(68,65,6,5),bronze);
    return p;
  },
  hrBench(){
    const p=writingDesk();
    galley(p,49,3,0.45,red,true);
    for(let x=5;x<80;x+=29)p.paint(limb(x,37,3,x+4,89,4),hide);
    p.paint(flat(0,53,98,13),iron);
    shaft(p,11,79,79,21,10);
    shaft(p,39,87,103,31,3);
    for(let i=0;i<6;i++)p.paint(ellipse(14+i*6,55+Math.sin(i)*3,4,3),steel).paint(ellipse(14+i*6,55+Math.sin(i)*3,2,1),night);
    return p;
  },
  hrNight(){
    const p=horizon(true);
    for(let i=0;i<4;i++){
      galley(p,i*24-2,34+i%2*3,0.24,iron,true);
      if(i<2)p.paint(ellipse(24*i+1,43+i*3,1,1),cream,{tone:2});
    }
    galley(p,13,21,0.92,red,true);
    return p;
  },
  hrLetter(){
    const p=writingDesk();
    p.paint(shape([[9,32],[58,22],[80,75],[27,87]]),cream);
    for(let j=0;j<6;j++)p.line(leather,1,22+j*3,40+j*7,50+j*3,34+j*7,0.6);
    p.paint(ellipse(58,69,7,6),red).paint(ellipse(58,69,4,4),bronze);
    p.paint(curve([[55,57],[60,26],[71,14],[86,8],[81,36],[68,48]]),snow);
    p.paint(limb(49,65,0.9,79,19,0.6),leather);
    return p;
  },
  hrPowder(){
    const p=horizon();
    town(p,0,40,34);
    quay(p,60);
    for(const x of [12,38,59]){
      p.paint(flat(x,49,19,29),leather,{tone:1}).paint(ellipse(x+9,49,10,4),sand);
      for(const y of [55,69])p.paint(flat(x-1,y,21,4),iron);
    }
    p.paint(limb(23,70,7,77,52,5),bronze).paint(ellipse(77,52,4,5),night);
    p.paint(ellipse(34,73,11,11),leather).paint(ellipse(34,73,5,5),bronze);
    return p;
  },
  hrWinter(){
    const p=horizon(true);
    galley(p,5,26,0.5,iron,true);
    quay(p,62);
    town(p,40,65,54,iron);
    p.paint(ellipse(23,73,6,6),bronze).paint(ellipse(23,73,3,3),iron);
    p.paint(limb(29,73,1.6,54,79,1.6),bronze).paint(flat(48,78,6,6),bronze);
    return p;
  },
  hrTomb(){
    const p=horizon();
    for(let x=8;x<=40;x+=12)p.paint(ellipse(x,29,5,23),leaf);
    p.paint(ellipse(33,28,16,14),steel).paint(flat(15,28,36,24),cream);
    p.paint(limb(33,15,1,33,8,1),bronze);
    for(const x of [21,31,41])p.paint(flat(x,34,5,10),iron);
    quay(p,52);
    waves(p,sea,60);
    galley(p,34,29,0.73,red);
    return p;
  },
};
