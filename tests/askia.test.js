import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { askiaAftermath, askiaEvents, askiaInquiry, askiaLife, askiaOutcomes, askiaStoryInquiry } from '../data/history/group-askia.js';
import { ASKIA as faces } from '../src/art/portraits-askia.js';
import { ASKIA as scenes } from '../src/art/scenes-askia.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { clothing } from '../src/render/period.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='askia');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('아스키아 무함마드 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[11,38]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max && max<pool.length,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'askia').side,'songhai');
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
  const from = id => order.slice(order.indexOf(id)), before = id => order.slice(0,order.indexOf(id));
  const absent = (ids,officer) => { for (const id of ids) assert.ok(!pool(id).includes(officer),id+officer); };
  for (const id of order) assert.ok(mine(id).includes('askia'),id);
  // 손니 알리는 1492년에 죽었고, 파란 우스만은 그 전의 싸움에만 적혀 있다
  absent(from('kanki'),'aliAM'); absent(from('donogha'),'usmanAM');
  // 학자들은 바루에게 사자로 간 1493년 무렵부터, 석공은 자가를 얻은 뒤부터, 어린 아들들은 뒤의 싸움에만 선다
  for (const id of ['salihAM','tulAM','katiAM','kuraAM']) absent(before('donogha'),id);
  absent(before('mossi'),'masonAM'); absent(before('mossi'),'musaAM');
  for (const id of ['youbaboAM','solimanAM']) absent(before('borgu'),id);
  // 우마르가 텐디르마에 남았거나 따로 싸운 동쪽 원정에는 세우지 않는다. 칸타는 아가데즈에서만 함께 싸우고 다음 해에 맞은편에 선다
  absent(['agadez'],'umarAM');
  assert.deepEqual(book.exercises.map(s=>s.id),['air','zara','katsina','leka']);
  assert.deepEqual(order.filter(id=>pool(id).includes('kantaAM')),['agadez']);
  assert.ok(book.exercises.find(s=>s.id==='leka').battle.units.some(u=>u.officer==='kebbiAM'));
  assert.deepEqual(order.filter(id=>fight(id).goal.includes('버티기')),['donogha','borgu']);
});

test('양쪽 군대는 전장에서 서로 다른 시대 표본과 차림을 쓴다', () => {
  const soldier = {type:'infantry',id:'infantry'};
  const ours = clothing('askia','songhai',soldier,true,false);
  for (const side of ['mossi','hillfolk','baru','maga','fula','tuareg','mali','borgu','hausa','kebbi']) {
    const other = clothing('askia',side,soldier,false,false);
    assert.notDeepEqual([other.key,other.dress,other.hat],[ours.key,ours.dress,ours.hat],side);
  }
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(askiaEvents.askia).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'askia/'+s.id).sort();
  for (const group of [askiaOutcomes,askiaAftermath,askiaInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(askiaStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'askia/'+s.id===key),key);
  for (const [,,id] of askiaLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev?.battle) assert.ok(interlude('askia',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('아스키아 무함마드 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('am')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'songhai'),id);
});
