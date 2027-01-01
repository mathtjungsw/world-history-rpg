import { INK } from './palette.js';
import { ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { both, cloak, linen } from './portraits-belisarius.js';
import { coronal, quill } from './portraits-jeanne.js';
import { bow, gown, hairs, mail, mailed, nasals, quilt, scimitar, sleeve, spear, sword, veils, winds, wrinkles } from './portraits-saladin.js';
import { cap, herbs, hideShield, hooded, key, kite, scroll, staff } from './portraits-yusuf.js';

const {castile:red,sea:blue,cream,snow,sand,leather,bronze,steel,black,iron,tan,leaf,silver,ginger,sevilla,aragon,murabit}=INK;
const face = details => person({skin:tan,frame:[21,74,12],open:4,nose:13,hair:leather,...details});
const crown = metal => (p,team) => { mailed(metal)(p,team); coronal(p,bronze); };
const wrap = colour => winds(colour,{tail:true});
function pennant(p) {
  p.paint(limb(12,102,2,15,10,1.4),leather).paint(shape([[15,0],[19,10],[15,14],[11,10]]),steel);
  p.paint(shape([[15,12],[0,15],[-3,34],[16,28]]),red,{tone:1});
  for(let y=16;y<=28;y+=4)p.line(cream,4,9,y,12,y+1,1.1);
}
function sash(p) {
  p.paint(limb(29,79,4,62,102,4),blue,{tone:1});
  p.paint(ellipse(31,81,5,5),bronze,{tone:1}).paint(ellipse(31,81,2,2),red);
}
function skeins(p) {
  for(const [x,c] of [[72,red],[82,blue],[91,cream]]) {
    p.paint(ellipse(x,89,6,15,20),c,{tone:1}).paint(limb(x-6,87,1.5,x+6,91,1.5),sand);
  }
}
// 붉은 깃폭의 바늘땀, 사선으로 두른 푸른 띠는 이 편의 표식이다.
const youth = face({brow:0.6,open:5,nose:14,lip:3,hair:black,beard:1,under:sword,wear:cloak(red,bronze,mail),hat:hairs(black),over:sash});
const lord = face({frame:[22,76,14],brow:1.3,thick:5,nose:15,lip:6,hair:black,beard:6,under:pennant,wear:cloak(red,bronze,mail),hat:nasals(steel,bronze),over:sash});

export const ELCID = {
  elcid:(p,team)=>(p.age==='young'?youth:lord)(p,team),
  sanchoEC:face({brow:0.8,open:5,lip:3,beard:2,wear:cloak(red,snow,mail),hat:crown(steel),under:spear}),
  pedroEC:face({frame:[20,76,10],hair:black,lip:4,beard:3,wear:cloak(aragon,bronze,mail),hat:crown(iron),over:kite(aragon,bronze)}),
  telloEC:face({brow:-0.7,nose:11,open:5,mouth:'smile',wear:hooded(leather,sand),hat:cap(red),under:pennant}),
  nunoEC:face({frame:[20,74,8],brow:0.8,open:3,lip:3,beard:4,under:bow,wear:quilt(leaf,sand),hat:cap(leaf,leather)}),
  lopeEC:face({frame:[23,73,14],brow:1.1,lip:6,hair:silver,beard:2,under:spear,wear:mail,hat:nasals(iron,red),over:wrinkles}),
  inesEC:face({brow:-0.3,open:5,nose:11,wear:gown(blue),hat:veils(cream),over:herbs}),
  gonzaloEC:face({frame:[23,74,13],brow:0.8,lip:5,beard:4,hair:ginger,wear:cloak(steel,bronze,mail),hat:nasals(iron,bronze),under:sword}),
  imanEC:face({skin:INK.umber,hair:black,thick:4,brow:0.6,lip:5,beard:3,under:scimitar,wear:quilt(blue,leather),hat:wrap(sand)}),
  yaraEC:face({frame:[19,72,9],brow:0.9,open:5,lip:2,hair:black,under:bow,wear:linen(leaf),hat:winds(leaf,{cap:cream})}),
  ramiroEC:face({hair:silver,lip:5,beard:6,brow:1.2,wear:cloak(iron,snow,mail),hat:crown(steel),under:sword,over:wrinkles}),
  garciaEC:face({frame:[24,76,15],brow:1.6,thick:5,hair:ginger,lip:5,beard:3,wear:mail,hat:nasals(steel,blue),over:kite(blue,cream)}),
  countEC:face({frame:[18,77,8],brow:0.6,nose:16,hair:ginger,lip:4,beard:5,under:sword,wear:cloak(sand,red,mail),hat:mailed(steel)}),
  zamoEC:face({brow:0.7,lip:2,under:spear,wear:cloak(leaf,bronze,mail),hat:nasals(iron,steel)}),
  routeEC:face({brow:1.1,lip:3,hair:black,under:scimitar,wear:quilt(leather,sand),hat:winds(blue,{cap:steel})}),
  gateEC:face({brow:-0.2,lip:5,beard:4,hair:black,wear:mail,hat:wrap(cream),over:hideShield(leaf)}),
  riojaEC:face({brow:1.4,open:3,lip:4,beard:2,wear:quilt(sand,red),under:spear,hat:mailed(iron)}),
  towerEC:face({frame:[19,75,9],hair:black,brow:1.2,beard:2,wear:linen(sand),under:spear,hat:wrap(leather)}),
  campEC:face({skin:INK.umber,brow:0.9,thick:5,lip:4,hair:black,under:bow,wear:sleeve(murabit,snow),hat:wrap(murabit)}),
  shoreEC:face({skin:INK.umber,brow:0.5,lip:4,beard:4,hair:black,under:spear,wear:quilt(cream,black),hat:wrap(black)}),
  hillEC:face({brow:1.6,nose:14,beard:3,lip:5,wear:cloak(iron,bronze,mail),hat:nasals(steel,leather),under:staff}),
  jimenaEC:face({skin:INK.pale,brow:0.3,open:5,nose:12,wear:cloak(blue,bronze,linen(cream)),hat:veils(red),over:key}),
  diegoEC:face({frame:[19,72,9],brow:0.4,open:5,mouth:'smile',wear:quilt(red,sand),hat:hairs(black),under:sword}),
  mutaminEC:face({hair:black,brow:0.5,thick:4,lip:5,beard:6,wear:sleeve(blue,bronze),hat:winds(cream,{cap:blue,jewel:red,high:1}),over:scroll}),
  qadirEC:face({frame:[19,74,9],brow:-0.7,hair:black,lip:5,beard:1,wear:gown(sevilla),hat:winds(sevilla,{cap:bronze,jewel:cream,tail:true})}),
  judgeEC:face({frame:[23,76,14],brow:1,open:3,lip:6,beard:6,hair:silver,under:staff,wear:gown(black),hat:wrap(cream),over:both(wrinkles,key)}),
  zaynEC:face({brow:0.5,thick:2,open:5,nose:12,wear:linen(red),hat:veils(blue),over:skeins}),
  scribeEC:face({frame:[20,75,10],hair:black,brow:-0.1,lip:4,beard:2,under:quill,wear:gown(leaf),hat:cap(sand,leather),over:scroll}),
};
