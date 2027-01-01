import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { armor, robe } from './portrait-parts.js';
import { helm, person, topknot, wrapCap } from './portraits-goryeo.js';

const {wu,wei,hair,bronze,iron,steel,leather,cream,silver,tan,sea}=INK;
const knot=p=>topknot(p);
const cap=c=>p=>wrapCap(p,c);
const hat=(metal,c)=>p=>helm(p,metal,c);
const coat=(c,o)=>person({wear:(p,team)=>armor(p,team,c),hat:knot,...o});
function staff(p){
  p.paint(limb(10,27,2.8,21,96,3.2),leather);
  p.paint(shape([[10,31],[6,22],[7,2],[14,20]]),silver);
  p.paint(curve([[10,28],[1,46],[10,36],[15,51],[17,35]]),wu);
}
function arrows(p){
  for(const [x,y] of [[4,19],[11,14],[17,21]]){
    p.paint(limb(x,y,1,x+8,82,1),leather);
    p.paint(shape([[x,y],[x-1,y-12],[x+4,y-9],[x+4,y+4]]),cream);
  }
  p.paint(limb(12,62,9,20,96,8),leather).paint(limb(4,62,2,21,58,2),bronze);
}
function mallet(p){
  p.paint(limb(9,43,2.5,26,94,2.8),leather);
  p.paint(ellipse(8,40,6,8),wu).paint(limb(3,43,1.4,14,40,1.4),cream);
}

// 감녕은 기존 방울 달린 초상화를 계속 쓴다.
export const GANNING = {
  drumGN:coat(leather,{skin:tan,frame:[23,72,13],brow:0.5,open:5,mouth:'smile',hat:cap(wu),over:mallet}),
  archGN:coat(iron,{frame:[19,73,11],brow:2.4,open:3,hat:cap(sea),under:arrows}),
  pikeGN:coat(steel,{skin:tan,frame:[23,71,12],lip:4,chin:7,nose:14,hat:hat(iron,wu),under:staff}),
  aidGN:person({hair:silver,frame:[20,74,8],brow:-0.8,lip:3,chin:9,wear:p=>robe(p,cream),hat:cap(hair)}),
  scoutGN:coat(leather,{frame:[21,70,9],brow:1.6,open:5,nose:8,under:arrows}),
  mateGN:coat(iron,{skin:tan,frame:[24,73,14],brow:1.1,beard:5,hat:cap(leather)}),
  shenmiGN:coat(bronze,{frame:[19,73,10],beard:6,brow:2,hat:hat(iron,cream),over:staff}),
  lingcaoGN:coat(iron,{frame:[22,73,11],lip:5,chin:12,brow:2.3,hat:hat(steel,wu),over:staff}),
  sufeiGN:person({frame:[21,72,12],lip:4,beard:5,brow:0.6,hat:cap(iron),wear:p=>robe(p,sea)}),
  zhuguangGN:coat(steel,{frame:[20,72,9],lip:3,beard:8,brow:1.5,hat:hat(iron,wei)}),
  jiangqinGN:coat(leather,{frame:[22,73,14],skin:tan,lip:4,chin:6,brow:1.9,hat:hat(bronze,wu),under:arrows}),
  yizhouGN:coat(iron,{frame:[22,71,13],skin:tan,beard:5,hat:hat(bronze,leather)}),
  watchGN:coat(steel,{frame:[21,72,8],lip:2,brow:1,hat:cap(wei),under:arrows}),
  towerGN:coat(leather,{frame:[22,74,10],skin:tan,beard:3,brow:2.2,hat:hat(iron,wei),under:arrows}),
  campGN:coat(iron,{frame:[20,73,13],brow:1.2,open:5,lip:3,hat:cap(steel),under:staff}),
};
