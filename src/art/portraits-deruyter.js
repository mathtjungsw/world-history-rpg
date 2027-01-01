import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { person } from './portraits-goryeo.js';
import { oar } from './portraits-wanggeon.js';
import { winds, wrinkles } from './portraits-saladin.js';
import { bodice, quill } from './portraits-jeanne.js';
import { vial } from './portraits-suleiman.js';
import { cannon, gun } from './portraits-nurhaci.js';
import { baton, buff, cap, cavalier, doublet, flowing2, lace, lobster, peasant, pistol, rapier, skullcap, steel } from './portraits-gustav.js';

const {black,bronze,cream,ginger,hair,iron,leaf,leather,pale,rome,sea,silver,snow,tan,umber,water}=INK;

// 볼이 그린 1667년의 지휘봉, 검은 옷과 성 미카엘 기사단 목걸이. 다른 인물은 시대에 맞춘 각색.
function curls(p){
  flowing2(leather)(p);
  for(const s of [-1,1]){
    for(const [x,y] of [[15,15],[23,24],[25,34],[26,47],[25,58],[28,69]]){
      p.paint(ellipse(48+s*x,y,5,7),leather,{tone:s<0?.1:-.4});
      p.paint(ellipse(48+s*(x+1),y+2,2,4),umber,{tone:-.6,edge:false});
    }
  }
}
function collar(p){
  doublet(black)(p);
  lace(p);
  for(let n=-5;n<=5;n++){
    const x=48+n*5,y=88-n*n*.49;
    p.paint(ellipse(x,y,3,2.5),bronze,{tone:.8}).paint(ellipse(x,y,1,1.3),leather,{edge:false});
  }
  p.paint(ellipse(48,92,6,6),bronze,{tone:1}).paint(ellipse(48,92,3,4),sea);
  p.paint(limb(47,90,1,49,93,1),cream);
}
function sounding(p){
  p.paint(limb(11,0,1,11,68,1),bronze);
  for(let i=8;i<68;i+=12)p.paint(limb(9,i,1,13,i+1,1),rome);
  p.paint(shape([[7,66],[14,66],[17,91],[4,91]]),iron).paint(limb(9,70,1,8,87,2),silver);
}
function pennant(p){
  p.paint(limb(81,97,2,88,3,1),leather);
  for(const [j,ink] of [rome,cream,sea].entries()){
    const y=6+6*j;
    p.paint(shape([[87,y],[55,y+4],[64,y+10],[86,y+6]]),ink);
  }
}
const coat=cloth=>p=>{doublet(cloth)(p);lace(p);};
const captain=(cloth,color,chin,brow,extra={})=>person({
  skin:pale,brow,chin,hair:color,lip:5,wear:coat(cloth),hat:flowing2(color),...extra,
});
const deck=(cloth,hat,under,extra={})=>person({skin:tan,wear:peasant(cloth),hat,under,...extra});

export const DERUYTER = {
  deruyter:person({skin:pale,frame:[23,75,14],brow:.5,open:4,thick:3,nose:14,lip:7,chin:5,hair:hair,hat:curls,wear:collar,under:baton,over:wrinkles}),
  boyDR:deck(leaf,cap(water,leather),sounding,{skin:pale,open:6,frame:[19,70,9],brow:.3,nose:8,mouth:'smile'}),
  annaDR:person({skin:pale,brow:.2,lash:true,open:5,thick:1,nose:10,hat:p=>{flowing2(umber)(p);skullcap(cream)(p);},wear:p=>{bodice(black)(p);lace(p);}}),
  engelDR:captain(water,leather,null,1,{lip:null,open:5,mouth:'smile',under:rapier}),
  johanDR:captain(black,hair,3,.2,{frame:[19,77,9],nose:15,lip:3,under:quill}),
  witDR:captain(iron,leather,6,.7,{frame:[21,76,11],open:3,under:quill}),
  maartenDR:captain(black,silver,9,1,{hat:cavalier(black,snow,silver),frame:[22,75,12],over:wrinkles,under:rapier}),
  witteDR:captain(rome,ginger,7,1.8,{hat:cap(black),thick:3,under:baton,over:wrinkles}),
  cornelisDR:captain(water,ginger,6,1.7,{open:5,wear:steel(iron,rome),under:pistol}),
  ghentDR:captain(iron,leather,3,.9,{hat:cavalier(black,water,leather),wear:buff(water),under:gun}),
  bankertDR:captain(leaf,hair,8,1,{hat:cavalier(iron,bronze,hair),open:3,under:baton}),
  nesDR:captain(sea,umber,5,.3,{frame:[22,74,13],lip:6,over:wrinkles,under:sounding}),
  sailDR:deck(water,cap(rome),oar,{beard:7,hair:ginger,mouth:'smile'}),
  pilotDR:deck(leaf,cap(iron),sounding,{open:3,nose:14,lip:6,over:wrinkles}),
  gunDR:deck(umber,skullcap(black),cannon,{frame:[23,76,15],lip:7,brow:1.5}),
  docDR:deck(black,cap(leaf),vial,{skin:pale,brow:.2,beard:7,hair:silver}),
  oarDR:deck(leather,cap(cream),oar,{frame:[21,73,13],thick:3,chin:4,brow:1.4}),
  signalDR:deck(sea,skullcap(rome),pennant,{open:5,brow:.3}),
  trenchDR:deck(rome,lobster(iron,bronze),rapier,{wear:buff(rome),chin:8,lip:6}),
  idiaDR:captain(black,hair,10,1.3,{hat:cavalier(black,rome,hair),wear:steel(silver,rome),under:baton}),
  ayscueDR:captain(iron,ginger,3,.6,{hat:cavalier(iron,cream,ginger),under:pistol}),
  blakeDR:captain(black,leather,3,1.3,{frame:[21,76,11],thick:3,lip:2,under:rapier,over:wrinkles}),
  monckDR:captain(rome,hair,null,.9,{frame:[24,75,13],lip:2,nose:14,wear:steel(iron,bronze),under:baton}),
  raiderDR:deck(leaf,winds(cream),pistol,{hair:hair,beard:9,brow:1.3}),
  hasanDR:deck(rome,winds(leaf),rapier,{hair:leather,lip:7,chin:10,open:3}),
  outpostDR:deck(sea,cap(cream,rome),gun,{skin:INK.umber,brow:1.4,chin:4}),
  isletDR:deck(rome,cap(black),cannon,{open:3,lip:6,beard:6,hair:ginger}),
  fireDR:deck(umber,cap(iron,rome),oar,{skin:pale,open:5,chin:4,lip:4,hair:leather}),
  swedeDR:deck(water,lobster(silver),gun,{skin:pale,wear:buff(water),hair:bronze,lip:7,chin:7}),
  fortDR:deck(rome,cap(black,bronze),gun,{hair:ginger,lip:6,brow:1.1}),
  carlisleDR:deck(iron,cavalier(leather,rome,umber),cannon,{brow:1.6,frame:[23,76,13],lip:6}),
  rupertDR:captain(rome,leather,null,1.3,{frame:[19,76,9],wear:steel(black,rome),under:rapier}),
  upnorDR:deck(leaf,cap(umber,iron),cannon,{hair:silver,beard:8,open:3}),
  darrellDR:deck(water,cavalier(black,cream,hair),gun,{chin:6,wear:buff(rome),brow:1.5}),
  yorkDR:captain(rome,umber,null,.3,{lip:null,frame:[19,75,10],nose:15,under:baton}),
  estreesDR:captain(sea,hair,null,.7,{lip:null,frame:[21,73,13],under:rapier,over:wrinkles}),
  royalDR:deck(cream,cavalier(leaf,cream,ginger),pistol,{frame:[22,75,14],lip:5}),
  duquesneDR:captain(iron,silver,5,1.4,{frame:[23,76,14],lip:6,nose:15,under:pistol,over:wrinkles}),
  almerasDR:captain(leaf,ginger,4,.8,{open:3,hat:cavalier(sea,silver,ginger),under:baton}),
};
