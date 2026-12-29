import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { aloomaAftermath, aloomaEvents, aloomaInquiry, aloomaLife, aloomaOutcomes, aloomaStoryInquiry } from '../data/history/group-alooma.js';
import { ALOOMA as faces } from '../src/art/portraits-alooma.js';
import { ALOOMA as scenes } from '../src/art/scenes-alooma.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='alooma');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('이드리스 알로마 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[28,48]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'alooma').side,'bornu');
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
  const from = id => order.slice(order.indexOf(id)), after = id => order.slice(order.indexOf(id)+1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('alooma'),id);
  // 알리 가르는 단키르에서 죽었고, 와지르 쿠르수의 이름은 은기짐과의 싸움까지 나온다. 척후장이던 아우가 뒤를 이었다
  absent(after('dankir'),'turkBO'); absent(after('ngajim'),'kursuBO'); absent(before('mawa'),'harunBO');
  // 얌타의 추장은 암사카를 처음 시험한 날에만 선다
  assert.deepEqual(order.filter(id=>pool(id).includes('yamtaBO')),['yamta']);
  // 카넴 원정에서 이름이 나오는 사람들
  for (const id of ['meydelaBO','hannuBO','semhBO','kuluymaBO','aishaBO','birBO','delatuBO']) absent(before('kirsila'),id);
  // 심에 남은 네 장수는 같은 날의 케왈에 없었고, 델라투는 그 원정길에서 죽었다
  absent(['kewal'],'birBO'); absent(after('sima'),'delatuBO');
  // 왕이 없던 싸움과 마주 싸운 이가 없던 습격은 전투로 만들지 않았다
  for (const id of ['agalawa','munkura','barak','ngazare']) assert.ok(!order.includes(id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('alooma','bornu',soldier,true,false,equipment('alooma','thicket',{type:'infantry',side:'bornu'},true));
  for (const side of ['ngafata','amsaka','kano','tuareg','tubu','mandara','ngizim','makari','bulala','kenaniyya']) {
    const other = clothing('alooma',side,soldier,false,false,equipment('alooma','thicket',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(aloomaEvents.alooma).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'alooma/'+s.id).sort();
  for (const group of [aloomaOutcomes,aloomaAftermath,aloomaInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(aloomaStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'alooma/'+s.id===key),key);
  for (const [,,id] of aloomaLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('alooma',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('이드리스 알로마 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.match(/^al[A-Z]/)));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'bornu'),id);
});
