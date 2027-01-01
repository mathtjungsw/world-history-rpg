import { INK } from './palette.js';
import { ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { both, cloak, linen } from './portraits-belisarius.js';
import { quill } from './portraits-jeanne.js';
import { bow, gown, mail, quilt, scarred, sleeve, spear, spires, sword, veils, winds as wrap, wrinkles } from './portraits-saladin.js';
import { cap, herbs, hideShield, hooded, scroll, staff } from './portraits-yusuf.js';

const { saffarid:copper, sea:blue, tan, umber, sand, black, cream, silver, bronze, steel, leather, iron, leaf } = INK;
const face = details => person({ skin:tan, frame:[21,74,12], hair:black, ...details });
function hammer(p) {
  p.paint(limb(75,100,2.5,83,64,2.5),leather,{tone:0.9})
    .paint(shape([[72,59],[96,64],[94,74],[70,69]]),iron,{tone:0.6})
    .paint(limb(74,61,1,93,65,1),silver,{tone:1,edge:false});
}
function clasp(p) {
  p.paint(ellipse(68,84,10,9),bronze,{tone:1}).paint(ellipse(68,84,8,7),copper,{tone:0.6});
  for(const x of [64,68,72])p.line(cream,4,x-1,86,x+1,81,1.2);
}
// 뺨 흉터는 할리칸 304쪽. 젊은 시절의 망치와 아미르의 세 줄 장식은 창작이다.
const apprentice = face({frame:[20,73,10],brow:0.8,thick:4,open:5,nose:14,lip:2,wear:linen(sand),hat:cap(blue),over:hammer});
const amir = face({frame:[23,76,13],brow:1.3,thick:5,open:4,nose:14,lip:6,beard:4,under:spear,
  wear:cloak(copper,bronze,mail),hat:wrap(blue,{cap:copper,tail:true}),over:both(scarred(54,54),clasp)});

export const YAQUB = {
  yaqub:(p,team)=>(p.age==='young'?apprentice:amir)(p,team),
  amrYS:face({frame:[22,73,11],brow:0.5,open:5,nose:14,lip:5,beard:2,mouth:'smile',wear:hooded(leather,sand),hat:wrap(sand,{cap:blue}),under:staff}),
  wasifYS:face({frame:[18,77,7],brow:-0.3,open:4,nose:15,lip:4,beard:6,hair:iron,wear:gown(blue),hat:wrap(cream),under:quill,over:scroll}),
  potterYS:face({frame:[24,74,15],skin:umber,brow:0.4,thick:5,open:3,nose:14,hair:silver,beard:7,wear:linen(leather),hat:cap(sand,silver),over:both(wrinkles,hammer)}),
  captiveYS:face({frame:[18,73,9],brow:-1,open:5,nose:11,mouth:'frown',wear:linen(cream),hat:cap(iron)}),
  motherYS:face({frame:[20,73,9],brow:0.3,open:4,thick:3,lash:true,nose:12,mouth:'frown',wear:hooded(leaf),hat:veils(sand),over:wrinkles}),
  smithYS:face({frame:[24,75,14],brow:0.5,open:4,nose:13,lip:4,beard:5,under:hideShield(blue),wear:quilt(copper,cream),hat:wrap(leather)}),
  bowYS:face({frame:[18,72,8],brow:1,open:4,nose:10,lip:2,under:bow,wear:sleeve(leaf,bronze),hat:cap(copper)}),
  scoutYS:face({skin:umber,brow:0.1,open:4,nose:13,chin:4,lip:4,under:bow,wear:hooded(sand),hat:wrap(blue,{tail:true})}),
  lanceYS:face({frame:[22,75,9],brow:1.4,open:3,nose:14,beard:4,under:spear,wear:quilt(blue,sand),hat:spires(iron,copper)}),
  riderYS:face({skin:umber,brow:1.4,open:5,nose:14,lip:6,beard:2,under:sword,wear:cloak(leather,copper,mail),hat:wrap(cream,{cap:copper})}),
  medicYS:face({frame:[19,75,8],brow:-0.3,open:4,nose:12,hair:silver,beard:5,wear:gown(leaf),hat:wrap(cream,{cap:leaf}),over:both(wrinkles,herbs)}),
  shuratYS:face({brow:1.6,open:3,thick:5,nose:13,beard:6,under:spear,wear:linen(INK.khariji),hat:wrap(cream,{cap:copper,tail:true})}),
  salihYS:face({skin:umber,brow:1.1,open:4,lip:5,beard:5,hair:iron,under:sword,wear:quilt(INK.bost,bronze),hat:wrap(INK.bost,{cap:leather,tail:true})}),
  zunbilYS:face({frame:[23,76,13],brow:0.8,thick:5,open:5,nose:13,lip:6,under:hideShield(INK.zunbil),wear:cloak(INK.zunbil,bronze,mail),hat:cap(INK.zunbil,black,bronze)}),
  ammarYS:face({frame:[21,76,10],brow:1.2,open:4,nose:15,beard:7,hair:silver,under:sword,wear:linen(sand),hat:wrap(INK.khariji,{tail:true}),over:wrinkles}),
  gateYS:face({frame:[23,73,13],open:3,lip:4,nose:12,under:spear,wear:quilt(INK.tahirid,iron),hat:spires(steel,INK.tahirid)}),
  ibrahimYS:face({brow:1.1,open:5,lip:5,nose:13,beard:3,under:sword,wear:cloak(INK.tahirid,silver,mail),hat:spires(iron,bronze)}),
  tawqYS:face({frame:[24,74,16],brow:1.2,open:4,lip:6,nose:14,beard:3,mouth:'smile',under:hideShield(black),wear:quilt(iron,bronze),hat:spires(steel,black)}),
  aliYS:face({frame:[20,76,10],brow:0.6,thick:5,open:3,nose:15,beard:6,hair:iron,under:sword,wear:sleeve(INK.abbasid,bronze),hat:wrap(black,{cap:bronze}),over:wrinkles}),
  balkhYS:face({frame:[22,73,14],brow:1,open:3,nose:11,lip:6,under:bow,wear:quilt(INK.banijur,sand),hat:cap(leather,black,INK.banijur)}),
  heratYS:face({skin:umber,brow:1.5,open:3,beard:4,nose:14,under:bow,wear:linen(cream),hat:wrap(INK.khariji,{cap:iron})}),
  rahmanYS:face({frame:[18,77,9],brow:0.8,open:4,beard:6,nose:16,under:sword,wear:linen(INK.khariji),hat:wrap(sand,{tail:true})}),
  hasanYS:face({frame:[24,76,16],brow:0.5,open:4,beard:6,hair:iron,nose:13,under:sword,wear:cloak(INK.alids,sand,mail),hat:wrap(cream,{cap:INK.alids}),over:wrinkles}),
  forestYS:face({brow:1.3,open:5,beard:2,nose:12,lip:6,under:spear,wear:quilt(INK.alids,leather),hat:cap(leaf,black,sand)}),
  wasilYS:face({skin:umber,brow:0.8,open:4,lip:5,nose:13,beard:6,under:sword,wear:quilt(INK.wasil,sand),hat:wrap(INK.wasil,{cap:sand})}),
  muwaffaqYS:face({frame:[22,77,13],brow:1.2,open:4,thick:5,lip:6,nose:15,beard:5,under:sword,wear:cloak(INK.abbasid,bronze,mail),hat:spires(iron,bronze)}),
  tustarYS:face({frame:[20,74,8],brow:-0.4,open:4,nose:13,beard:4,hair:silver,under:hideShield(leather),wear:quilt(steel,black),hat:spires(iron,steel)}),
};
