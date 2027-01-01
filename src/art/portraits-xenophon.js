import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { robe } from './portrait-parts.js';
import { person } from './portraits-goryeo.js';

const { bronze,cream,chu,iron,steel,leather,hair,black,snow,sea,wa,hide,tan,far,night }=INK;
const spear=p=>{
  p.paint(limb(8,18,2,18,98,2),leather);
  p.paint(shape([[6,0],[14,15],[9,24],[3,16]]),steel);
  for(const y of [24,28,32])p.paint(limb(6,y,1,13,y-1,1),bronze);
};
const bow=p=>{
  p.paint(curve([[4,4],[15,16],[19,40],[14,75],[1,99],[9,64],[14,39]]),leather);
  p.paint(limb(4,4,.7,1,96,.7),cream);
  for(const y of [36,40,44,48])p.paint(limb(12,y,1,19,y,1),bronze);
};
const shield=ink=>p=>{
  p.paint(ellipse(80,100,27,34),bronze).paint(ellipse(80,100,23,30),ink);
  for(const dy of [0,7])for(const [x,y,u,v] of [[62,86,71,79],[71,79,80,86],[80,86,89,79],[89,79,97,86]])
    p.paint(limb(x,y+dy,1.7,u,v+dy,1.7),cream);
};
const helm=(metal,crest)=>p=>{
  p.paint(curve([[14,35],[12,14],[31,1],[54,-3],[78,7],[86,28],[60,17],[36,23]]),crest,
    {detail:(x,y)=>Math.cos(x*.84-y*.48)});
  p.paint(curve([[24,36],[26,20],[39,11],[57,11],[70,22],[73,36],[48,32]]),metal);
  for(const sign of [-1,1]){
    const x=48+sign*23;
    p.paint(curve([[x-3,32],[x+4,30],[x+4,54],[x-sign*7,66],[x-sign*4,47]]),metal);
    p.paint(limb(48,31,2,x,35,2.6),metal,{tone:1.6});
  }
  p.paint(shape([[48,17],[53,24],[48,32],[43,24]]),crest);
};
const hood=(dye,band)=>p=>{
  p.paint(curve([[22,39],[27,18],[48,7],[61,3],[72,8],[64,14],[74,32],[46,30]]),dye);
  p.paint(curve([[65,33],[72,25],[83,46],[80,74],[72,69]]),dye);
  p.paint(curve([[20,40],[22,30],[52,23],[73,27],[75,34],[48,33]]),band);
};
const curls=(color,bald=false)=>p=>{
  p.paint(ellipse(48,28,21,15),bald?INK.skin:color);
  for(let j=0;j<15;j++){
    const a=j*Math.PI/14;
    if(bald&&j>2&&j<12)continue;
    p.paint(ellipse(48+21*Math.cos(a),36-19*Math.sin(a)+j%3,5,6),color,{tone:j%3/2});
  }
};
const guard=(coat,hat,options={})=>person({wear:p=>robe(p,coat),hat,...options});
export const XENOPHON = {
  xenophon:guard(chu,helm(bronze,chu),{under:spear,over:shield(chu),frame:[21,72,12],skin:tan,lip:4,beard:9,brow:1.7,nose:13}),
  andronXE:guard(cream,helm(iron,sea),{under:spear,frame:[18,70,9],mouth:'smile',nose:10,brow:0}),
  bowXE:guard(sea,curls(hair),{under:bow,brow:2,skin:tan,chin:7}),
  footXE:guard(wa,helm(bronze,cream),{frame:[24,72,13],beard:4,over:shield(wa)}),
  medXE:guard(cream,curls(hide,true),{hair:hide,beard:14,brow:0,open:3}),
  lightXE:guard(leather,hood(hide,cream),{skin:tan,under:spear,nose:13,open:3}),
  horseXE:guard(far,helm(steel,wa),{lip:6,brow:1.7,chin:5,under:spear}),
  euryXE:guard(iron,helm(bronze,sea),{beard:6,skin:tan,over:shield(night)}),
  agasXE:guard(wa,helm(iron,cream),{under:spear,brow:2.3,lip:3,nose:15}),
  spartXE:guard(wa,helm(bronze,wa),{beard:10,over:shield(wa),open:3}),
  pikeXE:guard(leather,helm(iron,wa),{chin:6,under:spear}),
  scoutXE:guard(cream,hood(wa,iron),{under:spear,skin:tan,lip:5}),
  archXE:guard(wa,curls(leather),{under:bow,hair:leather,beard:3}),
  aidXE:guard(far,curls(hide),{hair:hide,beard:9,lip:3}),
  kingXE:guard(cream,hood(wa,bronze),{beard:11,lip:4,under:spear}),
  mithXE:guard(wa,hood(cream,wa),{beard:8,frame:[19,74,8],skin:tan,brow:2.3}),
  tissXE:guard(night,hood(far,bronze),{beard:15,lip:6,skin:tan,hair:hide,open:3}),
  hillXE:guard(chu,hood(leather,wa),{under:bow,lip:4,nose:15}),
  rockXE:guard(hide,hood(hide,iron),{under:bow,beard:5,skin:tan}),
  fordXE:guard(iron,hood(wa,cream),{under:spear,beard:8,skin:tan}),
  snowXE:guard(leather,hood(snow,far),{under:spear,beard:14,hair:hide}),
  ridgeXE:guard(hide,curls(hair),{frame:[23,73,14],beard:8,under:spear}),
  woodXE:guard(leather,hood(iron,bronze),{under:spear,lip:6,chin:4,open:3}),
  guardXE:guard(night,curls(hide),{under:bow,hair:hide,lip:6,brow:2}),
  satrapXE:guard(far,hood(cream,sea),{beard:7,under:spear,brow:2}),
  torchXE:guard(wa,hood(leather,cream),{under:bow,beard:4,nose:13}),
  keepXE:guard(steel,hood(wa,leather),{under:bow,beard:9}),
  thebesXE:guard(sea,helm(bronze,black),{under:spear,beard:5,lip:4}),
  socrXE:guard(cream,curls(hide,true),{hair:hide,beard:16,lip:5,brow:-.2,nose:8,frame:[23,72,12]}),
  proxXE:guard(sea,helm(bronze,cream),{chin:8,lip:5,under:spear,skin:tan}),
  cyrusXE:guard(wa,hood(cream,bronze),{lip:3,beard:6,brow:1.6,skin:tan}),
  cheirXE:guard(wa,helm(steel,black),{beard:9,lip:4,under:spear,open:3}),
  seuthXE:guard(night,hood(wa,steel),{lip:6,beard:11,hair:leather,skin:tan}),
  boyXE:guard(chu,curls(hair),{frame:[19,70,11],skin:tan,mouth:'smile',under:spear}),
};
