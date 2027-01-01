import test from 'node:test'
import assert from 'node:assert/strict'
import {kits} from '../docs/c9/kits.js'
import {designs} from '../docs/c95/designs.js'
import {complexions,locks,details} from '../docs/c95/details.js'
import {robes} from '../docs/c95/scholar.js'
import {field,pilots} from '../docs/c95/faces.js'

test('C9.5 전용 그림과 추가 장수의 구성 및 색상 확인',()=>{
 // 마사유키는 책사 복식과 별도 얼굴 자료를 함께 사용한다.
 const scholars=Object.keys(robes)
 assert.deepEqual(scholars.filter(id=>designs[id]),['masayuki'])
 const originals=['guanyu','napoleon','itzcoatl','yisunsin',...scholars.filter(id=>id!=='masayuki')]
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

test('H12 책략가의 실제 전장 머리 모양은 겉옷 색 없이도 서로 다르다',t=>{
 const original=globalThis.document
 t.after(()=>{if(original===undefined)delete globalThis.document;else globalThis.document=original})
 const heads=new Set()
 for(const [officer,colors] of Object.entries(robes)){
  const pixels=new Set(),paint=new Set()
  const ctx={
   x:0,y:0,save(){},restore(){this.x=this.y=0},
   translate(x,y){this.x=x;this.y=y},
   fillRect(x,y,w,h){
    paint.add(this.fillStyle)
    if(!this.y)return
    for(let v=y;v<Math.min(y+h,-13);v++)for(let u=x;u<x+w;u++)pixels.add(u+','+v)
   }
  }
  globalThis.document={createElement:()=>({getContext:()=>ctx})}
  const canvas=field({officer})
  assert.equal(canvas.width,128)
  assert.ok(pilots[officer]&&colors.every(k=>paint.has(k)),officer)
  assert.ok(pixels.size>100,officer)
  const signature=JSON.stringify([...pixels].sort())
  assert.ok(!heads.has(signature),officer)
  heads.add(signature)
 }
})
