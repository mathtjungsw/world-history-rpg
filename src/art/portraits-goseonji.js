import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { both, scaled } from './portraits-gimyusin.js';
import { bow, pole } from './portraits-caocao.js';
import { brush } from './portraits-wanggeon.js';
import { cone, felted, iron as furHelm } from './portraits-huoqubing.js';
import { mirror, putou, round, scroll, strapHelm, wingHelm } from './portraits-tang.js';
import { book, spear, sword, wrinkles } from './portraits-saladin.js';
import { braids } from './portraits-mongol.js';

const {black,bronze,cream,dayan,hide,iron,leather,pale,silver,snow,sogd,steel,tan,tang,tubo,turgesh,umber,water}=INK;
const put=ink=>p=>putou(p,ink,bronze);
const helm=(metal,plume)=>p=>strapHelm(p,metal,plume);
const face=more=>person({skin:tan,frame:[22,74,13],brow:1.4,thick:3,lip:3,wear:mirror(steel,bronze),...more});
const blue=p=>{
  wingHelm(p,steel,water,bronze);
  p.paint(shape([[40,23],[48,11],[56,23],[48,30]]),bronze);
  p.paint(shape([[44,22],[48,16],[52,22],[48,26]]),water,{tone:1});
  p.paint(ellipse(47,20,1.5,2),snow);
};
function scarf(p){
  p.paint(curve([[23,70],[50,76],[76,66],[69,79],[39,87],[19,78]]),water);
  p.paint(limb(31,78,3,18,98,5),water,{tone:.6});
  p.paint(ellipse(32,79,5,5),bronze).paint(ellipse(32,79,2,2),cream);
}
function cap(p){
  p.paint(curve([[20,34],[23,16],[38,9],[66,8],[74,28],[63,35],[47,29]]),tubo);
  for(let j=0;j<3;j++)p.paint(limb(23,20+6*j,3.7,71,14+6*j,4),tubo,{tone:j*.4});
  p.paint(limb(26,33,1,68,28,1),bronze);
}
const tall=p=>wingHelm(p,iron,dayan,steel);
export const GOSEONJI = {
  goseonji:face({frame:[21,75,11],brow:1.9,chin:6,open:4.5,lip:4,hat:blue,under:bow,over:both(scarf,spear)}),
  fengGS:face({skin:pale,frame:[17,78,8],open:3,nose:14,chin:7,brow:.7,wear:round(water),hat:put(black),over:both(scroll,brush)}),
  bianGS:face({frame:[24,72,14],skin:pale,brow:.3,open:3,lip:null,thick:2,wear:round(sogd),hat:both(put(black),wrinkles),over:scroll}),
  fumengGS:face({frame:[25,75,17],mouth:'frown',beard:7,lip:5,hair:iron,hat:both(put(tang),wrinkles),over:sword}),
  xiGS:face({brow:2,open:3,chin:3,hat:helm(iron,cream),wear:scaled(iron,leather),over:spear}),
  sellerGS:face({frame:[22,76,15],nose:15,skin:umber,lip:5,beard:6,hair:iron,wear:felted(hide,sogd),hat:both(cone(cream,sogd),wrinkles)}),
  liuGS:face({skin:umber,frame:[24,74,16],open:4,chin:4,hat:helm(iron,tang),wear:scaled(iron,leather),over:sword}),
  zhaoGS:face({brow:1.8,beard:4,hat:helm(steel,water),over:pole}),
  jiangGS:face({frame:[19,72,9],skin:pale,lip:null,open:6,hat:put(leather),under:bow,wear:round(tang)}),
  lanGS:face({frame:[21,76,11],brow:.4,open:3,chin:8,hair:iron,hat:put(water),wear:round(cream),over:book}),
  maGS:face({brow:2,lip:null,hat:furHelm(steel,tang),wear:felted(leather,water),under:bow}),
  chenGS:face({frame:[25,74,18],nose:13,beard:5,hat:helm(steel,silver),wear:mirror(iron,steel),over:sword}),
  daxiGS:face({skin:umber,nose:13,lip:4,hat:both(cone(leather,bronze),braids),wear:felted(hide,tang),under:bow}),
  cliffGS:face({frame:[25,74,17],brow:2.1,beard:5,hat:cap,wear:scaled(iron,tubo),over:sword}),
  passGS:face({brow:.8,open:4,beard:3,hat:cone(cream,water),wear:felted(leather,cream),over:pole}),
  wallGS:face({frame:[20,76,13],mouth:'frown',beard:7,nose:15,hat:cone(sogd,bronze),wear:scaled(bronze,leather),over:sword}),
  riderGS:face({open:3,lip:5,chin:4,hat:both(furHelm(iron,turgesh),braids),wear:felted(turgesh,leather),over:spear}),
  chaseGS:face({brow:2,beard:3,hat:tall,wear:mirror(iron,bronze),under:bow}),
  vanguardGS:face({frame:[23,76,16],nose:14,chin:7,open:3,lip:5,hat:helm(iron,dayan),over:pole}),
};
