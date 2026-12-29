import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chronicles} from '../data/chronicles.js';
import {fields} from '../src/render/fields.js';
import {drawBackdrop} from '../src/render/backdrop.js';

test('열전별 전투 연결, 장식 재사용, 화공 시점, 원본 지형 유지',t=>{
  const brush=new Proxy({createRadialGradient:()=>({addColorStop(){}})},{
    get:(obj,k)=>obj[k]??(()=>{})
  });
  globalThis.document={createElement:()=>({getContext:()=>brush})};
  t.after(()=>{delete globalThis.document;});
  let count=0;
  for(const [hero,group] of Object.entries(fields))for(const [id,style] of Object.entries(group)){
    const book=chronicles.find(b=>b.id===hero);
    const data=[...book.steps,...book.exercises??[]].find(s=>s.id===id && s.battle)?.battle;
    assert.ok(data,hero+'/'+id);
    const battle={rows:[...data.rows],turn:1};
    const frames=[];
    const paint=()=>drawBackdrop({drawImage:c=>frames.push(c)},{tile:48,originX:0,originY:0,cols:data.rows[0].length,rows:data.rows.length},battle,style);
    paint();
    battle.turn=2;
    paint();
    assert.equal(frames[0],frames[1]);
    battle.turn=3;
    paint();
    assert.equal(frames[1]!==frames[2],style.ignite===3);
    if(style.ignite)assert.ok(data.turns.find(e=>e.turn===style.ignite));
    assert.deepEqual(battle.rows,data.rows);
    count++;
  }
  assert.equal(count,20);
  assert.equal(fields.zhouyu.chibi.ignite,3);
  assert.equal(fields.caocao.chibi.ignite,1);
  assert.equal(fields.liubei.redCliff.ignite,3);
  assert.equal(fields.caocao.wuchao.ignite,3);
});
