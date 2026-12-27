import test from 'node:test'
import assert from 'node:assert/strict'
import {actionFrame} from '../src/render/field-frame.js'
import {EFFECTS} from '../src/render/effects.js'

const unit={id:'general',side:'ally'}
const view={flashes:new Map(),falls:new Map()}
test('C12 공격 자세가 각 무기의 실제 판정 순간에 닿는다',()=>{
  for(const [kind,{impact}] of Object.entries(EFFECTS)){
    if(!(impact>0 && impact<1))continue
    const pose=t=>actionFrame(unit,view,{kind,impact,t})
    assert.deepEqual(pose(impact-.001),[2,3])
    assert.deepEqual(pose(impact),[2,4])
    assert.deepEqual(pose(1),[2,7])
  }
})
test('C12 밀집 전투에서 이동보다 피격·퇴각을 먼저 그리고 승리한 편만 환호한다',()=>{
  const moving={stride:2.5}
  const pose=over=>actionFrame(unit,{...view,...over},moving)
  assert.deepEqual(pose({}),[1,4])
  assert.deepEqual(pose({flashes:new Map([[unit.id,.75]])}),[4,2])
  assert.deepEqual(pose({falls:new Map([[unit.id,0]])}),[5,0])
  assert.deepEqual(pose({winner:'ally',victory:1}),[6,7])
  assert.deepEqual(pose({winner:'other',victory:1}),[1,4])
})
