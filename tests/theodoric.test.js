import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { theodoricAftermath, theodoricEvents, theodoricInquiry, theodoricLife, theodoricOutcomes, theodoricStoryInquiry } from '../data/history/group-theodoric.js';
import { THEODORIC as faces } from '../src/art/portraits-theodoric.js';
import { THEODORIC as scenes } from '../src/art/scenes-theodoric.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='theodoric');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('테오도리크 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[9,34]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'theodoric').side,'goth');
      assert.deepEqual(pickedIn(battle,officers,state),picked);
    }
    const data = withGuests(battle,officers,owned);
    const guest = data.muster.choose.find(p=>p.guest);
    for (let i=0;i<max;i++) {
      const chosen = pool.slice(0,max);
      chosen[i] = guest.officer;
      createBattle(data,officers,owned,chosen);
    }
  }
});

test('등을 돌린 장수는 뒤의 출전 후보에 남지 않고, 왕이 없던 싸움은 전투로 만들지 않는다', () => {
  const pool = id => [...fight(id).units.map(u=>u.officer),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  assert.ok(!pool('pineta').includes('fredericTH'));
  for (const id of ['babai','singidunum','stobi','bulgar','ulca','isonzo','verona','pineta']) assert.ok(!pool(id).includes('visigothTH'),id);
  assert.ok(pool('adda').includes('visigothTH'));
  for (const id of ['fathersRoad','lostWagons','smallShips','riverAgain','farDaughters']) assert.ok(book.steps.find(s=>s.id===id).lines,id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(theodoricEvents.theodoric).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'theodoric/'+s.id).sort();
  for (const group of [theodoricOutcomes,theodoricAftermath,theodoricInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(theodoricStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'theodoric/'+s.id===key),key);
  for (const [,,id] of theodoricLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('theodoric',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('테오도리크 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('th')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'goth'),id);
});
