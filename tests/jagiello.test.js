import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { jagielloAftermath, jagielloEvents, jagielloInquiry, jagielloLife, jagielloOutcomes, jagielloStoryInquiry } from '../data/history/group-jagiello.js';
import { JAGIELLO as faces } from '../src/art/portraits-jagiello.js';
import { JAGIELLO as scenes } from '../src/art/scenes-jagiello.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='jagiello');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('야기에우워 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[26,47]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'jagiello').side,'jagiellon');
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

test('장수들은 기록에 맞는 때에만 서고, 왕이 가지 않은 싸움은 넣지 않는다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('jagiello'),id);
  // 비타우타스는 1382년에 맞은편에 섰고, 1390년에는 기사단 쪽으로 넘어가 있었다
  const foe = id => createBattle(fight(id),officers).units.filter(u=>u.side===fight(id).sides[1]).map(u=>u.officer);
  assert.ok(foe('vilnius').includes('youngvytJG'));
  for (const id of ['vilnius','trakai82','trakai83','brest','kamieniec','grodno','olsztyn','wielun','opole','radzyn','stir','lutsk']) absent([id],'vytautasJG');
  assert.ok(mine('grunwald').includes('vytautasJG'));
  // 스키르가일라는 1397년에, 스피트코는 1399년에 죽었다
  absent(from('bydgoszcz'),'skirgailaJG'); absent(from('bydgoszcz'),'spytekJG');
  // 폴란드 사람들은 왕이 된 뒤에, 젤랄 앗딘은 1410년 여름에만, 뒤의 신하들은 뒤의 싸움에만 선다
  for (const id of ['tarnowJG','zyndramJG','krystynJG','zawiszaJG']) absent(before('brest'),id);
  absent(order.filter(id=>!['dabrowno','grunwald','malbork'].includes(id)),'jalalJG'); absent(before('drweca'),'goszczaJG'); absent(before('stir'),'janolesJG'); absent(from('stir'),'zawiszaJG');
  // 얻지 못했거나 협정으로 멈춘 싸움은 버티면 끝난다
  assert.deepEqual(order.filter(id=>fight(id).goal.includes('버티기')),['malbork','heilsberg','holland','brodnica','kowalewo','lutsk']);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('jagiello','jagiellon',soldier,true,false);
  for (const side of ['trakai','ordensland','opole','volhyn']) {
    const other = clothing('jagiello',side,soldier,false,false);
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(jagielloEvents.jagiello).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'jagiello/'+s.id).sort();
  for (const group of [jagielloOutcomes,jagielloAftermath,jagielloInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(jagielloStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'jagiello/'+s.id===key),key);
  for (const [,,id] of jagielloLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('jagiello',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('야기에우워 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('jg')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'jagiellon'),id);
});
