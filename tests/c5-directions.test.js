import test from 'node:test'
import assert from 'node:assert/strict'
import {readFacing,toward,route} from '../docs/c5/directions.js'
test('8방향과 같은 위치, 대각선에 가까운 대상',()=>{
 const a={x:0,y:0}
 ;[[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]].forEach(([x,y],i)=>{
  assert.equal(toward(a,{x,y},2),i)
 })
 assert.equal(toward(a,a,7),7)
 assert.equal(toward(a,{x:-2,y:1},0),5)
 assert.equal(toward(a,{x:3,y:1},0),2)
})
test('이전 좌우 방향과 새 시연 각도를 구분하고 저장값은 변경하지 않는다',()=>{
 const data=Object.freeze({facing:-1})
 assert.equal(readFacing(data),6)
 assert.equal(readFacing({facing:1}),2)
 assert.equal(readFacing({},false),6)
 assert.equal(readFacing({octant:0,facing:-1}),0)
})
test('시연 이동은 한 번에 한 칸, 모퉁이에서만 방향 전환',()=>{
 let p={x:1,y:2}
 const steps=route(p,{x:3,y:0})
 assert.deepEqual(steps.map(s=>{
  const d=toward(p,s,0)
  assert.equal(Math.abs(s.x-p.x)+Math.abs(s.y-p.y),1)
  p=s
  return d
 }),[2,2,0,0])
 assert.deepEqual(route(p,p),[])
})
