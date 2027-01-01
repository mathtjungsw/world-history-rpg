import { INK } from './palette.js';
import { flat, curve, limb, shape } from './pixels.js';

const {leather,night,iron,cream,bronze}=INK;

// 이야기의 범선과 구출 지점의 배가 같은 실루엣을 쓴다.
export function sail(p,x,y,k){
  p.place(k,x,y);
  p.paint(shape([[1,53],[18,57],[65,57],[87,51],[76,70],[15,70]]),leather);
  for(const t of [60,64])p.line(bronze,2,13,t,77,t,1);
  for(let t=16;t<76;t+=9)p.paint(flat(t,61,4,3),night);
  for(const [m,t] of [[24,17],[52,3]]){
    p.paint(limb(m,56,1.5,m,t,1),leather);
    for(let i=0;i<2;i++){
      const y=t+3+18*i;
      p.paint(limb(m-16,y,1,m+16,y,1),iron);
      p.paint(curve([[m-14,y+1],[m+14,y+1],[m+11,y+10],[m+14,y+17],[m,y+14],[m-14,y+17],[m-11,y+12]]),cream,
        {tone:0.9,detail:(x,y)=>Math.cos(x/4)+y%2*0.3});
    }
  }
  p.place();
}
