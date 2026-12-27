import test from 'node:test'
import assert from 'node:assert/strict'
import {chronicles} from '../data/chronicles.js'
import {regionOf} from '../src/ui/atlas.js'
import {people} from '../docs/c85/people.js'
import {lookup,rows} from '../docs/c85/profiles.js'
import {sources} from '../docs/c85/sources.js'
import {labels} from '../docs/c85/art.js'
test('열전별 고증판 연결 및 자료 누락 검사',()=>{
 assert.deepEqual(people,chronicles.map(c=>[c.id,c.name,regionOf(c).id,c.years]))
 assert.deepEqual(rows.flatMap(r=>r.ids).sort(),people.map(p=>p[0]).sort())
 for(const r of rows){
  assert.ok(labels[r.weapon]&&r.note&&r.confidence&&r.refs.length)
  for(const id of r.refs)assert.equal(new URL(sources[id]).protocol,'https:')
 }
})
test('연대나 대륙이 같아도 장비를 분리한다',()=>{
 for(const [id,w] of Object.entries({itzcoatl:'mac',pachacuti:'mace',thutmose:'bow',washington:'gun',bolivar:'gun',yisunsin:'panok',nelson:'liner',guanyiwu:'spear',caocao:'cross'}))assert.equal(lookup.get(id).weapon,w)
 assert.equal(lookup.get('itzcoatl').dress,'cotton')
 assert.equal(lookup.get('pachacuti').dress,'quilt')
})
