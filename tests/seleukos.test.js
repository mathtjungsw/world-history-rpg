import test from 'node:test';
import assert from 'node:assert/strict';
import { chronicles } from '../data/chronicles.js';
import { officers } from '../data/officers.js';
import { seleukosAftermath, seleukosEvents, seleukosInquiry, seleukosLife, seleukosOutcomes, seleukosStoryInquiry } from '../data/history/group-seleukos.js';
import { SELEUKOS as faces } from '../src/art/portraits-seleukos.js';
import { SELEUKOS as scenes } from '../src/art/scenes-seleukos.js';
import { drawPortrait } from '../src/art/portraits.js';
import { drawScene } from '../src/art/scenes.js';
import { finely } from '../src/art/pixels.js';
import { createBattle, getUnit } from '../src/battle/state.js';
import { musterOf, pickedIn, withGuests } from '../src/battle/muster.js';
import { interlude } from '../src/interlude.js';
import { catchUp } from '../src/save.js';

const book = chronicles.find(b=>b.id==='seleukos');
const fights = book.steps.filter(s=>s.battle);
const fight = id => fights.find(s=>s.id===id).battle;
function* groups(list, size, at=0) {
  if (!size) { yield []; return; }
  for (let i=at; i<=list.length-size; i++) for (const tail of groups(list,size-1,i+1)) yield [list[i],...tail];
}

test('셀레우코스 1세 편의 모든 기본 편성과 다른 열전 주인공의 출전 자리', () => {
  assert.deepEqual([fights.length,book.steps.length],[18,51]);
  const owned = Object.fromEntries(chronicles.map(b=>[b.id,{level:1,exp:0}]));
  for (const {id,battle} of fights) {
    const {choose,min,max} = musterOf(battle,officers);
    const pool = choose.map(p=>p.officer);
    assert.ok(min<max,id);
    for (let size=min;size<=max;size++) for (const picked of groups(pool,size)) {
      const state = createBattle(battle,officers,{},picked);
      assert.equal(getUnit(state,'seleukos').side,id==='hydaspes'?'macedon':'seleucid');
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

test('장수들은 제 때에만 서고, 셀레우코스가 없던 바빌론 습격은 이야기로만 둔다', () => {
  const mine = id => createBattle(fight(id),officers).units.filter(u=>u.side!==fight(id).sides[1]).map(u=>u.officer);
  const pool = id => [...mine(id),...musterOf(fight(id),officers).choose.map(p=>p.officer)];
  const order = fights.map(s=>s.id);
  const after = (id,last) => order.indexOf(id)>order.indexOf(last);
  for (const {id} of fights) assert.ok(mine(id).includes('seleukos'),id);
  // 세상을 떠나거나 헤어진 장수는 그 뒤의 싸움에 나오지 않는다
  for (const [officer,last] of [['alexander','hydaspes'],['perdikkas','hydaspes'],['krateros','hydaspes'],['hephaistion','hydaspes'],['antigenesSL','hydaspes'],['peithonKSL','dyke'],['polykleitosSL','gaza'],['myrmidonSL','gaza'],['aristotelesSL','lemnos'],['ptolemaios','gaza'],['antiochosP','ipsos']])
    for (const id of order) if (after(id,last)) assert.ok(!pool(id).includes(officer),`${officer} ${id}`);
  // 코끼리와 인도 사람들은 찬드라굽타와 약속을 맺은 다음에야, 마지막 망명자들은 마지막 두 싸움에만 함께한다
  for (const [officer,last] of [['hastiSL','indus'],['alexLySL','kyrrhestike'],['keraunosSL','kyrrhestike'],['malakonSL','kyrrhestike'],['polyarchosSL','gaza'],['menonSL','hydaspes']]) for (const id of order) if (!after(id,last)) assert.ok(!pool(id).includes(officer),`${officer} ${id}`);
  for(const id of ['emptyCity','baktria','sardeis'])assert.ok(book.steps.find(s=>s.id===id).lines,id);
});

test('모든 단계의 시점과 전투별 결과·뒷장면·질문, 연속 전투의 도입과 완독 저장', () => {
  assert.deepEqual(Object.keys(seleukosEvents.seleukos).sort(),book.steps.map(s=>s.id).sort());
  const keys = fights.map(s=>'seleukos/'+s.id).sort();
  for (const group of [seleukosOutcomes,seleukosAftermath,seleukosInquiry]) assert.deepEqual(Object.keys(group).sort(),keys);
  for (const key of Object.keys(seleukosStoryInquiry)) assert.ok(book.steps.some(s=>s.lines && 'seleukos/'+s.id===key),key);
  for (const [,,id] of seleukosLife.ties) assert.ok(book.steps.some(s=>s.id===id),id);
  for (const [i,step] of book.steps.entries()) {
    const prev = book.steps[i-1];
    if (step.battle && prev.battle) assert.ok(interlude('seleukos',prev,step).lines.length,step.id);
  }
  const records = Object.fromEntries(fights.map(s=>[s.id,{turns:5,bonus:[]}]));
  assert.equal(catchUp({step:'end',records},book.steps).step,'end');
});

test('셀레우코스 1세 편의 장면과 초상화는 빈 곳 없이 그려진다', () => {
  const used = new Set(book.steps.flatMap(s=>s.lines ?? []).map(l=>l.scene).filter(n=>n?.startsWith('sl')));
  assert.deepEqual([...used].sort(),Object.keys(scenes).sort());
  const solid = (draw,name) => { for (const scale of [1,4]) assert.ok(finely(scale,draw).toRGBA().every((v,i)=>i%4!==3 || v===255),name); };
  for (const name of Object.keys(scenes)) solid(()=>drawScene(name),name);
  for (const id of Object.keys(faces)) solid(()=>drawPortrait(id,'seleucid'),id);
});
