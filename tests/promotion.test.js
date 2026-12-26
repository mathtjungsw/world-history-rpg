import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { createUnit } from '../src/battle/state.js';
import { TYPES } from '../src/battle/rules.js';
import { paths, personal, checkPath, promotion, advances, drawRank } from '../src/battle/promotion.js';
import { candidates } from '../src/ui/muster-screen.js';

test('전 장수의 단일 경로에 누락·분기·순환·중복 문턱이 없다',()=>{
  for (const [id,o] of Object.entries(officers)) {
    if (o.soldier) continue;
    const names = personal[id] ?? paths[o.type];
    assert.ok(checkPath(names),id);
    assert.equal(names[0],TYPES[o.type].name);
  }
  for (const id of Object.keys(personal)) assert.ok(officers[id] && !officers[id].soldier);
  for (const bad of [undefined, ['a','b'], ['a','b','a'], ['a',['b','c'],'d'], ['a',' ','c']])
    assert.equal(checkPath(bad),false);
  for (const bad of [[1,20,20],[1,50,20],[1,20],[0,20,50]]) assert.equal(checkPath(paths.spear,bad),false);
});

test('실제 육성 레벨을 따르고 기존 수치와 저장을 건드리지 않는다',()=>{
  for (const [level,rank] of [[1,0],[19,0],[20,1],[21,1],[49,1],[50,2],[51,2],[900,2]]) {
    const unit=createUnit({officer:'liubang',level:1},officers,{liubang:{level,exp:12}});
    const before=structuredClone(unit);
    assert.equal(promotion(unit).rank,rank);
    assert.equal(promotion(JSON.parse(JSON.stringify(unit))).rank,rank);
    assert.deepEqual(advances(unit,level),[]);
    assert.equal(advances(unit,1).length,rank);
    assert.equal(candidates([unit],promotion(unit).name,'').length,1);
    assert.deepEqual(unit,before);
  }
  assert.equal(promotion(createUnit({officer:'liubang',level:50},officers,{liubang:{level:1,exp:0}})).rank,0);
  const forced=createUnit({officer:'liubang',level:50},officers);
  assert.equal(promotion(forced).rank,2);
  assert.deepEqual(advances(forced,50),[]);
  assert.deepEqual(advances(forced,19),paths[forced.type].slice(1));
  assert.equal(promotion({...forced,general:false}),null);
  assert.equal(promotion({general:true,type:'unknown',level:60}),null);
});

test('함선은 그대로 유지하고 25·50·100%에서 계급장은 병력 막대 위에 둔다',()=>{
  for (const level of [1,20,50]) {
    const u=createUnit({officer:'liubang',level},officers,{},'panok');
    assert.equal(u.type,'panok');
    assert.ok(promotion(u).label.startsWith('판옥선'));
    for (const tile of [24,48,96]) {
      let pixels=0;
      drawRank({fillRect(x,y,w,h){
        assert.ok(x>=0 && x+w<=tile && y>=0 && y+h<=tile-Math.max(3,Math.round(tile/14))-Math.max(1,Math.round(tile/48)));
        pixels++;
      }},0,0,tile,u);
      assert.equal(pixels>0,level>=20);
    }
  }
});
