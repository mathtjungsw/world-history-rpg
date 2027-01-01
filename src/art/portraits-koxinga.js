import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { robe } from './portrait-parts.js';
import { person } from './portraits-goryeo.js';
import { bow, spear, sword } from './portraits-saladin.js';
import { brigandine, cannon, gun, kettle, winged2 } from './portraits-nurhaci.js';
import { banded } from './portraits-qijiguang.js';
import { cavalier, lobster } from './portraits-gustav.js';
import { brush, oar } from './portraits-wanggeon.js';

const {iron,steel,bronze,leather,cream,black,daming,leaf,water,snow,ginger,tan,hair,umber,pale,qingKX}=INK;
const coat=ink=>p=>robe(p,ink);
const silk=(cloth,band)=>p=>{
  p.paint(curve([[22,41],[18,23],[28,18],[33,4],[56,1],[70,12],[72,33],[59,26],[37,29]]),cloth);
  p.paint(limb(23,29,3,68,25,3),band).paint(limb(25,29,1,66,25,1),cloth);
  p.paint(shape([[26,28],[20,29],[14,59],[25,49]]),cloth);
};
function guan(p){
  silk(black,bronze)(p);
  for(const x of [34,42,50,58])p.paint(limb(x,9,.7,x+3,21,.7),iron);
  p.paint(ellipse(49,26,6,5),bronze).paint(ellipse(49,26,4,3),leaf);
  p.paint(ellipse(48,25,1.6,1.4),snow);
}
function command(p){
  brigandine(daming,bronze)(p);
  p.paint(limb(17,75,3,61,95,4),cream).paint(limb(74,72,4,42,94,4),bronze);
  for(const [x,y] of [[18,79],[26,83],[34,87]])p.paint(ellipse(x,y,2,2),bronze);
}
const coil=pin=>p=>{
  p.paint(ellipse(46,13,16,12),hair).paint(limb(20,18,1,75,10,1),bronze);
  p.paint(ellipse(72,10,5,4),pin);
  p.paint(curve([[23,61],[15,31],[28,17],[51,11],[76,21],[77,48],[69,60],[68,33],[49,24],[29,36]]),hair);
};
const cap=ink=>p=>{
  p.paint(curve([[22,33],[27,18],[45,7],[64,15],[74,34]]),ink);
  p.paint(shape([[14,34],[47,9],[82,35],[48,28]]),daming);
  p.paint(limb(16,33,2,48,29,2),ink).paint(limb(48,29,2,80,34,2),ink);
  p.paint(ellipse(47,8,4,5),bronze);
};
const recruit=(hat,ink,more)=>person({hat,wear:brigandine(ink),skin:tan,...more});
const paper=p=>{
  p.paint(shape([[69,97],[66,68],[89,65],[94,96]]),cream);
  for(let x=72;x<=85;x+=6)p.paint(limb(x,74,.8,x+3,91,.7),iron);
};

function shortHair(p){
  p.paint(curve([[22,47],[20,29],[28,16],[45,10],[65,15],[76,30],[73,48],[67,35],[55,28],[50,35],[45,27],[33,33]]),hair);
  for (const x of [23,73]){
    p.paint(ellipse(x,26,8,9),hair).paint(limb(x-5,33,1.4,x+5,32,1.4),daming);
  }
}
export const KOXINGA = {
  childKX:person({hat:shortHair,wear:coat(daming),frame:[22,69,13],open:5,nose:7,thick:1.6,brow:.4,mouth:'smile'}),
  koxinga:person({frame:[21,76,11],brow:1.6,open:4,nose:13,thick:3,chin:10,lip:7,hat:guan,wear:command,under:sword,over:cannon}),
  shieldKX:recruit(kettle(iron,daming),leather,{frame:[25,73,14],brow:.3,lip:9,beard:5,nose:14}),
  pikeKX:recruit(winged2(steel,daming),iron,{brow:2,open:5,under:spear,chin:4}),
  gunKX:recruit(banded(daming),leaf,{open:3,frame:[19,73,8],over:gun}),
  aidKX:person({hat:silk(leaf,cream),wear:coat(water),hair:steel,chin:15,lip:6,open:3,brow:-.4,over:paper}),
  helmKX:person({hat:banded(water,iron),wear:coat(leather),skin:umber,lip:8,nose:16,thick:3,brow:.1,under:oar}),
  axeKX:recruit(kettle(iron,leaf),daming,{frame:[24,76,15],thick:4,brow:1.6,beard:7,lip:5,under:sword}),
  hongKX:recruit(winged2(bronze,water),daming,{frame:[24,75,14],brow:2,hair:iron,beard:13,lip:8,over:cannon}),
  ganKX:recruit(kettle(steel,bronze),daming,{frame:[24,76,14],brow:2,thick:4,nose:15,lip:8,under:sword}),
  shiKX:recruit(banded(black),iron,{brow:1.6,thick:4,open:3,nose:14,lip:6,under:spear}),
  zhouKX:recruit(winged2(iron,cream),leaf,{brow:1.5,thick:3,chin:7,under:spear}),
  wangKX:recruit(cap(steel),qingKX,{frame:[23,74,11],lip:7,beard:7,under:bow}),
  chenKX:recruit(cap(iron),iron,{frame:[20,78,9],chin:13,lip:6,brow:1.8,open:3,under:sword}),
  scoutKX:recruit(cap(leather),qingKX,{frame:[20,75,11],brow:1.4,open:3,lip:4,under:sword}),
  jinKX:recruit(cap(bronze),water,{frame:[24,76,16],brow:2,thick:3,hair:iron,lip:11,over:cannon}),
  guanKX:recruit(winged2(iron,qingKX),qingKX,{frame:[21,71,10],brow:-.1,open:3,beard:5,lip:6,under:spear}),
  passKX:recruit(kettle(iron,water),qingKX,{frame:[22,75,12],brow:1.3,under:spear}),
  fortKX:recruit(kettle(steel,black),iron,{beard:7,brow:1.8,lip:4,open:3,over:gun}),
  junkKX:recruit(banded(qingKX),water,{frame:[22,74,11],open:3,nose:12,beard:6,under:oar}),
  xuKX:recruit(banded(leaf),leather,{frame:[19,77,11],open:4,chin:13,lip:4,under:bow}),
  stockKX:recruit(kettle(leather,leaf),leaf,{frame:[24,71,13],mouth:'frown',brow:1.6,beard:9,under:sword}),
  haoKX:recruit(winged2(steel,leaf),bronze,{brow:1.5,open:3,nose:14,lip:5,chin:10,over:paper}),
  gunnerKX:person({hat:lobster(steel,bronze),wear:brigandine(iron),hair:ginger,skin:pale,beard:8,lip:8,over:gun}),
  tagawaKX:person({hat:coil(cream),wear:coat(water),open:4,lash:true,mouth:'smile',frame:[20,72,9]}),
  fatherKX:person({hat:silk(iron,leather),wear:coat(leaf),hair:iron,frame:[24,77,12],nose:13,thick:4,lip:6,beard:13,over:paper}),
  yangKX:person({hat:silk(water,black),wear:coat(iron),chin:6,lip:4,open:3,frame:[18,76,8],over:brush}),
  coyKX:person({hat:cavalier(black,cream,leather),wear:coat(iron),skin:pale,frame:[22,75,11],hair:leather,lip:10,chin:7,over:paper}),
  linKX:person({hat:coil(daming),wear:coat(leaf),skin:tan,brow:.2,open:3,lash:true,frame:[23,74,13],over:paper}),
};
