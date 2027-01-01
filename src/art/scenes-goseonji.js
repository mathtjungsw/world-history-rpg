import { INK } from './palette.js';
import { curve, ellipse, flat, limb, shape } from './pixels.js';
import { gown, person, rider } from './people.js';
import { fire, flakes, ridge, sky, starry, waves } from './scene-parts.js';

const {bronze,cream,dawn,far,ginger,grass,horse,iron,leather,night,rome,sand,silver,snow,steel,tang,umber,water}=INK;

function valley(tint=far){
  const p=sky(tint,y=>y/23-.2);
  p.paint(ellipse(70,17,10,10),cream,{tone:1});
  ridge(p,steel,51,15,7);
  ridge(p,iron,61,12,19);
  return p;
}
function peak(p,x,y,w){
  p.paint(shape([[x-w,70],[x-6,y+8],[x,y],[x+w,70]]),steel);
  p.paint(shape([[x-w*.38,70],[x,y],[x+w,70]]),iron);
  p.paint(shape([[x-15,y+22],[x-6,y+8],[x,y],[x+12,y+18],[x+4,y+12],[x-3,y+22],[x-5,y+13]]),snow);
}
function standard(p,x,y){
  p.paint(limb(x,y,1.4,x,y-47,1),leather);
  p.paint(shape([[x,y-47],[x-25,y-43],[x-18,y-37],[x-26,y-29],[x,y-33]]),water);
  p.paint(shape([[x-17,y-35],[x-12,y-42],[x-9,y-38],[x-6,y-41],[x-3,y-36]]),snow);
  p.paint(ellipse(x,y-48,2,3),bronze);
}
function roof(p,x,y,w){
  p.paint(shape([[x-w,y-5],[x-w*.5,y-6],[x,y-14],[x+w*.5,y-6],[x+w,y-5],[x+w-6,y+2],[x-w+6,y+2]]),iron,
    {detail:(a,b)=>Math.floor(a+(x-a)*(b-y)/30)%4===0?.9:0});
  p.paint(limb(x-w+4,y+1,1,x+w-4,y+1,1),bronze);
}
function tower(p,x,y){
  p.paint(flat(x-18,y-16,36,18),rome);
  for(let i=-2;i<=2;i++)p.paint(flat(x+i*7-2,y-13,4,9),dawn);
  roof(p,x,y-14,28);
}
function scout(p,x,y,s=1){
  person(p,x,y,s,tang,{hat:steel,spear:true,back:true});
}

export const GOSEONJI = {
  gsCamp(){
    const p=valley();
    p.paint(flat(0,53,96,43),grass,{tone:-.8});
    for(const [x,y] of [[15,53],[36,59],[7,69]]){
      p.paint(shape([[x-14,y],[x,y-16],[x+14,y]]),cream);
      p.paint(shape([[x,y-16],[x+3,y],[x+14,y]]),sand);
      p.paint(shape([[x-4,y],[x,y-10],[x+3,y]]),umber);
    }
    standard(p,31,64);
    rider(p,57,86,1.65,water,silver,{hat:steel,saddle:tang,run:false});
    for(const x of [6,20,87])scout(p,x,93,1.12);
    return p;
  },
  gsInk(){
    const p=sky(night,y=>y/28);
    p.paint(flat(0,35,96,61),leather,{detail:(_,y)=>Math.floor(y)%10===0?-.9:0});
    p.paint(ellipse(19,36,12,5),bronze).paint(limb(19,36,2,19,22,2),bronze);
    p.paint(curve([[19,25],[12,16],[23,4],[20,13],[27,18]]),dawn,{tone:1.1});
    p.paint(shape([[25,36],[68,28],[86,71],[40,85]]),cream);
    for(let j=0;j<6;j++)for(let k=0;k<7-j%3;k++){
      const x=32+j*6+k*2,y=43-j*1.3+k*5;
      p.paint(limb(x,y,.7,x+2,y+1,.8),iron);
      if((j+k)%2)p.paint(limb(x+1,y-1,.6,x,y+2,.6),iron);
    }
    p.paint(flat(68,56,9,10),rome).paint(flat(70,58,5,6),cream).paint(flat(72,59,1,6),rome);
    p.paint(ellipse(19,71,14,9),steel).paint(ellipse(19,71,12,7),iron);
    p.paint(limb(40,70,1.8,91,17,1.4),bronze).paint(shape([[33,77],[36,70],[41,68],[43,71],[38,75]]),night);
    return p;
  },
  gsSnow(){
    const p=valley(water);
    peak(p,76,7,41);peak(p,35,2,51);peak(p,9,23,30);
    p.paint(shape([[0,42],[45,64],[96,30],[96,96],[0,96]]),snow);
    p.paint(shape([[0,49],[42,65],[11,84],[0,82]]),steel);
    p.paint(shape([[96,55],[46,73],[19,96],[96,96]]),iron);
    for(let i=0;i<5;i++)scout(p,84-9*i,45+6*i,.45+i*.06);
    rider(p,28,83,1.2,water,horse,{hat:steel});
    flakes(p,55,747);
    return p;
  },
  gsFord(){
    const p=valley();
    peak(p,15,9,34);
    p.paint(shape([[34,62],[55,29],[96,21],[96,63]]),umber);
    for(const x of [56,66,76,86,96])p.paint(flat(x,19,7,14),leather);
    p.paint(flat(55,26,41,10),leather);
    for(let i=0;i<5;i++)scout(p,40+7*i,58-5*i,.55);
    waves(p,water,61,.1);
    for(let i=0;i<4;i++)p.paint(ellipse(14+i*19,88-i*6,8,3),steel);
    rider(p,46,80,1.17,tang,silver,{hat:steel});
    standard(p,32,81);
    return p;
  },
  gsRope(){
    const p=valley(dawn);
    waves(p,water,64,-.7);
    p.paint(shape([[0,25],[23,38],[18,54],[24,96],[0,96]]),umber);
    p.paint(shape([[77,33],[96,19],[96,96],[70,96],[80,66]]),leather);
    for(const x of [16,82])p.paint(limb(x,27,1.7,x,49,2),leather);
    for(let i=0;i<22;i++){
      const x=16+i*3,y=41+Math.sin(i*Math.PI/22)*10;
      p.paint(limb(x,y,1.4,x+3,y+1,1.4),bronze);
      if(i%2===0)p.paint(limb(x,y,1,x,y-12,1),leather);
      p.paint(limb(x,y-12,1,x+3,y-11,1),leather);
    }
    scout(p,11,43,.86);
    scout(p,88,40,.68);
    return p;
  },
  gsMarket(){
    const p=valley(dawn);
    p.paint(flat(0,30,96,66),sand);
    p.paint(ellipse(66,41,15,22),umber).paint(flat(51,40,30,25),umber);
    for(const x of [4,45])p.paint(limb(x,28,2,x,79,2),leather);
    for(let i=0;i<7;i++)p.paint(shape([[i*7,20],[i*7+7,20],[i*7+10,39],[i*7,39]]),i%2?cream:rome);
    gown(p,27,72,1.55,water,cream);
    rider(p,72,76,1.15,tang,horse,{run:false});
    p.paint(flat(0,66,48,30),leather);
    for(const [x,y,ink] of [[8,70,water],[29,71,bronze],[18,84,cream]]){
      p.paint(ellipse(x,y,11,5),iron);
      for(let i=0;i<5;i++)p.paint(ellipse(x-6+i*3,y-i%2*3,2,2),ink,{tone:i%3});
    }
    return p;
  },
  gsPalace(){
    const p=valley(dawn);
    p.paint(flat(0,40,96,56),ginger);
    for(const x of [12,84])tower(p,x,44);
    p.paint(flat(20,29,56,35),rome);
    tower(p,48,33);
    for(let x=26;x<75;x+=11)p.paint(flat(x,39,6,19),umber);
    p.paint(shape([[37,62],[59,62],[87,96],[9,96]]),cream);
    for(let i=0;i<6;i++)p.paint(flat(33-i*4,65+i*5,30+i*8,2),sand);
    for(const x of [9,21,75,87])scout(p,x,86,1.1);
    gown(p,48,91,1.24,water);
    return p;
  },
  gsNight(){
    const p=starry();
    p.paint(ellipse(24,18,9,9),cream).paint(ellipse(28,15,9,9),night,{edge:false});
    ridge(p,iron,57,21,24);
    waves(p,water,57,-1.4);
    p.paint(shape([[0,61],[48,64],[96,73],[96,96],[0,96]]),iron);
    for(const [x,y] of [[46,49],[58,47],[66,52],[78,44],[85,42]])fire(p,x,y,.18);
    rider(p,43,82,1.47,water,leather,{hat:steel,run:false});
    fire(p,70,85,.7);
    return p;
  },
  gsFire(){
    const p=sky(dawn,y=>y/24-1.2);
    p.paint(flat(0,54,96,42),umber);
    for(const x of [15,56,86]){
      p.paint(flat(x-16,32,34,27),leather);
      roof(p,x,34,23);
      fire(p,x,57,1.2);
    }
    p.paint(flat(13,63,54,12),bronze);
    p.paint(limb(61,70,2,94,61,2),leather);
    for(let i=0;i<3;i++)p.paint(ellipse(34+i*10,58-i%2*8,12,6),cream);
    p.paint(ellipse(35,74,15,15),leather).paint(ellipse(35,74,11,11),iron);
    for(let i=0;i<4;i++){
      const x=13*Math.cos(i*Math.PI/4),y=13*Math.sin(i*Math.PI/4);
      p.paint(limb(35-x,74-y,1.2,35+x,74+y,1.2),bronze);
    }
    scout(p,75,89,1.42);
    return p;
  },
  gsGate(){
    const p=valley();
    peak(p,80,14,45);peak(p,8,7,26);
    p.paint(flat(0,44,96,52),steel,{detail:(x,y)=>Math.floor(y)%6===0||Math.floor(x+y*2)%14===0?-.5:.2});
    for(let x=0;x<96;x+=9)p.paint(flat(x,39,5,6),steel);
    tower(p,48,42);
    p.paint(ellipse(48,68,15,17),iron).paint(flat(33,65,30,31),iron);
    p.paint(shape([[33,79],[63,79],[89,96],[7,96]]),sand);
    for(const x of [18,29,67,78])scout(p,x,88,1.05);
    flakes(p,39,756);
    return p;
  },
};
