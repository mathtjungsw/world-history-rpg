import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { henriIVAftermath, henriIVEvents, henriIVInquiry, henriIVLife, henriIVOutcomes, henriIVStoryInquiry } from '../data/history/group-henriIV.js';
import { HENRIIV as faces } from '../src/art/portraits-henriIV.js';
import { HENRIIV as scenes } from '../src/art/scenes-henriIV.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='henriIV');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('앙리 4세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[28,58]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'henriIV').side,'navarre');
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

test('장수들은 제 때에만 서고, 앙리가 없던 싸움은 이야기로도 전투로 꾸미지 않는다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const after = (id,last) => order.indexOf(id)>order.indexOf(last);
  for (const {id} of fights) assert.ok(mine(id).includes('henriIV'),id);
  // 세상을 떠난 장수는 그 뒤의 싸움에 나오지 않는다
  for (const [officer,last] of [['nassauH4','arnay'],['colignyH4','arnay'],['condeH4','coutras'],['chatillonH4','chartres'],['lanoueH4','chartres'],['vivansH4','marans'],['bironH4','epernay'],['chicotH4','bures'],['givryH4','laon']])
    for (const id of order) if (after(id,last)) assert.ok(!pool(id).includes(officer),`${officer} ${id}`);
  // 새 왕을 뒤늦게 도운 장수는 왕이 된 다음에야 함께한다
  for (const officer of ['bironH4','baronH4','galatiH4','givryH4','vitryH4','daumontH4']) for (const id of order) if (!after(id,'marans')) assert.ok(!pool(id).includes(officer),`${officer} ${id}`);
  assert.ok(book.steps.find(s=>s.id==='walnuts').lines);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(henriIVEvents.henriIV).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'henriIV/'+s.id).sort();
  for (const group of [henriIVOutcomes,henriIVAftermath,henriIVInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(henriIVStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'henriIV/'+s.id===key),key);
  for (const [,,id] of henriIVLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('henriIV',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('앙리 4세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('h4')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'navarre'),id);
});
