import {robes} from '../docs/c95/scholar.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {people} from '../docs/c85/people.js'
import {kits,resolve,weapons} from '../docs/c9/kits.js'
import {officers} from '../data/officers.js'
import {bios} from '../data/bios.js'
import {PORTRAITS,drawPortrait} from '../src/art/portraits.js'
import {INK} from '../src/art/palette.js'
import {assignment} from '../src/battle/corps.js'
test('C9 전용 초상화, 소개, 병종과 장비를 본편 장수 ID로 연결',()=>{
 assert.equal(kits.size,people.length)
 for(const [i,[officer,name]] of people.entries()){
  const h=resolve({officer})
  assert.equal(h.index,i)
  assert.equal(h.name,name)
  assert.ok(PORTRAITS.includes(officer)&&h.bio&&weapons[h.weapon])
  assert.equal(h.bio,bios[officer])
  assert.equal(h.type,officers[officer].type)
  assert.equal(h.branch,assignment[officer])
  assert.equal(h.coat>=0,['cavalry','horsearcher'].includes(h.type))
  assert.ok(!h.mount.startsWith('undefined'))
  assert.match(h.color,/^#[0-9a-f]{6}$/)
 }
})
test('다른 열전·진영·슬롯에서도 장수 외형 유지',()=>{
 for(const [officer,kit] of kits)for(const [campaign] of people){
  assert.equal(resolve({officer,campaign,side:'enemy',slot:4}),kit)
 }
 assert.equal(resolve({officer:'unknown'}),undefined)
})
test('아메리카 전통 장비와 근대 기병을 구분',()=>{
 for(const [id,weapon] of [['itzcoatl','m'],['pachacuti','c']]){
  assert.equal(kits.get(id).weapon,weapon)
  assert.equal(kits.get(id).mount,'도보')
 }
 assert.equal(kits.get('washington').type,'cavalry')
})

test('C9.5 책략가 주인공의 학자복 지정',()=>{
 for(const [id,h] of kits){
  assert.equal(Object.hasOwn(robes,id),h.type==='strategist',id)
  if(robes[id]){
   assert.equal(robes[id].length,5)
   assert.equal(h.weapon,'f',id)
   const p=drawPortrait(id,'han')
   const chest=p.ink.slice(76*p.fine*p.size)
   assert.ok(!chest.includes(INK.steel)&&!chest.includes(INK.iron),id)
  }
 }
})

test('H12 나일강과 아메리카의 전용 초상화는 주인공과 기본 동료에게 공통 철갑을 입히지 않는다',()=>{
 const seen=new Set()
 for(const [hero,color] of [['ahmoseI',INK.kemet],['piye',INK.kemet],['cuauhtemoc',INK.mexica],['lautaro',INK.rome]]){
  for(const suffix of ['','Guard','Bow','Scout','Aid']){
   const id=hero+suffix,p=drawPortrait(id,'han')
   assert.ok(!p.ink.includes(INK.iron)&&!p.ink.includes(INK.steel),id)
   if(!suffix)assert.ok(p.ink.slice(0,38*p.fine*p.size).includes(color),id)
   const portrait=Buffer.from(p.toRGBA()).toString('base64')
   assert.ok(!seen.has(portrait),id)
   seen.add(portrait)
  }
 }
})
