import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { murongkeAftermath, murongkeEvents, murongkeInquiry, murongkeLife, murongkeOutcomes, murongkeStoryInquiry } from '../data/history/group-murongke.js';
import { MURONGKE as faces } from '../src/art/portraits-murongke.js';
import { MURONGKE as scenes } from '../src/art/scenes-murongke.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='murongke');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('모용각 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[18,45]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'murongke').side,'murong');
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

test('장수들은 살아 있던 때에만 서고, 모용각이 이끌지 않은 싸움은 이야기로만 둔다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), until = id => order.slice(0,order.indexOf(id)+1);
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('murongke'),id);
  // 모용한은 340년에 돌아와 344년에 죽었고, 유패는 344년, 고개는 352년, 모여근은 360년에 죽었다
  absent(order.filter(id=>id!=='yuwen'),'muronghanMK');
  absent(from('nansu'),'liupeiMK'); absent(from('hutuo'),'gaokaiMK'); absent(from('yewang'),'muyugenMK');
  // 선우량은 삼장구에서 붙잡힌 뒤에, 가견은 351년에 붙잡힌 뒤부터 358년 무렵까지만 선다
  absent(until('sanzang'),'xianyuliangMK'); absent(until('zhongshan'),'jiajianMK'); absent(from('wuyang'),'jiajianMK');
  // 모용수는 339년 별부 싸움이 처음이다
  absent(until('sanzang'),'murongchuiMK');
  for (const [id,officer] of [['biebu','murongchuiMK'],['ji','xianyuliangMK'],['liantai','gaokaiMK'],['wuji','muyugenMK'],['yewang','huangfuzhenMK'],['jinyong','murongchuiMK']]) assert.ok(mine(id).includes(officer),id);
  for (const id of ['cartMother','milletField','thousand']) assert.ok(book.steps.find(s=>s.id===id).lines,id);
  // 여호는 노구에서 달아났다가 야왕에서 다시 만난다
  for (const id of ['lukou','yewang']) assert.ok(createBattle(fight(id),officers).units.some(u=>u.officer==='lvhuMK'),id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(murongkeEvents.murongke).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'murongke/'+s.id).sort();
  for (const group of [murongkeOutcomes,murongkeAftermath,murongkeInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(murongkeStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'murongke/'+s.id===key),key);
  for (const [,,id] of murongkeLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('murongke',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('모용각 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('mk')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'murong'),id);
});
