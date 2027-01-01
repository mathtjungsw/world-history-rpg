import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat } from './terrain.js';
import { field, wall } from './scenes-hellas.js';
import { person, rider } from './people.js';
import { pine } from './scenes-goryeo.js';
import { banner, flame, hut, ridge, sky, starry, waves } from './scene-parts.js';

const {castile:red,cream,sand,snow,stone,iron,steel,black,bronze,sea,leather,night,far,horse,leaf}=INK;
function plain(dusk=false) {
  const p=dusk?starry():sky(far,y=>0.7+y/30);
  p.paint(ellipse(73,18,8,8),dusk?snow:cream,{tone:2});
  ridge(p,dusk?night:far,39,18,13,-0.4);
  ridge(p,dusk?iron:leaf,46,13,5,-0.5);
  field(p,45,dusk?iron:sand,dusk?-1:0.4);
  p.paint(curve([[41,46],[52,46],[46,59],[83,97],[22,97],[36,65]]),dusk?steel:cream,{edge:false,tone:-0.3});
  return p;
}
function flag(p,x,y) {
  p.paint(limb(x,85,1.7,x,y,1.2),leather);
  p.paint(shape([[x,y-6],[x+3,y],[x,y+5],[x-3,y]]),steel);
  p.paint(shape([[x,y+3],[x+20,y],[x+43,y+4],[x+53,y+1],[x+41,y+15],[x+52,y+27],[x+24,y+23],[x,y+28]]),red,
    {tone:0.6,detail:i=>Math.sin((i-x)/6)});
  for(let i=2;i<24;i+=4)p.line(cream,4,x+6,y+i+2,x+9,y+i+4,1);
  p.paint(limb(x-10,y+36,1.2,x+7,y+24,2.2),sea);
}
function gate(inside=false) {
  const p=plain();
  wall(p,34,24,stone,{towers:[5,88]});
  p.paint(flat(25,20,46,46),sand,{tone:0.3});
  for(let x=26;x<70;x+=9)p.paint(flat(x,15,7,6),sand);
  p.paint(ellipse(48,44,14,15),iron).paint(flat(34,44,28,22),iron,{edge:false});
  for(const x of [26,65])p.paint(flat(x,34,5,31),bronze);
  if(inside){
    for(let x=34;x<=58;x+=6)p.paint(flat(x,41,6,25),leather,{tone:x%4?0.5:0});
    p.paint(flat(30,50,36,5),iron);
    for(const x of [35,58])p.paint(flat(x,48,3,9),bronze);
    banner(p,red,51,0,22);
  }else{
    for(const x of [14,79])person(p,x,76,1.2,leaf,{hat:iron,spear:true});
  }
  return p;
}
function desk() {
  const p=starry();
  for (const x of [0,78]) {
    p.paint(flat(x,0,18,64),stone,{tone:-0.6});
    flame(p,x+9,33,0.7);
  }
  p.paint(flat(-2,49,100,50),leather,{detail:(x,y)=>y%10===0?-1.2:Math.sin(x/17+y)*0.3});
  return p;
}
function paper(p) {
  p.paint(shape([[25,42],[77,49],[65,91],[10,80]]),cream,{tone:1});
  for(let i=0;i<5;i++)p.line(iron,2,27-i*1.5,51+i*5,68-i*4,56+i*5,1);
}
function seal(p,x,y) {
  p.paint(ellipse(x,y,9,8),red,{tone:0.6}).paint(ellipse(x,y,6,5),red,{tone:1.2});
  p.line(sand,4,x-3,y+3,x,y-4,1.6).line(sand,4,x,y-4,x+3,y+3,1.6);
}
function road() {
  const p=plain();
  pine(p,85,59,1.1);
  rider(p,41,57,0.71,leather,horse);
  rider(p,60,71,1,sea,black);
  rider(p,26,83,1.3,red,cream);
  return p;
}
function keys(p) {
  p.paint(ellipse(34,62,10,10),bronze,{tone:1}).paint(ellipse(34,62,6,6),red);
  for(const [x,y] of [[43,87],[70,76],[72,56]]){
    p.paint(limb(42,66,2,x,y,2),bronze,{tone:1}).paint(limb(x-4,y,1.5,x-6,y+5,2),bronze);
  }
}
export const ELCID = {
  ecSword(){
    const p=plain();
    hut(p,12,56,1.3);
    banner(p,red,73,12,47);
    person(p,48,58,1,red,{hat:steel,spear:true});
    p.paint(flat(0,64,96,34),leather,{detail:(_,y)=>y%8===0?-1:0});
    p.paint(shape([[28,75],[78,59],[92,61],[81,67],[30,83]]),snow);
    p.paint(limb(6,86,3,29,78,3),black).paint(limb(23,67,2,32,90,2),bronze).paint(ellipse(6,86,4,4),bronze);
    p.line(red,4,16,79,24,88,1.5).line(red,4,24,88,44,90,1.5);
    return p;
  },
  ecFlag(){const p=road();flag(p,17,10);return p;},
  ecRoad:road,
  ecGate:()=>gate(),
  ecInner:()=>gate(true),
  ecCrown(){
    const p=desk();
    p.paint(shape([[21,75],[16,44],[34,55],[48,33],[62,55],[80,44],[75,75]]),bronze,{tone:1});
    p.paint(ellipse(48,75,27,6),bronze);
    for(const x of [27,48,69])p.paint(ellipse(x,63,4,5),x===48?red:sea,{tone:1.1});
    return p;
  },
  ecLetter(){const p=desk();paper(p);seal(p,56,78);return p;},
  ecSeal(){
    const p=desk();paper(p);seal(p,39,74);
    p.paint(limb(60,47,4,64,65,4),bronze).paint(ellipse(59,45,9,12),leather).paint(ellipse(65,67,9,5),bronze);
    return p;
  },
  ecCamp(){
    const p=plain(true);
    hut(p,15,52,1);hut(p,76,58,1.4);flame(p,42,65,1.2);
    p.paint(flat(0,75,96,22),leather);
    p.paint(curve([[18,69],[33,94],[63,94],[78,69]]),steel).paint(ellipse(48,69,30,8),snow);
    p.paint(ellipse(48,69,26,5),sea,{tone:1});
    return p;
  },
  ecPines(){
    const p=plain(true);
    for (const x of [10,86,26,69])pine(p,x,58,0.84);
    rider(p,41,76,1.3,red,horse);
    pine(p,78,90,1.5);
    return p;
  },
  ecSmoke(){
    const p=plain(true);
    for(const x of [13,39,72]){
      hut(p,x,58,1);
      for(let i=0;i<4;i++)p.paint(ellipse(x+i*4,36-i*9,6+i,8),steel,{edge:false,tone:-1});
      flame(p,x,53,1.2);
    }
    person(p,45,88,1.7,red,{hat:iron,spear:true});
    return p;
  },
  ecDye(){
    const p=gate();
    p.line(iron,1,0,39,95,42,1.6);
    for(const [x,ink] of [[4,cream],[24,sea],[48,red],[73,bronze]]) {
      p.paint(flat(x,40,18,33),ink,{tone:0.6,detail:i=>Math.sin(i*0.73)});
    }
    p.paint(ellipse(49,89,26,9),leather).paint(ellipse(49,88,21,5),red,{tone:1});
    return p;
  },
  ecMarket(){
    const p=gate();
    for (let x=0;x<96;x+=12)p.paint(shape([[x,36],[x+12,36],[x+11,52],[x+7,55],[x,52]]),x%24?leaf:cream);
    for(const x of [8,85])p.paint(limb(x,48,1.6,x,85,1.6),leather);
    person(p,35,81,1.15,sea,{hat:cream,robe:true,pose:'fold'});
    for(const x of [16,55,78])p.paint(ellipse(x,84,11,14),sand).paint(flat(x-4,69,8,4),leather);
    return p;
  },
  ecSea(){
    const p=plain();
    waves(p,sea,40);
    p.paint(shape([[0,38],[17,42],[41,69],[91,97],[0,97]]),sand);
    for (const x of [57,79]) {
      p.paint(shape([[x-10,48],[x+9,48],[x+5,52],[x-6,52]]),leather);
      p.paint(limb(x,30,1,x,48,1),iron).paint(shape([[x,30],[x+8,44],[x,44]]),cream);
    }
    rider(p,22,78,1,red,horse);
    return p;
  },
  ecKeys(){
    const p=gate();
    p.paint(flat(-1,63,99,34),leather).paint(shape([[6,63],[51,46],[91,57],[79,91],[22,94]]),red,{tone:0.6});
    for(let y=65;y<87;y+=4)p.line(cream,4,20,y,23,y+1,1);
    keys(p);
    return p;
  },
};
