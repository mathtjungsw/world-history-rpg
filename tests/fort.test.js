import test from 'node:test';
import assert from 'node:assert/strict';
import {drawFort,fortName} from '../src/art/fort.js';
import {chronicles} from '../data/chronicles.js';
import {createBattle} from '../src/battle/state.js';
import {officers} from '../data/officers.js';
import {passageAt,wallAt,closed} from '../src/battle/siege.js';

test('모든 공성전에서 성벽·문 그림을 만들고 개방 후에도 주변 성벽 연결을 유지한다',()=>{
  const names=new Set();
  let count=0;
  for(const book of chronicles) for(const step of book.steps) {
    if(!step.battle?.siege) continue;
    const state=createBattle(step.battle,officers);
    const fixed=[];
    count++;
    for(let y=0;y<state.rows.length;y++) for(let x=0;x<state.rows[y].length;x++) {
      const p=passageAt(state,{x,y});
      if(p) {
        if(closed(state,p)) names.add(fortName(state,x,y,p.breach?'':'gate'));
        names.add(fortName(state,x,y,p.breach?'breach':'open'));
      } else if(wallAt(state,{x,y})) {
        const name=fortName(state,x,y);
        names.add(name);
        fixed.push({x,y,name});
      }
    }
    for(const p of state.siege.passages??[state.siege]) p.open=true;
    for(const {x,y,name} of fixed) assert.equal(fortName(state,x,y),name);
  }
  assert.ok(count>=100);
  for(const name of names) {
    const [,shape,style,season,seed]=name.split(':');
    const pixels=drawFort(shape,style,season,seed).toRGBA();
    assert.ok(pixels.every((v,i)=>i%4!==3 || v===255),name);
  }
});
test('성문·개방로·돌파구와 망루가 서로 다른 도트 그림이다',()=>{
  const images=['gate','open','breach','cross','side','front','tower'].map(shape=>drawFort(shape,'east','snow',0).toRGBA());
  for(let i=0;i<images.length;i++) for(let j=0;j<i;j++) assert.notDeepEqual(images[i],images[j]);
});
