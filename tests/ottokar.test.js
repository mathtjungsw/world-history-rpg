import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { ottokarAftermath, ottokarEvents, ottokarInquiry, ottokarLife, ottokarOutcomes, ottokarStoryInquiry } from '../data/history/group-ottokar.js';
import { OTTOKAR as faces } from '../src/art/portraits-ottokar.js';
import { OTTOKAR as scenes } from '../src/art/scenes-ottokar.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='ottokar');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('오타카르 2세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[19,47]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'ottokar').side,'premysl');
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
  const after = id => order.slice(order.indexOf(id)+1);
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('ottokar'),id);
  // 연대기에 적힌 죽음 뒤에는 서지 않는다
  absent(after('marchfeld'),'vokOT'); absent(after('marchfeld'),'hwroOT'); absent(after('marchfeld'),'brandOT'); absent([...after('rabnitz')],'ulriOT');
  assert.deepEqual(order.filter(id=>pool(id).includes('hwroOT')),['marchfeld']);
  assert.deepEqual(order.filter(id=>pool(id).includes('poppoOT')),['rudau']);
  // 주교는 1278년 싸움에 없었고, 밀로타의 후위는 싸우지 않고 떠났으므로 마지막 원정에서는 고를 수 없다
  for (const officer of ['brunoOT','milotaOT','paltOT']) absent(['drosen','durnkrut'],officer);
  assert.deepEqual(order.filter(id=>pool(id).includes('mikulOT')),['rab','durnkrut']);
  assert.deepEqual(order.filter(id=>foes(id).includes('istvanBE')),['marchfeld','rabnitz']);
  assert.deepEqual(order.filter(id=>foes(id).includes('rudoOT')),['durnkrut']);
  assert.deepEqual(order.slice(8,14),['devin','pressb','vineyards','danube','wiesel','rabnitz']);
  assert.deepEqual(order.slice(-5),['rab','sopron','drosen','laa','durnkrut']);
  assert.equal(ottokarEvents.ottokar.laa[0],1278);
  assert.equal(ottokarEvents.ottokar.styria[0],1253);
  assert.equal(fight('laa').win[0].type,'reach');
  // 그가 이끈 것이 분명하지 않거나 싸움 없이 끝난 원정은 전투로 만들지 않았다
  for (const id of ['prague','crusade','island','vienna','snow','salzburg','ried','staatz']) assert.ok(!fights.some(s=>s.id===id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('ottokar','premysl',soldier,true,false,equipment('ottokar','marchfeld',{type:'infantry',side:'premysl'},true));
  for (const side of ['vaclav','wittel','samb','arpad','krain','rudolf']) {
    const other = clothing('ottokar',side,soldier,false,false,equipment('ottokar','marchfeld',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(ottokarEvents.ottokar).sort(),book.steps.map(s=>s.id).sort());
  assert.equal(ottokarEvents.ottokar.today[0],null);
  assert.deepEqual(Object.keys(ottokarStoryInquiry).sort(),book.steps.filter(s=>s.lines).map(s=>'ottokar/'+s.id).sort());
  const keys = fights.map(s=>'ottokar/'+s.id).sort();
  for (const group of [ottokarOutcomes,ottokarAftermath,ottokarInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(ottokarStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'ottokar/'+s.id===key),key);
  for (const [,,id] of ottokarLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('ottokar',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('오타카르 2세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.match(/^ot[A-Z]/)));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'premysl'),id);
});
