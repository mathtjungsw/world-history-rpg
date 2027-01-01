import { INK } from './palette.js';
import { curve, ellipse, limb, shape } from './pixels.js';
import { flat, roof } from './terrain.js';
import { field, wall } from './scenes-hellas.js';
import { person, rider } from './people.js';
import { standing } from './beasts.js';
import { pine, hall } from './scenes-goryeo.js';
import { banner, flakes, flame, hut, ridge, sky, starry, waves } from './scene-parts.js';

const {goryeo:green,khitan,cream,sand,snow,stone,iron,steel,black,hair,bronze,sea,rome,leather,night,far,horse}=INK;
function hills(dark=false) {
  const p=dark ? starry() : sky(far,y=>1.5+y/40);
  p.paint(ellipse(72,16,8,8),dark?snow:cream,{tone:2});
  ridge(p,dark?night:far,40,16,4,0.2);
  ridge(p,dark?iron:steel,48,14,8,-0.4);
  field(p,45,dark?steel:snow,dark?-1.2:0.3);
  return p;
}
function fortress(dark) {
  const p=hills(dark);
  wall(p,39,19,stone,{towers:[9,86],tone:dark?-1:0});
  p.paint(flat(31,33,34,28),stone,{tone:dark?-1:0}).paint(flat(39,42,18,19),leather,{tone:-1});
  p.paint(limb(48,42,0.55,48,61,0.55),black);
  roof(p,48,22,14,26,13);
  for (const x of [33,63]) {
    if (dark) flame(p,x,43,0.52);
    else banner(p,green,x,25,20);
  }
  return p;
}
function paper(p,x,y,w,h) {
  p.paint(flat(x,y,w,h),cream,{tone:0.5});
  for (const dx of [0,w]) p.paint(limb(x+dx,y-2,1.7,x+dx,y+h+2,1.7),leather,{tone:1});
  for (let i=0;i<w-10;i+=6) {
    const end=h-7-(i%4===0?8:2);
    for (let j=0;j<end;j+=5) {
      const u=x+w-6-i,v=y+4+j;
      p.line(iron,0,u-1,v,u+1,v+1).line(iron,0,u,v,u-1,v+2);
      if ((i+j)%3!==0) p.line(iron,0,u-1,v+2,u+1,v+2);
    }
  }
}
function desk() {
  const p=sky(leather,y=>-1+y/80);
  p.paint(flat(0,0,96,48),green,{tone:-1});
  for (let x=3;x<96;x+=15) p.paint(limb(x,0,1,x,48,1),leather);
  p.paint(flat(0,43,96,53),leather,{tone:0.6,detail:(x,y)=>Math.sin(y*1.6+x/14)*0.45});
  return p;
}
function arrow(p) {
  p.paint(limb(8,76,1.6,86,51,1.2),leather,{tone:0.8});
  p.paint(shape([[78,48],[93,49],[81,57],[84,52]]),steel,{tone:1});
  p.paint(shape([[4,72],[22,68],[28,70],[18,78],[6,83],[9,76]]),snow);
  p.paint(limb(32,68,6,67,57,6),cream,{tone:0.8});
  for (const x of [36,60]) p.paint(limb(x,61-(x-36)/3,1.4,x+4,72-(x-36)/3,1.4),rome);
}
function traveller(p,x,y,scale,colour) {
  person(p,x,y,scale,colour,{hat:hair,robe:true,pose:'fold'});
}
export const YANGGYU = {
  ygArrow(){
    const p=fortress(false);
    traveller(p,49,67,1.27,rome);
    for (const x of [10,82]) person(p,x,70,1.2,khitan,{hat:iron,spear:true});
    flakes(p,38,12);
    p.paint(flat(0,69,96,27),leather,{tone:0,detail:(x,y)=>y%7===0?-1.1:Math.sin(0.3*y+x*0.05)*0.6});
    p.paint(limb(8,87,1.5,87,73,1.5),leather,{tone:1.1});
    p.paint(shape([[80,70],[94,72],[81,79],[85,74]]),steel);
    p.paint(shape([[2,82],[18,80],[26,84],[16,90],[3,93],[6,87]]),snow);
    p.paint(limb(31,83,6,68,76,6),cream,{tone:1});
    for(const x of [37,61]) p.paint(limb(x,76-(x-37)/5,1.3,x+2,88-(x-37)/5,1.3),rome);
    return p;
  },
  ygWalls(){
    const p=fortress(false);
    pine(p,5,86,1.3);
    for (const x of [24,63,78]) person(p,x,80,1.2,green,{hat:steel,spear:true});
    flakes(p,70,32);
    return p;
  },
  ygLetter(){
    const p=desk();
    paper(p,25,15,47,44);
    p.paint(flat(30,45,7,8),rome,{tone:0.9});
    arrow(p);
    return p;
  },
  ygMarch(){
    const p=hills(true);
    for(const x of [5,11,90]) pine(p,x,55,0.78);
    for(const [x,y] of [[86,57],[70,59],[56,63],[41,71],[22,83]]) {
      person(p,x,y,(y-22)/31,green,{hat:iron,spear:true});
      flame(p,x+5, y-26,0.48);
    }
    flakes(p,54,21);
    return p;
  },
  ygNight(){
    const p=fortress(true);
    rider(p,24,74,1,green,black);
    rider(p,67,81,1.28,green,horse);
    return p;
  },
  ygCart(){
    const p=hills();
    hut(p,23,57,1.3);hut(p,72,55,0.87);
    traveller(p,22,80,1.45,green);traveller(p,55,70,1.35,sand);
    p.paint(ellipse(63,62,14,7),cream);
    p.paint(flat(39,63,46,11),leather,{tone:0.8}).paint(limb(19,65,1.7,49,71,1.7),leather);
    for(const x of [48,77]) {
      p.paint(ellipse(x,77,9,9),leather).paint(ellipse(x,77,6,6),bronze);
      for(const k of [-1,1])p.paint(limb(x-5,77-5*k,1,x+5,77+5*k,1),leather);
    }
    return p;
  },
  ygTracks(){
    const p=hills();pine(p,14,60,1);pine(p,86,55,0.7);
    for(const x of [37,46,54,62]) traveller(p,x,52,0.65,leather);
    for(const sign of [-1,1])p.paint(limb(47+sign*6,52,0.45,45+sign*25,96,1.8),steel,{edge:false});
    for(let i=0;i<9;i++)p.paint(ellipse(48+((i%2)*2-1)*(1+i/2),55+i*4.8,0.8+i/7,1+i/5),iron,{edge:false});
    flakes(p,42,1);return p;
  },
  ygNames(){
    const p=desk();paper(p,14,19,49,62);
    p.paint(ellipse(79,71,12,9),stone).paint(ellipse(79,70,9,6),black);
    p.paint(limb(52,53,1.9,87,15,1.4),bronze,{tone:0.6}).paint(limb(52,53,2.3,44,61,0.5),black);
    return p;
  },
  ygHorses(){
    const p=hills();
    pine(p,10,57,0.86);pine(p,89,65,1.1);
    standing(p,46,76,1.68,horse,{saddle:green,mane:black});
    person(p,70,86,1.7,green,{hat:iron,pose:'fold'});
    return p;
  },
  ygEmpty(){
    const p=hills(true);
    pine(p,7,56,0.9);pine(p,87,48,0.6);
    p.paint(curve([[0,73],[24,65],[60,64],[96,56],[96,96],[0,96]]),snow,{tone:-1});
    // 길가에 떨어진 활과 비어 있는 화살통.
    p.line(cream,0,6,70,82,50);
    const arc=[[6,70],[14,59],[30,48],[42,48],[51,46],[60,41],[73,42],[82,50]];
    for(let i=1;i<arc.length;i++){
      const [x,y]=arc[i-1],[u,v]=arc[i];
      p.paint(limb(x,y,1.5,u,v,1.5),i===4?green:leather,{tone:1});
    }
    p.paint(shape([[28,72],[76,62],[80,72],[32,88]]),leather,{tone:0.5});
    for(const [x,y,r] of [[75,68,5],[38,78,7]]) p.paint(limb(x-2,y-r,1.8,x+2,y+r,1.8),bronze);
    p.paint(ellipse(30,80,8,9),bronze).paint(ellipse(30,80,6,7),black);
    flakes(p,55,43);
    return p;
  },
  ygRiver(){
    const p=hills();waves(p,sea,47,-0.2);
    for (const x of [10,32,60,84]) rider(p,x,53,0.66,khitan,horse);
    p.paint(curve([[0,70],[26,76],[53,80],[96,76],[96,96],[0,96]]),snow);
    rider(p,27,90,1.5,green,black);
    for(let i=0;i<58;i++){const x=i*37%96,y=i*19%78;p.line(far,2,x,y,x-2,y+6);}
    return p;
  },
  ygScroll(){
    const p=hills();hall(p,47,60,0.84);pine(p,84,68,1.11);
    p.paint(flat(0,66,96,30),leather,{tone:0.7});
    paper(p,43,59,44,31);
    p.paint(curve([[8,65],[34,65],[30,79],[26,81],[26,85],[17,85],[17,81],[11,78]]),INK.silver,{tone:1});
    p.paint(ellipse(21,65,13,4),steel);
    return p;
  },
};
