import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { armor, furCoat, hairline, robe, strands } from './portrait-parts.js';
import { person } from './portraits-goryeo.js';
import { bow, locks, spear, sword, veil } from './portraits-saladin.js';

const {bronze,cream,ginger,hair,iron,leaf,leather,pale,palmyra,rome,sand,silver,steel,tan,umber,water,gallicAU}=INK;
const cloth=ink=>p=>robe(p,ink);
const cloak=(ink,metal)=>p=>{
  armor(p,ink,metal);
  p.paint(curve([[-2,102],[4,77],[26,69],[46,73],[30,84],[21,105]]),ink,{tone:.6});
  p.paint(limb(18,79,2,34,92,2),ink,{tone:-1});
  p.paint(ellipse(26,77,6,6),bronze,{tone:1}).paint(ellipse(26,77,3,3),ink);
};
const cropped=ink=>p=>{
  hairline(p,35,ink);
  p.paint(curve([[23,36],[26,17],[38,10],[55,9],[68,17],[73,37],[60,30],[45,27],[34,32]]),ink,{detail:strands,tone:.6});
};
// 주인공 주화의 방사관을 정면으로 돌렸다. 광선의 수와 보석, 머리색은 각색이다.
const radiate=(ink,gem)=>p=>{
  cropped(ink)(p);
  for(let i=-3;i<=3;i++){
    const x=48+7*i, y=27+Math.abs(i);
    p.paint(shape([[x-4,y],[x+2.8*i,1+i*i*1.5],[x+4,y]]),bronze,{tone:1.1});
    p.paint(limb(x,y,.7,x+2*i,8+i*i*1.33,.45),cream);
  }
  p.paint(curve([[23,24],[48,21],[73,24],[72,33],[48,30],[24,33]]),bronze,{tone:1});
  for(let i=-2;i<=2;i++)p.paint(ellipse(48+i*9,26+Math.abs(i),i?1.5:3.2,i?1.5:4),i?cream:gem);
};
const helm=(metal,band)=>p=>{
  for(const x of [23,73])p.paint(limb(x,31,4,x,58,3),metal);
  p.paint(curve([[21,33],[24,17],[36,8],[49,6],[64,10],[72,21],[75,33]]),metal,{tone:.3});
  p.paint(limb(48,8,2,48,30,3),band).paint(limb(20,32,3,76,32,3),band,{tone:.9});
  for(const x of [27,37,48,59,69])p.paint(ellipse(x,32,1.4,1.4),cream);
};
const scarf=(ink,h=hair)=>p=>{
  locks(p,h);
  p.paint(limb(24,28,3,72,32,3),ink,{tone:.6}).paint(limb(68,32,3,76,57,1.5),ink);
};
const board=p=>{
  p.paint(flat(60,67,31,32),leather).paint(flat(63,70,25,24),bronze);
  for(let j=74;j<92;j+=5)p.line(umber,2,67,j,79+j%6,j);
  p.paint(limb(49,94,1,77,73,.5),silver);
};
const cudgel=p=>{
  p.paint(limb(11,22,7,24,99,2),leather,{detail:strands});
  for(const y of [48,53,58])p.paint(limb(12,y,1.2,20,y-2,1.2),sand);
};
const soldier=(ink,metal,more)=>person({wear:cloak(ink,metal),hat:helm(metal,bronze),skin:tan,...more});
const warrior=(ink,h,more)=>person({hair:h,hat:scarf(ink,h),wear:p=>furCoat(p,ink),skin:pale,...more});
const east=(ink,more)=>person({hat:p=>veil(p,ink),wear:cloth(ink),skin:tan,...more});
export const AURELIAN = {
  aurelian:soldier(rome,steel,{hat:radiate(iron,rome),hair:iron,brow:1.8,thick:3,open:3,nose:14,beard:6,lip:4,frame:[21,73,12],under:spear}),
  varroAU:soldier(leather,steel,{brow:.2,beard:4,lip:5,frame:[23,74,13],over:board}),
  marcusAU:soldier(rome,iron,{hat:helm(steel,rome),under:spear,nose:13,brow:2,open:3,chin:7}),
  titusAU:person({hat:cropped(umber),wear:cloth(leaf),open:4,mouth:'smile',frame:[19,73,9],under:bow}),
  surgeonAU:east(cream,{wear:cloth(water),thick:1,brow:.5,lash:true,open:5,frame:[20,70,9]}),
  felixAU:soldier(leaf,steel,{skin:pale,hat:scarf(rome,ginger),lip:5,hair:ginger,beard:6,under:sword}),
  luciusAU:soldier(umber,iron,{hat:cropped(hair),open:5,brow:.2,frame:[23,72,12],mouth:'smile',under:bow}),
  clubAU:soldier(sand,leather,{hat:scarf(cream),wear:cloth(sand),beard:9,lip:6,open:3,frame:[22,75,10],under:cudgel}),
  lakeAU:warrior(leaf,sand,{under:spear,frame:[24,70,14],beard:9,lip:8}),
  riderAU:warrior(water,ginger,{hat:helm(iron,steel),brow:1.8,frame:[21,75,9],lip:7,under:sword}),
  cartAU:warrior(umber,leather,{frame:[23,76,13],beard:11,lip:5,nose:13,open:3}),
  cannabaAU:warrior(iron,silver,{frame:[21,74,9],beard:15,lip:7,thick:3,brow:1.4,under:spear}),
  fordAU:warrior(cream,ginger,{hat:p=>locks(p,ginger),brow:1.7,lip:8,nose:14,under:spear}),
  chiefAU:warrior(leather,iron,{hat:helm(bronze,iron),beard:10,lip:6,under:sword,brow:2.2,open:3}),
  hillAU:warrior(rome,hair,{chin:10,lip:4,nose:9,frame:[18,76,9],under:spear}),
  gateAU:soldier(palmyra,bronze,{hat:helm(bronze,iron),lip:6,chin:4,under:bow,thick:3}),
  slingAU:east(umber,{brow:1.8,nose:12,beard:7,lip:4,frame:[23,72,13],
    over:p=>p.paint(limb(14,42,1,20,88,1),cream).paint(limb(14,42,1,8,86,1),cream).paint(ellipse(14,86,9,5),leather)}),
  towerAU:east(palmyra,{wear:cloak(cream,iron),frame:[20,77,9],nose:14,lip:7,chin:8,under:bow}),
  tetricusAU:soldier(gallicAU,bronze,{hat:radiate(leather,gallicAU),hair:leather,skin:pale,beard:10,lip:5,frame:[19,76,10],brow:.2}),
  rhineAU:soldier(gallicAU,iron,{hat:helm(steel,gallicAU),skin:pale,beard:5,hair:umber,under:sword,open:3,nose:12}),
  claudiusAU:soldier(rome,bronze,{hat:cropped(silver),hair:silver,frame:[23,72,14],beard:5,nose:13,lip:3,under:sword}),
  zenobiaAU:east(palmyra,{frame:[20,74,10],thick:2,open:5,lash:true,wear:cloak(palmyra,bronze),
    over:p=>{
      p.paint(limb(26,29,2,70,29,2),bronze,{tone:1});
      for(const x of [24,72])p.paint(limb(x,53,1,x,65,1),bronze).paint(ellipse(x,66,3,4),cream);
      p.paint(ellipse(48,28,5,6),bronze).paint(ellipse(48,28,3,4),water);
    }}),
  scribeAU:person({hat:cropped(leather),wear:cloth(iron),frame:[18,76,9],brow:.1,open:3,nose:14,over:board}),
  bakerAU:person({hat:scarf(leaf,umber),wear:cloth(cream),frame:[22,72,12],mouth:'smile',lash:true,open:3,
    over:p=>{
      p.paint(ellipse(73,88,23,12),ginger);
      for(let x=61;x<=81;x+=10)p.paint(limb(x,81,2,x+4,89,1.7),sand,{tone:1});
    }}),
};
