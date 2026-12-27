import {test} from 'node:test';
import assert from 'node:assert/strict';
import {myeongnyang} from '../data/battles/yisunsin/myeongnyang.js';
import {hansando} from '../data/battles/yisunsin/hansando.js';
import {drawBackdrop} from '../src/render/backdrop.js';

test('해전 배경은 지정한 칸에만 그리며 물살 전환 때 한 번 다시 만든다', t=>{
  const cells=[];
  const brush=new Proxy({
    rect(x,y){cells.push([x/48,y/48]);},
    createRadialGradient(){return {addColorStop(){}};}
  },{get:(obj,k)=>obj[k]??(()=>{})});
  const frames=[];
  const ctx={drawImage:canvas=>frames.push(canvas)};
  globalThis.document={createElement:()=>({getContext:()=>brush})};
  t.after(()=>{delete globalThis.document;});
  for (const data of [myeongnyang,hansando]){
    const battle={rows:data.rows,turn:2};
    cells.length=0;
    frames.length=0;
    const paint=()=>drawBackdrop(ctx,{originX:0,originY:0,tile:48,cols:15,rows:data.rows.length},battle,data.backdrop);
    paint();
    assert.ok(cells.length);
    assert.ok(cells.every(([x,y])=>(data===myeongnyang?'w':'sm').includes(data.rows[y][x])));
    battle.turn=3;
    paint();
    assert.equal(frames[0],frames[1]);
    battle.turn=myeongnyang.turns.find(e=>e.effects?.some(a=>a.type==='weaken')).turn;
    paint();
    assert.equal(frames[1]!==frames[2],data===myeongnyang);
  }
});
