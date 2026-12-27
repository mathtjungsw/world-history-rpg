import test from 'node:test'
import assert from 'node:assert/strict'
import {rows} from '../docs/c8/export.mjs'
import {list} from '../docs/c8/list.js'
import {regions,age} from '../docs/c8/styles.js'
test('C8 열전별 지역과 시대 연결',()=>{
 assert.deepEqual(rows,list)
 assert.deepEqual(new Set(list.map(x=>x[1])),new Set(Object.keys(regions)))
 assert.ok(list.every(x=>Number.isFinite(x[2])))
 assert.deepEqual([499,500,1499,1500].map(age),[0,1,1,2])
})
