import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { dusanAftermath, dusanEvents, dusanInquiry, dusanLife, dusanOutcomes, dusanStoryInquiry } from '../data/history/group-dusan.js';
import { DUSAN as faces } from '../src/art/portraits-dusan.js';
import { DUSAN as scenes } from '../src/art/scenes-dusan.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='dusan');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('스테판 두샨 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[11,37]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'dusan').side,'nemanjic');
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
  const after = id => order.slice(order.indexOf(id)+1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('dusan'),id);
  // 아버지는 벨부즈드에만 함께 섰고, 보고예와 수마는 1332년에 반란을 일으켰다
  assert.deepEqual(order.filter(id=>pool(id).includes('decanDU')),['velbuzd']);
  for (const officer of ['bogojeDU','sumaDU']) assert.deepEqual(order.filter(id=>pool(id).includes(officer)),['nerodim']);
  // 시르기안네스는 1334년에만, 칸타쿠제노스는 1343년에만 함께 싸웠다. 흐렐랴는 1341년 무렵 떠났다
  assert.deepEqual(order.filter(id=>pool(id).includes('syrgiDU')),['axios']);
  assert.deepEqual(order.filter(id=>pool(id).includes('kantaDU')),['ser']);
  absent(after('axios'),'hreljaDU'); absent(before('janina'),'borilDU');
  // 왕이 없던 싸움과 싸우지 않고 끝난 일은 전투로 만들지 않았다
  for (const id of ['zeta','hungary1335','serres1342','vardar1343','stephaniana','berrhoea','didymoteicho','klis','bobovac']) assert.ok(!fights.some(s=>s.id===id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('dusan','nemanjic',soldier,true,false,equipment('dusan','serres',{type:'infantry',side:'nemanjic'},true));
  for (const side of ['asenid','raska','bosnia','palaiologos','anjou']) {
    const other = clothing('dusan',side,soldier,false,false,equipment('dusan','serres',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(dusanEvents.dusan).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'dusan/'+s.id).sort();
  for (const group of [dusanOutcomes,dusanAftermath,dusanInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(dusanStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'dusan/'+s.id===key),key);
  for (const [,,id] of dusanLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('dusan',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('스테판 두샨 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.match(/^du[A-Z]/)));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'nemanjic'),id);
});
