import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat, roof } from './terrain.js';
import { field, wall } from './scenes-hellas.js';
import { person } from './people.js';
import { pine, hall } from './scenes-goryeo.js';
import { banner, flakes, flame, ridge, sky, starry } from './scene-parts.js';

const {goryeo:jade,jurchen,cream,snow,stone,iron,steel,black,bronze,rome,leather,night,far,hide}=INK;
function valley(dark=false) {
  const p=dark ? starry() : sky(far,y=>1.4+y/42);
  p.paint(ellipse(dark?68:24,17,8,8),dark?snow:cream,{tone:2});
  ridge(p,dark?night:far,42,18,3,0.3);
  ridge(p,dark?iron:steel,51,16,9,-0.2);
  field(p,50,dark?steel:snow,dark?-1.2:0.2);
  return p;
}
function picket(p,x,y,lean=0) {
  p.paint(shape([[x-3,y+30],[x-3+lean,y+6],[x+lean,y],[x+3+lean,y+6],[x+3,y+30]]),leather,{tone:1});
  p.paint(limb(x-1,y+27,0.7,x-1+lean,y+5,0.7),hide);
}

export const CHEOK = {
  ckStrap(){
    const p=sky(leather,y=>1-y/90);
    for(let i=0;i<6;i++) p.paint(flat(i*17,0,16,96),leather,{tone:0.4,detail:(x,y)=>Math.sin(x*1.4+y/11)*0.55});
    p.paint(ellipse(45,49,41,40),bronze).paint(ellipse(45,49,37,36),jade,{tone:-0.4});
    p.paint(ellipse(45,49,28,27),leather,{tone:0.8,detail:x=>x%10===0?-1:0});
    p.paint(limb(24,40,5,65,57,5),iron).paint(limb(33,44,5,56,53,5),hide);
    for(const [x,y] of [[24,40],[65,57],[43,27],[55,29]])p.paint(ellipse(x,y,3,3),bronze).paint(ellipse(x,y,1.8,1.8),black);
    p.paint(curve([[43,27],[52,10],[66,6],[82,10],[92,28],[84,48],[88,55],[79,51],[87,29],[79,15],[65,11],[53,15],[45,30]]),cream);
    p.paint(limb(55,29,1.6,69,16,1.7),cream).paint(limb(69,16,1.7,95,21,1.7),cream);
    p.paint(limb(60,88,2,73,70,1),steel).paint(limb(52,99,4,63,84,4),rome);
    return p;
  },
  ckGate(){
    const p=valley();
    wall(p,42,17,stone,{towers:[7,87]});
    p.paint(flat(30,32,36,29),stone).paint(flat(39,42,18,19),black);
    roof(p,48,22,14,26,13);
    banner(p,jade,31,25,21);
    banner(p,jade,64,25,21);
    p.paint(shape([[39,60],[56,60],[86,96],[15,96]]),hide,{tone:0.8});
    for(const [x,y,s] of [[46,63,0.72],[38,71,1],[55,76,1.2],[29,87,1.5],[65,92,1.6]])person(p,x,y,s,jade,{hat:iron,spear:true});
    p.paint(ellipse(59,82,10,11),bronze).paint(ellipse(59,82,8,9),leather).paint(ellipse(59,82,4,5),steel);
    flakes(p,24,7);
    return p;
  },
  ckPass(){
    const p=valley();
    p.paint(shape([[0,16],[28,37],[37,63],[26,96],[0,96]]),steel,{tone:-1});
    p.paint(shape([[96,9],[65,42],[59,53],[81,96],[96,96]]),iron);
    for(const [x,y] of [[9,53],[24,60],[84,48],[72,68],[6,86],[87,90]])pine(p,x,y,0.95);
    for(const [x,y] of [[32,52],[62,55],[68,74],[25,79]])person(p,x,y,0.95,jurchen,{hat:leather,spear:true});
    banner(p,jade,46,30,32);
    for(const [x,y,s] of [[47,65,0.85],[53,73,1],[42,88,1.45]])person(p,x,y,s,jade,{hat:iron,spear:true});
    flakes(p,40,13);
    return p;
  },
  ckRope(){
    const p=valley(true);
    p.paint(shape([[0,0],[31,0],[42,93],[0,96]]),stone,{tone:-1,detail:(x,y)=>y%9===0||((x+9*Math.floor(y/9))%17===0)?-1:0});
    for(const x of [57,66,75,84])p.paint(ellipse(x,52+Math.sin(x)*2,1,1),cream);
    p.paint(limb(33,0,1.2,47,48,1.1),hide).paint(limb(47,48,1.1,49,87,1),hide);
    person(p,48,64,1.37,iron,{hat:black,pose:'fold'});
    p.paint(limb(50,52,2.6,44,39,2.2),leather).paint(ellipse(44,38,2,2),hide);
    pine(p,86,92,1.37);
    return p;
  },
  ckEmber(){
    const p=sky(rome,y=>-1.9+y/18);
    ridge(p,iron,44,17,6,-0.8);
    field(p,51,leather,-1);
    hall(p,30,56,0.82);
    hall(p,78,57,0.76);
    for(const [x,y,s] of [[70,38,1.2],[52,46,1.7],[23,57,1.5],[35,54,1.1],[64,57,1.7]])flame(p,x,y,s);
    for(const x of [11,81])p.paint(limb(x,17,4,x,96,5),iron,{tone:-1.3});
    p.paint(limb(0,22,4,95,18,4),black);
    person(p,49,89,1.73,jade,{hat:iron});
    p.paint(limb(35,71,1,20,55,1.3),snow);
    for(let i=0;i<14;i++)p.paint(ellipse((i*23)%91,8+(i*29)%81,0.65,1.2),cream);
    return p;
  },
  ckFence(){
    const p=valley();
    hall(p,49,56,0.98);
    person(p,44,67,1.1,rome,{hat:black,robe:true});
    person(p,59,71,1.25,jade,{hat:iron});
    p.paint(limb(62,59,1.3,84,39,1.3),snow);
    for(const x of [1,11,21,31,68,78,88])picket(p,x,63+x%6,x===31?-8:2);
    for(const x of [0,66])p.paint(limb(x,83,2,x+31,83,2),leather);
    p.paint(limb(10,97,4,65,76,4),leather).paint(limb(39,86,1.5,47,83,1.5),hide);
    return p;
  },
};
