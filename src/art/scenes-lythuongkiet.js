import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { person } from './people.js';
import { ridge, sky, waves } from './scene-parts.js';

const {black,bronze,cream,dawn,far,grass,iron,leaf,leather,rome,sand,sea,silver,steel,umber,water}=INK;
const reed={detail:(x,y)=>Math.sin(x*2+y*.2)*.8};
const masonry={detail:(x,y)=>Math.floor(y)%5===0||Math.floor(x+Math.floor(y/5)*6)%13===0?-.9:.2};
function delta(night=false) {
  const p=sky(night?sea:dawn,y=>y/(night?33:16));
  p.paint(ellipse(66,22,9,9),night?silver:cream,{tone:1.4});
  ridge(p,night?iron:far,51,26,30);
  ridge(p,night?black:leaf,62,30,7);
  waves(p,night?sea:water,50,night?-.5:0);
  for(let y=52;y<80;y+=4) {
    const x=64+Math.sin(y*3)*5;
    p.paint(flat(x-y/12,y,y/6,1),night?steel:sand,{edge:false});
  }
  return p;
}
function hull(p,x,y,k,ink,rig=false) {
  p.paint(shape([[x-26*k,y-6*k],[x-15*k,y+3*k],[x+14*k,y+3*k],[x+25*k,y-8*k],[x+8*k,y-4*k],[x-15*k,y-4*k]]),ink);
  if(rig){
    p.paint(limb(x,y-4*k,k,x,y-38*k,k),umber);
    p.paint(curve([[x+1,y-36*k],[x+12*k,y-30*k],[x+16*k,y-7*k],[x,y-9*k]]),cream,reed);
    for(let n=0;n<3;n++)p.paint(limb(x,y-(26-n*7)*k,.6,x+12*k,y-(25-n*7)*k,.6),leather);
    p.paint(shape([[x,y-38*k],[x-14*k,y-34*k],[x,y-31*k]]),rome);
  }
}
function roof(p,x,y,k,ink) {
  for(const a of [-15,15])p.paint(limb(x+a*k,y,k*2,x+a*k,y+23*k,k*2),rome);
  p.paint(curve([[x-30*k,y-8*k],[x-18*k,y-4*k],[x,y-18*k],[x+18*k,y-4*k],[x+30*k,y-8*k],[x+21*k,y+3*k],[x-21*k,y+3*k]]),ink,reed);
  p.paint(limb(x-20*k,y+3*k,1,x+20*k,y+3*k,1),bronze);
}
function reeds(p,x,y,n){
  for(let i=0;i<n;i++){
    const a=x+i*3,b=a+Math.cos(i)*7;
    p.paint(limb(a,y,1,b,y-18-i%4*3,.7),grass);
    p.paint(ellipse(b,y-19-i%4*3,1,4,20),sand);
  }
}
function wall(fallen) {
  const p=delta(fallen);
  p.paint(flat(0,60,96,36),fallen?iron:sand);
  p.paint(flat(0,35,96,33),fallen?black:iron,masonry);
  for(let i=0;i<96;i+=11)p.paint(flat(i,30,7,6),iron);
  p.paint(flat(36,40,23,29),black).paint(ellipse(47,42,11,8),black);
  if(!fallen)roof(p,47,18,.9,sea);
  return p;
}

export const LYTHUONGKIET = {
  ltFord(){
    const p=delta();
    hull(p,51,67,.88,leather);
    person(p,42,63,.7,leaf);
    p.paint(limb(4,82,4,90,96,4),umber);
    for(const x of [18,30,42])p.paint(ellipse(x,81+x*.17,3,5),x===42?rome:leather);
    p.paint(curve([[42,87],[50,83],[53,91],[60,88],[54,94],[49,87]]),rome);
    reeds(p,69,99,9);
    return p;
  },
  ltLast(){
    const p=delta();
    hull(p,62,57,.55,leather);
    person(p,60,54,.44,leaf);
    p.paint(curve([[0,55],[27,64],[35,76],[83,90],[96,96],[0,96]]),grass);
    person(p,18,75,.9,iron);
    person(p,31,81,1,water);
    reeds(p,72,98,8);
    p.paint(limb(0,85,2.5,69,96,2.5),umber);
    for(const x of [12,28,44])p.paint(ellipse(x,85+x*.16,3,4),leather);
    return p;
  },
  ltHall(){
    const p=delta();
    p.paint(flat(0,53,96,43),sand);
    roof(p,48,34,1,sea);
    for(const x of [9,87])p.paint(limb(x,0,6,x,82,6),rome).paint(flat(x-8,73,16,6),bronze);
    p.paint(flat(0,3,96,9),umber);
    p.paint(flat(14,82,67,14),rome).paint(flat(27,77,42,4),bronze);
    person(p,46,76,1,rome);
    return p;
  },
  ltReed(){
    const p=delta();
    hull(p,38,58,.64,iron);
    p.paint(curve([[0,84],[58,59],[96,78],[96,96],[0,96]]),leaf);
    for(let x=7;x<96;x+=7){
      const y=70+Math.sin(x)*3;
      p.paint(limb(x,95,3,x+5,y,2),leather).paint(shape([[x+3,y],[x+6,y-6],[x+7,y]]),sand);
    }
    p.paint(limb(0,82,2,96,79,2),umber);
    reeds(p,0,96,8);
    return p;
  },
  ltSail(){
    const p=delta();
    hull(p,76,58,.55,iron,true);
    hull(p,16,67,.8,leather,true);
    hull(p,52,85,1.5,umber,true);
    return p;
  },
  ltPass(){
    const p=delta();
    ridge(p,grass,83,23,5);
    p.paint(shape([[0,96],[33,71],[61,63],[40,78],[58,96]]),sand);
    for(const x of [0,96])p.paint(curve([[x,0],[(48+x)/2,22],[x*.63+19,52],[(48+x)/2,74],[x,94]]),iron,masonry);
    person(p,35,88,1.25,rome);
    person(p,49,71,.65,leaf);
    return p;
  },
  ltMap(){
    const p=sky(umber,y=>y/68);
    p.paint(shape([[6,12],[85,18],[91,82],[12,88]]),sand,reed);
    p.paint(curve([[23,12],[43,36],[38,58],[72,78],[90,64],[46,53],[49,35],[27,12]]),water);
    for(const [x,y] of [[18,39],[27,49],[58,31],[69,40],[20,65]])
      p.paint(shape([[x-6,y],[x,y-10],[x+6,y]]),leaf);
    for(const [x,y] of [[37,25],[46,46],[55,66]])p.paint(ellipse(x,y,3,3),rome);
    p.paint(limb(0,7,4,90,14,4),leather).paint(limb(7,91,4,96,84,4),leather);
    return p;
  },
  ltPort(){
    const p=delta();
    roof(p,26,38,.8,iron);
    hull(p,82,65,.9,rome,true);
    for(let y=69;y<99;y+=7)p.paint(flat(0,y,49,6),leather,reed);
    person(p,25,82,1.1,leaf);
    p.paint(limb(43,59,3,43,92,3),umber);
    return p;
  },
  ltWall(){
    const p=wall(false);
    for(let y=87;y>=52;y-=6)for(let i=0;i<1+Math.floor((y-52)/8);i++)
      p.paint(ellipse(30+i*11,y,7,4),sand,reed);
    person(p,75,84,1.1,rome);
    return p;
  },
  ltAsh(){
    const p=wall(true);
    p.paint(limb(5,45,3,33,78,3),umber);
    p.paint(flat(31,74,36,16),iron,masonry).paint(ellipse(49,74,18,6),steel).paint(ellipse(49,74,13,4),black);
    p.paint(ellipse(72,86,6,4),cream);
    return p;
  },
  ltMoon(){
    const p=delta(true);
    p.paint(curve([[0,43],[29,48],[43,56],[0,59]]),black);
    roof(p,23,36,.68,black);
    p.paint(limb(27,37,.5,27,44,.5),bronze);
    p.paint(ellipse(27,45,2.5,4),dawn,{tone:1.3});
    p.paint(ellipse(27,45,1.5,2.5),cream);
    hull(p,52,77,1.1,black);
    person(p,42,71,.7,iron);
    reeds(p,6,98,9);
    reeds(p,72,98,8);
    return p;
  },
};
