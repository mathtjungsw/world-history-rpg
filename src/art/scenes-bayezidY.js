import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { horseBody, horseHead, person, rider } from './people.js';
import { ridge, sky, waves } from './scene-parts.js';

const { far,bronze,cream,steel,sea,iron,night,leather,black,sand,snow,water,hide,grass,dawn,osman,leaf }=INK;
function plain(ground=grass,light=far) {
  const p=sky(light,y=>y/20-.8);
  p.paint(ellipse(72,16,9,9),cream,{tone:1.5});
  ridge(p,steel,39,17,8);
  ridge(p,iron,50,21,7);
  p.paint(flat(0,49,96,47),ground,{detail:(x,y)=>Math.sin(x*.5+y*1.8)*.6});
  return p;
}
function flag(p,x,y,z) {
  p.paint(limb(x,y,z,x,y+40*z,z),leather).paint(ellipse(x,y,2*z,2*z),bronze);
  p.paint(shape([[x,y+2*z],[x-22*z,y+5*z],[x-15*z,y+9*z],[x-24*z,y+15*z],[x,y+12*z]]),osman);
  p.paint(limb(x-6*z,y+4*z,z,x-13*z,y+12*z,z),cream);
}
function turret(p,x,y,z) {
  p.paint(flat(x-8*z,y-22*z,16*z,22*z),hide,{detail:(_,v)=>Math.floor(v)%5===0?-.8:.2});
  p.paint(flat(x+3*z,y-22*z,5*z,22*z),leather);
  for(const dx of [-8,-2,4])p.paint(flat(x+dx*z,y-25*z,4*z,4*z),hide);
  p.paint(flat(x-3*z,y-17*z,2*z,7*z),night);
}
function sail(p,x,y,z) {
  p.paint(shape([[x-12*z,y-5*z],[x+14*z,y-5*z],[x+7*z,y],[x-8*z,y]]),leather);
  p.paint(limb(x,y-2*z,z,x,y-24*z,z),iron);
  p.paint(curve([[x-11*z,y-9*z],[x-4*z,y-25*z],[x+10*z,y-20*z],[x+8*z,y-7*z]]),cream);
}
function horse(p,x,y,z,coat) {
  horseBody(p,x,y,z,coat,{saddle:osman});
  horseHead(p,x,y,z,coat);
}
export const BAYEZID = {
  byCourt(){
    const p=plain(sand,dawn);
    turret(p,45,53,.8);
    for(const x of [0,82]){
      p.paint(flat(x,0,14,96),leather).paint(flat(x,49,14,4),bronze);
      p.paint(flat(x+1,0,3,96),hide);
    }
    p.paint(shape([[0,0],[96,0],[96,40],[79,36],[70,21],[47,9],[24,20],[13,41],[0,41]]),osman);
    p.paint(flat(0,74,96,22),leather);
    horse(p,38,87,2.15,iron);
    p.paint(limb(66,51,.8,72,55,.8),leather).paint(ellipse(71,55,1.4,1.4),bronze);
    const loop=[[72,55],[74,65],[73,73],[69,78],[65,79],[62,77],[60,70],[61,61],[65,54]];
    for(let i=1;i<loop.length;i++)p.paint(limb(...loop[i-1],.56,...loop[i],.56),leather);
    p.paint(ellipse(73,71,1.1,1.3),bronze);
    return p;
  },
  byPlain(){
    const p=plain();
    for(let i=0;i<8;i++)rider(p,i*13-2,51+(i%3)*3,.49,i%2?iron:osman,leather);
    flag(p,22,9,1.5);
    rider(p,57,73,1.5,iron,hide,{hat:steel});
    rider(p,26,91,2.25,osman,black,{hat:snow,run:true});
    return p;
  },
  byGate(){
    const p=plain(hide);
    p.paint(flat(0,31,96,30),sand,{detail:(x,y)=>Math.floor(y)%6===0?-.7:Math.cos(x*.3)*.25});
    p.paint(ellipse(53,49,12,15),night).paint(flat(41,50,24,14),night);
    p.paint(shape([[41,61],[63,61],[95,96],[12,96]]),sand);
    turret(p,26,68,2.1);
    turret(p,78,66,1.9);
    p.paint(limb(42,32,.65,42,54,.65),iron).paint(ellipse(42,53,2,3),cream);
    person(p,14,90,1.6,osman,{hat:iron,spear:true,back:true});
    rider(p,60,81,1.02,osman,leather,{hat:snow});
    return p;
  },
  byFire(){
    const p=plain(leather,night);
    for(const x of [4,29,77]){
      p.paint(shape([[x-17,60],[x,32],[x+22,60]]),hide).paint(shape([[x-7,60],[x,43],[x+4,60]]),night);
      p.paint(limb(x,29,1,x,38,1),black);
    }
    person(p,32,81,1.4,iron,{hat:snow,back:true});
    p.paint(ellipse(57,86,25,6),black);
    for(const [k,c] of [[1,osman],[.78,bronze],[.52,cream]]){
      p.paint(curve([[57-13*k,85],[57-18*k,85-22*k],[57-6*k,85-14*k],[59,85-40*k],
        [57+8*k,85-10*k],[57+15*k,85-26*k],[57+12*k,84],[54,88]]),c,{tone:1});
    }
    for(const [x,y] of [[50,51],[66,44],[62,37],[49,38]])p.paint(ellipse(x,y,.9,1.6),bronze);
    return p;
  },
  byStrait(){
    const p=plain(grass);
    p.paint(flat(9,32,87,12),hide);
    for(let x=10;x<96;x+=14)turret(p,x,44,.76);
    p.paint(ellipse(50,25,11,9),steel).paint(flat(39,25,22,10),sand);
    waves(p,sea,45);
    sail(p,75,56,.63);
    sail(p,43,72,1.35);
    p.paint(shape([[0,62],[24,70],[50,91],[82,96],[0,96]]),iron);
    turret(p,8,75,1.65);
    person(p,26,85,1.2,osman,{hat:snow,back:true});
    return p;
  },
  byWood(){
    const p=plain(leaf,steel);
    p.paint(shape([[41,48],[52,48],[67,64],[51,75],[78,96],[18,96],[49,64]]),water);
    for(const x of [1,16,34,74,91]){
      const y=68+Math.abs(x-45)/2;
      p.paint(limb(x,y,4,x+3,0,2),leather);
      for(let h=0;h<45;h+=16)p.paint(shape([[x-16,h+15],[x+3,h-17],[x+14,h+21],[x,h+14]]),x%2?leaf:iron);
    }
    rider(p,46,84,1.12,osman,black,{hat:steel});
    for(let x=0;x<96;x+=9)p.paint(limb(x,96,2,x-6,78+x%8,.4),grass);
    return p;
  },
  byWater(){
    const p=plain(grass,dawn);
    turret(p,18,47,.87);
    waves(p,water,47);
    sail(p,73,56,.65);
    p.paint(shape([[0,55],[36,65],[84,89],[96,90],[96,96],[0,96]]),sand);
    for(const x of [13,29,45,61])person(p,x,68+x*.42,1.03,iron,{hat:steel,back:true});
    flag(p,21,17,1.4);
    p.paint(limb(3,80,2,78,96,1.5),leather);
    return p;
  },
  byDry(){
    const p=plain(sand,dawn);
    p.paint(shape([[52,49],[57,49],[77,56],[55,65],[94,96],[45,96],[43,65],[67,56]]),hide);
    for(const x of [4,16,27,39,65,77,86])rider(p,x,53+x%6,.54,iron,leather);
    flag(p,78,17,.9);
    horse(p,28,93,2.18,black);
    person(p,68,84,1.38,osman,{hat:snow,back:true});
    p.paint(limb(59,59,.55,60,66,.55),leather).paint(limb(60,66,.55,64,68,.55),leather);
    p.paint(ellipse(61,66,1.1,1.1),bronze);
    return p;
  },
};
