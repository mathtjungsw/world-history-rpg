import test from 'node:test';
import assert from 'node:assert/strict';
import { book } from '../data/scenario-kimsimin.js';
import { officers } from '../data/officers.js';
import { createBattle } from '../src/battle/state.js';
import { closed, passageAt, updatePassages, wallAt } from '../src/battle/siege.js';

test('진주성 수비전에서 두 칸 통로만 정해진 턴에 열린다',()=>{
  for(const [id,turn] of [['ksJin',2],['ksLast',1]]){
    const b=book.steps.find(s=>s.id===id).battle;
    const state=createBattle(b,officers,{},b.muster.choose.slice(0,3).map(x=>x.officer));
    for(let t=1;t<=3;t++){
      state.turn=t;
      updatePassages(state,true);
      for(const y of [0,1,2,5,6,7])assert.ok(wallAt(state,{x:3,y}));
      for(const y of [3,4])assert.equal(closed(state,passageAt(state,{x:3,y})),t<turn);
    }
  }
});
