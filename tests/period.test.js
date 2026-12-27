import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { clothing } from '../src/render/period.js';
import { fieldFrame } from '../src/render/field-frame.js';

test('모든 열전에 복식이 있고 같은 병과도 시대에 따라 방호구가 다르다',()=>{
  const soldier = {type:'infantry',id:'infantry'};
  for(const {id,side} of chronicles)assert.ok(clothing(id,side,soldier,true,false),id);
  for(const [id,side,dress] of [
    ['thutmose','kemet','linen'],['thutmose','mitanni','bronze'],
    ['itzcoatl','mexica','cotton'],['pachacuti','inca','quilt'],
    ['caesar','rome','mail'],['jeanne','valois','plate'],
    ['napoleon','france','coat'],['shaka','zulu','leather']
  ])assert.equal(clothing(id,side,soldier,true,false).dress,dress);
});

test('전장 캐시는 같은 병사의 자세를 재사용하고 진영과 장수 여부를 구별한다',t=>{
  const ctx=new Proxy({},{get:(o,k)=>o[k]??(()=>{})});
  globalThis.document={createElement:()=>({getContext:()=>ctx})};
  t.after(()=>{delete globalThis.document;});
  const battle={sides:['kemet','kadesh']};
  const view={campaign:'thutmose',flashes:new Map()};
  const draw=(side,general=false,d=1)=>fieldFrame(battle,{type:'spear',side,general},view,{},d,false).pic;
  const first=draw('kemet');
  assert.equal(first,draw('kemet'));
  assert.notEqual(first,draw('kemet',true));
  assert.notEqual(first,draw('kemet',false,-1));
  assert.notEqual(draw('kadesh'),draw('mitanni'));
  assert.equal(first.width,128);
});
