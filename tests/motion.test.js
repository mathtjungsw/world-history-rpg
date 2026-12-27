import test from 'node:test';
import assert from 'node:assert/strict';
import {drawUnit} from '../src/art/units.js';
import {motionFrame,posedName} from '../src/render/unit-motion.js';

test('병종별 발걸음과 무기 자세가 실제 도트에 반영된다',()=>{
  for(const type of ['infantry','cavalry','spear','archer']){
    const pixels=pose=>Buffer.from(drawUnit('han',type,false,false,false,null,null,pose).toRGBA());
    assert.ok(Buffer.compare(pixels('left'),pixels('right')),type);
    assert.ok(Buffer.compare(pixels('wind'),pixels('strike')),type);
  }
  assert.equal(posedName('unit:han:spear:soldier:own:land','strike'),'unit:han:spear:soldier:own:land:::strike');
});

test('자동·동작 줄이기에서는 기본 자세, 수동에서는 발사·퇴각·승리 구분',()=>{
  const unit={id:'a',type:'cavalry',side:'han'};
  const view={animating:false,flashes:new Map(),falls:new Map()};
  const frame=place=>motionFrame(unit,view,place,1);
  assert.equal(frame({stride:1}).pose,'');
  view.animating=true;
  assert.equal(frame({stride:1}).dust,1);
  assert.equal(frame({kind:'arrows',t:.19}).pose,'wind');
  assert.equal(frame({kind:'arrows',t:.2}).pose,'strike');
  view.winner='han';
  view.victory=.4;
  assert.equal(frame({}).pose,'cheer');
  view.falls.set('a',.5);
  assert.equal(frame({}).alpha,.5);
});
