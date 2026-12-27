import test from 'node:test';
import assert from 'node:assert/strict';
import {drawUnit} from '../src/art/units.js';
import {INK} from '../src/art/palette.js';

test('말의 마구와 그림자는 양쪽을 향해도 병력 막대를 덮지 않는다',()=>{
  for(const [side,hero] of [['han',null],['chu','xiangyu'],['wei','caocao'],['shu','guanyu']]) {
    for(const flip of [true,false]) {
      const p=drawUnit(side,'cavalry',!!hero,flip,false,hero);
      const shades=new Set(p.alpha.filter(a=>a>0 && a<255));
      assert.ok(shades.size>5);
      assert.ok(p.ink.includes(INK.bronze));
      assert.ok(p.alpha.slice(89*96).every(a=>a<255));
      assert.ok(p.ink.every((ink,i)=>!ink||ink[p.tone[i]+1]));
    }
  }
});
test('장비·몸의 방향을 바꾸면 실루엣도 좌우로 바뀐다',()=>{
  for(const type of ['infantry','archer','spear','shield','cavalry','horsearcher']) {
    const a=drawUnit('han',type,false), b=drawUnit('han',type,false,true);
    let diff=0,area=0;
    for(let y=0;y<89;y++) for(let x=0;x<96;x++) {
      const left=a.alpha[y*96+x]===255,right=b.alpha[y*96+95-x]===255;
      if(left||right) area++;
      if(left!==right) diff++;
    }
    assert.ok(diff/area<.1,type);
  }
});
