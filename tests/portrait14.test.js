import {test} from 'node:test';
import assert from 'node:assert/strict';
import {drawPortrait} from '../src/art/portraits.js';
import {chronicles} from '../data/chronicles.js';
import {kits} from '../docs/c9/kits.js';
import {pilots} from '../docs/c95/faces.js';

test('주인공별 세 연령과 세 표정이 다른 초상화로 그려진다',()=>{
  const missing=[];
  assert.equal(chronicles.filter(h=>kits.has(h.id)).length,kits.size);
  for(const h of chronicles){
    if(!kits.has(h.id))continue;
    assert.ok(pilots[h.id],h.id);
    const images=[];
    for(const age of ['young','adult','elder'])for(const expression of ['normal','resolve','smile']){
      const data=Buffer.from(drawPortrait(h.id,h.side,age,expression).toRGBA());
      if(images.some(prev=>prev.equals(data)))missing.push([h.id,age,expression]);
      images.push(data);
    }
  }
  assert.deepEqual(missing,[]);
});
