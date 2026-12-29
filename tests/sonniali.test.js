import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { sonnialiAftermath, sonnialiEvents, sonnialiInquiry, sonnialiLife, sonnialiOutcomes, sonnialiStoryInquiry } from '../data/history/group-sonniali.js';
import { SONNIALI as faces } from '../src/art/portraits-sonniali.js';
import { SONNIALI as scenes } from '../src/art/scenes-sonniali.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='sonniali');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('손니 알리 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[21,46]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'sonniali').side,'songhai');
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

test('장수들은 기록에 맞는 때에만 서고, 손니 알리가 이끌지 않은 싸움은 넣지 않는다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), after = id => from(id).slice(1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('sonniali'),id);
  // 나디는 코비의 첫 싸움 뒤 세상을 떠났고, 바그나는 아자와드 원정에서 죽었다
  absent(after('kobi'),'naddiSN'); absent(after('azawad'),'baghnaSN');
  // 무크타르는 팀북투를 얻은 뒤부터 갇히기 앞까지만 함께한다
  absent(before('azawad'),'mukhtarSN'); absent(after('gurma'),'mukhtarSN');
  // 디르마코이는 존조부터, 아들 바루는 뒤의 원정부터 선다
  absent(before('djondjo'),'dirmaSN'); absent(before('du'),'baruSN');
  for (const [id,officer] of [['kobi','naddiSN'],['kobi','askiaSN'],['azawad','baghnaSN'],['djondjo','dirmaSN'],['lastGurma','baruSN']]) assert.ok(pool(id).includes(officer),id+officer);
  // 끝내 얻지 못한 돔은 버티면 끝난다
  assert.deepEqual(order.filter(id=>fight(id).goal.includes('버티기')),['dom']);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(sonnialiEvents.sonniali).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'sonniali/'+s.id).sort();
  for (const group of [sonnialiOutcomes,sonnialiAftermath,sonnialiInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(sonnialiStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'sonniali/'+s.id===key),key);
  for (const [,,id] of sonnialiLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('sonniali',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('손니 알리 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('sn')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'songhai'),id);
});
