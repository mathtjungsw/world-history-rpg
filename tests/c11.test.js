import test from 'node:test'
import assert from 'node:assert/strict'
import {skills,unlock} from '../docs/c11/skills.js'
import {practice,SIGNATURE_LEVEL} from '../docs/c11/practice.js'
import {cue,keyAt,stance,travel,styles} from '../docs/c11/cues.js'
import {kits} from '../docs/c9/kits.js'

test('모든 주인공의 기술 자료와 훈련 판정은 본편 기준을 따른다',()=>{
 assert.deepEqual([...kits.keys()],Object.keys(skills))
 assert.equal(unlock,SIGNATURE_LEVEL)
 for(const [id,s] of Object.entries(skills)){
  assert.deepEqual(s,practice(id))
  assert.deepEqual(practice(id,unlock-1).hits,[])
  assert.ok(practice(id,unlock).hits.length>0)
  assert.ok(s.hits.every(hit=>s.effect==='formation'?hit[2]===null:hit[2]>0))
  assert.equal(Boolean(s.ship),s.effect==='wings')
 }
})
test('모든 자세가 발동과 판정 시점을 지나 대기로 복귀한다',()=>{
 for(const [id,s] of Object.entries(skills)){
  assert.equal(keyAt(s,styles[s.effect][1]),3)
  assert.equal(keyAt(s,s.impact),5)
  assert.equal(cue(s,s.impact-.001).hit,false)
  assert.equal(cue(s,s.impact).hit,true)
  assert.deepEqual(stance(kits.get(id),s,0),stance(kits.get(id),s,9))
  assert.equal(travel(s,1),0)
  const stages=new Set()
  for(let t=0;t<=1000;t++)stages.add(keyAt(s,t/1000))
  assert.equal(stages.size,10)
 }
})
