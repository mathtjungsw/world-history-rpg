import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { suppiluliumaAftermath, suppiluliumaEvents, suppiluliumaInquiry, suppiluliumaLife, suppiluliumaOutcomes, suppiluliumaStoryInquiry } from '../data/history/group-suppiluliuma.js';
import { SUPPILULIUMA as faces } from '../src/art/portraits-suppiluliuma.js';
import { SUPPILULIUMA as scenes } from '../src/art/scenes-suppiluliuma.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='suppiluliuma');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('수필룰리우마 1세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[14,43]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'suppiluliuma').side,'hatti');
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

test('장수들은 제 때에만 서고, 직접 싸우지 않은 일은 이야기로 둔다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const prince = ['samuha','trap','kummaha','twelve','tuwanuwa'], syria = ['isuwa','suta','arahti','kadesh','abina'];
  for (const {id} of fights) {
    assert.ok(mine(id).includes('suppiluliuma'),id);
    // 아버지는 왕자 때의 쿰마하에만, 아들들은 시리아 원정 뒤에만 나온다
    assert.equal(pool(id).includes('tudhaliyaSP'),id==='kummaha',id);
    for (const son of ['arnuwandaSP','piyasiliSP']) if (prince.includes(id) || syria.includes(id)) assert.ok(!pool(id).includes(son),id+son);
    if (['samuha','trap','kummaha','twelve','tuwanuwa','tiwatassa','isuwa'].includes(id)) assert.ok(!pool(id).includes('antaratliSP'),id);
  }
  // 카르케미시를 에워쌀 때 두 장수는 암카에 있었다
  for (const away of ['lupakkiSP','tarhuntazalmaSP']) assert.ok(!pool('carchemish').includes(away),away);
  for (const id of ['nineTribes','lostChariot','dryWell','sixHundred','widowLetter','threeChariots']) assert.ok(book.steps.find(s=>s.id===id).lines,id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(suppiluliumaEvents.suppiluliuma).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'suppiluliuma/'+s.id).sort();
  for (const group of [suppiluliumaOutcomes,suppiluliumaAftermath,suppiluliumaInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(suppiluliumaStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'suppiluliuma/'+s.id===key),key);
  for (const [,,id] of suppiluliumaLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('suppiluliuma',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('수필룰리우마 1세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('sp')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'hatti'),id);
});
