import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { ghoridAftermath, ghoridEvents, ghoridInquiry, ghoridLife, ghoridOutcomes, ghoridStoryInquiry } from '../data/history/group-ghorid.js';
import { GHORID as faces } from '../src/art/portraits-ghorid.js';
import { GHORID as scenes } from '../src/art/scenes-ghorid.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='ghorid');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('고르의 무함마드 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[23,53]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'ghorid').side,'ghorid');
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

test('장수들은 살아 있던 때에만 서고, 무함마드가 이끌지 않은 싸움은 넣지 않는다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), until = id => order.slice(0,order.indexOf(id)+1);
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('ghorid'),id);
  // 형은 1203년에 죽었고, 하르나크도 그 무렵 메르브에서 죽었다
  absent(from('karasu'),'ghiyathGH'); absent(from('karasu'),'kharnakGH');
  // 하르밀은 안드후드의 싸움 앞날 밤에 떠났다
  absent(from('andkhud'),'kharmilGH');
  // 아이바크는 무르갑강에서 붙잡혔다가 풀려난 뒤부터, 할지의 젊은이는 타라인부터, 아이야 자키는 안드후드에 선다
  absent(until('rudbar'),'aibakGH'); absent(until('tabarhinda'),'khaljGH'); absent(until('thangir'),'ayyahGH');
  // 라호르에서 코끼리를 얻은 뒤에야 몰이꾼이 함께하고, 일투트미시는 젤룸에서 처음 나온다
  absent(until('peshawar'),'mahoutGH'); absent(until('andkhud'),'iltutmishGH');
  // 시라즈 웃딘은 라호르가 떨어진 뒤에 카디가 되었다
  absent(until('khusrau'),'sirajGH');
  for (const [id,officer] of [['raghzar','ghiyathGH'],['tabarhinda','tulakiGH'],['tarain','khaljGH'],['tarainAgain','aibakGH'],['chandwar','aibakGH'],['thangir','tughrilGH'],['shadyakh','ghiyathGH'],['andkhud','ayyahGH'],['jhelum','aibakGH']]) assert.ok(mine(id).includes(officer),id);
  // 첫 라호르는 교섭 장면으로 남기고 후스라우 말리크는 두 번, 프리트비라지와 고빈드 라이는 두 번 만난다
  for (const [officer,n] of [['khusrauGH',2],['prithviGH',2],['govindGH',2],['khwarazmGH',2]]) assert.equal(order.filter(id=>createBattle(fight(id),officers).units.some(u=>u.officer===officer)).length,n,officer);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(ghoridEvents.ghorid).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'ghorid/'+s.id).sort();
  for (const group of [ghoridOutcomes,ghoridAftermath,ghoridInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(ghoridStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'ghorid/'+s.id===key),key);
  for (const [,,id] of ghoridLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('ghorid',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('고르의 무함마드 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('gh')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'ghorid'),id);
});
