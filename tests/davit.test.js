import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { davitAftermath, davitEvents, davitInquiry, davitLife, davitOutcomes, davitStoryInquiry } from '../data/history/group-davit.js';
import { DAVIT as faces } from '../src/art/portraits-davit.js';
import { DAVIT as scenes } from '../src/art/scenes-davit.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='davit');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('다비트 4세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[16,43]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'davit').side,'georgia');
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

test('장수들은 기록에 맞는 때에만 선다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), after = id => order.slice(order.indexOf(id)+1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('davit'),id);
  // 비서장 기오르기는 다리알에서 죽었고 킵차크 사람들은 그 뒤에 왔다
  absent(from('avchala'),'giorgiDT'); absent(before('botora'),'atrakDT'); absent(before('botora'),'brotherDT'); absent(before('botora'),'simonDT');
  // 에르추히에서 카브타르의 동행을 단정하지 않는다. 프랑크 기사는 디드고리에만 선다.
  absent(order,'kavtarDT');
  assert.ok(pool('ertsukhi').includes('davitRelief_kavtarDT'));
  assert.deepEqual(order.filter(id=>pool(id).includes('frankDT')),['didgori']);
  // 왕자의 별도 원정과 아버지의 전장 동행은 구분한다.
  absent(order,'demetreDT');
  // 왕이 없던 칼라조르와 삼슈빌데, 싸움이 없던 아니는 전투로 만들지 않았다
  for (const id of ['kaladzor','samshvilde','rustavi','ani']) assert.ok(!order.includes(id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('davit','georgia',soldier,true,false,equipment('davit','zeda',{type:'infantry',side:'georgia'},true));
  for (const side of ['kakheti','turkmen','ganja','tiflis','shirvan','darband','ilghazi']) {
    const other = clothing('davit',side,soldier,false,false,equipment('davit','zeda',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(davitEvents.davit).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'davit/'+s.id).sort();
  for (const group of [davitOutcomes,davitAftermath,davitInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(davitStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'davit/'+s.id===key),key);
  for (const [,,id] of davitLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('davit',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('다비트 4세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('dv')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'georgia'),id);
});
