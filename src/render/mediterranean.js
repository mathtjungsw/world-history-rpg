import { pen, ink, wood, gold, shine } from '../../docs/c7/pen.js';

// 16세기 지중해 원정. 선체와 돛은 전장 축척에서 구분할 수 있도록 줄여 그렸다.
// 병종이나 이동 판정은 바꾸지 않는다. 긴 배는 노를 젓고 큰 범선은 돛에 바람을 받는다.
export function mediterraneanShip(p,d,a,i,m) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{line,oval,rod,poly,dot}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  if(a===5)c.globalAlpha=1-i*.12;
  const [dark,cloth,light]=p.cloth;
  const flag=p.flagship?gold:p.weapon==='aidShip'?'#3ab874':p.weapon==='commandShip'?'#6dd9ec':cloth;
  const low=p.weapon==='cutter', sail=p.hull==='carrack';
  const phase=a===1?i*Math.PI/4:0;
  const signal=(x,y)=>{
    const tip=x-24+(m.wind||0);
    poly(flag,[x,y],[tip,y+1],[tip+7,y+6],[tip,y+11],[x,y+9]);
    line(shine,x-12,y+4,x-2,y+4,2);
  };
  for(let x=10;x<120;x+=17) {
    const y=102+Math.round(2*Math.sin(x+phase));
    oval('#4087ac',x,y,11,3);
    line('#bcf4ff',x-8,y,x+4,y,2);
  }
  c.translate(m.lean||0,(m.bob||0)-(m.cheer||0)*3);
  if(sail){
    for(const [x,y,width] of [[32,39,18],[73,22,25]]){
      rod(x,83,x,y-7,4);
      rod(x-width-2,y,x+width+2,y,4);
      poly('#e8d3a4',[x-width,y+2],[x+width,y+2],[x+width-3,y+18],[x+width,y+34],[x,y+31],[x-width+2,y+34],[x-width-2,y+18]);
      line('#fff2d4',x-width+2,y+5,x+width-4,y+5,3);
      line(cloth,x,y+3,x,y+30,5);
      line(cloth,x-width+2,y+15,x+width-4,y+15,4);
    }
    signal(73,5);
    poly(wood,[5,54],[31,54],[37,71],[88,71],[98,58],[121,58],[110,87],[94,102],[33,101],[12,87]);
    for(const y of [75,89]){
      line(gold,19,y,107,y,2);
      for(let x=28;x<101;x+=15)dot(ink,x,y+3,8,5);
    }
    line(shine,9,59,28,59,3);
    return canvas;
  }
  c.translate(low?12:0,low?23:0);
  if(low)c.scale(.83,.78);
  rod(58,83,58,11,4);
  line(ink,58,24,111,81,2);
  signal(57,9);
  poly('#e6d09c',[24,69],[89,13],[86,40],[93,66],[68,61],[47,62]);
  poly('#fff4d3',[30,65],[88,15],[78,37],[79,51],[53,52]);
  line(flag,43,54,81,23,5);
  rod(18,72,93,9,3);
  poly(wood,[4,67],[25,70],[37,78],[88,78],[125,72],[103,89],[90,97],[27,96],[11,85]);
  line(gold,15,79,99,82,3);
  poly(dark,[5,66],[13,54],[28,54],[34,69]);
  line(flag,9,63,31,64,5);
  if(!low){
    const recoil=a===2 && (i===4||i===5)?6:0;
    rod(88,75,116-recoil,71,6,'#38414e');
    line('#b0bdc3',90,73,114-recoil,70,2);
  }
  for(let x=25;x<99;x+=low?12:9){
    const end=x-12+Math.round(10*Math.sin(phase));
    const y=106-Math.round(4*Math.cos(phase));
    rod(x,85,end,y,3,'#eac88a');
    line(shine,end-2,y,end+2,y,2);
  }
  if(p.flagship)oval(gold,19,60,4);
  return canvas;
}
