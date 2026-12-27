import test from 'node:test'
import assert from 'node:assert/strict'
import {kits} from '../docs/c9/kits.js'
import {designs} from '../docs/c95/designs.js'
import {complexions,locks,details} from '../docs/c95/details.js'
import {robes} from '../docs/c95/scholar.js'

test('C9.5 전용 그림과 추가 장수의 구성 및 색상 확인',()=>{
 const originals=['guanyu','napoleon','itzcoatl','yisunsin',...Object.keys(robes)]
 assert.deepEqual(Object.keys(designs).sort(),[...kits.keys()].filter(k=>!originals.includes(k)).sort())
 const silhouettes=new Map()
 for(const [id,m] of Object.entries(designs)){
  assert.ok(complexions[m.skin]&&locks(m)&&m.note,id)
  assert.match(m.color,/^#[a-f0-9]{6}$/)
  const pixels=new Map()
  const ctx={fillRect(x,y,w,h){
   assert.match(this.fillStyle,/^#[0-9a-f]{6}([0-9a-f]{2})?$/i)
   for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++)pixels.set(u+','+v,this.fillStyle)
  }}
  details(ctx,id,m,0)
  assert.ok(pixels.size>100,id)
  const signature=JSON.stringify([...pixels].sort())
  assert.ok(!silhouettes.has(signature),id+' / '+silhouettes.get(signature))
  silhouettes.set(signature,id)
 }
 assert.equal(silhouettes.size,Object.keys(designs).length)
})
