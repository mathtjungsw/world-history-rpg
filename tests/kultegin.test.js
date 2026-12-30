import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { kulteginAftermath, kulteginEvents, kulteginInquiry, kulteginLife, kulteginOutcomes, kulteginStoryInquiry } from '../data/history/group-kultegin.js';
import { KULTEGIN as faces } from '../src/art/portraits-kultegin.js';
import { KULTEGIN as scenes } from '../src/art/scenes-kultegin.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='kultegin');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('퀼 테긴 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[15,41]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'kultegin').side,'turk');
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

test('장수들은 제 때에만 서고, 퀼 테긴이 없던 북정과 716년의 정변은 이야기로만 둔다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  for (const id of order) assert.ok(mine(id).includes('kultegin'),id);
  // 퉁아 테긴은 714년 북정에서 죽었다
  for (const id of order.slice(order.indexOf('karluk'))) assert.ok(!pool(id).includes('tongaKT'),id);
  // 군대가 떠난 진영에는 형도, 톤유쿠크도, 이넬도 없다
  for (const officer of ['bilgeKT','tonyukukKT','inelKT']) assert.ok(!pool('amga').includes(officer),officer);
  for (const id of ['bayirku','beiting','forest','night716']) assert.ok(book.steps.find(s=>s.id===id).lines,id);
  // 비문의 형이 새긴 말의 이름은 싸움의 대사에도 남는다
  const words = id => JSON.stringify(fight(id));
  for (const [id,horse] of [['mingsha','케딤릭'],['bolchu','바시구'],['izgil','알프 샬츠'],['togu','아즈만'],['amga','외그시즈']]) assert.ok(words(id).includes(horse),horse);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(kulteginEvents.kultegin).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'kultegin/'+s.id).sort();
  for (const group of [kulteginOutcomes,kulteginAftermath,kulteginInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(kulteginStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'kultegin/'+s.id===key),key);
  for (const [,,id] of kulteginLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('kultegin',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('퀼 테긴 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('kt')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'turk'),id);
});
