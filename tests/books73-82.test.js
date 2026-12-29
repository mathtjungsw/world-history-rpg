import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn } from '../src/battle/muster.js';
import { startEvents } from '../src/battle/events.js';
import { drawUnit } from '../src/art/units.js';

const list = 'zhouyu yeon guiscard sunce basilII shivaji williamI subutai jangbogo shaka'.split(' ');
const books = list.map(id => chronicles.find(b=>b.id===id));

test('73~82편 · 이야기 사이의 전투와 진영, 최소 및 최대 편성 복원',()=>{
  assert.deepEqual(books.map(b=>b.steps.filter(s=>s.battle).length),[20,2,30,25,29,31,23,28,0,3]);
  for(const {id,side,steps} of books){
    assert.equal(steps[0].id,'opening');
    assert.equal(steps.at(-1).id,'farewell');
    assert.ok(steps[0].lines.some(l=>l.choices?.length===2));
    for(const [i,{battle}] of steps.entries()){
      if(!battle) continue;
      assert.ok(steps[i-1].lines && steps[i+1].lines);
      const {choose,min,max}=musterOf(battle,officers);
      for(const n of [min,max]){
        const picked=choose.slice(-n).map(o=>o.officer).reverse();
        const state=createBattle(battle,officers,{},picked);
        assert.equal(getUnit(state,id).side,side);
        assert.deepEqual(pickedIn(battle,officers,state),[...picked].reverse());
      }
    }
  }
});

test('주유의 화공은 3턴에 지휘대와 선봉대에 적용된다',()=>{
  const {battle}=books[0].steps.find(s=>s.id==='chibi');
  const state=createBattle(battle,officers);
  const units=state.units.filter(u=>u.side!==state.sides[0]);
  const before=units.map(u=>u.attack);
  state.turn=3;
  startEvents(state,battle);
  assert.deepEqual(units.map(u=>u.attack),before.map((atk,i)=>i<2?Math.round(atk*.65):atk));
});

test('남아프리카의 두 진영은 병과와 방패 색으로 구별된다',()=>{
  const draw=(side,type)=>Buffer.from(drawUnit(side,type,false).toRGBA());
  assert.notDeepEqual(draw('zulu','spear'),draw('ndwandwe','spear'));
  assert.notDeepEqual(draw('zulu','spear'),draw('zulu','archer'));
});
