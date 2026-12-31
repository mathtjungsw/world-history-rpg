import { mkdirSync, writeFileSync } from 'node:fs';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createBattle } from '../src/battle/state.js';
import { accessCheck, optionalStarts } from './balance/access.mjs';

const stats={main:0,replay:0,ally:{},enemy:{},optional:{}};
const review=[], missed=[];
for(const b of chronicles) for(const [scope,steps] of [['main',b.steps],['replay',b.exercises]]) {
  for(const {id,battle:data} of steps??[]) {
    if(!data) continue;
    const state=createBattle(data,officers);
    stats[scope]++;
    const classify=accessCheck(state,data);
    const visit=(u,side)=>{
      const outcome=classify(u);
      const {kind}=outcome;
      const row={scope,book:b.id,id,side,unit:u.id,type:u.type,x:u.x,y:u.y,afloat:!!u.afloat,...outcome};
      stats[side][kind]=(stats[side][kind]??0)+1;
      if(kind==='separated'||kind==='meeting'||kind==='fire')review.push(row);
      if(outcome.goal===false && side!=='enemy')missed.push(row);
    };
    for(const u of state.units)visit(u,u.side===state.sides[0]?'ally':'enemy');
    for(const u of optionalStarts(data,officers))visit(u,'optional');
  }
}
const dir='dist/mobility';
mkdirSync(dir,{recursive:true});
for(const [file,data] of Object.entries({stats,review,missed}))
  writeFileSync(dir+'/'+file+'.json',JSON.stringify(data)+'\n');
console.log(JSON.stringify(stats));
console.log('접근 검토',review.length,'명시된 목표와 직접 교전 불가',missed.length,'→',dir);
if (review.length) {
  console.error('접근 경로 재검토',review.slice(0,8));
  process.exitCode=1;
}
