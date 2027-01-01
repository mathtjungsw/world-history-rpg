import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { robe } from './portrait-parts.js';
import { person } from './portraits-goryeo.js';
import { kabuto, laced, horns, crescent } from './portraits-joseon.js';

const { black,iron,steel,bronze,cream,wa,leather,tan,night,sea,silver }=INK;

// 여섯 닢을 둘로 포갠 문양. 마사유키의 부채에도 같은 붉은 끈을 맨다.
function coins(p) {
  for (const x of [37,48,59]) for (const y of [13,24]) {
    p.paint(ellipse(x,y,5.1,5.1),bronze,{tone:1.3});
    p.paint(shape([[x-2,y-2],[x+2,y-2],[x+2,y+2],[x-2,y+2]]),black);
  }
}
function sun(p) {
  p.paint(ellipse(48,17,12,12),bronze,{tone:1}).paint(ellipse(48,17,8,8),wa);
}
function fan(p) {
  p.paint(limb(23,93,2.6,15,58,2.5),bronze);
  p.paint(curve([[21,82],[4,66],[-1,51],[7,41],[16,39],[23,44],[27,55]]),cream);
  for(let i=0;i<4;i++)p.paint(limb(21,82,1,3+i*7,52-Math.sin(i)*9,.7),leather);
  p.paint(ellipse(14,56,6,6),wa).paint(limb(16,81,2,24,79,1),wa);
  p.paint(curve([[20,80],[9,85],[13,96],[16,88],[24,81]]),wa);
}
function bow(p){
  p.paint(curve([[0,2],[7,12],[14,43],[17,78],[14,99],[10,67],[6,34]]),leather);
  for (const y of [17,21,25,72,76]) p.paint(limb(5+y/10,y,1,11+y/10,y-1,1),cream);
}
function match(p) {
  p.paint(limb(8,9,4,19,96,4),iron).paint(limb(10,34,3,16,95,5),leather);
  for (const y of [16,26,39,73])p.paint(limb(4+y*.13,y,1.6,12+y*.13,y-1,1.6),bronze);
}
const helmet=(paint,ironwork,crest=()=>{})=>p=>kabuto(p,paint,ironwork,crest);
const guard=(coat,hat,o)=>person({wear:p=>laced(p,coat,iron),hat,...o});
const cloth=(c)=>p=>{
  p.paint(ellipse(48,21,23,16),black).paint(limb(49,13,5,45,3,4),black);
  p.paint(curve([[22,34],[25,26],[52,27],[72,24],[74,35],[45,38]]),c);
  p.paint(curve([[71,29],[87,31],[92,47],[79,39],[73,55]]),c);
};
export const MASAYUKI = {
  masayuki:person({frame:[21,74,10],skin:tan,brow:2.1,open:3,nose:14,lip:6,chin:11,
    wear:p=>robe(p,wa),hat:helmet(wa,black,coins),over:fan}),
  olderMY:guard(sea,helmet(iron,iron,coins),{frame:[20,72,12],lip:3,chin:5,brow:1.1}),
  itoMY:guard(wa,cloth(cream),{frame:[19,71,9],mouth:'smile',brow:.2,under:bow}),
  spearMY:guard(leather,helmet(iron,leather),{frame:[23,73,14],brow:1.4,skin:tan,lip:4}),
  lineMY:guard(iron,cloth(wa),{frame:[24,72,14],nose:14,beard:5,open:3}),
  shotMY:guard(wa,helmet(wa,iron),{under:match,skin:tan,frame:[20,74,9],nose:10,brow:2.4}),
  horseMY:guard(wa,helmet(leather,wa),{frame:[22,71,11],brow:2,lip:5,chin:4}),
  careMY:person({wear:p=>robe(p,sea),hat:cloth(iron),frame:[20,74,9],brow:-.4,lip:3,chin:9,hair:silver}),
  ridgeMY:guard(steel,helmet(cream,steel,sun),{frame:[20,73,11],beard:5,brow:2.3}),
  rearMY:guard(iron,helmet(sea,black,horns),{frame:[21,72,13],open:5,brow:2.5,skin:tan,lip:4}),
  nezuMY:guard(sea,helmet(iron,steel),{frame:[23,72,13],open:3,brow:.3,beard:7}),
  toriiMY:guard(iron,helmet(black,iron,crescent),{frame:[22,74,12],nose:15,open:3,lip:5,chin:9}),
  daidojiMY:guard(steel,helmet(steel,night,horns),{frame:[20,74,10],brow:1.8,lip:4,chin:8,under:bow}),
  hillMY:guard(sea,helmet(sea,iron),{under:match,frame:[23,73,12],brow:1.9,beard:4}),
  reedMY:guard(steel,cloth(sea),{frame:[19,70,11],nose:10,brow:2,under:bow}),
  ujikuniMY:guard(black,helmet(steel,black,sun),{frame:[22,74,12],skin:tan,lip:6,beard:6,hair:silver}),
  woodMY:guard(leather,helmet(sea,leather,crescent),{frame:[21,71,12],lip:2,brow:1.5}),
};
