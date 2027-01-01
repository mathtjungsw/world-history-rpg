import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { armor, furCoat, robe } from './portrait-parts.js';
import { bokdu, helm, lady, person, topknot, wrapCap } from './portraits-goryeo.js';
import { cap, deel, flaps, lamellar, spike } from './portraits-mongol.js';

const { goryeo:green, steel, iron, bronze, leather, tan, snow, cream, hair, khitan, rome, sea, hide, silver } = INK;
const visor = (metal,plume) => p=>helm(p,metal,plume);
const plates = metal => (p,team)=>armor(p,team,metal);
const scarf = cloth => p=>wrapCap(p,cloth);
const liao = (metal,fur) => p=>lamellar(p,khitan,metal,fur);
const arrows = p=>{
  for (const [x,y] of [[5,35],[9,32],[14,33]]) {
    p.paint(limb(x,y,1,x+8,85,1.4),leather);
    p.paint(shape([[x,y-9],[x+3,y-6],[x+4,y+8],[x,y+5]]),snow,{tone:0.4});
  }
  p.paint(limb(13,63,6,21,96,5),leather).paint(limb(7,62,2,18,60,2),bronze);
};
const bow = p=>p.paint(curve([[93,14],[84,28],[80,45],[82,63],[90,93],[86,61],[85,47],[88,30]]),leather,{tone:1});
const collar = p=>p.paint(curve([[12,79],[22,66],[34,72],[53,79],[77,65],[86,79],[70,84],[47,89],[23,84]]),green,{tone:0.6})
  .paint(ellipse(67,80,4,4),bronze,{tone:1});
const scroll = p=>p.paint(limb(76,97,4,85,65,4),cream,{tone:0.6})
  .paint(limb(77,81,1.4,84,83,1.4),rome);
const pike = p=>p.paint(limb(86,9,1.8,80,99,2),leather)
  .paint(shape([[86,0],[90,11],[85,22],[81,12]]),silver);
const common = opts=>person({wear:robe,hat:scarf(leather),...opts});

// 흰 깃과 녹색 목도리, 묶은 종이. 생김새와 색은 모두 게임에서 정했다.
export const YANGGYU = {
  yanggyu:common({frame:[21,73,11],skin:tan,brow:1.7,open:4,nose:13,thick:3,lip:4,chin:10,
    under:arrows,wear:plates(iron),hat:visor(steel,snow),over(p){collar(p);bow(p);}}),
  jeongseongYG:common({frame:[23,74,13],skin:tan,brow:1.2,nose:13,beard:7,lip:4,wear:plates(steel),hat:visor(iron,rome)}),
  suwaYG:common({frame:[19,74,9],brow:0.6,open:4,chin:6,lip:3,under:arrows,wear:p=>robe(p,green),hat:bokdu}),
  janghoYG:common({frame:[23,71,12],brow:-0.2,open:5,hair:silver,beard:2,wear:plates(bronze),hat:scarf(sea)}),
  sukheungYG:common({frame:[21,70,10],brow:2,open:5,thick:3,lip:2,under:pike,wear:plates(steel),hat:visor(iron,green)}),
  shieldYG:common({frame:[24,71,14],brow:1.3,nose:10,skin:tan,beard:4,wear:plates(iron),hat:scarf(cream)}),
  bowYG:common({frame:[18,73,9],brow:2,lip:2,under:arrows,wear:plates(steel),hat:scarf(green)}),
  spearYG:common({frame:[21,76,13],skin:tan,brow:0.8,lip:3,under:pike,wear:plates(bronze),hat:visor(steel,sea)}),
  healerYG:common({hair:silver,brow:-0.5,open:4,chin:12,lip:3,wear:p=>robe(p,cream),hat:scarf(green)}),
  riderYG:common({frame:[22,73,10],thick:3,mouth:'frown',lip:3,wear:plates(iron),hat:visor(bronze,leather)}),
  scoutYG:common({skin:tan,brow:1.2,open:5,under:arrows,wear:furCoat,hat:scarf(sea)}),
  siegeYG:common({frame:[23,71,12],beard:5,lip:2,brow:1.7,under:pike,wear:liao(iron,hide),hat:p=>spike(p,iron,rome)}),
  watchYG:common({frame:[22,74,14],beard:6,thick:3,wear:liao(steel,leather),hat:p=>flaps(p,khitan,hide)}),
  ropeYG:common({skin:tan,open:4,lip:6,chin:5,wear:liao(bronze,hide),hat:p=>cap(p,leather,cream)}),
  ridgeYG:common({frame:[20,76,10],skin:tan,brow:1.9,lip:3,under:arrows,wear:furCoat,hat:p=>flaps(p,rome,leather)}),
  relayYG:common({frame:[22,69,13],brow:1.4,open:5,wear:liao(steel,hide),hat:p=>spike(p,steel,khitan)}),
  vanYG:common({frame:[19,73,10],brow:2,beard:4,under:arrows,wear:liao(iron,leather),hat:p=>cap(p,rome,hide)}),
  guardYG:common({frame:[23,76,14],skin:tan,brow:1.6,thick:3,lip:6,chin:8,wear:liao(bronze,leather),hat:p=>spike(p,iron,snow)}),
  courierYG:common({skin:tan,lip:3,chin:3,open:5,brow:-0.7,wear:p=>deel(p,rome,bronze),hat:p=>topknot(p,hair),over:scroll}),
  scribeYG:common({frame:[19,70,10],open:5,wear:p=>robe(p,sea),hat:scarf(iron),over:scroll}),
  motherYG:common({frame:[20,71,10],lash:true,thick:1,brow:-0.4,wear:p=>robe(p,leather),hat:scarf(cream)}),
  printYG:common({frame:[23,73,13],skin:tan,brow:0.3,open:4,beard:6,wear:p=>robe(p,hide),hat:p=>topknot(p,hair)}),
  hongYG:common({frame:[20,74,10],lash:true,thick:1,brow:0.3,nose:10,wear:p=>robe(p,green),hat:lady}),
  daechunYG:common({frame:[20,71,10],brow:1.7,open:5,wear:p=>robe(p,green),hat:bokdu,over:scroll}),
};
