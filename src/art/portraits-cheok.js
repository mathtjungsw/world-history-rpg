import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { armor, furCoat, robe } from './portrait-parts.js';
import { bokdu, helm, person, wrapCap } from './portraits-goryeo.js';
import { cap, flaps, lamellar, spike } from './portraits-mongol.js';

const {goryeo:jade,jurchen,steel,iron,silver,bronze,leather,tan,snow,cream,rome,sea,hide,hair}=INK;
const plates = metal=>(p,team)=>armor(p,team,metal);
const helmet = (metal,crest)=>p=>helm(p,metal,crest);
const cloth = colour=>p=>wrapCap(p,colour);
const soldier = o=>person({wear:plates(iron),hat:cloth(jade),...o});
const frontier = (metal,o)=>person({wear:p=>lamellar(p,jurchen,metal,hide),hat:p=>flaps(p,leather,hide),...o});
function arrows(p) {
  for(let i=0;i<3;i++){
    const x=5+5*i,y=23-i*4;
    p.paint(limb(x,y,1,x+5,72,1),leather);
    p.paint(shape([[x,y-6],[x+3,y-3],[x+3,y+9],[x,y+6]]),snow);
  }
  p.paint(limb(14,57,8,22,96,6),leather).paint(limb(6,56,1.8,21,53,1.8),bronze);
}
function spear(p) {
  p.paint(limb(88,15,2,78,97,2),leather).paint(shape([[89,0],[94,16],[87,25],[82,14]]),silver);
  p.paint(limb(82,24,2,91,26,2),rome);
}
function guard(p) {
  p.paint(curve([[14,77],[24,68],[46,78],[71,68],[81,78],[64,84],[41,90]]),jade,{tone:0.65});
  p.paint(ellipse(29,78,4,4),bronze,{tone:1});
  p.paint(ellipse(85,96,26,28),bronze).paint(ellipse(85,96,22,24),leather);
  p.paint(ellipse(85,96,13,14),iron).paint(ellipse(85,96,8,9),bronze,{tone:0.8});
  for(const x of [72,81])p.paint(ellipse(x,x===72?81:77,1.6,1.8),hair);
  p.paint(limb(72,81,1.1,81,77,1.1),cream);
}
function sword(p) {
  p.paint(shape([[2,15],[9,23],[19,70],[13,72]]),silver,{tone:1});
  p.paint(limb(8,71,2,24,67,2),bronze).paint(limb(16,70,2.6,21,93,2.4),leather);
}

// 청록색 깃을 여미는 동그란 쇠붙이와 두 구멍 난 방패는 이야기 장면과 같은 소품이다.
export const CHEOK = {
  cheok:soldier({frame:[23,74,14],skin:tan,brow:2.1,thick:3,nose:13,open:5,lip:3,chin:7,
    under:sword,hat:helmet(iron,rome),wear:plates(steel),over:guard}),
  shieldCK:soldier({frame:[24,72,13],skin:tan,brow:1.1,lip:5,beard:3,hat:cloth(leather),over:guard}),
  bowCK:soldier({frame:[19,73,10],brow:1.7,open:5,under:arrows,hat:cloth(sea)}),
  spearCK:soldier({frame:[21,71,10],skin:tan,brow:0.7,nose:12,under:spear,hat:helmet(steel,jade)}),
  aidCK:person({hair:silver,brow:-0.4,lip:3,chin:9,wear:p=>robe(p,cream),hat:cloth(jade)}),
  riderCK:soldier({frame:[22,75,11],brow:1.5,beard:4,hat:helmet(bronze,snow)}),
  scoutCK:soldier({skin:tan,under:arrows,brow:1.6,lip:4,wear:furCoat,hat:cloth(cream)}),
  junminCK:soldier({frame:[23,71,12],skin:tan,lip:3,chin:5,under:arrows,hat:helmet(steel,sea)}),
  gwanjinCK:soldier({frame:[22,73,12],brow:1.9,beard:7,lip:4,under:spear,hat:helmet(iron,cream)}),
  jajiCK:soldier({frame:[19,75,9],skin:tan,lip:4,chin:12,hat:helmet(bronze,jade),wear:plates(steel)}),
  hyangCK:soldier({brow:1.8,thick:3,nose:13,beard:4,lip:4,wear:p=>robe(p,rome),hat:bokdu}),
  junsinCK:soldier({frame:[22,72,12],skin:tan,brow:1.6,thick:3,lip:2,hat:helmet(steel,jade)}),
  fatherCK:person({frame:[23,74,14],skin:tan,brow:0.3,hair:silver,beard:9,lip:4,wear:p=>robe(p,jade),hat:bokdu}),
  chaseCK:frontier(steel,{brow:1.9,beard:4,lip:3,hat:p=>spike(p,iron,rome)}),
  rockCK:frontier(iron,{frame:[24,72,14],skin:tan,thick:3,open:5,beard:7,lip:5}),
  brushCK:frontier(steel,{frame:[21,72,10],brow:1.7,under:arrows,lip:2,wear:furCoat,hat:p=>cap(p,jurchen,hide)}),
  plainCK:frontier(bronze,{brow:2.3,chin:7,nose:14,skin:tan,hat:p=>flaps(p,rome,hide)}),
  sahyeonCK:frontier(iron,{frame:[23,76,11],skin:tan,thick:3,brow:2,beard:6,under:spear,hat:p=>spike(p,steel,cream)}),
  inletCK:frontier(steel,{brow:1.4,lip:5,under:spear,hat:p=>cap(p,leather,cream)}),
  fordCK:frontier(iron,{brow:1.3,open:5,under:arrows,skin:tan,hat:p=>spike(p,bronze,hide)}),
  passCK:frontier(bronze,{frame:[19,71,9],brow:2,chin:5,under:arrows,hat:p=>flaps(p,jurchen,snow)}),
  jakCK:soldier({frame:[23,75,12],brow:2,skin:tan,lip:4,beard:5,under:sword,hat:helmet(steel,rome)}),
  arrowCK:soldier({frame:[18,74,10],brow:1.8,chin:5,under:arrows,hat:cloth(rome),wear:plates(leather)}),
};
