import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { books, battles, allies, simulate } from '../tools/simulate.mjs';
import { officers } from '../data/officers.js';
import { createBattle } from '../src/battle/state.js';
import { createSave, SLOTS, usableBattle } from '../src/save.js';
import { createCollection } from '../src/collection.js';
import { createVault } from '../src/backup.js';
import { gainExp, rosterOf } from '../src/battle/growth.js';

const book = books.find(b=>b.id==='gyebaek');
const step = battles(book)[0];
function memory() {
  const m = new Map();
  return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};
}

test('11차 이전 전투 저장을 자동·수동 3칸과 파일로 복원한다',async ()=>{
  const text = readFileSync(new URL('./fixtures/phase11-v1.json',import.meta.url),'utf8');
  const raw = memory();
  for (const suffix of ['',...SLOTS.map(i=>'-slot'+i)]) raw.setItem(book.saveKey+suffix,text);
  const source = createVault(raw,books);
  const dest = createVault(memory(),books);
  dest.restore(await dest.unpack(await source.pack(source.snapshot())),dest.snapshot());
  const save = createSave(dest.storage,book.saveKey);
  for (const slot of [undefined,...SLOTS]) {
    const saved = save.load(slot);
    assert.deepEqual(saved,JSON.parse(text));
    assert.equal(saved.step,step.id);
    assert.deepEqual(usableBattle(saved.battle,createBattle(step.battle,officers)),saved.battle);
  }
});

test('패배 후 재출전 시 경험치를 한 번만 이어받는다',()=>{
  const {state}=simulate(step.battle,{});
  assert.equal(state.result,'lose');
  const roster=rosterOf(state);
  assert.ok(Object.values(roster).some(u=>u.exp>0));
  assert.deepEqual(rosterOf(createBattle(step.battle,officers,roster)),roster);
});

for (const level of [10,20,30,40,50,60]) test(level+'레벨 경계에서 영입 기록을 복원하고 재영입해도 보존한다',()=>{
  const raw=memory();
  const open=()=>createCollection(raw,[book.id]);
  const u=allies(createBattle(step.battle,officers))[0];
  Object.assign(u,{level:level-1,exp:299});
  open().add(book.id);
  for (const [expected,exp] of [[level-1,299],[level,0],[level,1]]) {
    const current={[book.id]:{level:u.level,exp:u.exp}};
    open().grow(current);
    open().grow(current);
    open().add(book.id);
    assert.deepEqual(open().all()[book.id],{level:expected,exp});
    gainExp(u,1);
  }
});
