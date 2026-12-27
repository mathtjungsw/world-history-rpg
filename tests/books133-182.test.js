import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { catchUp } from '../src/save.js';

const books=chronicles.slice(132,182);
test('133~182편의 고정 순서와 저장, 이야기 전용 김종서전',()=>{
  assert.equal(books.length,50);
  assert.equal(books[0].id,'kimjong');
  assert.equal(books.at(-1).id,'alaung');
  assert.equal(books[0].steps.every(s=>s.lines && !s.battle),true);
  for(const b of books){
    assert.equal(b.saveKey,'yeoljeon-'+b.id);
    for(const step of b.steps) assert.equal(catchUp({step:step.id},b.steps).step,step.id);
  }
});
test('기존 몽골 장수와 원 황제의 식별자 구분',()=>{
  assert.equal(officers.khubilai.name,'후빌라이');
  assert.equal(officers.yuanKhan.name,'쿠빌라이 칸');
});
test('전투 배치와 해상 임무',()=>{
  for(const book of books) for(const step of book.steps){
    const b=step.battle;
    if(!b) continue;
    assert.equal(new Set(b.units.map(u=>u.x+','+u.y)).size,b.units.length,step.id);
    assert.equal(b.focus,book.id);
  }
  assert.equal(books.find(b=>b.id==='shimazu').steps.find(s=>s.id==='ep152x4').battle.ship,'seki');
});
