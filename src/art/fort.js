import { Pixels, noise } from './pixels.js';
import { INK } from './palette.js';
import { roof } from './terrain.js';
import { passageAt, wallAt } from '../battle/siege.js';

// 문이 열려도 옆 성벽의 끝 모양은 바뀌지 않는다.
export function fortName(state,x,y,part) {
  const joined=(x,y)=>wallAt(state,{x,y}) || passageAt(state,{x,y});
  const ns=joined(x,y-1)||joined(x,y+1);
  const ew=joined(x-1,y)||joined(x+1,y);
  const shape=part==='open' && ns && !ew ? 'cross' : part || (ns && ew ? 'tower' : ns ? 'side' : 'front');
  return ['fort',shape,state.build||'east',state.theme==='snow'?'snow':'', (x+y*3)%4].join(':');
}

export function drawFort(shape,style,season,seed) {
  const p=new Pixels(), timber=['timber','stockade','yurt'].includes(style);
  const stone=timber?INK.leather:['levant','indic','islam'].includes(style)?INK.stone:INK.ashlar;
  const cap=season==='snow'?INK.snow:stone;
  const box=(ink,t,x,y,w,h)=>p.dot(ink,t-1,x,y,w,h);
  const block=(x,y,w,h,t)=>{
    box(stone,t,x,y,w,h);
    box(stone,Math.min(t+1,5),x,y,w,2);
    box(stone,Math.max(t-1,0),x+w-2,y,2,h);
  };
  const open=shape==='cross'||shape==='open'||shape==='breach';
  const base=open?INK.stone:stone;
  box(base,open?1:0,0,0,96,96);
  for(let y=0;y<96;y+=12) for(let x=y%24?-12:0;x<96;x+=24) {
    const tone=(open?3:1)+Math.floor(noise(x+24,y,+seed)*2);
    box(base,tone,x,y,23,11);
    box(base,tone+1,x,y,23,1);
    for(let i=0;i<8;i++) box(base,tone-1,x+noise(x+20,i,y)*20,y+noise(y,i,x+20)*10,2,1);
  }
  if(shape==='breach') {
    for(let i=0;i<20;i++) block((i%2?78:0)+noise(i,7,5)*10,noise(i,8,3)*90,8,6,2);
    return p;
  }
  if(open || shape==='gate') {
    if(!open) {
      box(INK.leather,0,14,10,68,86);
      for(let x=16;x<80;x+=8) box(INK.leather,3,x,14,7,80);
      for(const y of [31,68,85]) {
        box(INK.roof,0,14,y,68,6);
        for(let x=20;x<80;x+=10) box(INK.bronze,4,x,y+1,3,3);
      }
      box(INK.leather,0,46,12,4,84);
    }
    if(shape==='cross') {
      for(const y of [0,80]) for(let x=0;x<96;x+=12) block(x,y,11,16,3);
      return p;
    }
    for(const x of [0,80]) for(let y=0;y<96;y+=12) block(x,y,16,11,3);
    if(open) return p;
  }
  if(shape==='side') {
    for(const x of [0,69]) {
      box(stone,0,x,0,27,96);
      for(let y=0;y<96;y+=16) {
        block(x+1,y,23,15,2);
        block(x+2,y,16,11,3);
        box(cap,5,x+2,y,16,3);
      }
    }
    return p;
  }
  if(shape==='front') {
    box(stone,0,0,33,96,63);
    for(let y=46;y<92;y+=12) for(let x=y%24===10?-12:0;x<96;x+=24)
      block(x,y,23,11,noise(x+24,y,+seed)>.62?3:2);
    box(stone,1,0,87,96,9);
    block(0,29,96,10,3);
    for(let x=0;x<96;x+=16) {
      block(x,14,11,16,3);
      box(cap,5,x,14,11,3);
    }
    for(const x of [20,68]) box(stone,0,x,52,5,16);
    return p;
  }
  if(shape==='tower') {
    box(stone,0,7,9,82,85);
    for(let y=18;y<90;y+=12) block(10,y,76,11,3);
    for(const x of [10,76]) for(let y=18;y<90;y+=12) block(x,y,10,11,2);
    box(stone,1,9,35,78,6);
    for(const x of [21,44,67]) box(stone,0,x,55,7,19);
  }
  if(style==='east'||style==='greatwall') {
    box(INK.terracotta,1,9,18,78,18);
    for(let x=13;x<88;x+=14) box(INK.terracotta,4,x,18,5,18);
    roof(p,48,2,24,47,22);
    box(cap,5,18,2,60,3);
    for(const x of [9,81]) box(INK.bronze,4,x,19,6,5);
  } else {
    block(0,15,96,12,3);
    for(let x=2;x<96;x+=16) {
      block(x,4,11,12,3);
      box(cap,5,x,4,11,3);
    }
    box(INK.terracotta,2,39,12,18,21);
    box(INK.bronze,5,46,16,4,14);
  }
  return p;
}
