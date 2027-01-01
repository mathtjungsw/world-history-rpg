import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat } from './terrain.js';
import { ridge } from './scene-parts.js';
import { sail } from './doria-sail.js';
import { galley, horizon, quay, town } from './scenes-hayreddinC5.js';

const {rome:red,cream,sand,snow,stone,iron,steel,black,bronze,sea,leather,night,far,leaf,water,hide}=INK;
function flag(p,x,y) {
  p.paint(limb(x,y+20,1,x,y-2,1),leather);
  p.paint(flat(x,y,16,10),snow).paint(flat(x+6,y,3,10),red).paint(flat(x,y+4,16,2),red);
}
function lantern(p,x,y) {
  p.paint(shape([[x-9,y],[x-6,y-36],[x+6,y-36],[x+9,y]]),stone);
  p.paint(flat(x-9,y-34,18,3),iron).paint(flat(x-5,y-54,10,20),cream,{tone:-1});
  p.paint(flat(x-7,y-53,14,3),iron).paint(flat(x-4,y-60,8,7),sand,{tone:2});
  p.paint(shape([[x-7,y-60],[x,y-67],[x+8,y-60]]),red);
  for(let t=12;t<48;t+=9)p.paint(flat(x-1,y-t,3,5),night);
}
function ledge(p){
  quay(p,63);
  for(let y=62;y<96;y+=6)p.paint(flat(0,y,96,5),leather,{tone:(y%4)/3});
}
export const DORIA = {
  adLedger(){
    const p=horizon();
    galley(p,47,16,0.45,red);
    ledge(p);
    p.paint(shape([[4,48],[40,52],[46,90],[7,84]]),cream).paint(shape([[40,52],[77,45],[83,85],[46,90]]),sand,{tone:1.2});
    for(let y=56;y<=80;y+=4){
      p.line(leather,1,12,y,33,y+2,0.6);
      p.line(iron,1,51,y+1,64,y-1,0.7);
    }
    for(const x of [70,82])for(const y of [66,76,86])p.paint(ellipse(x,y,5,3),bronze,{tone:1}).line(cream,4,x-2,y-1,x+1,y-1);
    p.paint(limb(30,78,0.8,57,31,1.3),leather).paint(curve([[39,60],[44,39],[64,21],[55,46]]),snow);
    return p;
  },
  adPort(){
    const p=horizon();
    town(p,0,42,47);
    galley(p,4,19,0.9,red);
    quay(p,79);
    for(const x of [13,70])p.paint(flat(x,69,8,17),leather).paint(ellipse(x+4,69,6,3),sand);
    p.paint(limb(17,77,1.3,74,73,1.3),sand);
    return p;
  },
  adLantern(){
    const p=horizon(true);
    town(p,0,52,32);
    p.paint(shape([[0,47],[30,46],[38,64],[0,73]]),iron);
    lantern(p,20,69);
    galley(p,33,39,0.63,red,true);
    for(let i=0;i<7;i++)p.line(sand,4,22-i,73+3*i,26+i,73+3*i,0.8);
    return p;
  },
  adGate(){
    const p=horizon();
    p.paint(flat(0,35,96,62),stone);
    for(let i=0;i<96;i+=11)p.paint(flat(i,28,7,10),stone);
    for(let y=41;y<96;y+=9)p.line(iron,1,0,y,96,y);
    p.paint(ellipse(49,69,20,20),iron).paint(flat(29,69,40,28),night);
    p.paint(ellipse(49,70,15,14),leather).paint(flat(34,70,30,26),leather);
    for(const y of [69,83])p.paint(flat(32,y,34,4),black);
    flag(p,44,10);
    p.paint(limb(18,88,3,75,77,3),sand);
    return p;
  },
  adHill(){
    const p=horizon();
    ridge(p,leaf,64,27,9,-0.5);
    ridge(p,hide,78,21,12,-0.3);
    town(p,22,63,42);
    p.paint(curve([[36,96],[89,82],[66,68],[51,62],[81,70],[95,91],[67,96]]),sand);
    for(let i=0;i<5;i++)p.paint(ellipse(23+i*2,45-6*i,4+i,6),steel,{tone:-1});
    return p;
  },
  adTow(){
    const p=horizon();
    sail(p,48,6,0.65);
    galley(p,-5,33,0.82,red,true);
    p.paint(limb(56,72,1.4,86,49,1.4),sand).paint(limb(65,65,2.3,69,62,2.3),snow);
    p.paint(shape([[68,61],[75,65],[79,75],[66,68]]),snow);
    return p;
  },
  adSail(){
    const p=horizon();
    galley(p,-8,24,0.49,red,true);
    sail(p,16,6,1);
    for(const [x,y] of [[64,63],[81,57],[88,52]])p.paint(ellipse(x,y,6,4),snow,{tone:-0.7});
    return p;
  },
  adFleet(){
    const p=horizon();
    for(const [x,y,k] of [[49,25,0.4],[2,19,0.55],[33,25,0.69],[-6,28,0.96]])galley(p,x,y,k,red);
    return p;
  },
  adNight(){
    const p=horizon(true);
    galley(p,37,21,0.65,black,true);
    galley(p,0,40,0.81,iron,true);
    p.paint(ellipse(69,68,3,4),sand,{tone:1.6});
    return p;
  },
  adChain(){
    const p=horizon();
    galley(p,4,15,0.6,iron,true);
    ledge(p);
    p.paint(limb(0,84,6,96,39,5),sand);
    for(let i=0;i<7;i++){
      const x=12*i+11,y=50+i*6;
      p.paint(ellipse(x,y,10,6),black).paint(ellipse(x,y,6,3),steel);
      p.paint(limb(x+3,y+1,2,x+9,y+5,2),iron);
    }
    return p;
  },
  adStorm(){
    const p=horizon(true);
    galley(p,5,6,0.82,red,true);
    for(let i=0;i<3;i++)p.paint(curve([[-4,82+i*9],[22,29+i*15],[49,77+i*8],[80,45+i*8],[99,61+i*8],[99,99],[-4,99]]),i===0?steel:i===1?water:sea);
    for(let i=0;i<39;i++){
      const y=i*17%88,x=i*31%103;
      p.line(snow,2,x,y,x-6,y+12,0.7);
    }
    return p;
  },
  adHarbor(){
    const p=horizon();
    town(p,0,43,40);
    for(let i=0;i<2;i++)p.paint(shape([[96*i,29],[21+49*i,45],[34+25*i,75],[96*i,98]]),stone);
    galley(p,25,31,0.56,red,true);
    p.paint(limb(13,78,2,40,46,1),sand);
    return p;
  },
  adPalace(){
    const p=horizon();
    galley(p,25,31,0.55,red);
    p.paint(flat(0,78,96,19),sand).paint(flat(0,0,96,10),stone);
    for(const x of [0,81]){
      p.paint(flat(x,9,15,68),cream);
      for(const y of [9,70])p.paint(flat(x-3,y,21,7),stone);
    }
    p.paint(flat(19,46,22,31),leather).paint(flat(22,48,16,24),red).paint(flat(18,70,32,7),leather);
    for(const x of [20,45])p.paint(flat(x,74,4,15),leather);
    return p;
  },
};
