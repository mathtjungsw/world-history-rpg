import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { shershahAftermath, shershahEvents, shershahInquiry, shershahLife, shershahOutcomes, shershahStoryInquiry } from '../data/history/group-shershah.js';
import { SHERSHAH as faces } from '../src/art/portraits-shershah.js';
import { SHERSHAH as scenes } from '../src/art/scenes-shershah.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='shershah');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('셰르 샤 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[14,40]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'shershah').side,'sur');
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

test('텔리아가르히는 숲길로 돌아 나가고 사멜은 모래주머니 뒤에서 8턴을 버티는 임무다', () => {
  const [exit] = fight('garhiPass').win;
  assert.equal(exit.type,'reach');
  assert.ok(exit.cells.length>=2);
  const [hold] = fight('samel').win;
  assert.equal(hold.type,'after');
  assert.equal(hold.turn,8);
  assert.ok(fight('bilgram').units.some(u=>u.officer==='humayunB'));
});

test('죽거나 떠난 장수는 뒤의 출전 후보에 남지 않는다', () => {
  const pool = id => [...fight(id).units.map(u=>u.officer),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const after = id => fights.slice(fights.findIndex(s=>s.id===id)).map(s=>s.id);
  // 아들 쿠트브 칸은 1540년 봄 칼피 가까이에서 죽었다.
  for (const id of after('convoy')) assert.ok(!pool(id).includes('qutbSonSS'),id);
  // 두 번 나온 적장은 앞선 싸움에서 죽지 않은 사람뿐이다.
  for (const id of ['kutbBSS','ibrahimBSS','fazliSS','puranSS','jaitaSS','kumpaSS']) assert.equal(fights.filter(s=>pool(s.id).includes(id)).length,1,id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(shershahEvents.shershah).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'shershah/'+s.id).sort();
  for (const group of [shershahOutcomes,shershahAftermath,shershahInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(shershahStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'shershah/'+s.id===key),key);
  for (const [,,id] of shershahLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('shershah',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('셰르 샤 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('ss')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'sur'),id);
});
