import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { ahmadshahAftermath, ahmadshahEvents, ahmadshahInquiry, ahmadshahLife, ahmadshahOutcomes, ahmadshahStoryInquiry } from '../data/history/group-ahmadshah.js';
import { AHMADSHAH as faces } from '../src/art/portraits-ahmadshah.js';
import { AHMADSHAH as scenes } from '../src/art/scenes-ahmadshah.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='ahmadshah');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('아흐마드 샤 두라니 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[23,50]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'ahmadshah').side,'durrani');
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
  const units = id => createBattle(fight(id),officers).units, foes = id => units(id).filter(u=>u.side===fight(id).sides[1]).map(u=>u.officer);
  const mine = id => units(id).filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const before = id => order.slice(0,order.indexOf(id)), after = id => order.slice(order.indexOf(id)+1);
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('ahmadshah'),id);
  // 나시르 칸은 1758년에만 맞섰고, 쿤지푸라에서 죽은 압두스 사마드 칸은 파니파트에 서지 않는다
  assert.deepEqual(order.filter(id=>foes(id).includes('nasirAH')),['mastung','kalat']);
  assert.ok(!pool('kalat').includes('nasirAH'));
  absent(after('aligarh'),'samadAH'); absent(after('panipat'),'ataiAH');
  // 인도의 동맹은 파니파트 앞뒤에만, 다르웨시 알리 칸은 헤라트를 얻은 뒤에만 함께 선다
  for (const officer of ['shujaAH','bangashAH']) assert.deepEqual(order.filter(id=>pool(id).includes(officer)),['panipat'],officer);
  for (const officer of ['rahmatAH','dundiAH']) assert.deepEqual(order.filter(id=>pool(id).includes(officer)),['panipat'],officer);
  assert.deepEqual(order.filter(id=>pool(id).includes('najibAH')),['aligarh','panipat']);
  absent([...before('herat'),'herat'],'darweshAH');
  // 피난민을 뒤쫓은 학살과 왕이 없던 싸움은 전투로 만들지 않았다
  for (const id of ['kup','ghallughara','mathura','gokul','barari','jullundur','sikandarabad','gujranwala','pringowadh']) assert.ok(!fights.some(s=>s.id===id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('ahmadshah','durrani',soldier,true,false,equipment('ahmadshah','taraori',{type:'infantry',side:'durrani'},true));
  for (const side of ['afshar','mughal','khurasan','jat','baloch','maratha','misl']) {
    const other = clothing('ahmadshah',side,soldier,false,false,equipment('ahmadshah','taraori',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(ahmadshahEvents.ahmadshah).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'ahmadshah/'+s.id).sort();
  for (const group of [ahmadshahOutcomes,ahmadshahAftermath,ahmadshahInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  assert.deepEqual(Object.keys(ahmadshahStoryInquiry).sort(),book.steps.filter(s=>s.lines).map(s=>'ahmadshah/'+s.id).sort());
  assert.deepEqual(fights.filter(s=>s.id.startsWith('mashhad')).map(s=>s.id),['mashhadFirst','mashhadAgain','mashhad']);
  for (const key of Object.keys(ahmadshahStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'ahmadshah/'+s.id===key),key);
  for (const [,,id] of ahmadshahLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('ahmadshah',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('아흐마드 샤 두라니 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.match(/^ah[A-Z]/)));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'durrani'),id);
});
