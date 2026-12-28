import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { tuobataoAftermath, tuobataoEvents, tuobataoInquiry, tuobataoLife, tuobataoOutcomes, tuobataoStoryInquiry } from '../data/history/group-tuobatao.js';
import { TUOBATAO as faces } from '../src/art/portraits-tuobatao.js';
import { TUOBATAO as scenes } from '../src/art/scenes-tuobatao.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='tuobatao');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('탁발도 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[14,38]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'tuobatao').side,'tuoba');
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

test('화룡은 8턴을 버티고 백룡의 산에서는 내려가며 우이에서는 뜬다리에 닿는 임무다', () => {
  const [hold] = fight('helong').win;
  assert.equal(hold.type,'after');
  assert.equal(hold.turn,8);
  for (const id of ['bailong','xuanhu','xuyi']) {
    const [goal] = fight(id).win;
    assert.equal(goal.type,'reach',id);
    assert.ok(goal.cells.length>=2,id);
  }
});

test('죽거나 떠난 장수는 뒤의 출전 후보에 남지 않는다', () => {
  const pool = id => [...fight(id).units.map(u=>u.officer),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const after = id => fights.slice(fights.findIndex(s=>s.id===id)).map(s=>s.id);
  // 장손한은 430년 봄, 구퇴는 428년에 죽었다. 최호는 450년 6월, 탁발건은 441년 무렵에 세상을 떠났다.
  for (const [who,from] of [['qiuduiTW','lishui'],['changsunhanTW','chungu'],['tuobajianTW','egen'],['cuihaoTW','xuanhu'],['weijuanTW','guzang']])
    for (const id of after(from)) assert.ok(!pool(id).includes(who),who+' '+id);
  // 석만은 통만성이 떨어진 뒤에, 이효백과 장손진은 남쪽 원정 때 함께한다.
  for (const id of ['yunzhong','solstice','tongwan']) assert.ok(!pool(id).includes('masonTW'),id);
  // 두 번 나온 적장은 통만성에서 살아 나간 혁련창과 천막의 노장뿐이다.
  const twice = ['helianchangTW','elderTW'];
  const foes = fights.flatMap(s=>[...new Set(s.battle.units.filter(u=>u.side!=='tuoba').map(u=>u.officer))].filter(o=>o.endsWith('TW')));
  assert.deepEqual([...new Set(foes.filter((o,i)=>foes.indexOf(o)!==i))].sort(),twice.sort());
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(tuobataoEvents.tuobatao).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'tuobatao/'+s.id).sort();
  for (const group of [tuobataoOutcomes,tuobataoAftermath,tuobataoInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(tuobataoStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'tuobatao/'+s.id===key),key);
  for (const [,,id] of tuobataoLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('tuobatao',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('탁발도 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('tw')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'tuoba'),id);
});
