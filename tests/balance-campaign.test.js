import test from 'node:test';
import assert from 'node:assert/strict';
import { EXP } from '../src/battle/growth.js';
import { battles, books, campaign } from '../tools/simulate.mjs';
import { measureCampaign } from '../tools/balance/campaign.mjs';

const sum = (units,key) => units.reduce((n,u)=>n+u[key],0);

test('B1 · 제갈량 첫 두 전투에서 재도전과 성장, 각 부대의 피해 합계가 기존 모의전과 같다',()=>{
  const book = books.find(b=>b.id==='zhugeliang');
  const control = campaign({...book,steps:battles(book).slice(0,2)});
  const measured = measureCampaign(book,{limit:2});
  assert.equal(measured.length,2);
  measured.forEach(({units,losses,turns,id},i)=>{
    const ref = control[i];
    assert.deepEqual([id,losses,turns],[ref.id,ref.losses,ref.turns]);
    assert.equal(sum(units,'attacks'),ref.attacks);
    assert.equal(sum(units,'safe'),ref.safe);
    assert.equal(sum(units,'damage'),ref.dealt);
    assert.equal(sum(units,'taken'),ref.taken);
    assert.equal(sum(units,'heals')+sum(units,'confuse')+sum(units,'fire')+sum(units,'signatures'),ref.casts);
    for (const u of units.filter(u=>u.general)) {
      const [,level,exp] = ref.first.find(([k])=>k===u.officer);
      const [,endLevel,endExp] = ref.end.find(([k])=>k===u.officer);
      assert.deepEqual([u.startLevel,u.startExp,u.endLevel,u.endExp],[level,exp,endLevel,endExp]);
      assert.equal(u.exp,(endLevel-level)*EXP.level+endExp-exp);
      assert.ok(u.healExp<=u.exp && u.safe<=u.attacks && u.retreats<=1+losses);
    }
  });
  const [first,next] = measured.map(r=>r.units.find(u=>u.officer===book.id));
  assert.ok(first.exp>0 && first.fire>0 && first.confuse>0);
  assert.deepEqual([first.endLevel,first.endExp],[next.startLevel,next.startExp]);
  assert.ok(measured[0].units.some(u=>u.heals>0 && u.healed>0 && u.healExp>0));
});

// 양쪽 보병은 깊은 강을 건널 수 없고 서로에게 닿지 않는다.
function isolated(win, lose=[]) {
  const units = ['a','b','c'].map((id,i)=>({
    id,officer:'soldierInfantry',side:i===2?'chu':'han',x:i===2?2:0,y:i%2,
  }));
  return {id:'fixture',name:'검사',steps:[{id:'river',battle:{
    title:'강 양쪽',sides:['han','chu'],rows:['.d.','.d.'],units,win:[win],lose,
  }}]};
}

test('B1 · 일반병은 같은 병종이라도 배치 ID별로 집계하고 대기는 공격으로 세지 않는다',()=>{
  const book = isolated({type:'after',turn:2});
  const [{units}] = measureCampaign(book);
  assert.deepEqual(units.map(u=>[u.id,u.waits,u.attacks,u.exp]),[['a',2,0,0],['b',2,0,0]]);
  assert.deepEqual(measureCampaign(book,{limit:0}),[]);
  assert.throws(()=>measureCampaign(book,{limit:-1}),RangeError);
});

test('B1 · 정체와 턴·패배 한도 초과에 해당 열전과 전투가 표시된다',()=>{
  const rout = {type:'rout',side:'chu'};
  assert.throws(()=>measureCampaign(isolated(rout)),/fixture\/river.*정체/);
  assert.throws(()=>measureCampaign(isolated({type:'after',turn:50})),/fixture\/river.*턴 제한 초과/);
  assert.throws(()=>measureCampaign(isolated(rout,[{type:'after',turn:1}])),/fixture\/river.*40패 초과/);
});
