import test from 'node:test';
import assert from 'node:assert/strict';
import { EXP } from '../src/battle/growth.js';
import { growthSummary } from '../tools/balance/growth.mjs';

const unit = (startLevel,endLevel,extra={}) => ({
  officer:'a', general:true, type:'archer', afloat:false, startLevel, endLevel,
  startExp:0, endExp:0, exp:(endLevel-startLevel)*EXP.level, ...extra,
});
const field = (index,units,book='a') => ({book,hero:book,id:'step'+index,index,units,losses:5});

test('B11 · 같은 장수도 열전마다 다시 세며 재도전, 고레벨 첫 출전과 마지막 전투 도달을 분리한다',()=>{
  const rows = [
    field(1,[unit(9,40),unit(99,99,{general:false})]),
    field(2,[unit(40,70)]),
    field(1,[unit(70,90)],'b'),
  ];
  const {levels,attempts,all,heroes,books} = growthSummary(rows);
  assert.deepEqual(levels,[10,20,30,40,50,70,90]);
  assert.deepEqual([attempts,all.officers,all.slots,all.sorties,heroes.officers],[18,2,3,18,1]);
  assert.deepEqual(all.entry,[1,1,1,1,1,1,0]);
  assert.deepEqual(all.earned,[1,1,1,1,1,1,1]);
  assert.deepEqual(all.later,[1,1,1,1,0,0,0]);
  assert.deepEqual(all.opportunities,[2,2,2,2,1,1,0]);
  assert.deepEqual([all.gained,all.medianGain,all.maxLevel,books.a.gained],[81,40.5,90,61]);
});

test('B11 · 승선 중 획득한 승급을 하선 후 다시 지급한 것으로 세지 않는다',()=>{
  const a = {corps:'cross'};
  const {all,types,corps,supportAfloat} = growthSummary([
    field(1,[unit(18,19,a)]),
    field(2,[unit(19,20,{afloat:true,type:'turtle'}),unit(10,11,{officer:'b',afloat:true,type:'healer'})]),
    field(3,[unit(20,21,a)]),
  ]);
  assert.deepEqual([all.earned[1],all.later[1],types.turtle.earned[1],types.turtle.later[1]],[1,1,1,0]);
  assert.deepEqual([corps.cross.gained,corps.cross.earned[1],corps.cross.inherited[1],corps.cross.starts[1]],[2,0,1,1]);
  assert.equal(types.tekko.officers,0);
  assert.equal(types.tekko.medianGain,null);
  assert.deepEqual(supportAfloat.healer,types.healer);
  assert.equal(Object.values(types).reduce((n,v)=>n+v.exp,0),all.exp);
});

test('B11 · 중복·누락 및 잔여 경험치 불일치를 검출한다',()=>{
  const a = field(1,[unit(1,1,{exp:19,endExp:19})]);
  assert.throws(()=>growthSummary([a,a]),/중복/);
  assert.throws(()=>growthSummary([a,field(3,[])]),/누락/);
  assert.throws(()=>growthSummary([field(1,[unit(1,1),unit(1,1)])]),/장수 누락·중복/);
  assert.throws(()=>growthSummary([a,field(2,[unit(1,2)])]),/경험치 이월/);
  assert.throws(()=>growthSummary([field(1,[unit(1,2,{exp:0})])]),/성장량/);
  const b = field(2,[unit(1,2,{startExp:19,exp:EXP.level-19})]);
  assert.equal(growthSummary([a,b]).all.exp,EXP.level);
});
