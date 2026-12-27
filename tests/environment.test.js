import test from 'node:test';
import assert from 'node:assert/strict';
import {environmentOf,drawEnvironment} from '../src/render/environment.js';
import {chronicles} from '../data/chronicles.js';

test('비가 그친 제목과 일반 전장은 제외하고 명시한 날씨와 기존 테마를 읽는다',()=>{
  const rows=['...'];
  assert.equal(environmentOf({rows,title:'소나기 뒤의 코즐루자'}),null);
  assert.equal(environmentOf({rows}),null);
  assert.ok(environmentOf({rows,title:'오케하자마의 소나기'}).rain);
  assert.ok(environmentOf({rows,theme:'snow'}).snow);
  assert.ok(environmentOf({rows,theme:'fog'}).fog);
  assert.ok(environmentOf({rows,weather:'rain'}).rain);
  assert.equal(environmentOf({rows,title:'가을비',weather:'clear'}),null);
});

test('모든 전장의 횃불은 야간 성 안에, 물결은 물 위에만 놓인다',()=>{
  for(const b of chronicles) for(const {battle} of b.steps) {
    if(!battle) continue;
    const env=environmentOf(battle);
    if(!env) continue;
    for(const {x,y} of env.lamps) {
      assert.equal(battle.theme,'night');
      assert.equal(battle.rows[Math.floor(y)][Math.floor(x)],'c');
    }
    for(const {x,y,fast} of env.water) {
      const mark=battle.rows[y][x];
      assert.ok('rswd'.includes(mark));
      assert.equal(fast,'wd'.includes(mark));
    }
  }
});

test('같은 시각의 비·눈·물결은 항상 같으며 전투 상태를 변경하지 않는다',()=>{
  const camera={originX:0,originY:0,tile:48,cols:4,rows:3,viewW:192,viewH:144};
  for(const weather of ['rain','snow','clear']) {
    const rows=Object.freeze(['.rsw','d...','....']);
    const env=environmentOf({rows,weather});
    const before=structuredClone(env);
    function sample(time) {
      const calls=[];
      const ctx=new Proxy({},{get:(_,key)=>(...args)=>calls.push([key,...args])});
      drawEnvironment(ctx,camera,env,time);
      return calls;
    }
    assert.deepEqual(sample(0),sample(0));
    assert.notDeepEqual(sample(0),sample(700));
    assert.deepEqual(before,env);
  }
});
