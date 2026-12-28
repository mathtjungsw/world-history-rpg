import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { samudraguptaAftermath, samudraguptaEvents, samudraguptaInquiry, samudraguptaLife, samudraguptaOutcomes, samudraguptaStoryInquiry } from '../data/history/group-samudragupta.js';
import { SAMUDRAGUPTA as faces } from '../src/art/portraits-samudragupta.js';
import { SAMUDRAGUPTA as scenes } from '../src/art/scenes-samudragupta.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='samudragupta');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('사무드라굽타 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[17,41]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'samudragupta').side,'gupta');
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

test('장수들은 제 때에만 서고, 싸우지 않은 상대는 이야기로 둔다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const late = ['matila','mathura','susunia','atavika'], inland = ['ahichhatra','kosala','mahakantara','kaurala'];
  for (const {id} of fights) {
    assert.ok(mine(id).includes('samudragupta'),id);
    // 드루바부티는 남쪽에서 돌아온 뒤 물러났고, 어부는 바다를 본 뒤에 만난다
    if (late.includes(id)) assert.ok(!pool(id).includes('dhruvabhutiSG'),id);
    if (['kottura','eranda','devarashtra','pishtapura',...inland].includes(id)) assert.ok(!pool(id).includes('jalakaSG'),id);
  }
  // 남쪽의 왕 열둘은 저마다 한 번씩만 맞선다
  const kings = ['mahendraSG','vyaghraSG','mantaSG','svamidattaSG','damanaSG','kuberaSG','giriSG','nilaSG','hastivarmanSG','ugrasenaSG','vishnugopaSG','dhananjayaSG'];
  for (const king of kings) assert.equal(fights.filter(({battle})=>battle.units.some(u=>u.officer===king)).length,1,king);
  for (const id of ['kotaRope','borderLetters','lankaGuest','horseDay']) assert.ok(book.steps.find(s=>s.id===id).lines,id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(samudraguptaEvents.samudragupta).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'samudragupta/'+s.id).sort();
  for (const group of [samudraguptaOutcomes,samudraguptaAftermath,samudraguptaInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(samudraguptaStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'samudragupta/'+s.id===key),key);
  for (const [,,id] of samudraguptaLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('samudragupta',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('사무드라굽타 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('sg')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'gupta'),id);
});
