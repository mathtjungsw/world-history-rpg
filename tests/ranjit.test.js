import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { ranjitAftermath, ranjitEvents, ranjitInquiry, ranjitLife, ranjitOutcomes, ranjitStoryInquiry } from '../data/history/group-ranjit.js';
import { RANJIT as faces } from '../src/art/portraits-ranjit.js';
import { RANJIT as scenes } from '../src/art/scenes-ranjit.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='ranjit');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('란지트 싱 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[30,55]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'ranjit').side,'khalsa');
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
  const after = id => order.slice(order.indexOf(id)+1), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('ranjit'),id);
  // 달 싱은 1801년 무렵, 파테 싱 칼리안왈라는 1807년 나라인가르에서 죽었다
  absent(order.slice(order.indexOf('akalgarh')),'dalRS'); absent(after('naraingarh'),'kalianRS');
  // 터번을 바꾼 벗은 1802년, 모흐캄 찬드는 1807년 무렵부터 1812년까지 함께한다
  absent(before('kasur'),'fatehRS'); absent(['tosha','mankera','naushera'],'mohkamRS');
  // 물탄에서 죽은 아타르 싱, 토샤마이단에서 죽은 미트 싱, 1820년에 갇힌 장모
  absent(after('multan'),'attarRS'); absent(after('tosha'),'mithRS'); absent(['mankera','naushera'],'sadaRS');
  absent(['daska','naushera'],'nalwaRS');
  assert.deepEqual(order.filter(id=>pool(id).includes('balbhadraRS')),['naushera']);
  // 왕이 없던 싸움은 전투로 만들지 않았다
  for (const id of ['haidru','kashmir','jamrud','peshawar','bhasin']) assert.ok(!order.includes(id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('ranjit','khalsa',soldier,true,false,equipment('ranjit','kasurfort',{type:'infantry',side:'khalsa'},true));
  for (const side of ['misl','nawab','pahari','gorkha','barakzai']) {
    const other = clothing('ranjit',side,soldier,false,false,equipment('ranjit','kasurfort',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(ranjitEvents.ranjit).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'ranjit/'+s.id).sort();
  for (const group of [ranjitOutcomes,ranjitAftermath,ranjitInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(ranjitStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'ranjit/'+s.id===key),key);
  for (const [,,id] of ranjitLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('ranjit',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('란지트 싱 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.match(/^rs[A-Z]/)));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'khalsa'),id);
});
