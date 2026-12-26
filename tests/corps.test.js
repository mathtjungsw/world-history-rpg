import test from 'node:test';
import assert from 'node:assert/strict';
import { officers } from '../data/officers.js';
import { corps, assignment, corpsFactor } from '../src/battle/corps.js';
import { stages, groups, trainingBattle, trainingOfficers } from '../src/battle/training.js';
import { createUnit, createBattle } from '../src/battle/state.js';
import { checkPath, promotion } from '../src/battle/promotion.js';
import { reach, counterRange, movement, directOrders } from '../src/battle/discipline.js';
import { attack, wait, endTurn, moveUnit } from '../src/battle/actions.js';
import { nextToAct, decide } from '../src/ai/decide.js';
import { TYPES } from '../src/battle/rules.js';
import { drawUnit } from '../src/art/units.js';
import { weaponOf, EFFECTS } from '../src/render/effects.js';
import { SOUNDS } from '../src/sound.js';
import { usableBattle } from '../src/save.js';

for (const c of Object.values(corps)) test(c.name+' 고정 배정·승급·승선·자동 전투', () => {
  const place = {officer:c.officer,side:c.side};
  assert.equal(assignment[c.officer],c.id);
  assert.equal(officers[c.officer].type,c.type);
  assert.ok(checkPath(c.names));
  for (const [i,level] of [1,20,50].entries()) {
    const u = createUnit({...place,level},officers);
    assert.equal(promotion(u).name,c.names[i]);
    assert.deepEqual([movement(u),reach(u),counterRange(u)],[c.move,c.range,c.reply]);
    assert.ok(EFFECTS[weaponOf(u)] && SOUNDS[weaponOf(u)]);
    directOrders({units:[u]},false);
    assert.deepEqual([movement(u),reach(u)],[TYPES[c.type].move,TYPES[c.type].range]);
  }
  const ship = createUnit(place,officers,{},'panok');
  assert.ok(!ship.corps);
  assert.deepEqual(promotion(ship).names,c.names);
  assert.equal(reach(ship),TYPES[ship.type].range);
  assert.notDeepEqual(drawUnit(c.side,c.type,true,false,false,null,c.id).toRGBA(), drawUnit(c.side,c.type,true).toRGBA());
  for (const stage of stages) {
    const s = createBattle(trainingBattle(stage,c.id),trainingOfficers);
    assert.equal(s.units[0].corps,c.id);
    assert.equal(s.units[0].basicOrders,false);
    for(let i=0;i<50 && !s.result;i++){
      const u=nextToAct(s);
      if(!u){endTurn(s);continue;}
      const {move,action}=decide(s,u.id,{rash:u.side==='han'});
      moveUnit(s,u.id,move.x,move.y);
      if(action.type==='attack') attack(s,u.id,action.target);
      else wait(s,u.id);
    }
    assert.ok(s.result,stage.title);
  }
});

test('훈련장 목록, 기존 전투 이어하기와 양측 전술 선택',()=>{
  assert.deepEqual(groups.slice(1).flatMap(g=>g[1]).sort(),Object.keys(corps).sort());
  const s=createBattle(trainingBattle(stages[2],'tiger'),trainingOfficers);
  const old=structuredClone(s);
  delete old.units[0].corps;
  assert.ok(!usableBattle(old,s).units[0].corps);
  const [a,d]=s.units;
  d.corps='heavy';
  directOrders(s,false,false);
  assert.equal(corpsFactor(s,a,d),1);
  directOrders(s,false,true);
  assert.equal(corpsFactor(s,a,d),.91);
  s.rows[2]='.......f.';
  assert.equal(corpsFactor(s,a,d),.95*.91);
});
