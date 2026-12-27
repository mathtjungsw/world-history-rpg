import test from 'node:test'
import assert from 'node:assert/strict'
import {sequence,strike} from '../docs/c6/motion.js'
import {EFFECTS} from '../src/render/effects.js'
for(let type=0;type<4;type++){
 test('C6 타격과 반격 순서, 간소화 '+type,()=>{
  const {ms,impact}=EFFECTS[type===3?'arrows':'slash']
  assert.deepEqual(strike(type),{ms,impact})
  for(const short of [false,true]){
   const frames=sequence(type,-1,short)
   const hits=frames.filter(x=>x.hit)
   assert.deepEqual(hits.map(x=>x.other),[false,true,false])
   assert.equal(frames.some(x=>x.action===6),!short)
   assert.ok(Math.abs(hits[0].at-(short?440:1440)-ms*impact)<.01)
   assert.ok(Math.abs(hits[1].at-hits[0].at-750-460*.42)<.01)
   for(const [i,f] of frames.entries()){
    assert.ok(f.ms>0)
    if(i)assert.ok(Math.abs(f.at-frames[i-1].at-frames[i-1].ms)<.01)
   }
  }
 })
}
