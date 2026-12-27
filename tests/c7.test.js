import test from 'node:test'
import assert from 'node:assert/strict'
import {TYPES} from '../src/battle/rules.js'
import {corps} from '../src/battle/corps.js'
import {SHIPS} from '../src/art/ships.js'
import {roster,artFor,vessels} from '../docs/c7/registry.js'
test('C7 병과, 승선 지원병, 고유 병종 대응',()=>{
 assert.deepEqual(Object.keys(vessels).sort(),Object.keys(SHIPS).sort())
 assert.deepEqual([...new Set(roster.map(r=>r.type))].sort(),Object.keys(TYPES).sort())
 assert.equal(new Set(roster.map(r=>r.id)).size,roster.length)
 for(const r of roster){
  assert.ok(r.gear,r.id)
  assert.equal(artFor({type:r.type,corps:r.branch,afloat:r.afloat}).id,r.id)
 }
 for(const {type,id} of Object.values(corps))assert.equal(artFor({type,corps:id}).id,id)
 assert.equal(artFor({type:'spear',corps:'unknown'}).id,'spear')
 assert.equal(artFor({type:'panok',afloat:true,corps:'light'}).id,'sea-panok')
})
