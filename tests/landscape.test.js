import test from 'node:test';
import assert from 'node:assert/strict';
import { landscape, landscapes } from '../src/art/landscape.js';
import { groundPixels } from '../src/art/ground.js';
import { HOUSES } from '../src/art/castles.js';
import { drawTerrain } from '../src/art/terrain.js';
import { chronicles } from '../data/chronicles.js';

test('모든 열전의 전장 양식과 계절 예외를 확인한다',()=>{
  const titles=new Map();
  for(const book of chronicles) for(const {battle} of book.steps) if(battle) {
    const style=landscape(battle);
    assert.ok(landscapes[style.region],battle.title);
    titles.set(battle.title,style);
  }
  assert.equal(titles.get('봄보나, 화산 기슭').season,'');
  assert.equal(titles.get('나일강 전투').region,'nile');
  assert.equal(titles.get('울자강 전투').region,'steppe');
  assert.equal(titles.get('정도의 봄').season,'spring');
  assert.equal(titles.get('블랑자크의 늦가을').season,'autumn');
  assert.equal(titles.get('태주의 여름 들').season,'summer');
  assert.equal(landscape({theme:'snow',season:'spring'}).season,'winter');
  assert.equal(landscape({region:'india',build:'west'}).region,'india');
});

test('같은 지도에서도 네 계절과 지역에 따라 지면이 달라진다',()=>{
  const rows=Object.freeze(['.f.','.mr']);
  function paint(style) {
    const iter=groundPixels(rows,'',style);
    let result;
    do {result=iter.next();} while(!result.done);
    return result.value.data;
  }
  for(const set of [Object.keys(landscapes).map(region=>({region})),
      ['spring','summer','autumn','winter'].map(season=>({region:'east',season}))]) {
    const images=set.map(paint);
    for(let i=0;i<images.length;i++) for(let j=0;j<i;j++) assert.notDeepEqual(images[i],images[j]);
  }
});

test('지역별 마당은 성문 그림을 바꾸지 않는다',()=>{
  for(const build of ['',...Object.entries(HOUSES).flatMap(([key,a])=>[...new Set(a)].filter(Boolean).map(n=>key+n))]) {
    const draw=(look,village)=>drawTerrain('c',look,'',build,false,village).toRGBA();
    assert.notDeepEqual(draw('11111111',true),draw('11111111',false));
    assert.deepEqual(draw('00000000',false),draw('00000000',true));
  }
});
