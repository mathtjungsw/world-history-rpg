import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { muminAftermath, muminEvents, muminInquiry, muminLife, muminOutcomes, muminStoryInquiry } from '../data/history/group-mumin.js';
import { MUMIN as faces } from '../src/art/portraits-mumin.js';
import { MUMIN as scenes } from '../src/art/scenes-mumin.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { equipment } from '../src/render/equipment.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='mumin');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('압드 알무민 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[20,51]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'mumin').side,'muwahhid');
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
  for (const id of order) assert.ok(mine(id).includes('mumin'),id);
  // 기록에 적힌 죽음과 갇힘, 넘어온 때를 지킨다
  absent(after('bahira'),'bashirQM'); absent(before('muluya'),'barrazQM'); absent(before('sirat'),'makhukhQM');
  absent(before('barghawata'),'atiyyaQM'); absent(after('alu'),'atiyyaQM'); absent(after('alu'),'yaghmurQM');
  assert.deepEqual(order.filter(id=>pool(id).includes('hasanQM')),['mahdia']);
  assert.deepEqual(order.filter(id=>foes(id).includes('tashfinQM')),['karnata','oran']);
  assert.deepEqual(order.filter(id=>foes(id).includes('sahrawiQM')),['fas','barghawata']);
  // 아들과 장군이 대신 싸운 전투, 싸우지 않고 물러난 만남은 만들지 않았다
  for (const id of ['foothill','ghiyata','setif','masa','qala','gabes','algiers','niebla','gibraltar']) assert.ok(!fights.some(s=>s.id===id),id);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('mumin','muwahhid',soldier,true,false,equipment('mumin','aghmat',{type:'infantry',side:'muwahhid'},true));
  for (const side of ['murabit','ghomara','sebta','zenata','sanhaja','barghawata','tunis','normans']) {
    const other = clothing('mumin',side,soldier,false,false,equipment('mumin','aghmat',{type:'infantry',side},false));
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(muminEvents.mumin).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'mumin/'+s.id).sort();
  for (const group of [muminOutcomes,muminAftermath,muminInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  assert.deepEqual(Object.keys(muminStoryInquiry).sort(),book.steps.filter(s=>s.lines).map(s=>'mumin/'+s.id).sort());
  assert.ok(fights.some(s=>s.id==='tlemcen') && fights.some(s=>s.id==='nawazir'));
  for (const key of Object.keys(muminStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'mumin/'+s.id===key),key);
  for (const [,,id] of muminLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('mumin',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('압드 알무민 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.match(/^mu[A-Z]/)));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'muwahhid'),id);
});
