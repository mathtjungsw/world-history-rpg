import { INK } from './palette.js';
import { curve, ellipse, limb } from './pixels.js';
import { person, helm, wrapCap } from './portraits-goryeo.js';
import { both, lamellae } from './portraits-belisarius.js';
import { mirror, putou, round, scroll } from './portraits-tang.js';
import { bow, spear } from './portraits-saladin.js';
import { jacket, paddle, topknot, sash, mukuta, straw, wrapped, herbs, draped, roundShield } from './portraits-jayavarman.js';

// 색과 얼굴은 각색이다. 물결 모양 이마띠와 붉은 세 매듭으로 태위를 구분한다.
const { tan,steel,iron,bronze,cream,black,leaf,leather,rome,sea,water,umber,silver } = INK;
const cap = ink => p => wrapCap(p,ink);
const helmet = (metal,tassel) => p => helm(p,metal,tassel);
function wave(p) {
  p.paint(curve([[19,33],[26,15],[42,8],[48,0],[54,8],[73,16],[78,35],[50,29]]),water,{detail:x=>Math.cos(x*.52)*.5});
  p.paint(curve([[14,24],[35,30],[48,24],[61,30],[82,24],[72,36],[48,33],[23,36]]),bronze,{tone:1.2});
  for(const x of [30,39,57,66])p.paint(ellipse(x,31,1.6,1.7),cream);
  p.paint(ellipse(48,27,5,7),bronze).paint(ellipse(48,27,3,4),rome);
  p.paint(limb(73,32,1.7,83,77,1.2),rome);
  for(const y of [45,55,65])p.paint(ellipse(73+(y-32)*.22,y,3,3),rome,{tone:.7});
}
export const LYTHUONGKIET = {
  lythuongkiet:person({skin:tan,frame:[21,74,12],brow:1.6,open:3,nose:12,wear:both(jacket(water),lamellae(iron)),hat:wave,over:scroll}),
  youngLT:person({skin:tan,frame:[18,71,9],open:5,brow:.1,nose:9,wear:jacket(leaf),hat:topknot()}),
  hienLT:person({skin:tan,frame:[20,75,11],open:3,hair:silver,lip:3,chin:7,wear:round(leaf),hat:cap(iron)}),
  nhanLT:person({frame:[19,72,10],brow:.4,nose:10,wear:round(rome),hat:p=>putou(p,black,bronze)}),
  danLT:person({skin:tan,frame:[23,76,14],lip:5,chin:8,under:spear,wear:mirror(iron),hat:helmet(bronze,leaf)}),
  poleLT:person({skin:tan,frame:[19,75,11],brow:1.4,under:paddle,wear:jacket(leaf),hat:straw}),
  bowLT:person({frame:[19,72,10],open:3,under:bow,wear:lamellae(steel),hat:cap(rome)}),
  guardLT:person({skin:tan,frame:[22,75,13],brow:2,lip:4,wear:lamellae(leather),hat:helmet(iron,leaf),over:roundShield}),
  horseLT:person({frame:[19,74,10],nose:13,under:spear,wear:mirror(steel),hat:helmet(steel,rome)}),
  medicLT:person({skin:tan,frame:[20,72,10],mouth:'smile',brow:.3,wear:round(cream),hat:wrapped(water),over:herbs}),
  scoutLT:person({frame:[21,73,12],brow:1.9,under:bow,wear:jacket(umber),hat:sash(leaf)}),
  fordLT:person({frame:[22,75,13],brow:1.2,lip:3,under:paddle,wear:lamellae(iron),hat:cap(water)}),
  bankLT:person({skin:tan,frame:[20,71,10],open:4,brow:2,under:bow,wear:jacket(water),hat:wrapped(leaf)}),
  hillLT:person({skin:tan,frame:[22,74,12],chin:5,under:spear,wear:jacket(umber),hat:straw}),
  southLT:person({frame:[18,73,10],brow:.6,under:spear,wear:lamellae(bronze),hat:cap(leaf)}),
  boatLT:person({skin:tan,frame:[20,73,9],brow:-.2,mouth:'smile',under:paddle,wear:jacket(rome),hat:wrapped(leather)}),
  childLT:person({frame:[18,70,10],open:5,nose:9,brow:0,mouth:'smile',wear:jacket(water),hat:sash(rome)}),
  scribeLT:person({frame:[20,74,10],brow:.3,lip:3,wear:round(steel),hat:cap(black),over:scroll}),
  boLT:person({skin:tan,frame:[23,74,14],open:3,chin:5,under:spear,wear:lamellae(bronze),hat:mukuta(rome,2)}),
  coastLT:person({skin:tan,frame:[20,76,11],brow:2,lip:4,wear:draped(leaf),hat:wrapped(rome),over:roundShield}),
  cheLT:person({skin:tan,frame:[22,76,13],open:3,brow:1.6,lip:4,wear:jacket(rome),hat:mukuta(water,3)}),
  giacLT:person({skin:tan,frame:[19,73,10],chin:6,brow:2.2,wear:lamellae(iron),hat:sash(umber)}),
  lianLT:person({frame:[21,73,13],brow:1.3,lip:4,wear:mirror(iron),hat:helmet(steel,sea)}),
  zhangLT:person({skin:tan,frame:[22,76,12],brow:2,beard:9,wear:mirror(leather),hat:helmet(iron,rome),under:spear}),
  suLT:person({frame:[19,74,10],open:3,chin:12,hair:silver,lip:4,wear:round(rome),hat:p=>putou(p),over:scroll}),
  wellLT:person({skin:tan,frame:[18,74,8],open:3,brow:-1,wear:jacket(steel),hat:cap(umber)}),
  guoLT:person({frame:[23,75,14],brow:1.7,lip:5,chin:11,wear:mirror(iron,bronze),hat:helmet(iron,cream)}),
  zhaoLT:person({frame:[18,75,10],brow:1.4,beard:8,under:spear,wear:lamellae(steel),hat:helmet(bronze,sea)}),
};
