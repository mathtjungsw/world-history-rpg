import {pen,ink,wood,shine} from '../../docs/c7/pen.js';

// 호수전에서 쓰는 낮은 선체. 승선 병과와 이동·사거리 판정은 기존 규칙을 따른다.
export function canoe(p,d,a,i,m){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),{line,oval,rod,poly,dot}=pen(c);
  if(d===6){c.translate(128,0);c.scale(-1,1);}
  if(a===5)c.globalAlpha=1-i*.11;
  const sweep=a===1?Math.round(Math.sin(i*Math.PI/4)*10):0;
  c.translate((m.reach||0)*5,(m.bob||0)-3*(m.cheer||0));
  for(let j=0;j<5;j++)oval(j%2?'#bbf4f7':'#539fbe',19+19*j,93+j%2*4,17,2);
  poly('#633320',[7,66],[24,72],[95,72],[117,61],[107,80],[93,91],[27,91],[15,84]);
  for(let j=0;j<3;j++){
    const x=35+25*j,y=66-j*3;
    poly(p.cloth[1],[x-8,y+11],[x-7,y-6],[x,y-10],[x+6,y-6],[x+9,y+10]);
    oval(ink,x,y-16,9,10);oval('#bd7139',x+2,y-14,6,6);dot(ink,x+5,y-15,2,2);
    line(shine,x-7,y-19,x+8,y-19,3);
    if(j===2){
      for(let k=-2;k<2;k++)rod(x-3,y-20,x+k*4-9,y-32+Math.abs(k)*2,3,p.cloth[2]);
      const u=x+14+(m.reach||0)*8,v=y-4;
      for(const s of [-1,1]){
        rod(u,v,u-6,v+s*15,2);line(shine,u-6,v+s*15,u-12-(m.pull||0)*7,v);
      }
      rod(x-3,v,u,v,3,wood);
    }
  }
  line('#eca557',19,78,99,78,3);line(wood,24,84,96,84,3);
  for(const x of [35,60]){
    rod(x+6,56,x-12+sweep,98,3);
    rod(x-10+sweep,92,x-14+sweep,101,5);
    line('#ffbd79',x-4,64,x+5,62,4);
    line(shine,x-21+sweep,102,x-7+sweep,102,2);
  }
  return canvas;
}
