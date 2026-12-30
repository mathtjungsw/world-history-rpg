import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { rajendraAftermath, rajendraEvents, rajendraInquiry, rajendraLife, rajendraOutcomes, rajendraStoryInquiry } from '../data/history/group-rajendra.js';
import { RAJENDRA as faces } from '../src/art/portraits-rajendra.js';
import { RAJENDRA as scenes } from '../src/art/scenes-rajendra.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='rajendra');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('라젠드라 1세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[9,35]);
  assert.deepEqual(book.exercises.map(s=>s.id),['vanavasi','kandalur']);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'rajendra').side,'chola');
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

test('물러난 싸움은 강 남쪽으로 빠져나오는 임무로 만든다', () => {
  const [goal] = fight('donur').win;
  assert.equal(goal.type,'reach');
  assert.ok(goal.cells.length>=2);
});

test('죽은 장수는 뒤의 출전 후보에 남지 않고, 왕이 가지 않은 원정은 전투로 만들지 않는다', () => {
  const pool = id => [...fight(id).units.map(u=>u.officer),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  // 나칸 찬디란은 만나이카다캄에서 죽었다.
  for (const {id} of fights.slice(fights.findIndex(s=>s.id==='mannai')+1)) assert.ok(!pool(id).includes('chandranRJ'),id);
  for (const id of ['lankaCrowns','elephantBridge','manyShips','threeShrines']) assert.ok(book.steps.find(s=>s.id===id).lines,id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(rajendraEvents.rajendra).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'rajendra/'+s.id).sort();
  for (const group of [rajendraOutcomes,rajendraAftermath,rajendraInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(rajendraStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'rajendra/'+s.id===key),key);
  for (const [,,id] of rajendraLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('rajendra',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('라젠드라 1세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('rj')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'chola'),id);
});
