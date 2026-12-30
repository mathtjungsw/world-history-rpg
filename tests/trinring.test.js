import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { trinringAftermath, trinringEvents, trinringInquiry, trinringLife, trinringOutcomes, trinringStoryInquiry } from '../data/history/group-trinring.js';
import { TRINRING as faces } from '../src/art/portraits-trinring.js';
import { TRINRING as scenes } from '../src/art/scenes-trinring.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='trinring');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('가르친링 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[6,32]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'trinring').side,'tubo');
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

test('장수들은 제 때에만 서고, 싸우지 않은 성과 마지막 겨울은 이야기로만 둔다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  for (const id of order) assert.ok(mine(id).includes('trinring'),id);
  // 타구는 694년에 붙잡혔고, 궁톤은 695년에 처형되었다
  for (const id of order.slice(order.indexOf('lintao'))) for (const officer of ['staguTR','tsennyenTR']) assert.ok(!pool(id).includes(officer),id+officer);
  // 논궁인은 664년에 태어났다
  for (const id of ['dafei','qinghai']) assert.ok(!pool(id).includes('gongrenTR'),id);
  // 임도와 소라한산은 찬파와 함께 싸웠다고 적혔다
  for (const id of ['lintao','suluohan']) assert.ok(mine(id).includes('tsenbaTR'),id);
  for (const id of ['openGate','coldSpring','lastPot','wuhai','yanqi','yinshi']) assert.ok(book.steps.find(s=>s.id===id).lines,id);
  // 왕효걸은 청해에서 붙잡혔다가 소라한산에서 다시 만난다
  for (const id of ['qinghai','suluohan']) assert.ok(createBattle(fight(id),officers).units.some(u=>u.officer==='wangxiaojieTR'),id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(trinringEvents.trinring).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'trinring/'+s.id).sort();
  for (const group of [trinringOutcomes,trinringAftermath,trinringInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(trinringStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'trinring/'+s.id===key),key);
  for (const [,,id] of trinringLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('trinring',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('가르친링 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('tr')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'tubo'),id);
});
