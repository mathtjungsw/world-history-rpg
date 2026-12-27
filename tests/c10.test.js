import test from 'node:test'
import assert from 'node:assert/strict'
import {kits} from '../docs/c9/kits.js'
import {rankOf,roundTrip,family,changes} from '../docs/c10/model.js'
import {levels} from '../docs/c10/routes.js'
import {officers} from '../data/officers.js'
import {createUnit} from '../src/battle/state.js'
import {promotion,levels as thresholds} from '../src/battle/promotion.js'
import {withGuests,guestsIn,deploy} from '../src/battle/muster.js'

test('C10 승급 문턱과 고유 병종 명칭이 본편과 일치한다',()=>{
 assert.deepEqual(levels,thresholds)
 for(const [officer,h] of kits){
  assert.equal(changes[family(h)].length,2)
  for(const level of [1,19,20,49,50,60,100]){
   const u=createUnit({officer,level},officers)
   const before=structuredClone(u)
   const {rank,name}=promotion(u)
   assert.deepEqual(rankOf(u),{rank,name})
   assert.deepEqual(u,before)
  }
 }
})
test('내 장수 저장 후 객장으로 편성해도 승급과 병종을 유지한다',()=>{
 for(const [officer,h] of kits)for(const level of [19,20,49,50]){
  const saved=roundTrip({officer,level})
  const owned={[officer]:saved}
  const data=withGuests({units:[],sides:['han','chu'],muster:{size:[1,1],choose:[],spots:[[2,1]]}},officers,owned)
  const [place]=deploy(data,officers,[officer])
  const unit=createUnit(place,officers,guestsIn(data,owned))
  assert.ok(place.guest)
  assert.equal(unit.type,h.type)
  assert.equal(unit.level,level)
  assert.deepEqual(rankOf(unit),rankOf({officer,level}))
 }
})
