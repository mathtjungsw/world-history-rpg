import test from 'node:test';
import assert from 'node:assert/strict';
import {books,battles} from '../tools/simulate.mjs';
import {scenery,paintScenery} from '../src/art/scenery.js';

test('전장 소품은 평지에만 놓고 출입구와 목표를 비운다',()=>{
  let maps=0, decorated=0;
  const kinds=new Set();
  for(const book of books)for(const {battle:b} of battles(book)){
    maps++;
    const parts=scenery(b);
    if(parts.length)decorated++;
    if(b.theme==='deck')assert.equal(parts.length,0);
    const goals=[...b.win,...b.lose].flatMap(o=>o.cells??[]);
    const doors=b.siege?.passages?.flatMap(p=>p.cells)??[];
    for(const p of parts){
      kinds.add(p.kind);
      for(let i=0;i<(p.n??1);i++){
        const x=p.x+i*(p.dx??0),y=p.y+i*(p.dy??0);
        assert.equal(b.rows[y][x],'.');
        assert.ok(!goals.some(([u,v])=>u===x&&v===y));
        assert.ok(!doors.some(([u,v])=>Math.abs(u-x)+Math.abs(v-y)<=1));
        assert.ok(!b.pickups?.some(o=>o.x===x&&o.y===y));
        for(const [u,v] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]])
          assert.ok(!/[bBnN]/.test(b.rows[v]?.[u]??''));
      }
    }
  }
  console.log({maps,decorated,kinds:[...kinds]});
  assert.equal(kinds.size,12);
});
test('이어하기와 이동 후에도 시나리오 기준으로 배치를 유지한다',()=>{
  const data={rows:Array(9).fill('...........'),units:[{x:1,y:2}],siege:{gate:[3,3]}};
  const first=scenery(data);
  assert.ok(first.length>0);
  assert.deepEqual(scenery({...data,units:[{x:7,y:8}]},data),first);
});

test('11.5차 큰 소품과 그림자는 옆 칸으로 넘어가지 않는다',()=>{
  let x,y;
  const c={
    save(){x=y=0},restore(){},scale(){},
    translate(a,b){x+=a;y+=b},
    fillRect(a,b,w,h){
      assert.ok(x+a>=0&&y+b>=0&&x+a+w<=64&&y+b+h<=64);
    }
  };
  for(const kind of ['tent','cart','farm','paddy','reed','banner','rock','well','relic','ruin','fence']){
    for(let i=0;i<48;i++)paintScenery(c,[{x:0,y:0,kind,side:kind==='reed'?i%4:2+i%2,seed:i/48,snow:i%3===0}],64);
  }
});
