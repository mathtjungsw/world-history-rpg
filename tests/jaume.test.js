import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { jaumeAftermath, jaumeEvents, jaumeInquiry, jaumeLife, jaumeOutcomes, jaumeStoryInquiry } from '../data/history/group-jaume.js';
import { JAUME as faces } from '../src/art/portraits-jaume.js';
import { JAUME as scenes } from '../src/art/scenes-jaume.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='jaume');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('하이메 1세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[28,53]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'jaume').side,'aragon');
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

test('장수들은 기록에 맞는 때에만 서고, 얻지 못한 싸움은 버티면 끝난다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const from = id => order.slice(order.indexOf(id)), after = id => order.slice(order.indexOf(id)+1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('jaume'),id);
  // 펠레그린은 알바라신에서, 두 몬카다는 포르토피에서, 베르나트 기옘은 1238년 1월 푸이그에서 죽었다
  absent(after('albarracin'),'peregJM'); absent(from('mallorca'),'ramonJM'); absent(from('mallorca'),'guillemJM'); absent(from('russafa'),'bernatJM');
  // 아우렘비아시는 제 도시 발라게르에만, 아들들은 어른이 된 뒤의 싸움에만 선다
  assert.deepEqual(order.filter(id=>pool(id).includes('auremJM')),['balaguer']);
  absent(before('murcia'),'pereJM'); absent(before('murcia'),'jacmeJM');
  // 처음에 맞선 리사나의 로드리고는 왕과 화해한 뒤에만 함께한다
  absent(before('cellas'),'rodrigoJM');
  assert.ok(pool('cellas').includes('rodrigoJM'));
  assert.deepEqual(order.filter(id=>fight(id).goal.includes('버티기')),['albarracin','montcada','inca','rugat']);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('jaume','aragon',soldier,true,false,equipment('jaume','lizana',{type:'infantry',side:'aragon'},true));
  for (const side of ['ricos','urgell','mayurqa','balansiya','xateba','azraq','mursiya','empuries']) {
    const other = clothing('jaume',side,soldier,false,false,equipment('jaume','lizana',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(jaumeEvents.jaume).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'jaume/'+s.id).sort();
  for (const group of [jaumeOutcomes,jaumeAftermath,jaumeInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(jaumeStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'jaume/'+s.id===key),key);
  for (const [,,id] of jaumeLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('jaume',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('하이메 1세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('jm')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'aragon'),id);
});
