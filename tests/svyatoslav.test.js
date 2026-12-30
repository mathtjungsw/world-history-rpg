import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { svyatoslavAftermath, svyatoslavEvents, svyatoslavInquiry, svyatoslavLife, svyatoslavOutcomes, svyatoslavStoryInquiry } from '../data/history/group-svyatoslav.js';
import { SVYATOSLAV as faces } from '../src/art/portraits-svyatoslav.js';
import { SVYATOSLAV as scenes } from '../src/art/scenes-svyatoslav.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='svyatoslav');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('스뱌토슬라프 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[18,43]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'svyatoslav').side,'rusi');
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

test('장수들은 기록에 맞는 때에만 서고, 그가 이끌지 않은 싸움은 넣지 않는다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), after = id => from(id).slice(1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('svyatoslav'),id);
  // 아스무드와 프레티치는 이야기에서만 등장한다
  absent(order,'asmudRU'); absent(order,'preticzRU');
  // 고삐를 든 소년은 키이우의 포위에서 처음 나오고, 이야기에서 스베넬드를 따라간다
  absent(before('steppe'),'boyRU'); absent(['rapids'],'boyRU'); absent(['rapids'],'sveneldRU');
  // 칼로키로스는 도로스톨론에 없었고, 스펭켈로스와 이크모르는 각자 쓰러진 싸움까지만 선다
  absent(from('george'),'kalokyrRU'); absent(after('sphengel'),'sphengelRU'); absent(after('ikmor'),'ikmorRU');
  for (const [id,officer] of [['kagan','svyatoslavRelief_asmudRU'],['steppe','svyatoslavRelief_preticzRU'],['steppe','svyatoslavRelief_boyRU'],['lastDay','svyatoslavRelief_boyRU'],['thrace','svyatoslavRelief_kalokyrRU'],['sphengel','sphengelRU'],['ikmor','ikmorRU'],['rapids','oarRU']]) assert.ok(pool(id).includes(officer),id+officer);
  // 이기지 못한 싸움은 버티면 끝난다
  assert.deepEqual(order.filter(id=>fight(id).goal.includes('버티기')),['sphengel','ikmor','rapids']);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(svyatoslavEvents.svyatoslav).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'svyatoslav/'+s.id).sort();
  for (const group of [svyatoslavOutcomes,svyatoslavAftermath,svyatoslavInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(svyatoslavStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'svyatoslav/'+s.id===key),key);
  for (const [,,id] of svyatoslavLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('svyatoslav',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('스뱌토슬라프 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('rs')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'rusi'),id);
});
